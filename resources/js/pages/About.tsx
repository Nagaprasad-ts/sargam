import { Head, Link } from '@inertiajs/react';
import { motion } from 'motion/react';
import Layout from '@/components/Layout';

const TIMELINE = [
    { year: '2014', title: 'Superheroes',        desc: '159 colleges. One stage. The edition that announced Sargam to the nation.',                                                              color: '#FFA726' },
    { year: '2018', title: 'Krishna Leela',       desc: 'The magic of the flute. Inaugurated by Shri Vasudeva Keshavadasa, VP of ISKCON.',                                                       color: '#FFD700' },
    { year: '2019', title: 'A Grand Stage',       desc: 'Padma Shri A.S. Kiran Kumar, former ISRO Chairman, graced the stage — a milestone edition.',                                             color: '#FF8C00' },
    { year: '2022', title: 'Rudra',               desc: 'The fierce energy of Lord Shiva. Sargam returned with fire after a long silence.',                                                       color: '#E91E8C' },
    { year: '2023', title: 'Ramleela',            desc: 'The Ramayana came alive. Music, dance, and drama wove an epic into one unforgettable night.',                                            color: '#FFD700' },
    { year: '2024', title: 'Bharat',              desc: 'A journey across the heart and soul of India — celebrating the diversity of a billion stories.',                                         color: '#FF8C00' },
    { year: '2025', title: 'Operation Sindoor',   desc: 'A tribute to the Indian Army\'s valor and sacrifice. Art became a salute.',                                                              color: '#FFA726' },
    { year: '2026', title: 'Mahadevi',            desc: 'The supreme cosmic feminine. Ancient art forms, celestial music, and creative expression converge.',                                     color: '#FF8C00' },
];

const STATS = [
    { n: '10+',  l: 'Editions'        },
    { n: '159+', l: 'Colleges'        },
    { n: '50+',  l: 'Events'          },
    { n: '₹20L', l: 'Prize Pool 2026' },
];

