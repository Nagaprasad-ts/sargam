import { motion } from 'motion/react';

const TICKER_ITEMS = ['SARGAM 2026', 'MAHADEVI EDITION', 'NHCE BENGALURU', '30 & 31 OCTOBER 2026', '₹20 LAKHS PRIZE', 'NATIONAL LEVEL'];

export default function Marquee() {
    return (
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
    );
}
