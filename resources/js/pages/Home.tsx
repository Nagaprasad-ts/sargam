import { Head, Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import Layout from '@/components/Layout';

interface Category { id: number; name: string; }
interface Event {
    id: number; name: string; slug: string;
    category_id: number; category: Category;
    type: 'individual' | 'group' | 'duo';
    venue: string; event_start_date: string; start_time: string;
    price: string; first_price: string;
    banner_image_events_page: string | null;
}
interface HomeProps { events: Event[]; categories: Category[]; }

const LOGOS = [
    { src: '/images/sargam-logo.png',   alt: 'Sargam 2026',  cls: 'w-[70vw] max-w-[420px] md:w-[30vw] md:max-w-[440px]' },
    { src: '/images/mahadevi-logo.png', alt: 'Mahadevi',     cls: 'w-[55vw] max-w-[320px] md:w-[22vw] md:max-w-[340px]' },
];


/* ── SVG Mandala halo behind deity ─────────────────────────── */
function SvgMandala({ size = 700, color = '#FFD700', opacity = 0.12 }:
    { size?: number; color?: string; opacity?: number }) {
    const cx = size / 2;
    const petals  = 16;
    const layers  = [0.72, 0.58, 0.44, 0.30, 0.18];
    const dotRing = [0.65, 0.50, 0.36];

    const makePetals = (r: number, count: number, petalR: number) =>
        Array.from({ length: count }, (_, i) => {
            const angle = (i * 360) / count;
            const rad   = (angle * Math.PI) / 180;
            const px    = cx + r * Math.cos(rad);
            const py    = cx + r * Math.sin(rad);
            return (
                <ellipse key={i} cx={px} cy={py}
                    rx={petalR} ry={petalR * 2.2}
                    transform={`rotate(${angle + 90}, ${px}, ${py})`}
                    fill="none" stroke={color} strokeWidth="1.2" opacity="0.85" />
            );
        });

    const makeSpokes = (r: number, count: number) =>
        Array.from({ length: count }, (_, i) => {
            const angle = (i * 360) / count;
            const rad   = (angle * Math.PI) / 180;
            return (
                <line key={i} x1={cx} y1={cx}
                    x2={cx + r * Math.cos(rad)} y2={cx + r * Math.sin(rad)}
                    stroke={color} strokeWidth="0.8" opacity="0.45" />
            );
        });

    const makeDots = (r: number, count: number) =>
        Array.from({ length: count }, (_, i) => {
            const angle = (i * 360) / count;
            const rad   = (angle * Math.PI) / 180;
            return (
                <circle key={i}
                    cx={cx + r * Math.cos(rad)} cy={cx + r * Math.sin(rad)}
                    r="3.2" fill={color} opacity="0.75" />
            );
        });

    const makeDiamonds = (r: number, count: number, s = 5) =>
        Array.from({ length: count }, (_, i) => {
            const angle = (i * 360) / count;
            const rad   = (angle * Math.PI) / 180;
            const px    = cx + r * Math.cos(rad);
            const py    = cx + r * Math.sin(rad);
            const pts   = `${px},${py - s} ${px + s},${py} ${px},${py + s} ${px - s},${py}`;
            return (
                <polygon key={i} points={pts}
                    fill="none" stroke={color} strokeWidth="1.2" opacity="0.7"
                    transform={`rotate(${angle}, ${px}, ${py})`} />
            );
        });

    return (
        <motion.svg
            width={size} height={size} viewBox={`0 0 ${size} ${size}`}
            style={{ pointerEvents: 'none', opacity }} aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        >
            {layers.map((f, i) => (
                <circle key={i} cx={cx} cy={cx} r={cx * f}
                    fill="none" stroke={color}
                    strokeWidth={i === 0 ? 2 : 1}
                    opacity={i === 0 ? 0.75 : 0.45} />
            ))}
            <circle cx={cx} cy={cx} r={cx * 0.08} fill="none" stroke={color} strokeWidth="2" opacity="0.8" />
            {makeSpokes(cx * 0.70, 32)}
            {makePetals(cx * 0.62, petals,     cx * 0.055)}
            {makePetals(cx * 0.46, petals,     cx * 0.042)}
            {makePetals(cx * 0.31, petals / 2, cx * 0.038)}
            {dotRing.map((f, i) => makeDots(cx * f, petals * (i === 0 ? 2 : 1)))}
            {makeDiamonds(cx * 0.56, petals,     4)}
            {makeDiamonds(cx * 0.40, petals / 2, 3.5)}
            {Array.from({ length: 48 }, (_, i) => {
                const a1 = (i * 360) / 48;
                const a2 = a1 + 4.5;
                const r  = cx * 0.76;
                const toRad = (d: number) => (d * Math.PI) / 180;
                return (
                    <path key={i}
                        d={`M ${cx + r * Math.cos(toRad(a1))} ${cx + r * Math.sin(toRad(a1))}
                            A ${r} ${r} 0 0 1 ${cx + r * Math.cos(toRad(a2))} ${cx + r * Math.sin(toRad(a2))}`}
                        fill="none" stroke={color} strokeWidth="3" opacity="0.65" />
                );
            })}
        </motion.svg>
    );
}

/* ── Flanking stat — minimal floating text, no box ─────────── */
function StatCard({ value, label, delay = 0, dir = 'left' }:
    { value: string; label: string; delay?: number; dir?: 'left' | 'right' }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: dir === 'left' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay }}
            className="flex items-stretch gap-3"
            style={{ flexDirection: dir === 'left' ? 'row' : 'row-reverse' }}
        >
            {/* Thin accent stroke */}
            <div className="w-px self-stretch rounded-full"
                style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,215,0,0.55), transparent)' }} />

            {/* Text */}
            <div className={dir === 'left' ? 'text-left' : 'text-right'}>
                <div className="font-raleway font-semibold text-2xl leading-none tracking-wide"
                    style={{ color: '#FFD700', textShadow: '0 0 18px rgba(255,215,0,0.45)' }}>
                    {value}
                </div>
                <div className="font-raleway text-[10px] uppercase tracking-[3px] mt-0.5"
                    style={{ color: 'rgba(255,215,0,0.45)' }}>
                    {label}
                </div>
            </div>
        </motion.div>
    );
}


