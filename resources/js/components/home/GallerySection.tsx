import { motion } from 'motion/react';
import type { CSSProperties } from 'react';
import Button from '@/components/ui/Button';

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
            className="relative overflow-hidden rounded-sm shrink-0 w-[clamp(200px,22vw,295px)] h-[clamp(130px,14vw,190px)] border border-[rgba(255,215,0,0.07)]"
            whileHover={{ scale: 1.04, zIndex: 10 }}
            transition={{ duration: 0.22 }}
        >
            {item.src ? (
                <img src={item.src} alt={item.label} className="w-full h-full object-cover" />
            ) : (
                <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--c1)_0%,var(--c2)_100%)]"
                    style={{ '--c1': c1, '--c2': c2 } as CSSProperties}>
                    {/* subtle grid texture */}
                    <div className="absolute inset-0 opacity-60 bg-[linear-gradient(rgba(255,215,0,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,215,0,0.07)_1px,transparent_1px)] bg-[size:32px_32px]" />
                    {/* ghost year watermark */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-cinzel lowercase select-none text-[clamp(3rem,6vw,5rem)] text-[rgba(255,215,0,0.06)] tracking-[0.12em]">
                            {item.year}
                        </span>
                    </div>
                </div>
            )}

            {/* bottom gradient overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,2,10,0.92)_0%,rgba(4,2,10,0.1)_55%,transparent_100%)]" />

            {/* label row */}
            <div className="absolute bottom-0 left-0 right-0 px-3 py-2.5 flex items-end justify-between gap-2">
                <span className="font-cinzel lowercase text-xs tracking-widest leading-none text-[rgba(255,248,231,0.82)]">
                    {item.label}
                </span>
                <span className="font-raleway text-[9px] font-semibold tracking-[2px] shrink-0 text-[rgba(255,215,0,0.5)]">
                    {item.year}
                </span>
            </div>

            {/* top-left hover shimmer line */}
            <motion.div
                className="absolute top-0 left-0 h-px origin-left w-full bg-[linear-gradient(to_right,rgba(255,215,0,0.6),transparent)]"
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
                className="flex gap-3 w-max"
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

export default function GallerySection() {
    return (
        <section className="relative overflow-hidden py-24 md:py-28">

            {/* ambient background */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(60,15,50,0.12)_0%,transparent_60%),radial-gradient(ellipse_40%_40%_at_100%_100%,rgba(80,25,0,0.08)_0%,transparent_55%)]" />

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
                            <div className="w-6 h-px bg-[rgba(255,215,0,0.55)]" />
                            <span className="font-cinzel text-[8px] lowercase tracking-[5px] text-[rgba(255,215,0,0.55)]">Past Editions</span>
                        </div>
                        <h2 className="font-cinzel lowercase leading-none text-[clamp(2.8rem,7vw,5rem)] text-[#FFF8E7]">
                            Moments That{' '}
                            <span className="bg-[linear-gradient(135deg,#FF8C00,#FFD700)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">Defined Us</span>
                        </h2>
                        <p className="font-raleway text-base leading-relaxed max-w-[460px] tracking-[0.03em] text-[rgba(255,248,231,0.4)]">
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
                                className="font-cinzel text-[8px] lowercase tracking-[3px] px-3 py-1.5 rounded-sm border border-[rgba(255,215,0,0.14)] text-[rgba(255,215,0,0.4)]">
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
                                <span className="font-cinzel leading-none text-[clamp(1.5rem,3vw,2.2rem)] bg-[linear-gradient(135deg,#FF8C00,#FFD700)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] drop-shadow-[0_0_12px_rgba(255,215,0,0.3)]">{v}</span>
                                <span className="font-raleway text-[10px] uppercase tracking-[3px] text-[rgba(255,215,0,0.7)]">{l}</span>
                            </div>
                        ))}
                    </div>

                    <Button href="/gallery" variant="gold" size="none" className="px-[28px] py-[10px] text-[10px] tracking-[0.22em]">
                        View Full Gallery →
                    </Button>
                </motion.div>
            </div>

            {/* bottom border glow — shared divider with Sponsors */}
            <div className="mt-14 h-px w-full bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.2),rgba(255,140,0,0.35),rgba(255,215,0,0.2),transparent)]" />

        </section>
    );
}
