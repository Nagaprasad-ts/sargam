/* eslint-disable @typescript-eslint/no-unused-vars */
import { Link, Head } from '@inertiajs/react';
import { motion } from 'motion/react';
import { useRef, useEffect, useState, useMemo } from 'react';
import type { CSSProperties } from 'react';
// useRef/useEffect kept for CustomSelect click-outside handler
import Layout from '@/components/Layout';
import type { Event, Category } from '@/constants';
import { CATEGORY_COLORS, DEFAULT_COLOR, TYPE_LABELS, formatTime, formatPrice } from '@/constants';

/* ─── Reveal ─────────────────────────────────────────────────── */
function useReveal(delay = 0) {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) setTimeout(() => el.classList.add('rv-in'), delay); },
            { threshold: 0.05 },
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, [delay]);
    return ref;
}

/* ─── Helpers ────────────────────────────────────────────────── */
const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS_FULL    = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

function parseDateParts(iso: string) {
    // take only the date portion (first 10 chars) to avoid timezone shifts
    const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
    const jsDate = new Date(y, m - 1, d);
    return {
        day:     d,
        month:   MONTHS_SHORT[m - 1],
        year:    y,
        weekday: DAYS_FULL[jsDate.getDay()],
    };
}

function formatDateCard(iso: string) {
    const { day, month, year } = parseDateParts(iso);
    return `${day} ${month} ${year}`;
}