/* ── Type badge ────────────────────────────────────────────── */
const TYPE_LABEL: Record<string, string> = {
    individual: 'Solo',
    duo:        'Duo',
    group:      'Group',
};

/* ── Single event card ─────────────────────────────────────── */
function EventCard({ event, index }: { event: Event; index: number }) {
    const hasBanner = !!event.banner_image_events_page;
    return (
        <motion.div
            variants={{
                hidden:  { opacity: 0, y: 32 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
            }}
            whileHover={{ y: -6, transition: { duration: 0.22 } }}
            className="group relative flex flex-col overflow-hidden rounded-sm cursor-pointer"
            style={{
                border: '1px solid rgba(255,215,0,0.1)',
                background: 'rgba(8,6,15,0.7)',
                backdropFilter: 'blur(12px)',
            }}
        >
            {/* Banner / placeholder */}
            <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                {hasBanner ? (
                    <img
                        src={event.banner_image_events_page!}
                        alt={event.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center"
                        style={{
                            background: `linear-gradient(135deg,
                                rgba(120,40,0,0.5) 0%,
                                rgba(8,6,15,0.9) 60%,
                                rgba(60,10,40,0.4) 100%)`,
                        }}>
                        <span className="font-bebas lowercase text-4xl tracking-widest"
                            style={{ color: 'rgba(255,215,0,0.15)' }}>
                            {event.name.slice(0, 2)}
                        </span>
                    </div>
                )}

                {/* Gradient overlay */}
                <div className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(8,6,15,0.9) 0%, transparent 55%)' }} />

                {/* Type badge */}
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-sm"
                    style={{
                        border: '1px solid rgba(255,215,0,0.25)',
                        background: 'rgba(4,3,10,0.75)',
                        backdropFilter: 'blur(8px)',
                    }}>
                    <span className="font-bebas text-[7px] lowercase tracking-[2px]"
                        style={{ color: 'rgba(255,215,0,0.7)' }}>
                        {TYPE_LABEL[event.type] ?? event.type}
                    </span>
                </div>

                {/* Category */}
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-sm"
                    style={{
                        border: '1px solid rgba(255,140,0,0.2)',
                        background: 'rgba(4,3,10,0.75)',
                        backdropFilter: 'blur(8px)',
                    }}>
                    <span className="font-bebas text-[7px] lowercase tracking-[2px]"
                        style={{ color: 'rgba(255,140,0,0.7)' }}>
                        {event.category?.name}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3 p-4">
                <h3 className="font-bebas lowercase text-xl tracking-wider leading-none"
                    style={{ color: '#FFF8E7' }}>
                    {event.name}
                </h3>

                <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-0.5">
                        <span className="font-bebas text-[7px] lowercase tracking-[2px]"
                            style={{ color: 'rgba(255,215,0,0.35)' }}>1st Prize</span>
                        <span className="font-raleway font-semibold text-base leading-none"
                            style={{ color: '#FFD700' }}>
                            {event.first_price ? `₹${event.first_price}` : '—'}
                        </span>
                    </div>
                    <div className="flex flex-col gap-0.5 text-right">
                        <span className="font-bebas text-[7px] lowercase tracking-[2px]"
                            style={{ color: 'rgba(255,215,0,0.35)' }}>Entry</span>
                        <span className="font-raleway font-semibold text-base leading-none"
                            style={{ color: 'rgba(255,248,231,0.6)' }}>
                            {event.price ? `₹${event.price}` : 'Free'}
                        </span>
                    </div>
                </div>

                {/* Hover reveal — Register link */}
                <motion.div
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 0, opacity: 0 }}
                    whileHover={{ height: 'auto', opacity: 1 }}
                >
                    <Link
                        href={`/events/${event.slug}`}
                        className="btn-neon block text-center w-full mt-1"
                        style={{ padding: '8px 16px', fontSize: 9, letterSpacing: '0.2em' }}
                    >
                        View & Register
                    </Link>
                </motion.div>
            </div>

            {/* Bottom hover line */}
            <motion.div
                className="absolute bottom-0 left-0 h-px w-full origin-left"
                style={{ background: 'linear-gradient(to right, #FF8C00, #FFD700)' }}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
            />
        </motion.div>
    );
}

/* ── Animated counter hook ─────────────────────────────────── */
function useCounter(target: number, duration = 1.8, startOnView = true) {
    const [count, setCount] = useState(0);
    const [inView, setInView] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!startOnView) { setInView(true); return; }
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
            { threshold: 0.4 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, [startOnView]);

    useEffect(() => {
        if (!inView) return;
        let start: number | null = null;
        const step = (ts: number) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
            else setCount(target);
        };
        requestAnimationFrame(step);
    }, [inView, target, duration]);

    return { count, ref };
}

/* ── Stats Bar ─────────────────────────────────────────────── */
const STATS = [
    { value: 20,     suffix: '+',  label: 'Lakhs Prize Pool', prefix: '₹' },
    { value: 50,     suffix: '+',  label: 'Events',           prefix: ''  },
    { value: 10000,  suffix: '+',  label: 'Participants',     prefix: ''  },
    { value: 100,    suffix: '+',  label: 'Colleges',         prefix: ''  },
];

