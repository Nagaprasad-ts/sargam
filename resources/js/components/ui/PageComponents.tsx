/* ═══════════════════════════════════════════════════════════════
   components/ui/PageComponents.tsx
   Shared presentational components for Sargam 2026 — Mahadevi theme
   ═══════════════════════════════════════════════════════════════ */

import { useRef, useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

/* ─── useReveal hook ─────────────────────────────────────────── */
export function useReveal(delay = 0) {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) setTimeout(() => el.classList.add('rv-in'), delay);
            },
            { threshold: 0.06 },
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, [delay]);
    return ref;
}

/* ─── SectionHeader ──────────────────────────────────────────── */
export function SectionHeader({
    eyebrow,
    eyebrowColor,
    title,
    accent,
    accentColor,
}: {
    eyebrow: string;
    eyebrowColor: string;
    title: string;
    accent: string;
    accentColor: string;
}) {
    return (
        <div className="mb-9" style={{ '--eyebrow-color': eyebrowColor, '--accent-color': accentColor } as CSSProperties}>
            <p className="font-cinzel text-[11px] tracking-[6px] uppercase mb-2 opacity-80 text-[color:var(--eyebrow-color)]">
                {eyebrow}
            </p>
            <h2 className="font-['Cinzel_Decorative',serif] text-[clamp(40px,6vw,64px)] tracking-[3px] leading-none text-[#FFF8E7]">
                {title}{' '}
                <span className="text-[color:var(--accent-color)] [text-shadow:0_0_22px_color-mix(in_srgb,var(--accent-color)_50%,transparent)]">
                    {accent}
                </span>
            </h2>
            <div className="mt-3.5 h-px max-w-[420px] bg-[linear-gradient(to_right,var(--accent-color),transparent)]" />
        </div>
    );
}

/* ─── NeonDivider (Divine Divider) ───────────────────────────── */
export function NeonDivider({ color }: { color: string }) {
    return (
        <div className="flex items-center gap-3 my-[18px] mx-auto max-w-[220px]" style={{ '--color': color } as CSSProperties}>
            <div className="flex-1 h-px bg-[linear-gradient(to_left,var(--color),transparent)]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[color:var(--color)] shadow-[0_0_14px_var(--color)]" />
            <div className="flex-1 h-px bg-[linear-gradient(to_right,var(--color),transparent)]" />
        </div>
    );
}

/* ─── MetaItem ───────────────────────────────────────────────── */
export function MetaItem({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
    return (
        <span className="inline-flex items-center gap-1.5 font-raleway font-medium text-sm text-[rgba(255,248,231,0.7)]">
            {icon}
            {children}
        </span>
    );
}

/* ─── NeonInput (Sacred Input) ───────────────────────────────── */
export function NeonInput({
    type = 'text',
    placeholder,
    value,
    onChange,
    rows,
}: {
    type?: string;
    placeholder: string;
    value: string;
    onChange: (v: string) => void;
    rows?: number;
}) {
    const [focused, setFocused] = useState(false);

    const baseClass = `w-full px-[18px] py-3.5 rounded-[10px] text-base font-raleway font-medium bg-[rgba(255,248,231,0.03)] text-[#FFF8E7] outline-none transition-[border-color,box-shadow] duration-200 border ${
        focused
            ? 'border-[#E91E8C] shadow-[0_0_14px_rgba(233,30,140,0.25)]'
            : 'border-[rgba(233,30,140,0.25)] shadow-none'
    } ${rows ? 'resize-y' : 'resize-none'}`;

    if (rows) {
        return (
            <textarea
                placeholder={placeholder}
                rows={rows}
                value={value}
                onChange={e => onChange(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                className={baseClass}
            />
        );
    }
    return (
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={e => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={baseClass}
        />
    );
}

/* ─── InfoCard ───────────────────────────────────────────────── */
export function InfoCard({
    icon,
    label,
    value,
}: {
    icon: string;
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-start rounded-xl p-5 gap-4 border border-[rgba(255,140,0,0.2)] bg-[rgba(255,140,0,0.05)]">
            <span className="text-2xl mt-0.5">{icon}</span>
            <div>
                <p className="font-cinzel text-xs font-semibold mb-2 uppercase tracking-[3px] text-[#FF8C00]">
                    {label}
                </p>
                <p className="font-raleway text-[15px] font-medium leading-relaxed text-[rgba(255,248,231,0.8)]">
                    {value}
                </p>
            </div>
        </div>
    );
}

/* ─── TeamMemberCard ─────────────────────────────────────────── */
export function TeamMemberCard({ name, phone }: { name: string; phone: string }) {
    return (
        <div className="rounded-xl px-[18px] py-4 cursor-default transition-colors duration-200 bg-[rgba(255,215,0,0.04)] border border-[rgba(255,215,0,0.15)] hover:bg-[rgba(255,215,0,0.09)] hover:border-[rgba(255,215,0,0.4)]">
            <p className="font-raleway font-bold text-base mb-1 text-[#FFF8E7]">
                {name}
            </p>
            <p className="font-raleway font-medium text-sm text-[rgba(255,215,0,0.85)]">
                {phone}
            </p>
        </div>
    );
}

/* ─── CoordinatorCard ────────────────────────────────────────── */
export function CoordinatorCard({
    event,
    coords,
    color,
}: {
    event: string;
    coords: string[];
    color: string;
}) {
    return (
        <div
            className="rounded-2xl px-[22px] py-5 transition-[transform,box-shadow] duration-200 bg-[color:color-mix(in_srgb,var(--color)_3%,transparent)] border border-[color:color-mix(in_srgb,var(--color)_16%,transparent)] hover:-translate-y-[3px] hover:shadow-[0_6px_28px_color-mix(in_srgb,var(--color)_16%,transparent)]"
            style={{ '--color': color } as CSSProperties}
        >
            <p className="font-['Cinzel_Decorative',serif] text-[15px] tracking-[1px] mb-3 text-[color:var(--color)] [text-shadow:0_0_10px_color-mix(in_srgb,var(--color)_44%,transparent)]">
                {event}
            </p>
            <div className="flex flex-col gap-1.5">
                {coords.map((c, i) => (
                    <p
                        key={i}
                        className="flex items-center gap-1.5 font-raleway font-medium text-sm text-[rgba(255,248,231,0.75)]"
                    >
                        <span className="text-[13px]">📞</span>
                        {c}
                    </p>
                ))}
            </div>
        </div>
    );
}

/* ─── PhoneContact ───────────────────────────────────────────── */
export function PhoneContact({ name, phone }: { name: string; phone: string }) {
    return (
        <p className="flex items-center gap-2 font-raleway font-medium text-[15px] text-[rgba(255,248,231,0.7)]">
            <span>📞</span>
            <span className="text-[rgba(255,248,231,0.9)]">{name}:</span>
            <span className="text-[rgba(255,215,0,0.85)]">{phone}</span>
        </p>
    );
}