export default function About() {
    return (
        <Layout>
            <Head title="About" />

            {/* ── Hero ─────────────────────────────────────────── */}
            <section className="relative flex flex-col justify-start md:justify-end md:min-h-screen overflow-hidden px-6 md:px-20 pb-20 pt-24 md:pt-32">

                {/* Giant background year */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                    <motion.span
                        className="font-bebas lowercase"
                        style={{ fontSize: 'clamp(18rem, 40vw, 36rem)', color: 'rgba(255,140,0,0.04)', lineHeight: 1 }}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.6, ease: 'easeOut' }}
                    >
                        2026
                    </motion.span>
                </div>

                {/* Radial warm glow */}
                <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(120,40,0,0.2) 0%, transparent 65%)' }} />

                {/* Content — bottom-aligned */}
                <div className="relative z-10 max-w-4xl">

                    <motion.p
                        className="font-raleway text-xs uppercase mb-6"
                        style={{ color: 'rgba(255,215,0,0.5)', letterSpacing: '0.35em' }}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        New Horizon Educational Institution · Bengaluru
                    </motion.p>

                    <motion.h1
                        className="font-bebas lowercase leading-none mb-8"
                        style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)', color: '#FFF8E7' }}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                    >
                        A Fest
                        <br />
                        <span style={{
                            background: 'linear-gradient(135deg, #FF8C00 0%, #FFD700 60%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>
                            Born of Fire
                        </span>
                    </motion.h1>

                    <motion.div
                        className="flex items-start gap-12 flex-wrap"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.7 }}
                    >
                        <p className="font-raleway text-base leading-relaxed max-w-lg"
                            style={{ color: 'rgba(255,248,231,0.45)' }}>
                            Sargam is a national-level intercollegiate cultural fest that has, since 2014,
                            brought together hundreds of colleges, thousands of students, and one relentless
                            belief — that art is a force of nature.
                        </p>

                        <Link href="/events"
                            className="btn-neon btn-neon-gold shrink-0 self-start"
                            style={{ padding: '12px 32px', fontSize: 10, letterSpacing: '0.22em' }}>
                            View Events →
                        </Link>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    className="absolute bottom-8 right-8 flex flex-col items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4 }}
                >
                    <div className="h-12 w-px" style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,215,0,0.4))' }} />
                    <span className="font-raleway text-[9px] uppercase" style={{ color: 'rgba(255,215,0,0.35)', letterSpacing: '0.2em' }}>Scroll</span>
                </motion.div>
            </section>

            {/* ── Stats strip ──────────────────────────────────── */}
            <div className="relative overflow-hidden">
                <div className="h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.3), rgba(255,140,0,0.4), rgba(255,215,0,0.3), transparent)' }} />
                <div className="grid grid-cols-2 md:grid-cols-4" style={{ background: 'rgba(255,140,0,0.03)' }}>
                    {STATS.map(({ n, l }, i) => (
                        <motion.div
                            key={l}
                            className="flex flex-col items-center justify-center py-10 gap-1"
                            style={{
                                borderRight: i % 2 === 0 ? '1px solid rgba(255,255,255,0.06)' : undefined,
                                borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.06)' : undefined,
                            }}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <span className="font-bebas lowercase leading-none"
                                style={{
                                    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                                    background: 'linear-gradient(135deg, #FF8C00, #FFD700)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}>{n}</span>
                            <span className="font-raleway text-[9px] uppercase text-center"
                                style={{ color: 'rgba(255,215,0,0.4)', letterSpacing: '0.2em' }}>{l}</span>
                        </motion.div>
                    ))}
                </div>
                <div className="h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.3), rgba(255,140,0,0.4), rgba(255,215,0,0.3), transparent)' }} />
            </div>

            {/* ── Manifesto ────────────────────────────────────── */}
            <section className="relative overflow-hidden py-32 px-6 md:px-20">

                <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse 50% 60% at 20% 50%, rgba(80,25,0,0.12) 0%, transparent 60%)' }} />

                <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-16">

                    {/* Pull quote */}
                    <motion.blockquote
                        className="font-bebas lowercase leading-tight"
                        style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)', color: '#FFF8E7' }}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        "Every edition, a new universe.{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #FF8C00, #FFD700)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>
                            Every performance, an act of devotion.
                        </span>"
                    </motion.blockquote>

                    {/* Body paragraphs */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 gap-10 font-raleway text-base leading-relaxed"
                        style={{ color: 'rgba(255,248,231,0.45)' }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                    >
                        <p>
                            From its early days as a state-level celebration, Sargam grew into a national-level
                            stage that has hosted luminaries like{' '}
                            <span style={{ color: 'rgba(255,248,231,0.8)' }}>Padma Shri A.S. Kiran Kumar</span>,
                            former Chairman of ISRO, and{' '}
                            <span style={{ color: 'rgba(255,248,231,0.8)' }}>Shri Vasudeva Keshavadasa</span>,
                            VP of ISKCON — proof that what began as a student dream became something far larger.
                        </p>
                        <p>
                            Each year Sargam adopts a theme that is more than a backdrop — it is a lens through
                            which students reimagine art. From the mythology of <span style={{ color: 'rgba(255,248,231,0.8)' }}>Rudra</span> to
                            the patriotism of <span style={{ color: 'rgba(255,248,231,0.8)' }}>Operation Sindoor</span>,
                            the theme shapes every event, every costume, every note played on that stage.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ── Timeline ─────────────────────────────────────── */}
            <section className="relative overflow-hidden py-24 px-6 md:px-20">

                <div className="h-px mb-24"
                    style={{ background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.2), rgba(255,140,0,0.3), rgba(255,215,0,0.2), transparent)' }} />

                <div className="relative z-10 max-w-6xl mx-auto">

                    {/* Section label */}
                    <motion.div
                        className="flex items-center gap-4 mb-16"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="font-raleway text-xs uppercase"
                            style={{ color: 'rgba(255,215,0,0.45)', letterSpacing: '0.3em' }}>Through the Years</span>
                        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, rgba(255,215,0,0.2), transparent)' }} />
                    </motion.div>

                    {/* Timeline rows */}
                    <div className="flex flex-col">
                        {TIMELINE.map((item, i) => (
                            <motion.div
                                key={item.year}
                                className="group relative grid grid-cols-[6rem_1px_1fr] md:grid-cols-[10rem_1px_1fr] gap-x-8 md:gap-x-12 py-8"
                                style={{ borderBottom: i < TIMELINE.length - 1 ? '1px solid rgba(255,215,0,0.06)' : 'none' }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.55, delay: i * 0.06 }}
                            >
                                {/* Year */}
                                <div className="flex items-start pt-1">
                                    <span className="font-bebas lowercase leading-none transition-all duration-300"
                                        style={{
                                            fontSize: 'clamp(2rem, 4vw, 3rem)',
                                            color: item.year === '2026' ? item.color : 'rgba(255,248,231,0.15)',
                                        }}>
                                        {item.year}
                                    </span>
                                </div>

                                {/* Vertical rule + dot */}
                                <div className="relative flex justify-center">
                                    <div className="w-px h-full" style={{ background: 'rgba(255,215,0,0.1)' }} />
                                    <div className="absolute top-3 w-1.5 h-1.5 rounded-full -translate-x-1/2 left-1/2 transition-all duration-300 group-hover:scale-150"
                                        style={{ background: item.color, boxShadow: `0 0 8px ${item.color}` }} />
                                </div>

                                {/* Content */}
                                <div className="flex flex-col gap-1.5 pt-1 pb-2">
                                    <h3 className="font-bebas lowercase text-2xl leading-none transition-colors duration-300"
                                        style={{ color: item.year === '2026' ? item.color : '#FFF8E7' }}>
                                        {item.title}
                                    </h3>
                                    <p className="font-raleway text-sm leading-relaxed"
                                        style={{ color: 'rgba(255,248,231,0.38)' }}>
                                        {item.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

        </Layout>
    );
}