function StatNumber({ value, suffix, prefix, duration }: { value: number; suffix: string; prefix: string; duration: number }) {
    const { count, ref } = useCounter(value, duration);
    const gradientStyle = {
        background: 'linear-gradient(135deg, #FF8C00 0%, #FFD700 55%, #FF8C00 100%)',
        WebkitBackgroundClip: 'text' as const,
        WebkitTextFillColor: 'transparent' as const,
        backgroundClip: 'text' as const,
        filter: 'drop-shadow(0 0 18px rgba(255,215,0,0.35))',
    };
    return (
        <div ref={ref} className="font-bebas lowercase leading-none tracking-wider flex items-end gap-0.5" style={gradientStyle}>
            <span style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)' }}>
                {prefix}{count.toLocaleString('en-IN')}
            </span>
            <span className="font-bebas lowercase" style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)', paddingBottom: '0.25em' }}>
                {suffix}
            </span>
        </div>
    );
}

function StatsBar() {
    return (
        <section className="relative overflow-hidden py-0">

            {/* Top border glow */}
            <div className="h-px w-full"
                style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.3), rgba(255,140,0,0.5), rgba(255,215,0,0.3), transparent)' }} />

            <div className="relative py-16 md:py-20"
                style={{ background: 'linear-gradient(180deg, rgba(80,25,0,0.18) 0%, rgba(8,6,15,0) 100%)' }}>

                {/* Ambient centre glow */}
                <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 80% 100% at 50% 50%, rgba(255,140,0,0.06) 0%, transparent 65%)' }} />

                <div className="relative z-10 max-w-6xl mx-auto px-6">
                    <motion.div
                        className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={{
                            hidden: {},
                            visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
                        }}
                    >
                        {STATS.map(({ value, suffix, label, prefix }, i) => (
                            <motion.div
                                key={label}
                                className="flex flex-col items-center gap-2 relative"
                                variants={{
                                    hidden:  { opacity: 0, y: 24 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
                                }}
                            >
                                {/* Vertical divider — between items on desktop */}
                                {i > 0 && (
                                    <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-14 w-px"
                                        style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,215,0,0.2), transparent)' }} />
                                )}

                                <StatNumber value={value} suffix={suffix} prefix={prefix} duration={1.8 + i * 0.15} />

                                <span className="font-raleway text-[11px] uppercase tracking-[3px] text-center"
                                    style={{ color: 'rgba(255,215,0,0.75)' }}>
                                    {label}
                                </span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Bottom border glow */}
            <div className="h-px w-full"
                style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.3), rgba(255,140,0,0.5), rgba(255,215,0,0.3), transparent)' }} />

        </section>
    );
}

/* ── Past Editions Gallery ─────────────────────────────────── */
type GalleryItem = { label: string; year: string; src?: string | null };

const GALLERY_COLORS = [
    ['rgba(120,40,0,0.88)',  'rgba(35,8,25,0.97)'],
    ['rgba(50,12,65,0.88)',  'rgba(15,5,35,0.97)'],
    ['rgba(90,28,0,0.88)',   'rgba(20,8,18,0.97)'],
    ['rgba(100,18,12,0.88)', 'rgba(18,8,30,0.97)'],
    ['rgba(38,8,72,0.88)',   'rgba(12,4,22,0.97)'],
    ['rgba(80,45,0,0.88)',   'rgba(22,8,16,0.97)'],
];

const GALLERY_ROW_1: GalleryItem[] = [
    { label: 'Opening Ceremony', year: '2024' },
    { label: 'Battle of Bands',  year: '2024' },
    { label: 'Classical Fusion', year: '2023' },
    { label: 'Flash Mob',        year: '2023' },
    { label: 'Prize Ceremony',   year: '2024' },
    { label: 'Solo Dance',       year: '2022' },
];

const GALLERY_ROW_2: GalleryItem[] = [
    { label: 'Street Play',   year: '2022' },
    { label: 'Rock Night',    year: '2023' },
    { label: 'Solo Vocals',   year: '2024' },
    { label: 'Crowd Energy',  year: '2023' },
    { label: 'Fashion Show',  year: '2024' },
    { label: 'Closing Night', year: '2022' },
];

function GalleryCard({ item, colorIndex }: { item: GalleryItem; colorIndex: number }) {
    const [c1, c2] = GALLERY_COLORS[colorIndex % GALLERY_COLORS.length];
    return (
        <motion.div
            className="relative overflow-hidden rounded-sm shrink-0"
            style={{
                width:  'clamp(200px, 22vw, 295px)',
                height: 'clamp(130px, 14vw, 190px)',
                border: '1px solid rgba(255,215,0,0.07)',
            }}
            whileHover={{ scale: 1.04, zIndex: 10 }}
            transition={{ duration: 0.22 }}
        >
            {item.src ? (
                <img src={item.src} alt={item.label} className="w-full h-full object-cover" />
            ) : (
                <div className="absolute inset-0"
                    style={{ background: `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)` }}>
                    {/* subtle grid texture */}
                    <div className="absolute inset-0"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(255,215,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.07) 1px, transparent 1px)',
                            backgroundSize: '32px 32px',
                            opacity: 0.6,
                        }} />
                    {/* ghost year watermark */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-bebas lowercase select-none"
                            style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', color: 'rgba(255,215,0,0.06)', letterSpacing: '0.12em' }}>
                            {item.year}
                        </span>
                    </div>
                </div>
            )}

            {/* bottom gradient overlay */}
            <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(4,2,10,0.92) 0%, rgba(4,2,10,0.1) 55%, transparent 100%)' }} />

            {/* label row */}
            <div className="absolute bottom-0 left-0 right-0 px-3 py-2.5 flex items-end justify-between gap-2">
                <span className="font-bebas lowercase text-xs tracking-widest leading-none"
                    style={{ color: 'rgba(255,248,231,0.82)' }}>
                    {item.label}
                </span>
                <span className="font-raleway text-[9px] font-semibold tracking-[2px] shrink-0"
                    style={{ color: 'rgba(255,215,0,0.5)' }}>
                    {item.year}
                </span>
            </div>

            {/* top-left hover shimmer line */}
            <motion.div
                className="absolute top-0 left-0 h-px origin-left"
                style={{ width: '100%', background: 'linear-gradient(to right, rgba(255,215,0,0.6), transparent)' }}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
            />
        </motion.div>
    );
}

