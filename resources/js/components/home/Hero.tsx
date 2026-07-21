import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect  } from 'react';
import type {CSSProperties} from 'react';
import { FileText, Ticket } from 'lucide-react';
import Button from '@/components/ui/Button';
import type { Event } from '@/types/event';

const HERO_EMBERS = Array.from({ length: 140 }, (_, i) => {
    const spread = (i * 41) % 100 - 50;
    const tx = Math.round(spread * 6);
    const ty = -Math.round(650 + (i * 53) % 700);
    return {
        id: i, size: ((i * 1.7) % 3) + 1.2, tx, ty,
        left: (i * 23 + 3) % 100,
        delay: parseFloat(((i * 0.22) % 6).toFixed(2)),
        duration: parseFloat((((i * 1.05) % 6) + 8).toFixed(2)),
        color: ['#FF8C00', '#FFD700', '#FF6B00', '#FFA726', '#FF4500', '#FFBF00'][i % 6],
    };
});

const LOGOS = [
    { src: '/images/sargam-logo.png',   alt: 'Sargam 2026',  cls: 'w-[70vw] max-w-[420px] md:w-[30vw] md:max-w-[440px]' },
    { src: '/images/mahadevi-logo.png', alt: 'Mahadevi',     cls: '-top-15 w-[75vw] max-w-[480px] md:w-[32vw] md:max-w-[520px]' },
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
            className="pointer-events-none" style={{ opacity }} aria-hidden="true"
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
            className={`flex items-stretch gap-3 ${dir === 'left' ? 'flex-row' : 'flex-row-reverse'}`}
        >
            {/* Thin accent stroke */}
            <div className="w-px self-stretch rounded-full bg-[linear-gradient(to_bottom,transparent,rgba(255,215,0,0.55),transparent)]" />

            {/* Text */}
            <div className={dir === 'left' ? 'text-left' : 'text-right'}>
                <div className="font-raleway font-semibold text-2xl leading-none tracking-wide text-[#FFD700] [text-shadow:0_0_18px_rgba(255,215,0,0.45)]">
                    {value}
                </div>
                <div className="font-raleway text-[10px] uppercase tracking-[3px] mt-0.5 text-[rgba(255,215,0,0.7)]">
                    {label}
                </div>
            </div>
        </motion.div>
    );
}

export default function Hero({ events }: { events: Event[] }) {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(() => setActiveIndex(i => (i + 1) % LOGOS.length), 3000);
        return () => clearInterval(id);
    }, []);

    return (
        <section className="relative min-h-screen overflow-hidden flex flex-col pt-16">

            {/* ── Ambient radial glow ─────────────────────── */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(120,40,0,0.22)_0%,transparent_65%),radial-gradient(ellipse_40%_30%_at_50%_85%,rgba(255,140,0,0.06)_0%,transparent_70%)]" />

            {/* ── Deity + SVG mandala — fills section, always perfectly centred ── */}
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none [isolation:isolate]">

                {/* 0. Fire embers — spread outward from behind the logo */}
                <div className="pointer-events-none absolute inset-0 z-0">
                    {HERO_EMBERS.map((e) => (
                        <div key={e.id} className="ember" style={{
                            width: e.size, height: e.size,
                            left: `${e.left}%`, bottom: 0,
                            background: e.color,
                            boxShadow: `0 0 ${e.size * 5}px ${e.color}`,
                            '--ed': `${e.duration}s`, '--delay': `${e.delay}s`,
                            '--tx': `${e.tx}px`, '--ty': `${e.ty}px`,
                        } as CSSProperties} />
                    ))}
                </div>

                {/* 1. SVG mandala — appears first */}
                <div className="absolute z-1 block md:hidden">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1.4, ease: 'easeOut', delay: 0.1 }}
                    >
                        <SvgMandala size={500} color="#FFD700" opacity={0.28} />
                    </motion.div>
                </div>

                <div className="absolute z-1 hidden md:block">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1.4, ease: 'easeOut', delay: 0.1 }}
                    >
                        <SvgMandala size={700} color="#FFD700" opacity={0.28} />
                    </motion.div>
                </div>

                {/* 2. Logo loop — appears after mandala is visible */}
                <div className="relative z-2 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={activeIndex}
                            src={LOGOS[activeIndex].src}
                            alt={LOGOS[activeIndex].alt}
                            className={`${LOGOS[activeIndex].cls} h-auto object-contain relative pointer-events-none`}
                            initial={{ opacity: 0, y: 30 }}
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
                </div>
            </div>

            {/* ── 4. Left stat panel — desktop only ──────── */}
            <div className="hidden md:flex flex-col gap-5 absolute left-6 xl:left-14 top-1/2 -translate-y-1/2 z-20">
                <StatCard value="30-31 Oct" label="Event Date" delay={2.2} dir="left" />
                <StatCard value="NHCE"   label="Bengaluru"  delay={2.3} dir="left" />
            </div>

            {/* ── 4. Right stat panel — desktop only ─────── */}
            <div className="hidden md:flex flex-col gap-5 absolute right-6 xl:right-14 top-1/2 -translate-y-1/2 z-20">
                <StatCard value="₹20L"                        label="Prize Pool" delay={2.2} dir="right" />
                <StatCard value={String(events.length || '—')} label="Events"     delay={2.3} dir="right" />
            </div>

            {/* Spacer — pushes bottom content down */}
            <div className="flex-1" />

            {/* ── 3. Mobile stat pills ───────────── */}
            <div className="relative z-20 mb-8 pt-2 flex flex-col items-center gap-16">

                {/* ── Mobile stat pills ───────────────────────── */}
                <motion.div
                    className="md:hidden relative z-20 flex justify-center gap-2 px-4 mb-5 flex-wrap"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: 'easeOut', delay: 2.2 }}
                >
                    {[
                        { v: '30-31 Oct',                        l: 'Date'  },
                        { v: 'NHCE',                          l: 'Venue' },
                        { v: String(events.length || '—'),    l: 'Events' },
                        { v: '₹20L',                         l: 'Prize' },
                    ].map(({ v, l }) => (
                        <div key={l} className="flex flex-col items-center px-4 py-2 gap-0.5">
                            <span className="font-raleway font-semibold text-lg leading-none tracking-wide text-[#FFD700] [text-shadow:0_0_12px_rgba(255,215,0,0.4)]">{v}</span>
                            <span className="font-raleway text-[9px] uppercase tracking-[2px] text-[rgba(255,215,0,0.7)]">{l}</span>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* 4. CTA buttons — last to appear */}
            <motion.div
                className="flex flex-nowrap items-center justify-center gap-2 sm:gap-4 px-4 pb-8"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 2.5 }}
            >
                <Button href="/events" variant="gold" size="none" className="px-4 sm:px-[30px] py-2 sm:py-[10px] text-[9px] sm:text-[11px] tracking-[0.15em] sm:tracking-[0.22em]">
                    <span className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
                        <Ticket size={13} strokeWidth={2} className="shrink-0" />
                        All Events
                    </span>
                </Button>
                <Button href="/brochure" size="none" className="px-4 sm:px-[30px] py-2 sm:py-[10px] text-[9px] sm:text-[11px] tracking-[0.15em] sm:tracking-[0.22em]">
                    <span className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
                        <FileText size={13} strokeWidth={2} className="shrink-0" />
                        View Brochure
                    </span>
                </Button>
            </motion.div>

        </section>
    );
}
