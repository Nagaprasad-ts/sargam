import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

/* ── Animated counter hook ─────────────────────────────────── */
function useCounter(target: number, duration = 1.8) {
    const [count, setCount] = useState(0);
    const [inView, setInView] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
            { threshold: 0.4 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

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

const STATS = [
    { value: 20,     suffix: '+',  label: 'Lakhs Prize Pool', prefix: '₹' },
    { value: 50,     suffix: '+',  label: 'Events',           prefix: ''  },
    { value: 10000,  suffix: '+',  label: 'Participants',     prefix: ''  },
    { value: 100,    suffix: '+',  label: 'Colleges',         prefix: ''  },
];

function StatNumber({ value, suffix, prefix, duration }: { value: number; suffix: string; prefix: string; duration: number }) {
    const { count, ref } = useCounter(value, duration);
    return (
        <div
            ref={ref}
            className="font-cinzel lowercase leading-none tracking-wider flex items-end gap-0.5 bg-[linear-gradient(135deg,#FF8C00_0%,#FFD700_55%,#FF8C00_100%)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] drop-shadow-[0_0_18px_rgba(255,215,0,0.35)]"
        >
            <span className="text-[clamp(2.2rem,4.5vw,4rem)]">
                {prefix}{count.toLocaleString('en-IN')}
            </span>
            <span className="font-cinzel lowercase text-[clamp(1rem,2vw,1.35rem)] pb-[0.25em]">
                {suffix}
            </span>
        </div>
    );
}

export default function StatsBar() {
    return (
        <section className="relative overflow-hidden py-0">

            {/* Top border glow */}
            <div className="h-px w-full bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.3),rgba(255,140,0,0.5),rgba(255,215,0,0.3),transparent)]" />

            <div className="relative py-16 md:py-20 bg-[linear-gradient(180deg,rgba(80,25,0,0.18)_0%,rgba(8,6,15,0)_100%)]">

                {/* Ambient centre glow */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_100%_at_50%_50%,rgba(255,140,0,0.06)_0%,transparent_65%)]" />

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
                                    <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-14 w-px bg-[linear-gradient(to_bottom,transparent,rgba(255,215,0,0.2),transparent)]" />
                                )}

                                <StatNumber value={value} suffix={suffix} prefix={prefix} duration={1.8 + i * 0.15} />

                                <span className="font-raleway text-[11px] uppercase tracking-[3px] text-center text-[rgba(255,215,0,0.75)]">
                                    {label}
                                </span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Bottom border glow */}
            <div className="h-px w-full bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.3),rgba(255,140,0,0.5),rgba(255,215,0,0.3),transparent)]" />

        </section>
    );
}