function GalleryStrip({ items, reverse = false }: { items: GalleryItem[]; reverse?: boolean }) {
    const doubled = [...items, ...items];
    return (
        <div className="overflow-hidden">
            <motion.div
                className="flex gap-3"
                style={{ width: 'max-content' }}
                animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            >
                {doubled.map((item, i) => (
                    <GalleryCard key={i} item={item} colorIndex={i % GALLERY_COLORS.length} />
                ))}
            </motion.div>
        </div>
    );
}

function GallerySection() {
    return (
        <section className="relative overflow-hidden py-24 md:py-28">

            {/* ambient background */}
            <div className="absolute inset-0 pointer-events-none"
                style={{
                    background: `
                        radial-gradient(ellipse 60% 50% at 50% 0%,   rgba(60,15,50,0.12)  0%, transparent 60%),
                        radial-gradient(ellipse 40% 40% at 100% 100%, rgba(80,25,0,0.08)   0%, transparent 55%)
                    `,
                }} />

            {/* ── Header ── */}
            <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-16 mb-14">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">

                    <motion.div
                        className="flex flex-col gap-3"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-6 h-px" style={{ background: 'rgba(255,215,0,0.55)' }} />
                            <span className="font-bebas text-[8px] lowercase tracking-[5px]"
                                style={{ color: 'rgba(255,215,0,0.55)' }}>Past Editions</span>
                        </div>
                        <h2 className="font-bebas lowercase leading-none"
                            style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)', color: '#FFF8E7' }}>
                            Moments That{' '}
                            <span style={{
                                background: 'linear-gradient(135deg, #FF8C00, #FFD700)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}>Defined Us</span>
                        </h2>
                        <p className="font-raleway text-base leading-relaxed"
                            style={{ color: 'rgba(255,248,231,0.4)', maxWidth: 460, letterSpacing: '0.03em' }}>
                            Years of performances, memories, and milestones — every edition greater than the last.
                        </p>
                    </motion.div>

                    {/* Edition year pills */}
                    <motion.div
                        className="flex gap-2 flex-wrap"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.12 }}
                    >
                        {['2024', '2023', '2022', '2021'].map(year => (
                            <div key={year}
                                className="font-bebas text-[8px] lowercase tracking-[3px] px-3 py-1.5 rounded-sm"
                                style={{
                                    border: '1px solid rgba(255,215,0,0.14)',
                                    color: 'rgba(255,215,0,0.4)',
                                }}>
                                Sargam {year}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* ── Two scrolling strips ── */}
            <motion.div
                className="flex flex-col gap-3"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
            >
                <GalleryStrip items={GALLERY_ROW_1} />
                <GalleryStrip items={GALLERY_ROW_2} reverse />
            </motion.div>

            {/* ── Bottom stats + CTA ── */}
            <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-16 mt-14">
                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-between gap-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                    {/* Mini stats */}
                    <div className="flex gap-8 sm:gap-12">
                        {[
                            { v: '8+',   l: 'Editions' },
                            { v: '500+', l: 'Moments' },
                            { v: '50K+', l: 'Memories' },
                        ].map(({ v, l }) => (
                            <div key={l} className="flex flex-col gap-0.5 items-center sm:items-start">
                                <span className="font-bebas leading-none"
                                    style={{
                                        fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                                        background: 'linear-gradient(135deg, #FF8C00, #FFD700)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                        filter: 'drop-shadow(0 0 12px rgba(255,215,0,0.3))',
                                    }}>{v}</span>
                                <span className="font-raleway text-[10px] uppercase tracking-[3px]"
                                    style={{ color: 'rgba(255,215,0,0.7)' }}>{l}</span>
                            </div>
                        ))}
                    </div>

                    <Link href="/gallery"
                        className="btn-neon btn-neon-gold inline-flex items-center gap-2"
                        style={{ padding: '10px 28px', fontSize: 10, letterSpacing: '0.22em' }}>
                        View Full Gallery →
                    </Link>
                </motion.div>
            </div>

            {/* bottom border glow — shared divider with Sponsors */}
            <div className="mt-14 h-px w-full"
                style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.2), rgba(255,140,0,0.35), rgba(255,215,0,0.2), transparent)' }} />

        </section>
    );
}

/* ── Sponsors ───────────────────────────────────────────────── */
const SPONSOR_TIERS = [
    {
        tier: 'Title Sponsor',
        size: 'clamp(100px, 14vw, 160px)',
        height: 56,
        logos: [
            { name: 'Brand One', abbr: 'B1' },
        ],
    },
    {
        tier: 'Gold Sponsors',
        size: 'clamp(80px, 10vw, 120px)',
        height: 44,
        logos: [
            { name: 'Gold Corp',   abbr: 'GC' },
            { name: 'Apex Media',  abbr: 'AM' },
            { name: 'Nova Tech',   abbr: 'NT' },
        ],
    },
    {
        tier: 'Silver Sponsors',
        size: 'clamp(64px, 8vw, 96px)',
        height: 36,
        logos: [
            { name: 'Silver Co',    abbr: 'SC' },
            { name: 'Bright Labs',  abbr: 'BL' },
            { name: 'Fusion Works', abbr: 'FW' },
            { name: 'Echo Group',   abbr: 'EG' },
            { name: 'Zenith Inc',   abbr: 'ZI' },
        ],
    },
];

