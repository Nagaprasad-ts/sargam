import { Head } from '@inertiajs/react';
import { CalendarDays, GraduationCap, Ticket, Trophy } from 'lucide-react';
import { motion, useMotionValue, useTransform, useScroll, useMotionValueEvent, animate } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import StatsStrip from '@/components/StatsStrip';
import Button from '@/components/ui/Button';

// Embers originate at the image center (~75vw, ~52vh) and spread across the full hero.
// tx range: -1100 to +300 (left edge reachable), ty: -500 to +300.
const EMBERS = Array.from({ length: 180 }, (_, i) => {
    const angle = (i / 36) * 2 * Math.PI + (i % 5) * 0.3;
    const baseR  = 300 + (i * 67) % 800; // 300–1100 px spread so embers reach the left edge
    // bias leftward: stretch the x component so more sparks travel toward the text
    const tx = Math.round(Math.cos(angle) * baseR * 1.4);
    const ty = Math.round(Math.sin(angle) * baseR * 0.7 - 60); // slightly upward bias
    return {
        id: i,
        size: ((i * 1.9) % 3) + 1.2,
        tx,
        ty,
        delay: parseFloat(((i * 0.25) % 6).toFixed(2)),
        duration: parseFloat((((i * 1.1) % 6) + 9).toFixed(2)),
        color: ['#FF8C00', '#FFD700', '#FF6B00', '#FFA726', '#FF4500', '#FFBF00'][i % 6],
    };
});

const TIMELINE = [
    { year: '2014', title: 'Superheroes',       desc: '159 colleges. One stage. The edition that announced Sargam to the nation.',                                            color: '#FFD700', img: null },
    { year: '2015', title: 'Voice Out',          desc: 'A platform for creative expression — students raised their voice against societal issues through art and music.',      color: '#FF8C00', img: null },
    { year: '2016', title: 'Military',           desc: 'A tribute to the soldiers who give up their today for our tomorrow — honouring the courage and sacrifice of our armed forces.', color: '#FFD700', img: null },
    { year: '2017', title: 'Extraterrestrial',   desc: 'Beyond the stars, beyond imagination — Sargam took flight into the cosmos with an otherworldly edition.',             color: '#FF8C00', img: null },
    { year: '2018', title: 'Krishna Leela',      desc: 'The magic of the flute. Inaugurated by Shri Vasudeva Keshavadasa, Vice President of ISKCON Bengaluru.',              color: '#FFD700', img: null },
    { year: '2019', title: 'Maha Tattva',        desc: 'The great elements. Padma Shri A.S. Kiran Kumar, former ISRO Chairman, graced the stage of this milestone edition.', color: '#FF8C00', img: null },
    { year: '2022', title: 'Rudra',              desc: 'The fierce energy of Lord Shiva. Sargam returned with fire after a long silence, destroying all barriers.',           color: '#FFD700', img: null },
    { year: '2023', title: 'Ramleela',           desc: 'The Ramayana came alive. Music, dance, and drama transported thousands into the captivating world of the epic.',      color: '#FF8C00', img: null },
    { year: '2024', title: 'Bharat',             desc: 'A journey across the heart and soul of India — celebrating the diversity and spirit of a billion stories.',           color: '#FFD700', img: null },
    { year: '2025', title: 'Operation Sindoor',  desc: 'Inspired by the valor and service of the Indian Army. Art became a salute to those who protect the nation.',          color: '#FF8C00', img: null },
    { year: '2026', title: 'Mahadevi',           desc: 'The supreme cosmic feminine. Ancient art forms, celestial music, and creative expression converge in her glory.',     color: '#FFD700', img: '/images/mahadevi-logo.png' },
];

const STATS = [
    { n: '11',   l: 'Editions',         icon: <CalendarDays strokeWidth={2} /> },
    { n: '159+', l: 'Colleges',         icon: <GraduationCap strokeWidth={2} /> },
    { n: '50+',  l: 'Events',           icon: <Ticket strokeWidth={2} /> },
    { n: '₹20L', l: 'Prize Pool 2026',  icon: <Trophy strokeWidth={2} /> },
];

function TimelineDot({ color, i, dotIndex }: { color: string; i: number; dotIndex: ReturnType<typeof useMotionValue<number>> }) {
    return (
        <motion.div
            className="w-[6px] h-[6px] rounded-full"
            style={{
                background: color,
                opacity: useTransform(dotIndex, [i - 0.5, i, i + 0.5], [0.2, 1, 0.2]),
                scale: useTransform(dotIndex, [i - 0.5, i, i + 0.5], [0.7, 1.4, 0.7]),
            }}
        />
    );
}

