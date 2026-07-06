import { Head } from '@inertiajs/react';
import { motion } from 'motion/react';
import type { CSSProperties } from 'react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';

const TIERS = [
    {
        tier: 'Title Sponsor',
        accent: '#FFD700',
        sponsors: [
            { name: 'Your Brand Here', abbr: 'YB', desc: 'Become our title sponsor' },
        ],
    },
    {
        tier: 'Gold Sponsors',
        accent: '#FFD700',
        sponsors: [
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
        ],
    },
    {
        tier: 'Silver Sponsors',
        accent: '#FF8C00',
        sponsors: [
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
        ],
    },
    {
        tier: 'Associate Sponsors',
        accent: '#FF8C00',
        sponsors: [
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
            { name: 'Sponsor Name', abbr: 'SN', desc: '' },
        ],
    },
];

const PERKS = [
    { icon: '◈', title: 'National Reach', desc: '159+ colleges, 10,000+ students from across India' },
    { icon: '◈', title: 'Brand Visibility', desc: 'Logo placement on all event materials, banners, and digital media' },
    { icon: '◈', title: 'Stage Presence', desc: 'Brand mentions during all events and ceremonies' },
    { icon: '◈', title: 'Digital Exposure', desc: 'Featured across Instagram, YouTube, and social campaigns' },
];

/** Gradient text — shared className for the gold-to-orange heading accent. */
const GRADIENT_TEXT = 'bg-[linear-gradient(135deg,#FF8C00,#FFD700)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]';