function SponsorLogo({ name, abbr, size, height, src }: { name: string; abbr: string; size: string; height: number; src?: string | null }) {
    return (
        <motion.div
            className="relative flex items-center justify-center rounded-sm shrink-0"
            style={{
                width: size,
                height,
                border: '1px solid rgba(255,215,0,0.1)',
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(6px)',
            }}
            whileHover={{ borderColor: 'rgba(255,215,0,0.35)', background: 'rgba(255,215,0,0.05)' }}
            transition={{ duration: 0.2 }}
        >
            {src ? (
                <img src={src} alt={name} className="max-w-[80%] max-h-[70%] object-contain"
                    style={{ filter: 'brightness(0) invert(1) opacity(0.55)' }} />
            ) : (
                <span className="font-bebas tracking-widest select-none"
                    style={{ fontSize: height * 0.38, color: 'rgba(255,215,0,0.2)' }}>
                    {abbr}
                </span>
            )}
        </motion.div>
    );
}

function SponsorsSection() {
    return (
        <section className="relative overflow-hidden pt-14 pb-20 md:pb-24">

            {/* ambient bg */}
            <div className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,140,0,0.04) 0%, transparent 65%)' }} />

            <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-16 flex flex-col gap-14">

                {/* header */}
                <motion.div
                    className="flex flex-col items-center gap-3 text-center"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-px" style={{ background: 'rgba(255,215,0,0.4)' }} />
                        <span className="font-bebas text-[8px] lowercase tracking-[5px]"
                            style={{ color: 'rgba(255,215,0,0.5)' }}>Our Sponsors</span>
                        <div className="w-8 h-px" style={{ background: 'rgba(255,215,0,0.4)' }} />
                    </div>
                    <h2 className="font-bebas lowercase leading-none"
                        style={{ fontSize: 'clamp(2.4rem, 6vw, 4.2rem)', color: '#FFF8E7' }}>
                        Powered By{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #FF8C00, #FFD700)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>Excellence</span>
                    </h2>
                </motion.div>

                {/* tiers */}
                <div className="flex flex-col gap-12">
                    {SPONSOR_TIERS.map(({ tier, size, height, logos }, ti) => (
                        <motion.div
                            key={tier}
                            className="flex flex-col items-center gap-5"
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: 'easeOut', delay: ti * 0.12 }}
                        >
                            {/* tier label */}
                            <div className="flex items-center gap-4 w-full justify-center">
                                <div className="flex-1 max-w-[80px] h-px"
                                    style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.18))' }} />
                                <span className="font-bebas text-[7px] lowercase tracking-[4px]"
                                    style={{ color: 'rgba(255,215,0,0.3)' }}>{tier}</span>
                                <div className="flex-1 max-w-[80px] h-px"
                                    style={{ background: 'linear-gradient(to left, transparent, rgba(255,215,0,0.18))' }} />
                            </div>

                            {/* logos row */}
                            <motion.div
                                className="flex flex-wrap items-center justify-center gap-4"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.3 }}
                                variants={{
                                    hidden: {},
                                    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
                                }}
                            >
                                {logos.map(({ name, abbr }) => (
                                    <motion.div
                                        key={name}
                                        variants={{
                                            hidden:  { opacity: 0, scale: 0.88 },
                                            visible: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: 'easeOut' } },
                                        }}
                                    >
                                        <SponsorLogo name={name} abbr={abbr} size={size} height={height} />
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* become a sponsor CTA */}
                <motion.div
                    className="flex justify-center pt-2"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                    <a href="mailto:sargam@nhce.edu.in"
                        className="font-raleway text-sm tracking-widest"
                        style={{ color: 'rgba(255,215,0,0.35)', borderBottom: '1px solid rgba(255,215,0,0.15)', paddingBottom: 2, letterSpacing: '0.1em' }}>
                        Interested in sponsoring? Get in touch →
                    </a>
                </motion.div>
            </div>

        </section>
    );
}