function HorizontalTimeline() {
    const lastIndex = TIMELINE.length - 1;
    const containerRef = useRef<HTMLDivElement>(null);
    const [index, setIndex] = useState(0);

    // Real, native page scroll drives progress through the section — this works
    // identically for mouse wheel, trackpad, touch, keyboard and scrollbar drag,
    // unlike a manual wheel-event hijack (which only intercepts 'wheel' and easily
    // desyncs from the browser's own scroll position). We just watch progress and
    // snap the displayed year to the nearest whole step, so the panel changes in
    // one clean jump per year travelled rather than dragging continuously.
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    useMotionValueEvent(scrollYProgress, 'change', (v) => {
        const next = Math.round(v * lastIndex);
        setIndex((prev) => (next === prev ? prev : next));
    });

    const x = useMotionValue('0vw');
    const dotIndex = useMotionValue(0);

    useEffect(() => {
        animate(x, `-${index * 100}vw`, { type: 'spring', damping: 28, stiffness: 220 });
        animate(dotIndex, index, { type: 'spring', damping: 28, stiffness: 220 });
    }, [index, x, dotIndex]);

    return (
        /* outer: tall spacer — one full viewport of real scroll per year */
        <div ref={containerRef} style={{ height: `${TIMELINE.length * 100}vh` }}>

            {/* sticky viewport that holds everything */}
            <div className="sticky top-0 h-screen overflow-hidden">

                {/* section label — top-left */}
                <div className="absolute top-10 left-8 md:left-20 z-10 flex items-center gap-4">
                    <span className="font-raleway text-xs uppercase text-[rgba(255,215,0,0.7)] [letter-spacing:0.3em]">
                        Through the Years
                    </span>
                    <div className="w-16 h-px bg-[rgba(255,215,0,0.2)]" />
                </div>

                {/* dot indicator — bottom-center */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
                    {TIMELINE.map((item, i) => (
                        <TimelineDot key={item.year} color={item.color} i={i} dotIndex={dotIndex} />
                    ))}
                </div>

                {/* horizontal track */}
                <motion.div
                    className="flex h-full"
                    style={{
                        width: `${TIMELINE.length * 100}vw`,
                        x,
                    }}
                >
                    {TIMELINE.map((item, i) => (
                        <div
                            key={item.year}
                            className="w-screen h-full shrink-0 relative"
                            style={{ '--accent': item.color } as React.CSSProperties}
                        >
                            {/* background glow for this year */}
                            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_55%_55%_at_50%_60%,color-mix(in_srgb,var(--accent)_9%,transparent)_0%,transparent_70%)]" />

                            {/* content — two-column: text left, image right */}
                            <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 items-center px-8 md:px-20 gap-8">

                                {/* ── Left: text ── */}
                                <div className="flex flex-col justify-center">

                                    {/* large ghost year */}
                                    <motion.p
                                        className="font-cinzel leading-none select-none text-[clamp(5rem,18vw,14rem)] text-[color:color-mix(in_srgb,var(--accent)_9%,transparent)] [line-height:1] mb-[-0.05em] [letter-spacing:-0.02em]"
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: false, amount: 0.5 }}
                                        transition={{ duration: 0.7, ease: 'easeOut' }}
                                    >
                                        {item.year}
                                    </motion.p>

                                    <div className="h-px w-24 mb-6 bg-[linear-gradient(to_right,var(--accent),transparent)]" />

                                    <motion.h2
                                        className="font-cinzel lowercase leading-none mb-5 text-[clamp(2rem,5.5vw,4.5rem)] text-[color:var(--accent)]"
                                        initial={{ opacity: 0, x: -30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: false, amount: 0.5 }}
                                        transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
                                    >
                                        {item.title}
                                    </motion.h2>

                                    <motion.p
                                        className="font-raleway text-base leading-relaxed max-w-md text-[rgba(255,248,231,0.5)]"
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: false, amount: 0.5 }}
                                        transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                                    >
                                        {item.desc}
                                    </motion.p>

                                    <motion.span
                                        className="font-raleway text-xs uppercase mt-8 self-start px-3 py-1 rounded-full [letter-spacing:0.2em] text-[color:var(--accent)] border-[color:color-mix(in_srgb,var(--accent)_25%,transparent)] border bg-[color:color-mix(in_srgb,var(--accent)_5%,transparent)]"
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: false, amount: 0.5 }}
                                        transition={{ duration: 0.5, delay: 0.3 }}
                                    >
                                        Edition {i + 1} of {TIMELINE.length}
                                    </motion.span>
                                </div>

                                {/* ── Right: theme logo / placeholder ── */}
                                <motion.div
                                    className="hidden md:flex items-center justify-center h-[60vh] relative"
                                    initial={{ opacity: 0, scale: 0.85, x: 40 }}
                                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                    viewport={{ once: false, amount: 0.5 }}
                                    transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
                                >
                                    {/* glow behind image */}
                                    <div className="absolute inset-0 rounded-full bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,color-mix(in_srgb,var(--accent)_13%,transparent)_0%,transparent_70%)]" />

                                    {item.img ? (
                                        <img
                                            src={item.img}
                                            alt={item.title}
                                            className="max-h-[55vh] max-w-full object-contain relative [filter:drop-shadow(0_0_40px_color-mix(in_srgb,var(--accent)_33%,transparent))]"
                                        />
                                    ) : (
                                        /* placeholder: mandala + title initial */
                                        <div className="relative flex items-center justify-center">
                                            <img
                                                src="/images/mandala.png"
                                                alt=""
                                                className="w-[clamp(220px,30vw,420px)] opacity-[0.08] [filter:drop-shadow(0_0_20px_var(--accent))]"
                                            />
                                            <span
                                                className="font-cinzel absolute lowercase text-[clamp(3rem,8vw,7rem)] text-[color:var(--accent)] opacity-35 [letter-spacing:0.05em]"
                                            >
                                                {item.title.charAt(0)}
                                            </span>
                                        </div>
                                    )}
                                </motion.div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}

