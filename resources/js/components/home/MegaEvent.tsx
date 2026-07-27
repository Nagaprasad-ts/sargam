import { motion } from 'motion/react';

export default function MegaEvent() {
    return (
        <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-16">

            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_60%_at_50%_40%,rgba(255,140,0,0.12)_0%,transparent_65%)]" />

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center gap-6">

                {/* Label */}
                <motion.div
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, y: -12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                    <div className="w-6 h-px bg-[rgba(255,215,0,0.55)]" />
                    <span className="font-cinzel text-[8px] lowercase tracking-[5px] text-gold/55">
                        Mega Event
                    </span>
                    <div className="w-6 h-px bg-[rgba(255,215,0,0.55)]" />
                </motion.div>

                {/* Heading */}
                <motion.h2
                    className="font-cinzel lowercase leading-none text-[clamp(2.5rem,6vw,4.5rem)] bg-[linear-gradient(135deg,#FF8C00,#FFD700,#FF8C00)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
                >
                    Shakti: The Cosmic Symphony
                </motion.h2>

                <motion.p
                    className="font-raleway text-sm tracking-[0.15em] uppercase text-[rgba(255,248,231,0.55)]"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                >
                    Celebrating the Eternal Feminine Energy
                </motion.p>

                {/* Body */}
                <motion.p
                    className="font-raleway text-lg leading-relaxed tracking-[0.02em] max-w-2xl text-[rgba(255,248,231,0.6)]"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, ease: 'easeOut', delay: 0.3 }}
                >
                    This mega event showcases the divine feminine energy as the force that creates,
                    sustains, and transforms the universe. Through a blend of classical and
                    contemporary performances, it will highlight Mahadevi in her many forms — as
                    Saraswati (wisdom), Lakshmi (abundance), Durga (strength), and Kali (transformation).
                </motion.p>
            </div>
        </section>
    );
}