export default function Sponsors() {
    return (
        <Layout>
            <Head title="Sponsors" />

            {/* ── Hero ─────────────────────────────────────────── */}
            <section className="relative overflow-hidden pt-32 pb-20 px-6 md:px-20">
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_55%_at_50%_30%,rgba(120,40,0,0.2)_0%,transparent_65%)]" />

                {/* Gold mandala — half off the left edge, top half visible behind the heading */}
                <div className="pointer-events-none absolute left-0 bottom-0 -translate-x-1/2 z-0 w-[clamp(380px,46vw,620px)]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.4, ease: 'easeOut' }}
                    >
                        <motion.img
                            src="/images/gold-mandala-3.png"
                            alt=""
                            className="w-full opacity-[0.14] drop-shadow-[0_0_30px_rgba(255,140,0,0.4)]"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
                        />
                    </motion.div>
                </div>

                <div className="relative z-10 max-w-6xl mx-auto">
                    <motion.div
                        className="flex flex-col gap-5"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-px bg-[rgba(255,215,0,0.45)]" />
                            <span className="font-raleway text-[10px] uppercase tracking-[0.35em] text-[rgba(255,215,0,0.5)]">
                                Sargam 2026 · Mahadevi Edition
                            </span>
                        </div>

                        <h1 className="font-cinzel lowercase leading-none text-[clamp(3.5rem,10vw,8rem)] text-[#FFF8E7]">
                            Our{' '}
                            <span className={`${GRADIENT_TEXT} drop-shadow-[0_0_30px_rgba(255,140,0,0.35)]`}>Sponsors</span>
                        </h1>

                        <p className="font-raleway text-base leading-relaxed max-w-xl text-[rgba(255,248,231,0.4)]">
                            Sargam 2026 is made possible by the generous support of our sponsors.
                            Join us in celebrating India's finest cultural talent.
                        </p>
                    </motion.div>
                </div>
            </section>

            <div className="h-px bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.25),rgba(255,140,0,0.4),rgba(255,215,0,0.25),transparent)]" />

            {/* ── Sponsor tiers ────────────────────────────────── */}
            <section className="py-20 px-6 md:px-20">
                <div className="max-w-6xl mx-auto flex flex-col gap-20">
                    {TIERS.map(({ tier, accent, sponsors }, ti) => (
                        <motion.div
                            key={tier}
                            className="flex flex-col gap-8"
                            style={{ '--accent': accent } as CSSProperties}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.6, delay: ti * 0.05 }}
                        >
                            {/* Tier header */}
                            <div className="flex items-center gap-4">
                                <div className="w-1 h-6 rounded-full shrink-0 bg-[color:var(--accent)] shadow-[0_0_10px_var(--accent)]" />
                                <h2 className="font-cinzel lowercase text-2xl leading-none text-[color:var(--accent)]">
                                    {tier}
                                </h2>
                                <div className="flex-1 h-px bg-[linear-gradient(to_right,color-mix(in_srgb,var(--accent)_30%,transparent),transparent)]" />
                            </div>

                            {/* Sponsor cards */}
                            <div className={`grid gap-4 ${
                                sponsors.length === 1
                                    ? 'grid-cols-1 max-w-sm'
                                    : sponsors.length <= 3
                                        ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
                                        : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
                            }`}>
                                {sponsors.map((sp, si) => (
                                    <motion.div
                                        key={si}
                                        className="flex flex-col items-center justify-center gap-3 px-6 py-8 rounded-sm bg-[rgba(255,248,231,0.02)] border border-[color:color-mix(in_srgb,var(--accent)_18%,transparent)] border-t-2 border-t-[color:color-mix(in_srgb,var(--accent)_60%,transparent)]"
                                        initial={{ opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: si * 0.06 }}
                                        whileHover={{ y: -4, transition: { duration: 0.2 } }}
                                    >
                                        {/* Logo placeholder */}
                                        <div className="w-16 h-16 rounded-sm flex items-center justify-center bg-[color:color-mix(in_srgb,var(--accent)_10%,transparent)] border border-[color:color-mix(in_srgb,var(--accent)_25%,transparent)]">
                                            <span className="font-cinzel text-xl leading-none text-[color:var(--accent)]">
                                                {sp.abbr}
                                            </span>
                                        </div>
                                        <span className="font-raleway text-sm text-center leading-snug text-[rgba(255,248,231,0.6)]">
                                            {sp.name}
                                        </span>
                                        {sp.desc && (
                                            <span className="font-raleway text-[10px] text-center tracking-[0.1em] text-[rgba(255,215,0,0.4)]">
                                                {sp.desc}
                                            </span>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <div className="h-px mx-6 md:mx-20 bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.15),rgba(255,140,0,0.25),rgba(255,215,0,0.15),transparent)]" />

            {/* ── Why sponsor ──────────────────────────────────── */}
            <section className="py-20 px-6 md:px-20">
                <div className="max-w-6xl mx-auto flex flex-col gap-12">

                    <motion.div
                        className="flex flex-col gap-3"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="font-raleway text-[10px] uppercase tracking-[0.35em] text-[rgba(255,215,0,0.5)]">
                            Partner with Us
                        </span>
                        <h2 className="font-cinzel lowercase leading-none text-[clamp(2rem,5vw,3.5rem)] text-[#FFF8E7]">
                            Why{' '}
                            <span className={GRADIENT_TEXT}>Sponsor Sargam?</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {PERKS.map(({ icon, title, desc }, i) => (
                            <motion.div
                                key={title}
                                className="flex items-start gap-5 px-6 py-6 rounded-sm bg-[rgba(255,248,231,0.02)] border border-[rgba(255,215,0,0.08)]"
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.08 }}
                            >
                                <span className="text-[#FFD700] text-[18px] leading-none mt-0.5">{icon}</span>
                                <div className="flex flex-col gap-1">
                                    <span className="font-cinzel lowercase text-lg leading-none text-[#FFF8E7]">
                                        {title}
                                    </span>
                                    <span className="font-raleway text-sm leading-relaxed text-[rgba(255,248,231,0.45)]">
                                        {desc}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ──────────────────────────────────────────── */}
            <section className="px-6 md:px-20 pb-24">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        className="flex flex-col md:flex-row items-center justify-between gap-8 px-8 py-10 rounded-sm bg-[linear-gradient(135deg,rgba(255,140,0,0.06),rgba(255,215,0,0.03))] border border-[rgba(255,215,0,0.12)]"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex flex-col gap-2 text-center md:text-left">
                            <h3 className="font-cinzel lowercase leading-none text-[clamp(1.5rem,3vw,2.2rem)] text-[#FFF8E7]">
                                Interested in Sponsoring?
                            </h3>
                            <p className="font-raleway text-sm text-[rgba(255,248,231,0.4)]">
                                Reach out to us and we'll share our sponsorship brochure.
                            </p>
                        </div>

                        <Button href="mailto:sargam@newhorizonindia.edu" external variant="gold" className="shrink-0">
                            Contact Us →
                        </Button>
                    </motion.div>
                </div>
            </section>
        </Layout>
    );
}