export default function About() {
    return (
        <Layout>
            <Head title="About" />

            {/* ── Hero ─────────────────────────────────────────── */}
            <section className="relative flex flex-col justify-start md:justify-end md:min-h-screen overflow-hidden px-6 md:px-20 pb-20 pt-24 md:pt-32">

                {/* Radial warm glow */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(120,40,0,0.2)_0%,transparent_65%)]" />

                {/* Fire embers — absolute within hero only, behind the image z-layer */}
                <div className="pointer-events-none hidden md:block absolute inset-0 z-1">
                    {EMBERS.map((e) => (
                        <div
                            key={e.id}
                            className="ember"
                            style={{
                                width: e.size,
                                height: e.size,
                                left: '75%',
                                top: '52%',
                                background: e.color,
                                boxShadow: `0 0 ${e.size * 5}px ${e.color}`,
                                '--ed': `${e.duration}s`,
                                '--delay': `${e.delay}s`,
                                '--tx': `${e.tx}px`,
                                '--ty': `${e.ty}px`,
                            } as React.CSSProperties}
                        />
                    ))}
                </div>

                {/* Background image — right side, above embers */}
                <motion.div
                    className="absolute inset-y-0 right-0 hidden md:block pointer-events-none w-[52%] z-2"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
                >
                    <img
                        src="/images/background.png"
                        alt=""
                        className="h-full w-full object-contain object-right"
                    />
                </motion.div>

                {/* Content — bottom-aligned */}
                <div className="relative max-w-4xl mb-5 z-3">

                    <motion.p
                        className="font-raleway text-xs uppercase mb-6 text-[rgba(255,215,0,0.5)] [letter-spacing:0.35em]"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        New Horizon Educational Institution · Bengaluru
                    </motion.p>

                    <motion.h1
                        className="font-cinzel lowercase leading-none mb-8 text-[clamp(3rem,8vw,6.5rem)] text-[#FFF8E7]"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                    >
                        A Fest
                        <br />
                        <span className="bg-[linear-gradient(135deg,#FF8C00_0%,#FFD700_60%)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
                            Born of Fire
                        </span>
                    </motion.h1>

                    <motion.div
                        className="flex items-start gap-12 flex-wrap"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.7 }}
                    >
                        <p className="font-raleway text-base leading-relaxed max-w-lg text-[rgba(255,248,231,0.7)]">
                            Sargam is a national-level intercollegiate cultural fest that has, since 2014,
                            brought together hundreds of colleges, thousands of students, and one relentless
                            belief — that art is a force of nature.
                        </p>

                        <Button href="/events" variant="gold" className="shrink-0 self-start">
                            <span className="flex items-center gap-2">
                                <Ticket size={15} strokeWidth={2} />
                                View Events
                            </span>
                        </Button>
                    </motion.div>
                </div>

            </section>

            {/* ── Mega Event ───────────────────────────────────── */}
            <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-20">

                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_60%_at_50%_40%,rgba(255,140,0,0.12)_0%,transparent_65%)]" />

                <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center gap-6">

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

                    <motion.h2
                        className="font-cinzel lowercase leading-none text-[clamp(2.5rem,6vw,4.5rem)] bg-[linear-gradient(135deg,#FF8C00,#FFD700,#FF8C00)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]"
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
                    >
                        "Shakti"
                    </motion.h2>

                    <motion.p
                        className="font-raleway text-sm tracking-[0.15em] uppercase text-[rgba(255,248,231,0.55)]"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                    >
                        The Power of the Divine Feminine
                    </motion.p>

                    <motion.p
                        className="font-raleway text-lg leading-relaxed tracking-[0.02em] max-w-3xl text-[rgba(255,248,231,0.6)]"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.3 }}
                    >
                        As part of SARGAM 2026, themed "Mahadevi", we proudly present the Mega Event
                        "SHAKTI" – a spectacular Dance Cum Drama Performance that celebrates the eternal
                        power, courage, wisdom, and compassion of the Divine Feminine. Inspired by the
                        various manifestations of Mahadevi, this grand production portrays the journey
                        of Shakti as the supreme force that creates, nurtures, protects, and transforms
                        the universe. Mahadevi is revered as the embodiment of strength, knowledge,
                        prosperity, and righteousness, expressed through forms such as Durga, Lakshmi,
                        Saraswati, Kali, and Parvati. "SHAKTI" brings alive timeless stories of triumph
                        over evil, resilience in adversity, and the awakening of inner strength. Through
                        powerful choreography, dramatic storytelling, vibrant costumes, music, and
                        visual effects, participants will depict the many facets of feminine energy —
                        from the fierce warrior who destroys darkness to the nurturing mother who
                        inspires hope and harmony. The performance symbolizes the victory of good over
                        evil and the limitless potential that resides within every individual. This
                        Mega Event is not merely a performance; it is a tribute to the spirit of
                        womanhood and the universal energy that drives creation and transformation.
                        "SHAKTI" invites audiences to witness a mesmerizing celebration of empowerment,
                        unity, devotion, and cultural heritage, making it a fitting centerepiece for
                        SARGAM 2026 – Mahadevi.
                    </motion.p>

                    <motion.div
                        className="w-full max-w-2xl mt-4 rounded-sm p-6 flex flex-col gap-4 text-left bg-[rgba(255,248,231,0.02)] border border-gold/10"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
                    >
                        <span className="font-raleway text-[10px] uppercase font-semibold text-gold/75 tracking-[0.22em]">
                            Note
                        </span>
                        <p className="font-raleway text-sm text-[rgba(255,248,231,0.75)]">
                            The event will be hosted in two categories:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1 border-t border-gold/10 pt-3">
                                <span className="font-cinzel lowercase text-lg text-gold">Category 1</span>
                                <span className="font-raleway text-sm text-[rgba(255,248,231,0.65)]">New Horizon Colleges</span>
                                <span className="font-raleway text-sm text-[rgba(255,248,231,0.9)]">1st Place – ₹1,00,000</span>
                            </div>
                            <div className="flex flex-col gap-1 border-t border-gold/10 pt-3">
                                <span className="font-cinzel lowercase text-lg text-gold">Category 2</span>
                                <span className="font-raleway text-sm text-[rgba(255,248,231,0.65)]">All Other Colleges</span>
                                <span className="font-raleway text-sm text-[rgba(255,248,231,0.9)]">1st Place – ₹1,00,000 &middot; 2nd Place – ₹50,000</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── Stats strip ──────────────────────────────────── */}
            <StatsStrip stats={STATS} variant="grid" />

            {/* ── Manifesto ────────────────────────────────────── */}
            <section className="relative overflow-hidden py-32 px-6 md:px-20">

                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_50%_60%_at_20%_50%,rgba(80,25,0,0.12)_0%,transparent_60%)]" />

                <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-16">

                    {/* Pull quote */}
                    <motion.blockquote
                        className="font-cinzel lowercase leading-tight text-[clamp(2rem,5vw,3.8rem)] text-[#FFF8E7]"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        "Every edition, a new universe.{' '}
                        <span className="bg-[linear-gradient(135deg,#FF8C00,#FFD700)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">
                            Every performance, an act of devotion.
                        </span>"
                    </motion.blockquote>

                    {/* Body paragraphs */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 gap-10 font-raleway text-base leading-relaxed text-[rgba(255,248,231,0.7)]"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                    >
                        <p>
                            From its early days as a state-level celebration, Sargam grew into a national-level
                            stage that has hosted luminaries like{' '}
                            <span className="text-[rgba(255,248,231,0.8)]">Padma Shri A.S. Kiran Kumar</span>,
                            former Chairman of ISRO, and{' '}
                            <span className="text-[rgba(255,248,231,0.8)]">Shri Vasudeva Keshavadasa</span>,
                            VP of ISKCON — proof that what began as a student dream became something far larger.
                        </p>
                        <p>
                            Each year Sargam adopts a theme that is more than a backdrop — it is a lens through
                            which students reimagine art. From the mythology of <span className="text-[rgba(255,248,231,0.8)]">Rudra</span> to
                            the patriotism of <span className="text-[rgba(255,248,231,0.8)]">Operation Sindoor</span>,
                            the theme shapes every event, every costume, every note played on that stage.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ── Timeline — horizontal scroll-driven ──────────── */}
            <HorizontalTimeline />

        </Layout>
    );
}
