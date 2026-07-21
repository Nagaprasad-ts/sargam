import { Head } from '@inertiajs/react';
import React from 'react';
import { Home, Ticket } from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';

interface Registration {
    display_id: string;
    registration_type: string;
    team_name: string | null;
    payment_status: string;
    total_amount: string;
    event: { name: string; };
}

interface SuccessProps { registration: Registration; }

export default function Success({ registration }: SuccessProps) {
    return (
        <Layout>
            <Head title="Registration Successful" />

            <section className="py-24 min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(255,140,0,0.07)_0%,transparent_70%)]">
                <div className="max-w-2xl w-full px-4 text-center">

                    {/* Icon */}
                    <div className="mb-12 inline-flex items-center justify-center w-24 h-24 rounded-full bg-[rgba(255,215,0,0.15)] border-2 border-[rgba(255,215,0,0.4)] shadow-[0_0_40px_rgba(255,215,0,0.2)]">
                        <svg className="w-12 h-12" fill="none" stroke="#FFD700" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>

                    <p className="font-cinzel mb-3 text-[11px] lowercase tracking-[6px] text-[#FF8C00] opacity-80">
                        REGISTRATION CONFIRMED
                    </p>
                    <h1 className="font-cinzel mb-4 leading-none tracking-widest text-[#FFF8E7] text-[clamp(42px,8vw,72px)] [text-shadow:0_0_30px_rgba(255,215,0,0.3)]">
                        Payment Successful
                    </h1>

                    <div className="mx-auto mb-8 flex items-center justify-center gap-3 max-w-xs">
                        <div className="h-px flex-1 bg-[linear-gradient(to_left,#FFD700,transparent)]" />
                        <div className="h-2 w-2 rounded-full bg-[#FFD700] shadow-[0_0_10px_#FFD700]" />
                        <div className="h-px flex-1 bg-[linear-gradient(to_right,#FFD700,transparent)]" />
                    </div>

                    <p className="font-raleway text-xl text-[#FFF8E7]/70 mb-10 font-medium">
                        Thank you for registering. Your spot for{' '}
                        <span className="font-bold text-[#FF8C00]">{registration.event.name}</span>{' '}
                        is now confirmed.
                    </p>

                    {/* Info card */}
                    <div className="neon-card rounded-2xl p-8 mb-10 text-left border-[rgba(255,215,0,0.2)] bg-[rgba(255,215,0,0.03)]">
                        <div className="grid grid-cols-2 gap-y-6">
                            <div>
                                <p className="font-cinzel text-[10px] lowercase tracking-widest mb-2 text-[#FFF8E7]/50">Registration ID</p>
                                <p className="font-raleway font-bold text-[#FFF8E7] text-lg">#{registration.display_id}</p>
                            </div>
                            <div>
                                <p className="font-cinzel text-[10px] lowercase tracking-widest mb-2 text-[#FFF8E7]/50">Type</p>
                                <p className="font-raleway font-bold text-[#FFF8E7] text-lg uppercase">{registration.registration_type}</p>
                            </div>
                            {registration.team_name && (
                                <div>
                                    <p className="font-cinzel text-[10px] lowercase tracking-widest mb-2 text-[#FFF8E7]/50">Team Name</p>
                                    <p className="font-raleway font-bold text-[#FFF8E7] text-lg">{registration.team_name}</p>
                                </div>
                            )}
                            <div>
                                <p className="font-cinzel text-[10px] lowercase tracking-widest mb-2 text-[#FFF8E7]/50">Amount Paid</p>
                                <p className="font-cinzel text-2xl text-[#FFD700] [text-shadow:0_0_10px_rgba(255,215,0,0.4)]">
                                    ₹{parseFloat(registration.total_amount).toLocaleString()}
                                </p>
                            </div>
                            <div>
                                <p className="font-cinzel text-[10px] lowercase tracking-widest mb-2 text-[#FFF8E7]/50">Status</p>
                                <p className="font-cinzel inline-flex px-3 py-1 rounded-lg text-[10px] lowercase tracking-wider bg-[rgba(255,140,0,0.15)] text-[#FF8C00] border border-[rgba(255,140,0,0.3)]">
                                    {registration.payment_status}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button href="/" size="none" className="w-full sm:w-auto px-9 py-3.5">
                            <span className="flex items-center justify-center gap-2">
                                <Home size={15} strokeWidth={2} />
                                Back to Home
                            </span>
                        </Button>
                        <Button href="/events" variant="cyan" size="none" className="w-full sm:w-auto px-9 py-3.5">
                            <span className="flex items-center justify-center gap-2">
                                <Ticket size={15} strokeWidth={2} />
                                Explore More Events
                            </span>
                        </Button>
                    </div>

                    <p className="mt-10 font-raleway text-sm text-[#FFF8E7]/40 font-medium leading-relaxed">
                        A confirmation email has been sent to your registered address.
                    </p>
                </div>
            </section>
        </Layout>
    );
}