/* ─── Icons ──────────────────────────────────────────────────── */
const IconSearch = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
    </svg>
);
const IconX = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6 6 18M6 6l12 12" />
    </svg>
);
const IconChevron = ({ open }: { open: boolean }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : 'rotate-0'}`}>
        <path d="m6 9 6 6 6-6" />
    </svg>
);
const IconClock = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
    </svg>
);
const IconPin = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
);
const IconFilter = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
);

/* ─── Star rating ────────────────────────────────────────────── */
function StarRating({ count }: { count: number }) {
    return (
        <span className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="10" height="10" viewBox="0 0 24 24"
                    fill={i < count ? '#FFD700' : 'none'} stroke="#FFD700"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    opacity={i < count ? 1 : 0.18}>
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
            ))}
        </span>
    );
}

/* ─── Custom dropdown ────────────────────────────────────────── */
interface Opt { value: string; label: string }
function CustomSelect({ value, onChange, options, placeholder }: {
    value: string; onChange: (v: string) => void; options: Opt[]; placeholder: string;
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
        document.addEventListener('mousedown', h);
        return () => document.removeEventListener('mousedown', h);
    }, []);
    const sel = options.find(o => o.value === value);
    return (
        <div ref={ref} className="relative min-w-[160px]">
            <button type="button" onClick={() => setOpen(o => !o)}
                className={`font-raleway flex w-full items-center justify-between gap-2 rounded-lg px-4 py-2.5 text-sm outline-none transition-all ${
                    open
                        ? 'bg-[rgba(255,140,0,0.07)] border border-[rgba(255,140,0,0.45)]'
                        : 'bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.10)]'
                } ${value ? 'text-[#FFF8E7]' : 'text-[rgba(255,248,231,0.63)]'}`}>
                <span className="truncate">{sel ? sel.label : placeholder}</span>
                <IconChevron open={open} />
            </button>
            {open && (
                <div className="absolute left-0 top-[calc(100%+6px)] z-[100] w-full overflow-hidden rounded-xl bg-[rgba(10,7,18,0.98)] border border-[rgba(255,255,255,0.09)] shadow-[0_20px_60px_rgba(0,0,0,0.7)] backdrop-blur-[24px]">
                    <button type="button" onClick={() => { onChange(''); setOpen(false); }}
                        className={`font-raleway flex w-full items-center px-4 py-2.5 text-sm transition-colors hover:bg-white/5 border-b border-[rgba(255,255,255,0.06)] ${
                            !value ? 'text-[#FF8C00]' : 'text-[rgba(255,248,231,0.65)]'
                        }`}>
                        {placeholder}
                    </button>
                    {options.map(opt => (
                        <button key={opt.value} type="button" onClick={() => { onChange(opt.value); setOpen(false); }}
                            className={`font-raleway flex w-full items-center gap-2 px-4 py-2.5 text-sm transition-colors hover:bg-white/5 ${
                                value === opt.value ? 'text-[#FF8C00]' : 'text-[rgba(255,248,231,0.72)]'
                            }`}>
                            {value === opt.value && <svg width="6" height="6" viewBox="0 0 6 6" fill="#FF8C00"><circle cx="3" cy="3" r="3"/></svg>}
                            {opt.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

/* ─── Event Card ─────────────────────────────────────────────── */
function EventCard({ event, index }: { event: Event; index: number }) {
    const color = CATEGORY_COLORS[event.category?.name] ?? DEFAULT_COLOR;
    return (
        <motion.div
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] transition-all duration-300 bg-[rgba(255,248,231,0.015)] cursor-pointer"
            style={{ '--accent': color } as CSSProperties}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: (index % 6) * 0.07, ease: 'easeOut' }}
            whileHover={{ y: -5, borderColor: color + '68', boxShadow: `0 18px 50px ${color}20` }}>
            <Link href={`/events/${event.slug}`}>
                {/* Image */}
                <div className="relative h-44 shrink-0 overflow-hidden bg-[rgba(0,0,0,0.6)]">
                    {event.banner_image_events_page ? (
                        <img src={`/storage/${event.banner_image_events_page}`} alt={event.name}
                            className="h-full w-full object-cover brightness-75 transition-transform duration-700 group-hover:scale-[1.06]" />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,color-mix(in_srgb,var(--accent)_18%,transparent)_0%,rgba(0,0,0,0.8)_100%)]">
                            <span className="text-6xl opacity-[0.10]">🪔</span>
                        </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-12 bg-[linear-gradient(to_top,rgba(8,6,15,0.9),transparent)]" />
                    {/* Type */}
                    <span className="font-cinzel absolute top-3 left-3 rounded-md px-2.5 py-1 text-[9px] tracking-widest lowercase backdrop-blur-md bg-[rgba(0,0,0,0.65)] border border-[color:color-mix(in_srgb,var(--accent)_50%,transparent)] text-[color:var(--accent)]">
                        {TYPE_LABELS[event.type] ?? event.type}
                    </span>
                    {/* Category */}
                    <span className="font-raleway absolute top-3 right-3 rounded-md px-2.5 py-1 text-[9px] tracking-wider backdrop-blur-md bg-[rgba(0,0,0,0.65)] border border-[rgba(255,215,0,0.18)] text-[rgba(255,215,0,0.72)]">
                        {event.category?.name}
                    </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col px-5 pt-4 pb-5">
                    <div className="mb-2.5 flex items-center justify-between">
                        <StarRating count={event.difficulty ?? 1} />
                        {event.first_price && parseFloat(event.first_price) > 0 && (
                            <span className="font-raleway text-[10px] text-[#FFD700] opacity-75">
                                🏆 {formatPrice(event.first_price)}
                            </span>
                        )}
                    </div>
                    <h3 className="font-cinzel mb-3 text-[19px] leading-snug tracking-wide text-[#FFF8E7]">{event.name}</h3>
                    <div className="font-raleway mb-4 flex flex-col gap-1.5 text-[11px] text-[rgba(255,248,231,0.67)]">
                        <span className="flex items-center gap-1.5"><IconClock />{formatTime(event.start_time)}</span>
                        <span className="flex items-center gap-1.5 truncate"><IconPin />{event.venue}</span>
                    </div>
                    <div className="mt-auto flex items-center justify-between border-t border-[rgba(255,255,255,0.07)] pt-4">
                        <div>
                            <p className="font-raleway mb-0.5 text-[9px] tracking-[2px] uppercase text-[rgba(255,248,231,0.53)]">Entry Fee</p>
                            <p className="font-cinzel text-[21px] leading-none tracking-wide text-[color:var(--accent)]">{formatPrice(event.price)}</p>
                        </div>
                        <div className="font-cinzel rounded-lg px-4 py-2.5 text-[10px] tracking-widest lowercase transition-all duration-200 group-hover:-translate-y-0.5 border border-[color:color-mix(in_srgb,var(--accent)_56%,transparent)] text-[color:var(--accent)] bg-[color:color-mix(in_srgb,var(--accent)_9%,transparent)]">
                            Register →
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}

/* ─── Day Section Header ─────────────────────────────────────── */
function DaySection({ dayKey, dayNum, events }: { dayKey: string; dayNum: number; events: Event[] }) {
    const { day, month, year, weekday } = parseDateParts(dayKey);

    if (events.length === 0) return null;

    return (
        <section className="mb-16">
            {/* Day header */}
            <motion.div
                className="mb-8 flex items-center gap-6"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                {/* Day number block */}
                <div className="shrink-0 text-center w-[72px]">
                    <div className="font-cinzel text-[11px] tracking-[4px] lowercase mb-0.5 text-[rgba(255,140,0,0.55)]">day</div>
                    <div className="font-cinzel text-[56px] leading-[1] text-[#FF8C00] [text-shadow:0_0_40px_rgba(255,140,0,0.5)]">
                        {String(dayNum).padStart(2, '0')}
                    </div>
                </div>

                {/* Divider */}
                <div className="shrink-0 w-px self-stretch bg-[linear-gradient(to_bottom,transparent,rgba(255,140,0,0.4),transparent)]" />

                {/* Date info */}
                <div className="flex-1">
                    <p className="font-cinzel tracking-widest text-[#FFF8E7] text-[clamp(18px,3vw,28px)]">
                        {weekday}
                    </p>
                    <p className="font-raleway mt-0.5 text-[13px] tracking-[2px] text-[rgba(255,248,231,0.65)]">
                        {day} {month} {year}
                    </p>
                </div>

                {/* Event count pill */}
                <div className="shrink-0 rounded-full px-4 py-1.5 font-raleway text-[11px] tracking-wider bg-[rgba(255,140,0,0.08)] border border-[rgba(255,140,0,0.22)] text-[rgba(255,140,0,0.75)]">
                    {events.length} event{events.length !== 1 ? 's' : ''}
                </div>
            </motion.div>

            {/* Full-width rule */}
            <div className="mb-8 h-px w-full bg-[linear-gradient(to_right,rgba(255,140,0,0.35),rgba(255,140,0,0.06)_60%,transparent)]" />

            {/* Cards grid */}
            <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(290px,1fr))]">
                {events.map((ev, i) => <EventCard key={ev.id} event={ev} index={i} />)}
            </div>
        </section>
    );
}

/* ─── Page ───────────────────────────────────────────────────── */
const DAY_KEYS = ['2026-10-30', '2026-10-31'] as const;
const DAY_LABELS: Record<string, string> = { '2026-10-30': 'Day 1', '2026-10-31': 'Day 2' };

export default function Index({ events, categories }: { events: Event[]; categories: Category[] }) {
    const [search,      setSearch]      = useState('');
    const [selCategory, setSelCategory] = useState('');
    const [selType,     setSelType]     = useState('');
    const [selDay,      setSelDay]      = useState('');
    const [filtersOpen, setFiltersOpen] = useState(false);

    const categoryOptions: Opt[] = categories.map(c => ({ value: c.name, label: c.name }));
    const typeOptions: Opt[]     = [
        { value: 'individual', label: 'Solo / Individual' },
        { value: 'duo',        label: 'Duo' },
        { value: 'group',      label: 'Group' },
    ];

    const filtered = useMemo(() => events.filter(ev => {
        const q = search.toLowerCase();
        return (
            (!search      || ev.name.toLowerCase().includes(q)) &&
            (!selCategory || ev.category?.name === selCategory) &&
            (!selType     || ev.type === selType) &&
            (!selDay      || ev.event_start_date.startsWith(selDay))
        );
    }), [events, search, selCategory, selType, selDay]);

    const byDay = useMemo(() => {
        const map: Record<string, Event[]> = {};
        for (const key of DAY_KEYS) map[key] = [];
        for (const ev of filtered) {
            const dk = ev.event_start_date.slice(0, 10);
            if (!map[dk]) map[dk] = [];
            map[dk].push(ev);
        }
        return map;
    }, [filtered]);

    const activeDays = DAY_KEYS.filter(k => byDay[k]?.length > 0);
    const hasFilters = !!(search || selCategory || selType || selDay);
    const activeDropdownFilters = [selCategory, selType].filter(Boolean).length;
    function clearFilters() { setSearch(''); setSelCategory(''); setSelType(''); setSelDay(''); }

    const chips: { label: string; clear: () => void }[] = [
        ...(search      ? [{ label: `"${search}"`,                  clear: () => setSearch('') }]      : []),
        ...(selCategory ? [{ label: selCategory,                    clear: () => setSelCategory('') }] : []),
        ...(selType     ? [{ label: TYPE_LABELS[selType] ?? selType, clear: () => setSelType('') }]    : []),
    ];

    return (
        <Layout>
            <Head title="Events" />

            {/* ── Hero ───────────────────────────────────────── */}
            <section className="relative pt-28 pb-14 text-center overflow-hidden bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(255,140,0,0.09)_0%,transparent_70%)]">

                {/* Mandala — bottom half peeking up behind the title */}
                <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 z-0 w-[clamp(340px,52vw,680px)]">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.4, ease: 'easeOut' }}
                    >
                        <motion.img
                            src="/images/mandala.png"
                            alt=""
                            className="w-full opacity-[0.13] drop-shadow-[0_0_30px_rgba(255,140,0,0.4)]"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                        />
                    </motion.div>
                </div>

                {/* Content — above mandala */}
                <div className="relative z-[1]">
                    <motion.p
                        className="font-cinzel mb-3 lowercase text-md tracking-widest text-orange"
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 0.65, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Sargam 2026 · Mahadevi
                    </motion.p>

                    <motion.h1
                        className="font-cinzel mb-2 leading-none tracking-widest text-[#FFF8E7] text-[clamp(52px,9vw,100px)]"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                    >
                        ALL <span className="text-[#FF8C00] [text-shadow:0_0_50px_rgba(255,140,0,.55)]">EVENTS</span>
                    </motion.h1>

                    <motion.div
                        className="mx-auto my-5 flex max-w-[200px] items-center gap-3"
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{ duration: 0.6, delay: 0.45 }}
                    >
                        <div className="h-px flex-1 bg-[linear-gradient(to_left,#FF8C00,transparent)]" />
                        <div className="h-1.5 w-1.5 rounded-full bg-[#FF8C00] shadow-[0_0_14px_#FF8C00]" />
                        <div className="h-px flex-1 bg-[linear-gradient(to_right,#FF8C00,transparent)]" />
                    </motion.div>

                    <motion.p
                        className="font-raleway text-sm tracking-widest text-white/80"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.55 }}
                    >
                        30 &amp; 31 October 2026 &nbsp;·&nbsp; NHCE Bengaluru
                    </motion.p>

                    {/* Day quick-jump tabs */}
                    <motion.div
                        className="mt-8 flex items-center justify-center gap-3"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                    >
                        {(['', ...DAY_KEYS] as const).map((key, i) => {
                            const active = selDay === key;
                            const label  = key === '' ? 'All Days' : DAY_LABELS[key];
                            const count  = key === '' ? events.length : events.filter(e => e.event_start_date.startsWith(key)).length;
                            return (
                                <button key={i} type="button" onClick={() => setSelDay(key)}
                                    className={`font-raleway flex items-center gap-2 rounded-full px-5 py-2 text-sm transition-all duration-200 backdrop-blur-[8px] ${
                                        active
                                            ? 'bg-[rgba(255,140,0,0.15)] border border-[rgba(255,140,0,0.55)] text-[#FF8C00]'
                                            : 'bg-[rgba(20,15,10,0.75)] border border-[rgba(255,255,255,0.10)] text-[rgba(255,248,231,0.65)]'
                                    }`}>
                                    {label}
                                    <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                                        active
                                            ? 'bg-[rgba(255,140,0,0.2)] text-[#FF8C00]'
                                            : 'bg-[rgba(255,255,255,0.12)] text-[rgba(255,248,231,0.5)]'
                                    }`}>
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* ── Sticky filter bar ──────────────────────────── */}
            <div className="sticky top-0 z-50 border-b bg-[rgba(8,6,15,0.94)] border-b-[rgba(255,255,255,0.06)] backdrop-blur-[20px]">
                <div className="mx-auto max-w-6xl px-5 py-3.5">
                    <div className="flex items-center gap-3">
                        {/* Search — always full width */}
                        <div className="relative flex-1">
                            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[rgba(255,248,231,0.5)]">
                                <IconSearch />
                            </span>
                            <input type="text" placeholder="Search events…" value={search} onChange={e => setSearch(e.target.value)}
                                className={`font-raleway w-full rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none transition-all text-[#FFF8E7] bg-[rgba(255,255,255,0.04)] ${
                                    search ? 'border border-[rgba(255,140,0,0.45)]' : 'border border-[rgba(255,255,255,0.10)]'
                                }`} />
                        </div>

                        {/* Desktop: filters shown inline */}
                        <div className="hidden md:flex items-center gap-3">
                            <CustomSelect value={selCategory} onChange={setSelCategory} options={categoryOptions} placeholder="All Categories" />
                            <CustomSelect value={selType}     onChange={setSelType}     options={typeOptions}     placeholder="All Types" />

                            {hasFilters && (
                                <button onClick={clearFilters}
                                    className="font-raleway flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-xs transition-all hover:bg-white/5 border border-[rgba(255,255,255,0.08)] text-[rgba(255,248,231,0.65)]">
                                    <IconX /> Clear
                                </button>
                            )}
                        </div>

                        {/* Mobile: collapsible filter toggle */}
                        <button onClick={() => setFiltersOpen(o => !o)}
                            className={`font-raleway relative flex md:hidden items-center gap-1.5 rounded-lg px-3.5 py-2.5 text-xs shrink-0 transition-all ${
                                filtersOpen || activeDropdownFilters > 0
                                    ? 'bg-[rgba(255,140,0,0.10)] border border-[rgba(255,140,0,0.45)] text-[#FF8C00]'
                                    : 'bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.10)] text-[rgba(255,248,231,0.7)]'
                            }`}>
                            <IconFilter /> Filters
                            {activeDropdownFilters > 0 && (
                                <span className="flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold bg-[#FF8C00] text-[#08060F]">
                                    {activeDropdownFilters}
                                </span>
                            )}
                        </button>

                        <span className="font-raleway ml-auto hidden text-[11px] md:block text-[rgba(255,248,231,0.5)]">
                            {filtered.length} / {events.length} events
                        </span>
                    </div>

                    {/* Mobile: expanded filter panel */}
                    {filtersOpen && (
                        <div className="mt-3 flex flex-col gap-2 md:hidden">
                            <CustomSelect value={selCategory} onChange={setSelCategory} options={categoryOptions} placeholder="All Categories" />
                            <CustomSelect value={selType}     onChange={setSelType}     options={typeOptions}     placeholder="All Types" />

                            {hasFilters && (
                                <button onClick={clearFilters}
                                    className="font-raleway flex items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-xs transition-all hover:bg-white/5 border border-[rgba(255,255,255,0.08)] text-[rgba(255,248,231,0.65)]">
                                    <IconX /> Clear Filters
                                </button>
                            )}

                            <span className="font-raleway text-center text-[11px] text-[rgba(255,248,231,0.5)]">
                                {filtered.length} / {events.length} events
                            </span>
                        </div>
                    )}

                    {/* Active chips */}
                    {chips.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                            {chips.map(chip => (
                                <button key={chip.label} onClick={chip.clear}
                                    className="font-raleway flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] transition-all hover:opacity-80 bg-[rgba(255,140,0,0.10)] border border-[rgba(255,140,0,0.25)] text-[#FF8C00]">
                                    {chip.label} <IconX />
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* ── Day sections ───────────────────────────────── */}
            <main className="mx-auto max-w-7xl px-5 pt-14 pb-28">
                {activeDays.length > 0 ? (
                    activeDays.map((key, i) => (
                        <DaySection key={key} dayKey={key} dayNum={i + 1} events={byDay[key]} />
                    ))
                ) : (
                    <div className="rounded-2xl border border-dashed border-[rgba(255,255,255,0.07)] px-5 py-28 text-center">
                        <p className="font-cinzel text-[36px] tracking-widest text-[rgba(255,248,231,0.4)]">NO EVENTS FOUND</p>
                        <p className="font-raleway mt-2 text-sm text-[rgba(255,248,231,0.53)]">Try adjusting your filters</p>
                        <button onClick={clearFilters} className="font-raleway mt-4 text-sm transition-colors text-[rgba(255,140,0,0.65)]">
                            Clear all filters →
                        </button>
                    </div>
                )}
            </main>
        </Layout>
    );
}
