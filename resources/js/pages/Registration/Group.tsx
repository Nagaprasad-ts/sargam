/* eslint-disable @typescript-eslint/no-unused-vars */
import { Head, useForm, Link, router } from '@inertiajs/react';
import axios from 'axios';
import { CreditCard, Loader2, Trash2, UserPlus } from 'lucide-react';
import React, { useEffect } from 'react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';

interface Event { id: number; name: string; slug: string; price: string; type: string; min: number; max: number; }
interface Category { id: number; name: string; created_at: string; updated_at: string; }
interface GroupProps { event: Event; category: Category; }

export default function Group({ event, category }: GroupProps) {
    const minParticipants = event.min;
    const maxParticipants = event.max;

    const { data, setData, post, processing, errors, setError } = useForm({
        event_id: event.id,
        registration_type: 'group',
        participants: Array.from({ length: minParticipants }, () => ({ name: '', email: '', phone: '', student_id: '', college_name: '' })),
    });

    const isStandupComedy = category?.name === 'STANDUP COMEDY';
    const totalPrice = isStandupComedy
        ? data.participants.length * parseFloat(event.price || '0')
        : parseFloat(event.price || '0');

    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        document.body.appendChild(script);
        return () => {
            const rzpScript = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
            if (rzpScript) document.body.removeChild(rzpScript);
        };
    }, []);

    const addParticipant = () => {
        if (maxParticipants && data.participants.length >= maxParticipants) { alert(`Maximum ${maxParticipants} participants allowed.`); return; }
        setData('participants', [...data.participants, { name: '', email: '', phone: '', student_id: '', college_name: '' }]);
    };

    const removeParticipant = (index: number) => {
        if (data.participants.length > event.min) {
            const newParticipants = [...data.participants];
            newParticipants.splice(index, 1);
            setData('participants', newParticipants);
        } else alert(`Minimum ${event.min} participants required.`);
    };

    const updateParticipant = (index: number, field: string, value: string) => {
        const newParticipants = [...data.participants];
        newParticipants[index] = { ...newParticipants[index], [field]: value };
        setData('participants', newParticipants);
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await axios.post('/registration/submit', data);
            if (response.data.mock_payment) {
                if (response.data.debug_error) alert(`Razorpay Error: ${response.data.debug_error}\n\nFalling back to mock payment for development.`);
                else alert('Mock payment successful for development.');
                router.visit(response.data.redirect_url);
                return;
            }
            const options = {
                key: response.data.razorpay_key,
                amount: response.data.amount * 100,
                currency: 'INR',
                name: 'Sargam 2026',
                description: `Group Registration for ${response.data.event_name}`,
                order_id: response.data.razorpay_order_id,
                handler: async function (paymentResponse: any) {
                    try {
                        const verifyResponse = await axios.post('/registration/verify', {
                            razorpay_order_id:   response.data.razorpay_order_id,
                            razorpay_payment_id: paymentResponse.razorpay_payment_id,
                            razorpay_signature:  paymentResponse.razorpay_signature,
                            registration_id:     response.data.registration_id,
                        });
                        router.visit(verifyResponse.data.redirect_url);
                    } catch (err) {
                        alert('Payment verification failed. Please contact support with your payment ID: ' + paymentResponse.razorpay_payment_id);
                    }
                },
                prefill: { name: response.data.contact_name, email: response.data.contact_email, contact: response.data.contact_phone },
                theme: { color: '#FF8C00' },
            };
            const rzp = new (window as any).Razorpay(options);
            rzp.open();
        } catch (error: any) {
            if (error.response && error.response.status === 422) {
                if (error.response.data.errors) setError(error.response.data.errors);
                alert('Please check the form for errors.');
            } else if (error.response && error.response.data.error) {
                alert(error.response.data.error);
                if (error.response.data.registration_id && error.response.data.mock_payment)
                    router.visit(error.response.data.redirect_url);
            } else {
                console.error('Registration failed:', error);
                alert('Registration failed. Please try again.');
            }
        }
    };

    return (
        <Layout>
            <Head title={`Group Registration for ${event.name}`} />

            <section className="min-h-screen px-3 py-14">
                <div className="mx-auto max-w-3xl">

                    <Link href={`/events/${event.slug}`} className="font-cinzel mb-8 inline-flex items-center gap-2 text-[9px] lowercase tracking-widest text-[#FFF8E7]/35 transition-colors hover:text-[#FFF8E7]/70">
                        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Event
                    </Link>

                    <div className="mb-10 text-center">
                        <h1 className="font-cinzel leading-none tracking-widest text-[#FFF8E7] text-[clamp(32px,7vw,56px)]">
                            {event.name}
                        </h1>
                        {event.type === 'both' && (
                            <p className="mt-3 text-sm text-[#FFF8E7]/55">
                                Need to register individually?{' '}
                                <Link href={`/registration/individual/${event.slug}`} className="font-bold transition-colors hover:text-[#FFF8E7]/85 text-[#FF8C00]">
                                    Switch to Individual Registration
                                </Link>
                            </p>
                        )}
                    </div>

                    <div className="px-0 py-5 md:px-10 md:py-10">
                        <div className="mb-8 h-px w-full bg-[linear-gradient(to_right,#FF8C00,transparent)]" />

                        <form onSubmit={submit} className="space-y-10">

                            {/* Participants */}
                            <div>
                                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                                    <p className="font-cinzel text-sm lowercase tracking-[3px] text-[#FF8C00]">
                                        Team Members ({data.participants.length}/{maxParticipants || '∞'})
                                    </p>
                                    <Button type="button" onClick={addParticipant} disabled={!!(event.max && data.participants.length >= event.max)}
                                        size="none" className="disabled:cursor-not-allowed disabled:opacity-40 px-4 py-2 text-[11px]">
                                        <span className="flex items-center gap-1.5">
                                            <UserPlus size={13} strokeWidth={2} />
                                            ADD MEMBER
                                        </span>
                                    </Button>
                                </div>

                                <div className="space-y-5">
                                    {data.participants.map((participant, index) => (
                                        <div key={index} className="relative rounded-xl p-5 md:p-6 bg-[rgba(255,140,0,0.05)] border border-[rgba(255,140,0,0.2)] border-l-2 border-l-[#FF8C00]/60">
                                            <p className="font-cinzel mb-5 flex items-center gap-2.5 text-sm lowercase tracking-widest text-[#FF8C00]">
                                                Member {index + 1}
                                                {index === 0 && (
                                                    <span className="font-raleway rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider bg-[rgba(255,140,0,0.18)] text-[#FFD700]">
                                                        Primary
                                                    </span>
                                                )}
                                            </p>

                                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                                <div className="space-y-2">
                                                    <label className="font-cinzel block text-sm lowercase tracking-wide text-[#FFF8E7]/90">Name</label>
                                                    <input type="text" className="neon-input" placeholder="Full Name" value={participant.name} onChange={(e) => updateParticipant(index, 'name', e.target.value)} required />
                                                    {(errors as any)[`participants.${index}.name`] && <p className="font-raleway text-xs text-[#ff6b6b]">{(errors as any)[`participants.${index}.name`]}</p>}
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="font-cinzel block text-sm lowercase tracking-wide text-[#FFF8E7]/90">ID / USN</label>
                                                    <input type="text" className="neon-input" placeholder="1NHXXXXXX" value={participant.student_id} onChange={(e) => updateParticipant(index, 'student_id', e.target.value)} required />
                                                    {(errors as any)[`participants.${index}.student_id`] && <p className="font-raleway text-xs text-[#ff6b6b]">{(errors as any)[`participants.${index}.student_id`]}</p>}
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="font-cinzel block text-sm lowercase tracking-wide text-[#FFF8E7]/90">Email</label>
                                                    <input type="email" className="neon-input" placeholder="member@example.com" value={participant.email} onChange={(e) => updateParticipant(index, 'email', e.target.value)} required />
                                                    {(errors as any)[`participants.${index}.email`] && <p className="font-raleway text-xs text-[#ff6b6b]">{(errors as any)[`participants.${index}.email`]}</p>}
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="font-cinzel block text-sm lowercase tracking-wide text-[#FFF8E7]/90">College Name</label>
                                                    <input type="text" className="neon-input" placeholder="Your College Name" value={participant.college_name} onChange={(e) => updateParticipant(index, 'college_name', e.target.value)} required />
                                                    {(errors as any)[`participants.${index}.college_name`] && <p className="font-raleway text-xs text-[#ff6b6b]">{(errors as any)[`participants.${index}.college_name`]}</p>}
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="font-cinzel block text-sm lowercase tracking-wide text-[#FFF8E7]/90">Phone</label>
                                                    <input type="tel" inputMode="numeric" pattern="[0-9]{10}" title="Phone number must be exactly 10 digits" className="neon-input" placeholder="9876543210" value={participant.phone} onChange={(e) => updateParticipant(index, 'phone', e.target.value)} required />
                                                    {(errors as any)[`participants.${index}.phone`] && <p className="font-raleway text-xs text-[#ff6b6b]">{(errors as any)[`participants.${index}.phone`]}</p>}
                                                </div>
                                            </div>

                                            {data.participants.length > event.min && (
                                                <button type="button" onClick={() => removeParticipant(index)} className="absolute -right-2.5 -top-2.5 flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 hover:cursor-pointer bg-[#08060F] border-[rgba(255,0,0,0.3)] text-[#ff6b6b] hover:bg-[rgba(255,0,0,0.15)] hover:text-white">
                                                    <Trash2 size={13} />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Payment */}
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t pt-8 border-[rgba(255,140,0,0.15)]">
                                <div className='flex flex-col justify-center items-center md:items-start'>
                                    <p className="font-cinzel mb-1 text-xs lowercase tracking-widest text-[#FFF8E7]/90">Payable Amount</p>
                                    <div className="font-cinzel text-4xl text-[#FF8C00] [text-shadow:0_0_15px_#FF8C00]">
                                        ₹{totalPrice.toLocaleString()}
                                    </div>
                                </div>
                                <Button type="submit" disabled={processing} size="none"
                                    className={`w-full md:w-auto px-9 py-[14px] text-[13px] ${processing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
                                    <span className="flex items-center justify-center gap-2">
                                        {processing ? <Loader2 size={15} strokeWidth={2} className="animate-spin" /> : <CreditCard size={15} strokeWidth={2} />}
                                        {processing ? 'PROCESSING...' : 'PROCEED TO PAY'}
                                    </span>
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
