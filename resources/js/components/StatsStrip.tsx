import { motion } from 'motion/react';
import type { ReactNode } from 'react';

export interface StatsStripItem { n: string; l: string; icon?: ReactNode; }

interface StatsStripProps {
    stats: StatsStripItem[];
    /** 'grid' = 2 cols mobile / 4 desktop, with row+column dividers (About page).
     *  'row'  = single row, N equal columns, only vertical dividers (Brochure page). */
    variant?: 'grid' | 'row';
    /** Wrap the strip in a centered max-w container with page gutters. */
    contained?: boolean;
    hairlines?: boolean;
}

export default function StatsStrip({ stats, variant = 'grid', contained = false, hairlines = true }: StatsStripProps) {
    const body = (
        <motion.div
            className={variant === 'grid' ? 'grid grid-cols-2 md:grid-cols-4' : 'grid py-10'}
            style={variant === 'row' ? { gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` } : undefined}
            initial="hidden"
            {...(variant === 'grid' ? { whileInView: 'visible', viewport: { once: true } } : { animate: 'visible' })}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
            {stats.map(({ n, l, icon }, i) => (
                <motion.div
                    key={l}
                    className={variant === 'grid'
                        ? [
                            'flex flex-col items-center justify-center py-10 gap-1',
                            i % 2 === 0 ? 'border-r border-r-[rgba(255,255,255,0.06)]' : '',
                            i < 2 ? 'border-b border-b-[rgba(255,255,255,0.06)]' : '',
                        ].filter(Boolean).join(' ')
                        : [
                            'flex flex-col items-center gap-1 px-4',
                            i < stats.length - 1 ? 'border-r border-r-[rgba(255,255,255,0.06)]' : '',
                        ].filter(Boolean).join(' ')}
                    variants={{
                        hidden:  { opacity: 0, y: 16 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: variant === 'grid' ? i * 0.1 : 0 } },
                    }}
                >
                    <span className={`font-cinzel lowercase leading-none ${variant === 'grid' ? 'text-[clamp(2rem,5vw,3.5rem)]' : 'text-[clamp(1.8rem,4vw,3rem)]'} bg-[linear-gradient(135deg,#FF8C00,#FFD700)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]`}>{n}</span>
                    <span className="flex items-center gap-1.5 font-raleway text-[9px] uppercase text-center text-[rgba(255,215,0,0.65)] [letter-spacing:0.2em]">
                        {icon && <span className="opacity-70 [&>svg]:h-3 [&>svg]:w-3">{icon}</span>}
                        {l}
                    </span>
                </motion.div>
            ))}
        </motion.div>
    );

    const hairline = (
        <div className="h-px bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.3),rgba(255,140,0,0.4),rgba(255,215,0,0.3),transparent)]" />
    );

    return (
        <div className="relative overflow-hidden bg-[rgba(255,140,0,0.03)]">
            {hairlines && hairline}
            {contained ? <div className="max-w-6xl mx-auto px-6 md:px-20">{body}</div> : body}
            {hairlines && hairline}
        </div>
    );
}
