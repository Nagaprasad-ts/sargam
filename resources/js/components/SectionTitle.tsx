import type { CSSProperties } from 'react';
import { useReveal } from '@/hooks/useReveal';

interface SectionTitleProps {
    top?: string;
    main: string;
    accent: string;
    sub?: string;
    color?: string;
}

export default function SectionTitle({ top, main, accent, sub, color = '#FF8C00' }: SectionTitleProps) {
    const ref = useReveal();

    return (
        <div ref={ref} className="section-reveal mb-12 text-center" style={{ '--accent': color } as CSSProperties}>
            {top && (
                <p className="font-cinzel mb-2 text-[11px] lowercase tracking-[6px] text-[color:var(--accent)] opacity-75">
                    {top}
                </p>
            )}
            <h2 className="font-cinzel leading-none tracking-widest text-[#FFF8E7] text-[clamp(42px,8vw,80px)]">
                {main}{' '}
                <span className="text-[color:var(--accent)] [text-shadow:0_0_20px_var(--accent)]">{accent}</span>
            </h2>
            {sub && (
                <p className="mx-auto mt-3 max-w-[500px] text-base text-[#FFF8E7]/50">{sub}</p>
            )}
            <div className="mt-5 flex items-center justify-center gap-3">
                <div className="h-px max-w-[80px] flex-1 bg-[linear-gradient(to_left,var(--accent),transparent)]" />
                <div className="h-2 w-2 rounded-full bg-[color:var(--accent)] shadow-[0_0_12px_var(--accent)]" />
                <div className="h-px max-w-[80px] flex-1 bg-[linear-gradient(to_right,var(--accent),transparent)]" />
            </div>
        </div>
    );
}
