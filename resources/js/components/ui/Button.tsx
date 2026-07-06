import { Link } from '@inertiajs/react';
import type { ReactNode, MouseEventHandler } from 'react';

type Variant = 'default' | 'gold' | 'purple' | 'cyan';
type Size = 'sm' | 'md' | 'lg' | 'none';

const VARIANT_CLASS: Record<Variant, string> = {
    default: 'btn-neon',
    gold:    'btn-neon btn-neon-gold',
    purple:  'btn-neon btn-neon-purple',
    cyan:    'btn-neon btn-neon-cyan',
};

const SIZE_CLASS: Record<Size, string> = {
    sm:   'px-4 py-2 text-[9px] tracking-[0.2em]',
    md:   'px-7 py-3 text-[10px] tracking-[0.22em]',
    lg:   'px-10 py-3.5 text-[11px] tracking-[0.25em]',
    /** Sizing fully controlled via `className` — avoids two same-specificity Tailwind
     *  utilities (e.g. a preset `py-3` vs a custom `py-4`) racing on cascade order. */
    none: '',
};

export interface ButtonProps {
    variant?: Variant;
    size?: Size;
    /** 'inline' = inline-flex with icon/arrow gap (default). 'block' = block, centered, full width. */
    display?: 'inline' | 'block';
    className?: string;
    children: ReactNode;

    /** Internal (Inertia-routed) href — renders as an Inertia <Link>. */
    href?: string;
    /** Render `href` as a plain <a> instead of an Inertia <Link> — use for file downloads, mailto:, or external URLs. */
    external?: boolean;
    /** Adds target="_blank" rel="noreferrer" — only applies when `external` is set. */
    newTab?: boolean;

    /** Only used when no `href` is given — renders a <button>. */
    type?: 'button' | 'submit';
    onClick?: MouseEventHandler;
    disabled?: boolean;
}

export default function Button({
    variant = 'default',
    size = 'md',
    display = 'inline',
    className = '',
    children,
    href,
    external = false,
    newTab = false,
    type = 'button',
    onClick,
    disabled,
}: ButtonProps) {
    const displayClass = display === 'block'
        ? 'block w-full text-center'
        : 'inline-flex items-center gap-2';

    const classes = `${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${displayClass} ${className}`.trim();

    if (href && external) {
        return (
            <a href={href} {...(newTab ? { target: '_blank', rel: 'noreferrer' } : {})} className={classes} onClick={onClick}>
                {children}
            </a>
        );
    }

    if (href) {
        return (
            <Link href={href} className={classes} onClick={onClick}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} className={classes} onClick={onClick} disabled={disabled}>
            {children}
        </button>
    );
}