/* ── Register CTA Banner ─────────────────────────────────────── */
function RegisterCTA() {
    return (
        <section className="relative overflow-hidden pt-16 pb-28 md:pt-20 md:pb-36 px-6">

            {/* top divider */}
            <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.2), rgba(255,140,0,0.35), rgba(255,215,0,0.2), transparent)' }} />

            {/* layered background */}
            <div className="absolute inset-0 pointer-events-none">
                {/* deep radial warm centre */}
                <div className="absolute inset-0"
                    style={{ background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(140,45,0,0.28) 0%, rgba(8,6,15,0) 65%)' }} />
                {/* subtle vignette edges */}
                <div className="absolute inset-0"
                    style={{ background: 'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(4,2,10,0.65) 100%)' }} />
                {/* top + bottom hairlines */}
                <div className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.3), rgba(255,140,0,0.5), rgba(255,215,0,0.3), transparent)' }} />
                <div className="absolute bottom-0 left-0 right-0 h-px"
                    style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.3), rgba(255,140,0,0.5), rgba(255,215,0,0.3), transparent)' }} />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8 text-center">

                {/* eyebrow */}
                <motion.div
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                >
                    <div className="w-8 h-px" style={{ background: 'rgba(255,215,0,0.45)' }} />
                    <span className="font-bebas text-[8px] lowercase tracking-[6px]"
                        style={{ color: 'rgba(255,215,0,0.55)' }}>Registrations Open</span>
                    <div className="w-8 h-px" style={{ background: 'rgba(255,215,0,0.45)' }} />
                </motion.div>

                {/* heading */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, ease: 'easeOut', delay: 0.08 }}
                >
                    <h2 className="font-bebas lowercase leading-none"
                        style={{ fontSize: 'clamp(3.5rem, 10vw, 7.5rem)', color: '#FFF8E7', letterSpacing: '0.02em' }}>
                        Your Stage
                    </h2>
                    <h2 className="font-bebas lowercase leading-none"
                        style={{
                            fontSize: 'clamp(3.5rem, 10vw, 7.5rem)',
                            background: 'linear-gradient(135deg, #FF8C00 0%, #FFD700 50%, #FF8C00 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            filter: 'drop-shadow(0 0 40px rgba(255,140,0,0.35))',
                            letterSpacing: '0.02em',
                        }}>
                        Awaits You
                    </h2>
                </motion.div>

                {/* date + venue pill */}
                <motion.div
                    className="flex items-center gap-3 flex-wrap justify-center"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                >
                    {[
                        { icon: '◈', text: '21 & 22 November 2026' },
                        { icon: '◈', text: 'NHCE, Bengaluru' },
                        { icon: '◈', text: '₹20 Lakhs in Prizes' },
                    ].map(({ icon, text }) => (
                        <span key={text}
                            className="flex items-center gap-2 font-raleway text-sm font-semibold tracking-widest px-4 py-1.5 rounded-sm"
                            style={{
                                border: '1px solid rgba(255,215,0,0.15)',
                                color: 'rgba(255,248,231,0.55)',
                                letterSpacing: '0.1em',
                            }}>
                            <span style={{ color: 'rgba(255,215,0,0.45)', fontSize: 10 }}>{icon}</span>
                            {text}
                        </span>
                    ))}
                </motion.div>

                {/* CTA buttons */}
                <motion.div
                    className="flex items-center gap-4 flex-wrap justify-center pt-2"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: 0.32 }}
                >
                    <Link
                        href="/events"
                        className="btn-neon btn-neon-gold inline-flex items-center gap-2"
                        style={{ padding: '14px 40px', fontSize: 11, letterSpacing: '0.25em' }}
                    >
                        Register Now →
                    </Link>
                    <Link
                        href="/brochure"
                        className="btn-neon inline-flex items-center gap-2"
                        style={{ padding: '14px 36px', fontSize: 11, letterSpacing: '0.25em' }}
                    >
                        View Brochure
                    </Link>
                </motion.div>

            </div>
        </section>
    );
}

/* ── Events Showcase section ───────────────────────────────── */
function EventsShowcase({ events }: { events: Event[]; categories: Category[] }) {
    const displayed = events.slice(0, 6);

    return (
        <section className="relative overflow-hidden py-24 md:py-28 px-6 md:px-16">

            {/* Background */}
            <div className="absolute inset-0 pointer-events-none"
                style={{
                    background: `
                        radial-gradient(ellipse 70% 40% at 50% 0%, rgba(80,20,0,0.12) 0%, transparent 60%),
                        radial-gradient(ellipse 50% 40% at 0% 100%, rgba(60,10,40,0.08) 0%, transparent 55%)
                    `,
                }} />

            <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-12">

                {/* ── Header row ── */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">

                    <motion.div
                        className="flex flex-col gap-3"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-6 h-px" style={{ background: 'rgba(255,215,0,0.55)' }} />
                            <span className="font-bebas text-[8px] lowercase tracking-[5px]"
                                style={{ color: 'rgba(255,215,0,0.55)' }}>Events</span>
                        </div>
                        <h2 className="font-bebas lowercase leading-none"
                            style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)', color: '#FFF8E7' }}>
                            Compete &{' '}
                            <span style={{
                                background: 'linear-gradient(135deg, #FF8C00, #FFD700)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}>Conquer</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
                    >
                        <Link href="/events" className="btn-neon inline-flex items-center gap-2"
                            style={{ padding: '10px 24px', fontSize: 10, letterSpacing: '0.2em' }}>
                            All Events →
                        </Link>
                    </motion.div>
                </div>

                {/* ── Event grid ── */}
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
                    }}
                >
                    {displayed.map((event, i) => (
                        <EventCard key={event.id} event={event} index={i} />
                    ))}
                </motion.div>

                {/* ── View all CTA strip ── */}
                <motion.div
                    className="flex items-center gap-6"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                    <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.15))' }} />
                    <Link href="/events" className="btn-neon btn-neon-gold inline-flex items-center gap-2"
                        style={{ padding: '11px 32px', fontSize: 10, letterSpacing: '0.22em' }}>
                        View All {events.length} Events →
                    </Link>
                    <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, rgba(255,215,0,0.15))' }} />
                </motion.div>

            </div>
        </section>
    );
}

