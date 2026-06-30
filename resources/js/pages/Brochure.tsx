import { Head, Link } from '@inertiajs/react';
import { motion } from 'motion/react';
import Layout from '@/components/Layout';
import { NEON_PALETTE, formatPrice } from '@/constants';

interface Category { id: number; name: string; }
interface Event {
    id: number; name: string; slug: string; description: string;
    category_id: number; category: Category;
    type: 'individual' | 'group' | 'duo';
    price: string; first_price: string;
    min: number | null; max: number | null;
}
interface BrochureProps { events: Event[]; categories: Category[]; }

function typeLabel(event: Event): string {
    if (event.type === 'individual') return 'Solo';
    if (event.type === 'duo') return 'Duo';
    if (event.type === 'group') {
        if (event.min && event.max) return `Group · ${event.min}–${event.max}`;
        if (event.min) return `Group · min ${event.min}`;
        return 'Group';
    }
    return event.type;
}

export default function Brochure({ events, categories }: BrochureProps) {
    const eventsByCategory = categories.map((cat, i) => ({
        category: cat,
        events: events.filter(e => e.category_id === cat.id),
        color: NEON_PALETTE[i % NEON_PALETTE.length],
    })).filter(g => g.events.length > 0);

    return (
        <Layout>
            <Head title="Brochure" />

            {/* ── Hero ─────────────────────────────────────────── */}
            <section className="relative overflow-hidden pt-32 pb-20 px-6 md:px-20">

                <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 70% 55% at 50% 30%, rgba(120,40,0,0.2) 0%, transparent 65%)' }} />

                <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">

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
                                Official Document · Sargam 2026
                            </span>
                        </div>
                        <h1 className="font-bebas lowercase leading-none"
                            style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)', color: '#FFF8E7' }}>
                            Event{' '}
                            <span style={{
                                background: 'linear-gradient(135deg, #FF8C00, #FFD700)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                filter: 'drop-shadow(0 0 30px rgba(255,140,0,0.35))',
                            }}>Brochure</span>
                        </h1>
                        <p className="font-raleway text-base leading-relaxed max-w-md"
                            style={{ color: 'rgba(255,248,231,0.4)' }}>
                            Complete guide to all events, prizes, and details for the Mahadevi Edition of Sargam 2026.
                        </p>
                    </motion.div>

                    {/* Download + View buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-3 shrink-0"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                    >
                        <a href="/brochure/download"
                            className="btn-neon btn-neon-gold inline-flex items-center justify-center gap-2"
                            style={{ padding: '12px 28px', fontSize: 10, letterSpacing: '0.22em' }}>
                            ↓ Download PDF
                        </a>
                        <a href="/brochure/view" target="_blank" rel="noreferrer"
                            className="btn-neon inline-flex items-center justify-center gap-2"
                            style={{ padding: '12px 28px', fontSize: 10, letterSpacing: '0.22em' }}>
                            View Online
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* ── Divider ──────────────────────────────────────── */}
            <div className="h-px mx-6 md:mx-20"
                style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.25), rgba(255,140,0,0.4), rgba(255,215,0,0.25), transparent)' }} />

            {/* ── Stats strip ──────────────────────────────────── */}
            <div style={{ background: 'rgba(255,140,0,0.03)' }}>
                <div className="max-w-6xl mx-auto px-6 md:px-20">
                    <motion.div
                        className="grid grid-cols-3 py-10"
                        initial="hidden"
                        animate="visible"
                        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
                    >
                        {[
                            { n: '₹20L+',                       l: 'Total Prize Pool' },
                            { n: String(events.length),          l: 'Total Events'     },
                            { n: String(eventsByCategory.length), l: 'Clubs'           },
                        ].map(({ n, l }, i) => (
                            <motion.div
                                key={l}
                                className="flex flex-col items-center gap-1 px-4"
                                style={{ borderRight: i < 2 ? '1px solid rgba(255,255,255,0.06)' : undefined }}
                                variants={{
                                    hidden:  { opacity: 0, y: 16 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                                }}
                            >
                                <span className="font-bebas lowercase leading-none"
                                    style={{
                                        fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                                        background: 'linear-gradient(135deg, #FF8C00, #FFD700)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}>{n}</span>
                                <span className="font-raleway text-[9px] uppercase text-center"
                                    style={{ color: 'rgba(255,215,0,0.4)', letterSpacing: '0.2em' }}>{l}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            <div className="h-px mx-6 md:mx-20"
                style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.25), rgba(255,140,0,0.4), rgba(255,215,0,0.25), transparent)' }} />

            {/* ── Events by category ───────────────────────────── */}
            <section className="py-20 px-6 md:px-20">
                <div className="max-w-6xl mx-auto flex flex-col gap-16">
                    {eventsByCategory.map(({ category, events: catEvents, color }, gi) => (
                        <motion.div
                            key={category.id}
                            className="flex flex-col gap-5"
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.6, delay: gi * 0.05 }}
                        >
                            {/* Category header */}
                            <div className="flex items-center gap-4">
                                <div className="w-1 h-6 rounded-full shrink-0"
                                    style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
                                <h2 className="font-bebas lowercase text-2xl leading-none"
                                    style={{ color }}>
                                    {category.name}
                                </h2>
                                <div className="flex-1 h-px"
                                    style={{ background: `linear-gradient(to right, ${color}30, transparent)` }} />
                                <span className="font-raleway text-[9px] uppercase"
                                    style={{ color: 'rgba(255,215,0,0.3)', letterSpacing: '0.2em' }}>
                                    {catEvents.length} event{catEvents.length !== 1 ? 's' : ''}
                                </span>
                            </div>

                            {/* Event rows */}
                            <div className="flex flex-col gap-2">
                                {catEvents.map((ev, ei) => (
                                    <motion.div
                                        key={ev.id}
                                        className="group flex items-center justify-between gap-6 px-5 py-4 rounded-sm"
                                        style={{
                                            background: 'rgba(255,248,231,0.02)',
                                            border: '1px solid rgba(255,215,0,0.06)',
                                            borderLeft: `2px solid ${color}`,
                                        }}
                                        initial={{ opacity: 0, x: -12 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: ei * 0.04 }}
                                        whileHover={{ x: 4, transition: { duration: 0.15 } }}
                                    >
                                        {/* Name + meta */}
                                        <div className="flex flex-col gap-1 min-w-0">
                                            <Link href={`/events/${ev.slug}`}
                                                className="font-bebas lowercase text-xl leading-none transition-colors duration-200"
                                                style={{ color: '#FFF8E7' }}
                                                onMouseEnter={e => (e.currentTarget.style.color = color)}
                                                onMouseLeave={e => (e.currentTarget.style.color = '#FFF8E7')}
                                            >
                                                {ev.name}
                                            </Link>
                                            <div className="flex items-center gap-3 flex-wrap">
                                                <span className="font-raleway text-[10px]"
                                                    style={{ color: 'rgba(255,248,231,0.35)' }}>
                                                    {typeLabel(ev)}
                                                </span>
                                                <span style={{ color: 'rgba(255,215,0,0.2)', fontSize: 8 }}>✦</span>
                                                <span className="font-raleway text-[10px]"
                                                    style={{ color: 'rgba(255,248,231,0.35)' }}>
                                                    Entry: <span style={{ color: 'rgba(255,248,231,0.6)' }}>{formatPrice(ev.price)}</span>
                                                </span>
                                            </div>
                                        </div>

                                        {/* Prize */}
                                        {parseFloat(ev.first_price) > 0 && (
                                            <div className="flex flex-col items-end shrink-0">
                                                <span className="font-bebas lowercase leading-none"
                                                    style={{
                                                        fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                                                        color: '#FFD700',
                                                        filter: 'drop-shadow(0 0 10px rgba(255,215,0,0.4))',
                                                    }}>
                                                    ₹{parseFloat(ev.first_price).toLocaleString('en-IN')}
                                                </span>
                                                <span className="font-raleway text-[8px] uppercase"
                                                    style={{ color: 'rgba(255,215,0,0.35)', letterSpacing: '0.15em' }}>
                                                    1st Prize
                                                </span>
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ── Venue footer ─────────────────────────────────── */}
            <section className="px-6 md:px-20 pb-24">
                <div className="max-w-6xl mx-auto">
                    <div className="h-px mb-12"
                        style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.2), rgba(255,140,0,0.3), rgba(255,215,0,0.2), transparent)' }} />

                    <motion.div
                        className="flex flex-col md:flex-row items-center justify-between gap-8 px-8 py-8 rounded-sm"
                        style={{
                            background: 'linear-gradient(135deg, rgba(255,140,0,0.06), rgba(255,215,0,0.03))',
                            border: '1px solid rgba(255,215,0,0.1)',
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex flex-col gap-1 text-center md:text-left">
                            <span className="font-raleway text-[9px] uppercase"
                                style={{ color: 'rgba(255,215,0,0.4)', letterSpacing: '0.25em' }}>Venue</span>
                            <span className="font-bebas lowercase text-2xl leading-none" style={{ color: '#FFF8E7' }}>
                                New Horizon Knowledge Park
                            </span>
                            <span className="font-raleway text-sm"
                                style={{ color: 'rgba(255,248,231,0.4)' }}>
                                Outer Ring Road, Near Bellandur, Bengaluru — 560103
                            </span>
                        </div>

                        <div className="flex flex-col gap-1 text-center md:text-right">
                            <span className="font-raleway text-[9px] uppercase"
                                style={{ color: 'rgba(255,215,0,0.4)', letterSpacing: '0.25em' }}>Date</span>
                            <span className="font-bebas lowercase text-2xl leading-none" style={{ color: '#FFD700' }}>
                                21 & 22 November 2026
                            </span>
                        </div>
                    </motion.div>
                </div>
            </section>

        </Layout>
    );
}
