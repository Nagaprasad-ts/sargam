import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { motion } from 'motion/react';
import Layout from '@/components/Layout';

const CONTACT_DETAILS = [
    {
        label: 'Email',
        value: 'sargam@newhorizonindia.edu',
        href: 'mailto:sargam@newhorizonindia.edu',
        accent: '#FFD700',
    },
    {
        label: 'Phone',
        value: '+91 91132 36142',
        href: 'tel:+919113236142',
        accent: '#FF8C00',
    },
    {
        label: 'Venue',
        value: 'New Horizon Knowledge Park\nOuter Ring Road, Bengaluru — 560103',
        href: 'https://maps.google.com/?q=New+Horizon+College+of+Engineering+Bengaluru',
        accent: '#FFD700',
    },
    {
        label: 'Date',
        value: '21 & 22 November 2026',
        href: null,
        accent: '#FF8C00',
    },
];

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sent, setSent] = useState(false);
    const [busy, setBusy] = useState(false);

    const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm(f => ({ ...f, [k]: e.target.value }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) return;
        setBusy(true);
        await router.post('/contact', form, {
            onSuccess: () => {
                setSent(true);
                setForm({ name: '', email: '', subject: '', message: '' });
                setTimeout(() => setSent(false), 4000);
            },
            onFinish: () => setBusy(false),
        });
    };

    return (
        <Layout>
            <Head title="Contact" />

            {/* ── Hero ─────────────────────────────────────────── */}
            <section className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 md:px-20 pt-24 pb-16">

                {/* Ambient glow */}
                <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(120,40,0,0.18) 0%, transparent 65%)' }} />


                <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                    {/* Left — heading + contact blocks */}
                    <div className="flex flex-col gap-12">

                        <motion.div
                            className="flex flex-col gap-5"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-px" style={{ background: 'rgba(255,215,0,0.45)' }} />
                                <span className="font-raleway text-[10px] uppercase"
                                    style={{ color: 'rgba(255,215,0,0.5)', letterSpacing: '0.35em' }}>
                                    Sargam 2026 · Mahadevi
                                </span>
                            </div>

                            <h1 className="font-bebas lowercase leading-none"
                                style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', color: '#FFF8E7' }}>
                                Let's
                                <br />
                                <span style={{
                                    background: 'linear-gradient(135deg, #FF8C00 0%, #FFD700 60%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                    filter: 'drop-shadow(0 0 30px rgba(255,140,0,0.3))',
                                }}>Connect</span>
                            </h1>

                            <p className="font-raleway text-base leading-relaxed max-w-sm"
                                style={{ color: 'rgba(255,248,231,0.4)' }}>
                                Whether it's registrations, sponsorships, stall enquiries, or just a question —
                                we're here for you.
                            </p>
                        </motion.div>

                        {/* Contact detail blocks */}
                        <motion.div
                            className="flex flex-col gap-0"
                            initial="hidden"
                            animate="visible"
                            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } } }}
                        >
                            {CONTACT_DETAILS.map(({ label, value, href, accent }) => (
                                <motion.div
                                    key={label}
                                    className="group flex items-start gap-5 py-5"
                                    style={{ borderBottom: '1px solid rgba(255,215,0,0.07)' }}
                                    variants={{
                                        hidden:  { opacity: 0, x: -16 },
                                        visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
                                    }}
                                >
                                    {/* Accent line */}
                                    <div className="w-0.5 self-stretch rounded-full mt-1 shrink-0"
                                        style={{ background: `linear-gradient(to bottom, ${accent}, transparent)` }} />

                                    <div className="flex flex-col gap-1 flex-1">
                                        <span className="font-raleway text-[9px] uppercase"
                                            style={{ color: 'rgba(255,215,0,0.4)', letterSpacing: '0.25em' }}>
                                            {label}
                                        </span>
                                        {href ? (
                                            <a
                                                href={href}
                                                target={href.startsWith('http') ? '_blank' : undefined}
                                                rel="noreferrer"
                                                className="font-raleway text-sm leading-relaxed whitespace-pre-line transition-colors duration-200"
                                                style={{ color: 'rgba(255,248,231,0.7)' }}
                                                onMouseEnter={e => (e.currentTarget.style.color = accent)}
                                                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,248,231,0.7)')}
                                            >
                                                {value}
                                            </a>
                                        ) : (
                                            <span className="font-raleway text-sm leading-relaxed whitespace-pre-line"
                                                style={{ color: 'rgba(255,248,231,0.7)' }}>
                                                {value}
                                            </span>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right — form */}
                    <motion.div
                        className="flex flex-col gap-6"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
                    >
                        <div className="flex flex-col gap-1">
                            <span className="font-raleway text-[10px] uppercase"
                                style={{ color: 'rgba(255,140,0,0.5)', letterSpacing: '0.3em' }}>Send a Message</span>
                            <h2 className="font-bebas lowercase leading-none text-5xl" style={{ color: '#FFF8E7' }}>
                                Reach Out
                            </h2>
                        </div>

                        {sent && (
                            <motion.div
                                className="flex items-center gap-3 px-5 py-4 rounded-sm"
                                style={{ background: 'rgba(255,215,0,0.06)', border: '1px solid rgba(255,215,0,0.3)' }}
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <span style={{ color: '#FFD700' }}>✦</span>
                                <span className="font-raleway text-sm" style={{ color: 'rgba(255,215,0,0.8)' }}>
                                    Message sent. We'll get back to you soon.
                                </span>
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Field placeholder="Your Name"  value={form.name}    onChange={set('name')} />
                                <Field placeholder="Your Email" value={form.email}   onChange={set('email')} type="email" />
                            </div>
                            <Field placeholder="Subject"      value={form.subject} onChange={set('subject')} />
                            <Field placeholder="Your Message" value={form.message} onChange={set('message')} rows={5} />

                            <button
                                type="submit"
                                disabled={busy}
                                className="btn-neon btn-neon-gold w-full py-4 font-raleway text-xs uppercase disabled:opacity-40"
                                style={{ letterSpacing: '0.25em' }}
                            >
                                {busy ? 'Sending…' : 'Send Message →'}
                            </button>
                        </form>

                        {/* Map below form */}
                        <div className="rounded-sm overflow-hidden mt-2"
                            style={{ border: '1px solid rgba(255,215,0,0.1)' }}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.595117784001!2d77.69212069999999!3d12.933724100000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae13cb00000001%3A0xab10e26281718cc2!2sNew%20Horizon%20College%20of%20Engineering!5e0!3m2!1sen!2sin!4v1772874038665!5m2!1sen!2sin"
                                width="100%" height="260"
                                style={{ border: 0, display: 'block', filter: 'invert(90%) hue-rotate(180deg)' }}
                                allowFullScreen loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="New Horizon College of Engineering"
                            />
                        </div>

                    </motion.div>
                </div>
            </section>

        </Layout>
    );
}

function Field({ placeholder, value, onChange, type = 'text', rows }: {
    placeholder: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    type?: string;
    rows?: number;
}) {
    const base: React.CSSProperties = {
        width: '100%',
        padding: '14px 16px',
        borderRadius: 4,
        fontSize: 14,
        fontFamily: "'Raleway', sans-serif",
        background: 'rgba(255,248,231,0.03)',
        border: '1px solid rgba(255,215,0,0.12)',
        color: '#FFF8E7',
        outline: 'none',
        transition: 'border-color 0.2s',
    };

    return rows ? (
        <textarea
            placeholder={placeholder} value={value} onChange={onChange} rows={rows}
            style={{ ...base, resize: 'vertical' }}
            onFocus={e => (e.target.style.borderColor = 'rgba(255,215,0,0.4)')}
            onBlur={e  => (e.target.style.borderColor = 'rgba(255,215,0,0.12)')}
        />
    ) : (
        <input
            type={type} placeholder={placeholder} value={value} onChange={onChange}
            style={base}
            onFocus={e => (e.target.style.borderColor = 'rgba(255,215,0,0.4)')}
            onBlur={e  => (e.target.style.borderColor = 'rgba(255,215,0,0.12)')}
        />
    );
}
