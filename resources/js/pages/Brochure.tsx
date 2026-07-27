import { Head, Link } from '@inertiajs/react';
import { motion } from 'motion/react';
import { Building2, Calendar, Download, ExternalLink, MapPin, Ticket, Trophy } from 'lucide-react';
import type { CSSProperties } from 'react';
import Layout from '@/components/Layout';
import StatsStrip from '@/components/StatsStrip';
import Button from '@/components/ui/Button';
import { CATEGORY_COLORS, DEFAULT_COLOR, formatPrice } from '@/constants';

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
        if (event.min && event.max) return `Group · ${event.min}-${event.max}`;
        if (event.min) return `Group · min ${event.min}`;
        return 'Group';
    }
    return event.type;
}

/** Gradient text — shared className for the gold-to-orange heading accent. */
const GRADIENT_TEXT = 'bg-[linear-gradient(135deg,#FF8C00,#FFD700)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]';

export default function Brochure({ events, categories }: BrochureProps) {
    const eventsByCategory = categories.map((cat) => ({
        category: cat,
        events: events.filter(e => e.category_id === cat.id),
        color: CATEGORY_COLORS[cat.name] ?? DEFAULT_COLOR,
    })).filter(g => g.events.length > 0);

    return (
        <Layout>
            <Head title="Brochure" />

            {/* ── Hero ─────────────────────────────────────────── */}
            <section className="relative overflow-hidden pt-32 pb-20 px-6 md:px-20">

                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_55%_at_50%_30%,rgba(120,40,0,0.2)_0%,transparent_65%)]" />

                {/* Gold mandala — rotating behind the heading */}
                <div className="pointer-events-none absolute left-6 md:left-20 top-1/2 -translate-y-1/2 z-0 w-[clamp(380px,46vw,620px)]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.4, ease: 'easeOut' }}
                    >
                        <motion.img
                            src="/images/gold-mandala-2.png"
                            alt=""
                            className="w-full opacity-[0.14] drop-shadow-[0_0_30px_rgba(255,140,0,0.4)]"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
                        />
                    </motion.div>
                </div>

                <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">

                    <motion.div
                        className="flex flex-col gap-5"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-px bg-[rgba(255,215,0,0.45)]" />
                            <span className="font-raleway text-[10px] uppercase tracking-[0.35em] text-[rgba(255,215,0,0.5)]">
                                Official Document · Sargam 2026
                            </span>
                        </div>
                        <h1 className="font-cinzel lowercase leading-none text-[clamp(3.5rem,10vw,8rem)] text-[#FFF8E7]">
                            Event{' '}
                            <span className={`${GRADIENT_TEXT} drop-shadow-[0_0_30px_rgba(255,140,0,0.35)]`}>Brochure</span>
                        </h1>
                        <p className="font-raleway text-base leading-relaxed max-w-md text-[rgba(255,248,231,0.65)]">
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
                        <Button href="/brochure/download" external variant="gold" className="justify-center">
                            <span className="flex items-center gap-2">
                                <Download size={14} strokeWidth={2} />
                                Download PDF
                            </span>
                        </Button>
                        <Button href="/brochure/view" external newTab className="justify-center">
                            <span className="flex items-center gap-2">
                                View Online
                                <ExternalLink size={14} strokeWidth={2} />
                            </span>
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* ── Divider ──────────────────────────────────────── */}
            <div className="h-px mx-6 md:mx-20 bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.25),rgba(255,140,0,0.4),rgba(255,215,0,0.25),transparent)]" />

            {/* ── Stats strip ──────────────────────────────────── */}
            <StatsStrip
                variant="row"
                contained
                hairlines={false}
                stats={[
                    { n: '₹20L+',                        l: 'Total Prize Pool', icon: <Trophy strokeWidth={2} /> },
                    { n: String(events.length),           l: 'Total Events',     icon: <Ticket strokeWidth={2} /> },
                    { n: String(eventsByCategory.length),  l: 'Clubs',           icon: <Building2 strokeWidth={2} /> },
                ]}
            />

            <div className="h-px mx-6 md:mx-20 bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.25),rgba(255,140,0,0.4),rgba(255,215,0,0.25),transparent)]" />

            {/* ── Events by category ───────────────────────────── */}
            <section className="py-20 px-6 md:px-20">
                <div className="max-w-6xl mx-auto flex flex-col gap-16">
                    {eventsByCategory.map(({ category, events: catEvents, color }, gi) => (
                        <motion.div
                            key={category.id}
                            className="flex flex-col gap-5"
                            style={{ '--accent': color } as CSSProperties}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.6, delay: gi * 0.05 }}
                        >
                            {/* Category header */}
                            <div className="flex items-center gap-4">
                                <div className="w-1 h-6 rounded-full shrink-0 bg-(--accent) shadow-[0_0_10px_var(--accent)]" />
                                <h2 className="font-cinzel lowercase text-2xl leading-none text-(--accent)">
                                    {category.name}
                                </h2>
                                <div className="flex-1 h-px bg-[linear-gradient(to_right,color-mix(in_srgb,var(--accent)_30%,transparent),transparent)]" />
                                <span className="font-raleway text-xs uppercase tracking-[0.2em] text-[rgba(255,215,0,0.55)]">
                                    {catEvents.length} event{catEvents.length !== 1 ? 's' : ''}
                                </span>
                            </div>

                            {/* Event rows */}
                            <div className="flex flex-col gap-2">
                                {catEvents.map((ev, ei) => (
                                    <motion.div
                                        key={ev.id}
                                        className="group flex items-center justify-between gap-6 px-5 py-4 rounded-sm bg-[rgba(255,248,231,0.02)] border border-[rgba(255,215,0,0.06)] border-l-2 border-l-(--accent)"
                                        initial={{ opacity: 0, x: -12 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: ei * 0.04 }}
                                        whileHover={{ x: 4, transition: { duration: 0.15 } }}
                                    >
                                        {/* Name + meta */}
                                        <div className="flex flex-col gap-1 min-w-0">
                                            <Link href={`/events/${ev.slug}`}
                                                className="font-cinzel lowercase text-xl leading-none transition-colors duration-200 text-[#FFF8E7] hover:text-(--accent)"
                                            >
                                                {ev.name}
                                            </Link>
                                            <span className="font-raleway text-sm text-[rgba(255,248,231,0.7)]">
                                                {typeLabel(ev)}
                                            </span>
                                        </div>

                                        {/* Entry fee */}
                                        <div className="flex flex-col items-end shrink-0">
                                            <span className="font-cinzel lowercase leading-none text-[clamp(1.4rem,3vw,2rem)] text-[#FFD700] drop-shadow-[0_0_10px_rgba(255,215,0,0.4)]">
                                                {formatPrice(ev.price)}
                                            </span>
                                            <span className="font-raleway text-[10px] uppercase tracking-[0.15em] text-[rgba(255,215,0,0.6)]">
                                                Reg. Fee
                                            </span>
                                        </div>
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
                    <div className="h-px mb-12 bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.2),rgba(255,140,0,0.3),rgba(255,215,0,0.2),transparent)]" />

                    <motion.div
                        className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5 md:gap-8 px-5 py-5 md:px-8 md:py-8 rounded-sm bg-[linear-gradient(135deg,rgba(255,140,0,0.06),rgba(255,215,0,0.03))] border border-[rgba(255,215,0,0.1)]"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-start gap-3 md:gap-4 text-left">
                            <span className="mt-0.5 md:mt-1 shrink-0 text-[#FFD700]">
                                <MapPin size={17} className="md:size-5" strokeWidth={1.8} />
                            </span>
                            <div className="flex flex-col gap-1">
                                <span className="font-raleway text-[9px] uppercase tracking-[0.25em] text-[rgba(255,215,0,0.65)]">Venue</span>
                                <span className="font-cinzel lowercase text-xl md:text-2xl leading-snug md:leading-none text-[#FFF8E7]">
                                    New Horizon Knowledge Park
                                </span>
                                <span className="font-raleway text-[13px] md:text-sm leading-relaxed text-[rgba(255,248,231,0.65)]">
                                    Outer Ring Road, Near Bellandur, Bengaluru — 560103
                                </span>
                            </div>
                        </div>

                        <div className="h-px w-full bg-[rgba(255,215,0,0.1)] md:hidden" />

                        <div className="flex items-start gap-3 md:gap-4 text-left">
                            <span className="mt-0.5 md:mt-1 shrink-0 text-[#FFD700]">
                                <Calendar size={17} className="md:size-5" strokeWidth={1.8} />
                            </span>
                            <div className="flex flex-col gap-1">
                                <span className="font-raleway text-[9px] uppercase tracking-[0.25em] text-[rgba(255,215,0,0.65)]">Date</span>
                                <span className="font-cinzel lowercase text-xl md:text-2xl leading-snug md:leading-none text-[#FFD700]">
                                    30 & 31 October 2026
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

        </Layout>
    );
}
