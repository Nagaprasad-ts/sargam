import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

const TICKER_ITEMS = ['SARGAM 2026', 'MAHADEVI EDITION', 'NHCE BENGALURU', '30 & 31 OCTOBER 2026', '₹20 LAKHS PRIZE', 'NATIONAL LEVEL'];

const PILLARS = [
    { num: '01', title: 'Heritage',   body: 'Rooted in classical Indian art, music, and dance — a deep reverence for what came before.' },
    { num: '02', title: 'Expression', body: 'A stage for students across the nation to push boundaries and pour their soul into performance.' },
    { num: '03', title: 'Devotion',   body: 'Every note, every movement — an offering to the divine feminine energy of Mahadevi.' },
];

export default function AboutTheme() {
    return (
        <section className="relative overflow-hidden">

            {/* ── Scrolling marquee ticker ───────────────── */}
            <div className="relative overflow-hidden py-3 border-t border-b border-[rgba(255,215,0,0.1)] bg-[rgba(255,140,0,0.04)]">
                <motion.div
                    className="flex gap-12 whitespace-nowrap w-max"
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                >
                    {[...Array(2)].map((_, ri) => (
                        <div key={ri} className="flex gap-12 items-center">
                            {TICKER_ITEMS.map((t) => (
                                <span key={t} className="flex items-center gap-12">
                                    <span className="font-cinzel text-[9px] tracking-[4px] lowercase text-[rgba(255,215,0,0.7)]">{t}</span>
                                    <span className="text-[8px] text-[rgba(255,215,0,0.5)]">✦</span>
                                </span>
                            ))}
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* ── Main content ───────────────────────────── */}
            <div className="relative py-24 md:py-32 px-6 md:px-16">

                {/* Background glow */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_55%_60%_at_15%_50%,rgba(120,40,0,0.14)_0%,transparent_65%),radial-gradient(ellipse_40%_50%_at_85%_50%,rgba(80,20,60,0.1)_0%,transparent_60%)]" />

                {/* Large background number */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden leading-none">
                    <motion.span
                        className="font-cinzel block text-[clamp(10rem,30vw,26rem)] text-[rgba(255,140,0,0.04)]"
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
                            <div className="w-6 h-px bg-[rgba(255,215,0,0.55)]" />
                            <span className="font-cinzel text-[8px] lowercase tracking-[5px] text-[rgba(255,215,0,0.55)]">
                                About the Fest
                            </span>
                        </motion.div>

                        {/* Heading — word by word */}
                        <div className="overflow-hidden">
                            <motion.h2
                                className="font-cinzel lowercase leading-none text-[clamp(3rem,7vw,5.5rem)] text-[#FFF8E7]"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
                            >
                                Where Talent
                            </motion.h2>
                            <motion.h2
                                className="font-cinzel lowercase leading-none text-[clamp(3rem,7vw,5.5rem)] bg-[linear-gradient(135deg,#FF8C00,#FFD700,#FF8C00)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]"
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
                            className="font-raleway text-lg leading-relaxed tracking-[0.03em] max-w-[460px] text-[rgba(255,248,231,0.5)]"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.35 }}
                        >
                            Sargam is the annual national-level inter-collegiate cultural
                            festival of New Horizon College of Engineering. The 2026 edition
                            is dedicated to{' '}
                            <span className="text-[#FFD700] font-semibold">Mahadevi</span>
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
                            <Button href="/about" variant="gold" size="none" className="px-[28px] py-[10px] text-[10px] tracking-[0.22em]">
                                <span className="flex items-center gap-1.5">
                                    Know More <ArrowRight size={13} strokeWidth={2} />
                                </span>
                            </Button>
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
                        {PILLARS.map(({ num, title, body }, i) => (
                            <motion.div
                                key={num}
                                className={`flex gap-6 items-start py-7 ${i < 2 ? 'border-b border-[rgba(255,215,0,0.08)]' : ''}`}
                                variants={{
                                    hidden:  { opacity: 0, x: 30 },
                                    visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: 'easeOut' } },
                                }}
                                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                            >
                                {/* Number */}
                                <span className="font-cinzel lowercase text-4xl leading-none shrink-0 mt-0.5 bg-[linear-gradient(to_bottom,rgba(255,215,0,0.6),rgba(255,215,0,0.1))] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
                                    {num}
                                </span>

                                <div className="flex flex-col gap-1.5">
                                    <h3 className="font-cinzel lowercase text-xl tracking-widest leading-none text-[#FFF8E7]">
                                        {title}
                                    </h3>
                                    <p className="font-raleway text-sm leading-relaxed tracking-[0.02em] text-[rgba(255,248,231,0.65)]">
                                        {body}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                </div>
            </div>

        </section>
    );
}
