import { Head, Link } from '@inertiajs/react';
import React from 'react';
import Layout from '@/components/Layout';

interface Registration {
    id: number;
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

            <section className="py-24 min-h-screen flex items-center justify-center" style={{ background: 'radial-gradient(ellipse at center, rgba(255,140,0,0.07) 0%, transparent 70%)' }}>
                <div className="max-w-2xl w-full px-4 text-center">

                    {/* Icon */}
                    <div className="mb-12 inline-flex items-center justify-center w-24 h-24 rounded-full" style={{ background: 'rgba(255,215,0,0.15)', border: '2px solid rgba(255,215,0,0.4)', boxShadow: '0 0 40px rgba(255,215,0,0.2)' }}>
                        <svg className="w-12 h-12" fill="none" stroke="#FFD700" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>

                    <p className="font-bebas mb-3 text-[11px] lowercase tracking-[6px]" style={{ color: '#FF8C00', opacity: 0.8 }}>
                        REGISTRATION CONFIRMED
                    </p>
                    <h1 className="font-bebas mb-4 leading-none tracking-widest text-[#FFF8E7]" style={{ fontSize: 'clamp(42px,8vw,72px)', textShadow: '0 0 30px rgba(255,215,0,0.3)' }}>
                        Payment Successful
                    </h1>

                    <div className="mx-auto mb-8 flex items-center justify-center gap-3 max-w-xs">
                        <div className="h-px flex-1" style={{ background: 'linear-gradient(to left, #FFD700, transparent)' }} />
                        <div className="h-2 w-2 rounded-full" style={{ background: '#FFD700', boxShadow: '0 0 10px #FFD700' }} />
                        <div className="h-px flex-1" style={{ background: 'linear-gradient(to right, #FFD700, transparent)' }} />
                    </div>

                    <p className="font-rajdhani text-xl text-[#FFF8E7]/70 mb-10 font-medium">
                        Thank you for registering. Your spot for{' '}
                        <span className="font-bold" style={{ color: '#FF8C00' }}>{registration.event.name}</span>{' '}
                        is now confirmed.
                    </p>

                    {/* Info card */}
                    <div className="neon-card rounded-2xl p-8 mb-10 text-left" style={{ borderColor: 'rgba(255,215,0,0.2)', background: 'rgba(255,215,0,0.03)' }}>
                        <div className="grid grid-cols-2 gap-y-6">
                            <div>
                                <p className="font-bebas text-[10px] lowercase tracking-widest mb-2 text-[#FFF8E7]/50">Registration ID</p>
                                <p className="font-rajdhani font-bold text-[#FFF8E7] text-lg">#SRGM-{registration.id}</p>
                            </div>
                            <div>
                                <p className="font-bebas text-[10px] lowercase tracking-widest mb-2 text-[#FFF8E7]/50">Type</p>
                                <p className="font-rajdhani font-bold text-[#FFF8E7] text-lg uppercase">{registration.registration_type}</p>
                            </div>
                            {registration.team_name && (
                                <div>
                                    <p className="font-bebas text-[10px] lowercase tracking-widest mb-2 text-[#FFF8E7]/50">Team Name</p>
                                    <p className="font-rajdhani font-bold text-[#FFF8E7] text-lg">{registration.team_name}</p>
                                </div>
                            )}
                            <div>
                                <p className="font-bebas text-[10px] lowercase tracking-widest mb-2 text-[#FFF8E7]/50">Amount Paid</p>
                                <p className="font-bebas text-2xl" style={{ color: '#FFD700', textShadow: '0 0 10px rgba(255,215,0,0.4)' }}>
                                    ₹{parseFloat(registration.total_amount).toLocaleString()}
                                </p>
                            </div>
                            <div>
                                <p className="font-bebas text-[10px] lowercase tracking-widest mb-2 text-[#FFF8E7]/50">Status</p>
                                <p className="font-bebas inline-flex px-3 py-1 rounded-lg text-[10px] lowercase tracking-wider" style={{ background: 'rgba(255,140,0,0.15)', color: '#FF8C00', border: '1px solid rgba(255,140,0,0.3)' }}>
                                    {registration.payment_status}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/" className="btn-neon w-full sm:w-auto" style={{ padding: '14px 36px' }}>
                            Back to Home
                        </Link>
                        <Link href="/events" className="btn-neon btn-neon-cyan w-full sm:w-auto" style={{ padding: '14px 36px' }}>
                            Explore More Events
                        </Link>
                    </div>

                    <p className="mt-10 font-rajdhani text-sm text-[#FFF8E7]/40 font-medium leading-relaxed">
                        A confirmation email has been sent to your registered address.
                    </p>
                </div>
            </section>
        </Layout>
    );
}
