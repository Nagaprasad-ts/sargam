import { Link, usePage } from '@inertiajs/react';
import { Home, Info, Calendar, Mail, FileText, Menu, X, ChevronRight, Instagram, Facebook, Youtube, Linkedin, Twitter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React from 'react';
import { useState, useEffect } from 'react';

interface LayoutProps { children: React.ReactNode; }

const NAV_ITEMS = [
    { href: '/',         label: 'Home',     Icon: Home     },
    { href: '/about',    label: 'About',    Icon: Info     },
    { href: '/events',   label: 'Events',   Icon: Calendar },
    { href: '/contact',  label: 'Contact',  Icon: Mail     },
    { href: '/brochure', label: 'Brochure', Icon: FileText },
];

const PARTICLE_DATA = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    size: (i * 1.3 % 3) + 1,
    left: (i * 37 + 13) % 100,
    delay: parseFloat(((i * 0.7) % 8).toFixed(1)),
    duration: parseFloat((((i * 1.1) % 10) + 8).toFixed(1)),
    color: ['#FF8C00', '#FFD700', '#E91E8C', '#FFA726'][i % 4],
}));

function Particles() {
    return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            {PARTICLE_DATA.map((p) => (
                <div key={p.id} className="particle" style={{
                    width: p.size, height: p.size, left: `${p.left}%`, bottom: '-10px',
                    background: p.color, boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
                    animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s`,
                }} />
            ))}
        </div>
    );
}

/* ── Motion variants ─────────────────────────────────────────── */
const backdropVariants = {
    hidden:  { opacity: 0, backdropFilter: 'blur(0px)' },
    visible: { opacity: 1, backdropFilter: 'blur(4px)',
        transition: { duration: 0.25 } },
    exit:    { opacity: 0, backdropFilter: 'blur(0px)',
        transition: { duration: 0.2 } },
};

const sidebarVariants = {
    hidden:  (fromRight: boolean) => ({ x: fromRight ? '100%' : '-100%' }),
    visible: {
        x: 0,
        transition: { type: 'spring' as const, damping: 28, stiffness: 280 },
    },
    exit: (fromRight: boolean) => ({
        x: fromRight ? '100%' : '-100%',
        transition: { type: 'spring' as const, damping: 28, stiffness: 280 },
    }),
};

const listVariants = {
    hidden:  {},
    visible: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } },
};

const itemVariants = {
    hidden:  (fromRight: boolean) => ({ opacity: 0, x: fromRight ? 18 : -18 }),
    visible: { opacity: 1, x: 0,
        transition: { type: 'spring' as const, damping: 22, stiffness: 260 } },
};

const SOCIAL_LINKS = [
    { href: 'https://www.instagram.com/sargam_nhce', label: 'Instagram', Icon: Instagram },
    { href: 'https://www.facebook.com/sargamnhce',   label: 'Facebook',  Icon: Facebook  },
    { href: 'https://twitter.com/sargam_nhce',       label: 'X',         Icon: Twitter   },
    { href: 'https://www.youtube.com/@sargamnhce',   label: 'YouTube',   Icon: Youtube   },
    { href: 'https://www.linkedin.com/company/sargam-nhce', label: 'LinkedIn', Icon: Linkedin },
];

const NAV_LOGOS = [
    { src: '/images/nhc-white.png',   alt: 'New Horizon College',                cls: 'w-[78px] md:w-[148px] max-h-9 md:max-h-11' },
    { src: '/images/nhce-white.png',  alt: 'New Horizon College of Engineering', cls: 'w-[58px] md:w-[108px] max-h-9 md:max-h-11' },
    { src: '/images/nhpuc-white.png', alt: 'New Horizon Pre University',         cls: 'w-[78px] md:w-[158px] max-h-9 md:max-h-11' },
];

function NavBar() {
    const { url } = usePage();
    const [open, setOpen] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);
    const [logoIndex, setLogoIndex] = useState(0);
    const isActive = (href: string) => href === '/' ? url === '/' : url.startsWith(href);

    /* mobile logo loop */
    useEffect(() => {
        if (isDesktop) return;
        const id = setInterval(() => setLogoIndex(i => (i + 1) % NAV_LOGOS.length), 2500);
        return () => clearInterval(id);
    }, [isDesktop]);

    /* track viewport width to pick slide direction */
    useEffect(() => {
        const check = () => setIsDesktop(window.innerWidth >= 768);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);

    /* lock body scroll when sidebar is open */
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    /* close on route change — deferred to avoid synchronous setState in effect */
    useEffect(() => {
        const id = setTimeout(() => setOpen(false), 0);
        return () => clearTimeout(id);
    }, [url]);

    return (
        <>
            {/* ── Top Bar ─────────────────────────────────────── */}
            <nav
                className="fixed top-0 left-0 right-0 z-50"
                style={{
                    background: 'rgba(8,6,15,0.88)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderBottom: '1px solid rgba(255,215,0,0.12)',
                    boxShadow: '0 4px 30px rgba(0,0,0,0.5)',
                }}
            >
                <div className="mx-auto flex max-w-full items-center justify-between px-5 py-3">

                    {/* Logos */}
                    <Link href="/" className="flex items-center min-w-0" onClick={() => setOpen(false)}>

                        {/* ── Mobile: one logo at a time, slides in from left ── */}
                        <div className="md:hidden" style={{ width: 160, height: 44, position: 'relative', overflow: 'hidden' }}>
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={logoIndex}
                                    src={NAV_LOGOS[logoIndex].src}
                                    alt={NAV_LOGOS[logoIndex].alt}
                                    className="h-full w-auto max-w-[160px] object-contain absolute top-0 left-0"
                                    initial={{ opacity: 0, x: -28 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 28 }}
                                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                                />
                            </AnimatePresence>
                        </div>

                        {/* ── Desktop: all three with dividers ─────────── */}
                        <motion.div
                            className="hidden md:flex flex-row items-center gap-6"
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden:  {},
                                visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
                            }}
                        >
                            {NAV_LOGOS.map(({ src, alt, cls }, i) => (
                                <React.Fragment key={src}>
                                    {i > 0 && (
                                        <motion.div
                                            className="shrink-0 w-px self-stretch"
                                            style={{ background: 'rgba(255,215,0,0.18)' }}
                                            variants={{
                                                hidden:  { opacity: 0, scaleY: 0 },
                                                visible: { opacity: 1, scaleY: 1, transition: { duration: 0.35 } },
                                            }}
                                        />
                                    )}
                                    <motion.img
                                        src={src} alt={alt}
                                        className={`${cls} h-auto w-auto object-contain shrink-0`}
                                        variants={{
                                            hidden:  { opacity: 0, y: -10 },
                                            visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 220 } },
                                        }}
                                    />
                                </React.Fragment>
                            ))}
                        </motion.div>

                    </Link>

                    {/* Right side: Register CTA (desktop only) + Hamburger */}
                    <div className="flex items-center gap-3">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ type: 'spring', damping: 20, stiffness: 220, delay: 0.45 }}
                            className="hidden md:block"
                        >
                            <Link
                                href="/events"
                                className="btn-neon inline-flex items-center gap-2"
                                style={{ padding: '7px 18px', fontSize: 11 }}
                            >
                                Register Now →
                            </Link>
                        </motion.div>

                        {/* Hamburger */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ type: 'spring', damping: 20, stiffness: 220, delay: 0.58 }}
                        >
                        <motion.button
                            className="flex items-center justify-center w-10 h-10 rounded-lg"
                            style={{
                                color: '#FFF8E7',
                                border: '1px solid rgba(255,140,0,0.25)',
                            }}
                            animate={{ background: open ? 'rgba(255,140,0,0.15)' : 'rgba(0,0,0,0)' }}
                            transition={{ duration: 0.2 }}
                            onClick={() => setOpen(o => !o)}
                            aria-label="Toggle menu"
                        >
                            <motion.span
                                animate={{ rotate: open ? 90 : 0 }}
                                transition={{ type: 'spring', damping: 18, stiffness: 260 }}
                                style={{ display: 'flex' }}
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    {open
                                        ? <motion.span key="x"
                                            initial={{ opacity: 0, scale: 0.6 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.6 }}
                                            transition={{ duration: 0.15 }}>
                                            <X size={19} />
                                          </motion.span>
                                        : <motion.span key="menu"
                                            initial={{ opacity: 0, scale: 0.6 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.6 }}
                                            transition={{ duration: 0.15 }}>
                                            <Menu size={19} />
                                          </motion.span>
                                    }
                                </AnimatePresence>
                            </motion.span>
                        </motion.button>
                        </motion.div>
                    </div>
                </div>
            </nav>

            <AnimatePresence>
                {open && (
                    <>
                        {/* ── Backdrop ────────────────────────────────── */}
                        <motion.div
                            key="backdrop"
                            onClick={() => setOpen(false)}
                            className="fixed inset-0 z-55 cursor-pointer"
                            style={{ background: 'rgba(0,0,0,0.65)' }}
                            variants={backdropVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        />

                        {/* ── Sidebar ──────────────────────────────────── */}
                        {/*  Mobile  → slides from LEFT  (left-0)          */}
                        {/*  Desktop → slides from RIGHT (right-0)         */}
                        <motion.aside
                            key="sidebar"
                            className={[
                                'fixed top-0 bottom-0 z-60 flex flex-col',
                                'w-75 md:w-85',
                                isDesktop ? 'right-0' : 'left-0',
                            ].join(' ')}
                            style={{
                                background: 'rgba(8,6,15,0.97)',
                                borderRight: !isDesktop ? '1px solid rgba(255,215,0,0.1)' : 'none',
                                borderLeft:  isDesktop  ? '1px solid rgba(255,215,0,0.1)' : 'none',
                                boxShadow: '0 0 80px rgba(0,0,0,0.9)',
                            }}
                            custom={isDesktop}
                            variants={sidebarVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        >
                            {/* Sidebar header */}
                            <div className="flex items-center justify-between px-6 py-5"
                                style={{ borderBottom: '1px solid rgba(255,215,0,0.1)' }}>
                                <Link href="/" onClick={() => setOpen(false)} className="flex flex-col leading-none">
                                    <img src='/images/sargam-logo.png' alt='SARGAM 2025' className='w-48'/>
                                </Link>
                                <motion.button
                                    onClick={() => setOpen(false)}
                                    className="flex items-center justify-center w-9 h-9 rounded-lg"
                                    style={{
                                        color: '#FFF8E7',
                                        border: '1px solid rgba(255,140,0,0.2)',
                                        background: 'rgba(255,140,0,0.06)',
                                    }}
                                    whileHover={{ scale: 1.1, background: 'rgba(255,140,0,0.14)' }}
                                    whileTap={{ scale: 0.92 }}
                                    aria-label="Close menu"
                                >
                                    <X size={17} />
                                </motion.button>
                            </div>

                            {/* Ornamental accent line */}
                            <div className="mx-6 h-px"
                                style={{ background: 'linear-gradient(to right, #FF8C00, #FFD700, #E91E8C, transparent)' }} />

                            {/* Nav items */}
                            <nav className="flex-1 overflow-y-auto px-4 py-6">
                                <p className="font-bebas text-[8px] lowercase tracking-[5px] text-[#FFF8E7]/25 px-3 mb-3">
                                    Navigation
                                </p>
                                <motion.ul
                                    className="space-y-1"
                                    variants={listVariants}
                                    initial="hidden"
                                    animate="visible"
                                >
                                    {NAV_ITEMS.map(({ href, label, Icon }) => {
                                        const active = isActive(href);
                                        return (
                                            <motion.li key={href} custom={isDesktop} variants={itemVariants}>
                                                <Link
                                                    href={href}
                                                    onClick={() => setOpen(false)}
                                                    className="group flex items-center gap-4 px-4 py-3.5 rounded-xl transition-colors duration-200"
                                                    style={{
                                                        color: active ? '#FF8C00' : 'rgba(255,248,231,0.55)',
                                                        background: active ? 'rgba(255,140,0,0.1)' : 'transparent',
                                                        borderLeft: active ? '2px solid #FF8C00' : '2px solid transparent',
                                                    }}
                                                    onMouseEnter={e => {
                                                        if (active) return;
                                                        const el = e.currentTarget as HTMLAnchorElement;
                                                        el.style.color = 'rgba(255,248,231,0.85)';
                                                        el.style.background = 'rgba(255,255,255,0.04)';
                                                    }}
                                                    onMouseLeave={e => {
                                                        if (active) return;
                                                        const el = e.currentTarget as HTMLAnchorElement;
                                                        el.style.color = 'rgba(255,248,231,0.55)';
                                                        el.style.background = 'transparent';
                                                    }}
                                                >
                                                    <Icon size={17} strokeWidth={active ? 2.5 : 1.8} className="shrink-0" />
                                                    <span className="font-bebas text-[11px] lowercase tracking-widest flex-1">
                                                        {label}
                                                    </span>
                                                    {active
                                                        ? <span className="w-1.5 h-1.5 rounded-full shrink-0"
                                                            style={{ background: '#FF8C00', boxShadow: '0 0 6px #FF8C00' }} />
                                                        : <ChevronRight size={13} className="shrink-0 opacity-0 group-hover:opacity-30 transition-opacity" />
                                                    }
                                                </Link>
                                            </motion.li>
                                        );
                                    })}
                                </motion.ul>
                            </nav>

                            {/* Sidebar footer CTA */}
                            <motion.div
                                className="px-5 py-6"
                                style={{ borderTop: '1px solid rgba(255,215,0,0.08)' }}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.32, duration: 0.3 }}
                            >
                                <Link
                                    href="/events"
                                    onClick={() => setOpen(false)}
                                    className="btn-neon block text-center w-full"
                                    style={{ padding: '13px 20px', fontSize: 12, letterSpacing: 3 }}
                                >
                                    Register Now →
                                </Link>
                                <p className="font-bebas text-[7px] lowercase tracking-[3px] text-center text-[#FFF8E7]/25 mt-4">
                                    21 & 22 November 2026 · NHCE · Bengaluru
                                </p>
                            </motion.div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="relative min-h-screen" style={{ background: '#08060F', color: '#FFF8E7' }}>
            <Particles />
            <NavBar />
            <main className="relative z-10">{children}</main>

            {/* ── Footer ─────────────────────────────────────── */}
            <motion.footer
                className="relative z-10 border-t py-10 text-center overflow-hidden"
                style={{ borderColor: 'rgba(255,215,0,0.08)', background: 'rgba(255,140,0,0.02)' }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: 'spring', damping: 22, stiffness: 160 }}
            >
                {/* Ambient glow that blooms in */}
                <motion.div
                    className="absolute inset-0 pointer-events-none"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: 0.25, duration: 0.8 }}
                    style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 100%, rgba(255,140,0,0.06), transparent)' }}
                />

                {/* Divider — lines expand outward */}
                <motion.div
                    className="flex items-center justify-center gap-4 mb-6 relative z-10"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } }}
                >
                    <motion.div
                        className="h-px w-16"
                        style={{ background: 'linear-gradient(to left, #FF8C00, transparent)' }}
                        variants={{ hidden: { scaleX: 0, originX: 1 }, visible: { scaleX: 1, transition: { duration: 0.5 } } }}
                    />
                    <motion.span
                        style={{ color: '#FFD700', fontSize: 18 }}
                        variants={{ hidden: { opacity: 0, scale: 0.4, rotate: -90 }, visible: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring', damping: 14, stiffness: 200 } } }}
                    >
                        ✦
                    </motion.span>
                    <motion.div
                        className="h-px w-16"
                        style={{ background: 'linear-gradient(to right, #FF8C00, transparent)' }}
                        variants={{ hidden: { scaleX: 0, originX: 0 }, visible: { scaleX: 1, transition: { duration: 0.5 } } }}
                    />
                </motion.div>

                {/* Text lines — cascade up */}
                <motion.div
                    className="relative z-10"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}
                >
                    <motion.p
                        className="font-bebas mb-1 text-3xl tracking-[6px] text-[#FF8C00]"
                        style={{ textShadow: '0 0 15px rgba(255,140,0,0.5)' }}
                        variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 200 } } }}
                    >
                        SARGAM 2026
                    </motion.p>
                    <motion.p
                        className="font-bebas text-[9px] tracking-[4px] text-[#FFF8E7]/40 mb-3"
                        variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 200 } } }}
                    >
                        MAHADEVI EDITION
                    </motion.p>
                    <motion.p
                        className="font-rajdhani text-[13px] tracking-[2px] text-[#FFF8E7]/30"
                        variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 200 } } }}
                    >
                        NEW HORIZON COLLEGE OF ENGINEERING · BENGALURU
                    </motion.p>

                    {/* Social icons */}
                    <motion.div
                        className="flex items-center justify-center gap-3 mt-6"
                        variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 200 } } }}
                    >
                        {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                            <motion.a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="flex items-center justify-center w-9 h-9 rounded-full"
                                style={{
                                    border: '1px solid rgba(255,215,0,0.15)',
                                    color: 'rgba(255,215,0,0.4)',
                                    background: 'rgba(255,215,0,0.03)',
                                }}
                                whileHover={{
                                    borderColor: 'rgba(255,215,0,0.55)',
                                    color: '#FFD700',
                                    background: 'rgba(255,215,0,0.08)',
                                    scale: 1.12,
                                }}
                                whileTap={{ scale: 0.92 }}
                                transition={{ duration: 0.18 }}
                            >
                                <Icon size={15} strokeWidth={1.7} />
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Copyright */}
                    <motion.p
                        className="font-rajdhani text-[10px] tracking-[2px] mt-5"
                        style={{ color: 'rgba(255,248,231,0.18)' }}
                        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.5 } } }}
                    >
                        © 2026 Sargam · New Horizon College of Engineering · All rights reserved
                    </motion.p>
                </motion.div>
            </motion.footer>
        </div>
    );
}