export default function Home({ events, categories }: HomeProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(() => setActiveIndex(i => (i + 1) % LOGOS.length), 3000);
        return () => clearInterval(id);
    }, []);

    return (
        <Layout>
            <Head title="Home" />

            <section className="relative min-h-screen overflow-hidden flex flex-col pt-16">

                {/* ── Ambient radial glow ─────────────────────── */}
                <div className="absolute inset-0 z-0 pointer-events-none"
                    style={{
                        background: `
                            radial-gradient(ellipse 70% 55% at 50% 45%, rgba(120,40,0,0.22) 0%, transparent 65%),
                            radial-gradient(ellipse 40% 30% at 50% 85%, rgba(255,140,0,0.06) 0%, transparent 70%)
                        `,
                    }} />


                {/* ── Deity + SVG mandala — fills section, always perfectly centred ── */}
                <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
                    style={{ isolation: 'isolate' }}>

                    {/* 1. SVG mandala — appears first */}
                    <div style={{ position: 'absolute', zIndex: 1 }} className='block md:hidden'>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 1.4, ease: 'easeOut', delay: 0.1 }}
                        >
                            <SvgMandala size={500} color="#FFD700" opacity={0.28} />
                        </motion.div>
                    </div>

                    <div style={{ position: 'absolute', zIndex: 1 }} className='hidden md:block'>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 1.4, ease: 'easeOut', delay: 0.1 }}
                        >
                            <SvgMandala size={700} color="#FFD700" opacity={0.28} />
                        </motion.div>
                    </div>

                    {/* 2. Deity — appears after mandala is visible */}
                    <motion.img
                        src="/images/mahadevi.png"
                        alt="Mahadevi"
                        className="w-[78vw] max-w-70 md:w-[24vw] md:max-w-95 h-auto object-contain"
                        style={{
                            position: 'relative',
                            zIndex: 2,
                            pointerEvents: 'none',
                            filter: 'brightness(0.78) drop-shadow(0 0 48px rgba(255,215,0,0.25)) drop-shadow(0 0 80px rgba(255,140,0,0.15))',
                        }}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: 'spring', damping: 22, stiffness: 140, delay: 1.1 }}
                    />
                </div>

                {/* ── 4. Left stat panel — desktop only ──────── */}
                <div className="hidden md:flex flex-col gap-5 absolute left-6 xl:left-14 top-1/2 -translate-y-1/2 z-20">
                    <StatCard value="21-22 Nov" label="Event Date" delay={2.2} dir="left" />
                    <StatCard value="NHCE"   label="Bengaluru"  delay={2.3} dir="left" />
                </div>

                {/* ── 4. Right stat panel — desktop only ─────── */}
                <div className="hidden md:flex flex-col gap-5 absolute right-6 xl:right-14 top-1/2 -translate-y-1/2 z-20">
                    <StatCard value="₹20L"                        label="Prize Pool" delay={2.2} dir="right" />
                    <StatCard value={String(events.length || '—')} label="Events"     delay={2.3} dir="right" />
                </div>

                {/* Spacer — pushes bottom content down */}
                <div className="flex-1" />

                {/* ── 3. Logo loop + Mobile stat pills ───────────── */}
                <div className="relative z-20 mb-8 pt-2 flex flex-col items-center gap-16">

                    {/* Looping logos — appear after goddess */}
                    <motion.div
                        className="relative flex items-center justify-center"
                        style={{ height: 'clamp(60px, 12vw, 130px)', width: '100%' }}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 1.8 }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={activeIndex}
                                src={LOGOS[activeIndex].src}
                                alt={LOGOS[activeIndex].alt}
                                className={`${LOGOS[activeIndex].cls} h-auto object-contain absolute`}
                                style={{ mixBlendMode: 'lighten' }}
                                initial={{ opacity: 0, y: 18 }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    filter: [
                                        'drop-shadow(0 0 6px rgba(255,215,0,0.35)) drop-shadow(0 0 18px rgba(255,140,0,0.2))',
                                        'drop-shadow(0 0 18px rgba(255,215,0,0.8)) drop-shadow(0 0 40px rgba(255,140,0,0.5))',
                                        'drop-shadow(0 0 6px rgba(255,215,0,0.35)) drop-shadow(0 0 18px rgba(255,140,0,0.2))',
                                    ],
                                }}
                                exit={{ opacity: 0, y: -18 }}
                                transition={{
                                    opacity: { duration: 0.45, ease: 'easeInOut' },
                                    y:       { duration: 0.45, ease: 'easeInOut' },
                                    filter:  { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                                }}
                            />
                        </AnimatePresence>
                    </motion.div>

                    {/* ── Mobile stat pills ───────────────────────── */}
                    <motion.div
                        className="md:hidden relative z-20 flex justify-center gap-2 px-4 mb-5 flex-wrap"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, ease: 'easeOut', delay: 2.2 }}
                    >
                        {[
                            { v: '21-22 Nov',                        l: 'Date'  },
                            { v: 'NHCE',                          l: 'Venue' },
                            { v: String(events.length || '—'),    l: 'Events' },
                            { v: '₹20L',                         l: 'Prize' },
                        ].map(({ v, l }) => (
                            <div key={l} className="flex flex-col items-center px-4 py-2 gap-0.5">
                                <span className="font-raleway font-semibold text-lg leading-none tracking-wide"
                                    style={{ color: '#FFD700', textShadow: '0 0 12px rgba(255,215,0,0.4)' }}>{v}</span>
                                <span className="font-raleway text-[9px] uppercase tracking-[2px]"
                                    style={{ color: 'rgba(255,215,0,0.45)' }}>{l}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* 4. CTA buttons — last to appear */}
                <motion.div
                    className="flex items-center gap-4 flex-wrap justify-center px-4 pb-8"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: 2.5 }}
                >
                    <Link
                        href="/events"
                        className="btn-neon btn-neon-gold inline-flex items-center gap-2"
                        style={{ padding: '10px 30px', fontSize: 11, letterSpacing: '0.22em' }}
                    >
                        View Events
                    </Link>
                    <Link
                        href="/events"
                        className="btn-neon inline-flex items-center gap-2"
                        style={{ padding: '10px 30px', fontSize: 11, letterSpacing: '0.22em' }}
                    >
                        Register Now →
                    </Link>
                </motion.div>

            </section>

            {/* ═══════════════════════════════════════════════════
                ABOUT / THEME SECTION
            ═══════════════════════════════════════════════════ */}
            <section className="relative overflow-hidden">

                {/* ── Scrolling marquee ticker ───────────────── */}
                <div className="relative overflow-hidden py-3"
                    style={{ borderTop: '1px solid rgba(255,215,0,0.1)', borderBottom: '1px solid rgba(255,215,0,0.1)', background: 'rgba(255,140,0,0.04)' }}>
                    <motion.div
                        className="flex gap-12 whitespace-nowrap"
                        style={{ width: 'max-content' }}
                        animate={{ x: ['0%', '-50%'] }}
                        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                    >
                        {[...Array(2)].map((_, ri) => (
                            <div key={ri} className="flex gap-12 items-center">
                                {['SARGAM 2026', 'MAHADEVI EDITION', 'NHCE BENGALURU', '21 & 22 NOVEMBER 2026', '₹20 LAKHS PRIZE', 'NATIONAL LEVEL'].map((t) => (
                                    <span key={t} className="flex items-center gap-12">
                                        <span className="font-bebas text-[9px] tracking-[4px] lowercase"
                                            style={{ color: 'rgba(255,215,0,0.45)' }}>{t}</span>
                                        <span style={{ color: 'rgba(255,215,0,0.25)', fontSize: 8 }}>✦</span>
                                    </span>
                                ))}
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* ── Main content ───────────────────────────── */}
                <div className="relative py-24 md:py-32 px-6 md:px-16">

                    {/* Background glow */}
                    <div className="absolute inset-0 pointer-events-none"
                        style={{
                            background: `
                                radial-gradient(ellipse 55% 60% at 15% 50%, rgba(120,40,0,0.14) 0%, transparent 65%),
                                radial-gradient(ellipse 40% 50% at 85% 50%, rgba(80,20,60,0.1) 0%, transparent 60%)
                            `,
                        }} />

                    {/* Large background number */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden"
                        style={{ lineHeight: 1 }}>
                        <motion.span
                            className="font-bebas"
                            style={{ fontSize: 'clamp(10rem, 30vw, 26rem)', color: 'rgba(255,140,0,0.04)', display: 'block' }}
                            initial={{ opacity: 0, x: 60 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 1.2, ease: 'easeOut' }}
                        >
                            2026
                        </motion.span>
                    </div>

                    <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">

                        {/* ── Left column ── */}
                        <div className="flex flex-col gap-8">

                            {/* Label */}
                            <motion.div
                                className="flex items-center gap-3"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.6, ease: 'easeOut' }}
                            >
                                <div className="w-6 h-px" style={{ background: 'rgba(255,215,0,0.55)' }} />
                                <span className="font-bebas text-[8px] lowercase tracking-[5px]"
                                    style={{ color: 'rgba(255,215,0,0.55)' }}>
                                    About the Fest
                                </span>
                            </motion.div>

                            {/* Heading — word by word */}
                            <div className="overflow-hidden">
                                <motion.h2
                                    className="font-bebas lowercase leading-none"
                                    style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)', color: '#FFF8E7' }}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.4 }}
                                    transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
                                >
                                    Where Talent
                                </motion.h2>
                                <motion.h2
                                    className="font-bebas lowercase leading-none"
                                    style={{
                                        fontSize: 'clamp(3rem, 7vw, 5.5rem)',
                                        background: 'linear-gradient(135deg, #FF8C00, #FFD700, #FF8C00)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.4 }}
                                    transition={{ duration: 0.7, ease: 'easeOut', delay: 0.22 }}
                                >
                                    Meets Divinity
                                </motion.h2>
                            </div>

                            {/* Body */}
                            <motion.p
                                className="font-raleway text-lg leading-relaxed"
                                style={{ color: 'rgba(255,248,231,0.5)', letterSpacing: '0.03em', maxWidth: 460 }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.35 }}
                            >
                                Sargam is the annual national-level inter-collegiate cultural
                                festival of New Horizon College of Engineering. The 2026 edition
                                is dedicated to{' '}
                                <span style={{ color: '#FFD700', fontWeight: 600 }}>Mahadevi</span>
                                {' '}— the supreme goddess and the spirit of art in its highest
                                form. A celebration where every performance becomes an offering.
                            </motion.p>

                            {/* CTA */}
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
                            >
                                <Link href="/about"
                                    className="btn-neon btn-neon-gold inline-flex items-center gap-2"
                                    style={{ padding: '10px 28px', fontSize: 10, letterSpacing: '0.22em' }}>
                                    Know More
                                </Link>
                            </motion.div>
                        </div>

                        {/* ── Right column — pillars ── */}
                        <motion.div
                            className="flex flex-col gap-0"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }}
                            variants={{
                                hidden: {},
                                visible: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
                            }}
                        >
                            {[
                                { num: '01', title: 'Heritage', body: 'Rooted in classical Indian art, music, and dance — a deep reverence for what came before.' },
                                { num: '02', title: 'Expression', body: 'A stage for students across the nation to push boundaries and pour their soul into performance.' },
                                { num: '03', title: 'Devotion', body: 'Every note, every movement — an offering to the divine feminine energy of Mahadevi.' },
                            ].map(({ num, title, body }, i) => (
                                <motion.div
                                    key={num}
                                    className="flex gap-6 items-start py-7"
                                    style={{
                                        borderBottom: i < 2 ? '1px solid rgba(255,215,0,0.08)' : 'none',
                                    }}
                                    variants={{
                                        hidden:  { opacity: 0, x: 30 },
                                        visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: 'easeOut' } },
                                    }}
                                    whileHover={{ x: 6, transition: { duration: 0.2 } }}
                                >
                                    {/* Number */}
                                    <span className="font-bebas lowercase text-4xl leading-none shrink-0 mt-0.5"
                                        style={{
                                            background: 'linear-gradient(to bottom, rgba(255,215,0,0.6), rgba(255,215,0,0.1))',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                        }}>
                                        {num}
                                    </span>

                                    <div className="flex flex-col gap-1.5">
                                        <h3 className="font-bebas lowercase text-xl tracking-widest leading-none"
                                            style={{ color: '#FFF8E7' }}>
                                            {title}
                                        </h3>
                                        <p className="font-raleway text-sm leading-relaxed"
                                            style={{ color: 'rgba(255,248,231,0.4)', letterSpacing: '0.02em' }}>
                                            {body}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                    </div>
                </div>

            </section>

            {/* ═══════════════════════════════════════════════════
                EVENTS SHOWCASE
            ═══════════════════════════════════════════════════ */}
            <StatsBar />

            <EventsShowcase events={events} categories={categories} />

            <GallerySection />

            <SponsorsSection />

            <RegisterCTA />

        </Layout>
    );
}
