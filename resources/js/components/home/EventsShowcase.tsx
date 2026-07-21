import { motion } from 'motion/react';
import { ArrowRight, Ticket } from 'lucide-react';
import Button from '@/components/ui/Button';
import type { Event } from '@/types/event';

const TYPE_LABEL: Record<string, string> = {
    individual: 'Solo',
    duo:        'Duo',
    group:      'Group',
};

/* ── Single event card ─────────────────────────────────────── */
function EventCard({ event, hideOnMobile = false }: { event: Event; hideOnMobile?: boolean }) {
    const hasBanner = !!event.banner_image_events_page;
    return (
        <motion.div
            variants={{
                hidden:  { opacity: 0, y: 32 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
            }}
            whileHover={{ y: -6, transition: { duration: 0.22 } }}
            className={`group relative flex-col overflow-hidden rounded-sm cursor-pointer border-[1px] border-[rgba(255,215,0,0.1)] bg-[rgba(8,6,15,0.7)] backdrop-blur-[12px] ${hideOnMobile ? 'hidden sm:flex' : 'flex'}`}
        >
            {/* Banner / placeholder */}
            <div className="relative overflow-hidden aspect-[16/9]">
                {hasBanner ? (
                    <img
                        src={event.banner_image_events_page!}
                        alt={event.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[linear-gradient(135deg,rgba(120,40,0,0.5)_0%,rgba(8,6,15,0.9)_60%,rgba(60,10,40,0.4)_100%)]">
                        <span className="font-cinzel lowercase text-4xl tracking-widest text-[rgba(255,215,0,0.4)]">
                            {event.name.slice(0, 2)}
                        </span>
                    </div>
                )}

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,6,15,0.9)_0%,transparent_55%)]" />

                {/* Type badge */}
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-sm border-[1px] border-[rgba(255,215,0,0.25)] bg-[rgba(4,3,10,0.75)] backdrop-blur-[8px]">
                    <span className="font-raleway text-[9px] uppercase tracking-[2px] text-[rgba(255,215,0,0.85)]">
                        {TYPE_LABEL[event.type] ?? event.type}
                    </span>
                </div>

                {/* Category */}
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded-sm border-[1px] border-[rgba(255,140,0,0.2)] bg-[rgba(4,3,10,0.75)] backdrop-blur-[8px]">
                    <span className="font-raleway text-[9px] uppercase tracking-[2px] text-[rgba(255,140,0,0.9)]">
                        {event.category?.name}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3 p-4">
                <h3 className="font-cinzel lowercase text-xl tracking-wider leading-none text-[#FFF8E7]">
                    {event.name}
                </h3>

                <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-0.5">
                        <span className="font-raleway text-[10px] uppercase tracking-[2px] text-[rgba(255,215,0,0.7)]">Registration Fee</span>
                        <span className="font-raleway font-semibold text-base leading-none text-[rgba(255,248,231,0.6)]">
                            {event.price ? `₹${event.price}` : 'Free'}
                        </span>
                    </div>
                </div>

                {/* Hover reveal — Register link */}
                <motion.div
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 0, opacity: 0 }}
                    whileHover={{ height: 'auto', opacity: 1 }}
                >
                    <Button href={`/events/${event.slug}`} size="sm" display="block" className="mt-1">
                        <span className="flex items-center justify-center gap-1.5">
                            View & Register <ArrowRight size={13} strokeWidth={2} />
                        </span>
                    </Button>
                </motion.div>
            </div>

            {/* Bottom hover line */}
            <div className="absolute bottom-0 left-0 h-px w-full origin-left overflow-hidden">
                <motion.div
                    className="h-full w-full origin-left bg-[linear-gradient(to_right,#FF8C00,#FFD700)]"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                />
            </div>
        </motion.div>
    );
}

export default function EventsShowcase({ events }: { events: Event[] }) {
    const displayed = events.slice(0, 6);

    return (
        <section className="relative overflow-hidden py-24 md:py-28 px-6 md:px-16">

            {/* Background */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(80,20,0,0.12)_0%,transparent_60%),radial-gradient(ellipse_50%_40%_at_0%_100%,rgba(60,10,40,0.08)_0%,transparent_55%)]" />

            <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-12">

                {/* ── Header row ── */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">

                    <motion.div
                        className="flex flex-col gap-3"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-6 h-px bg-[rgba(255,215,0,0.55)]" />
                            <span className="font-cinzel text-[8px] lowercase tracking-[5px] text-[rgba(255,215,0,0.55)]">Events</span>
                        </div>
                        <h2 className="font-cinzel lowercase leading-none text-[clamp(2.8rem,7vw,5rem)] text-[#FFF8E7]">
                            Compete &{' '}
                            <span className="bg-[linear-gradient(135deg,#FF8C00,#FFD700)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]">Conquer</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
                    >
                        <Button href="/events" size="none" className="px-6 py-2.5 text-[10px] tracking-[0.2em]">
                            <span className="flex items-center gap-1.5">
                                <Ticket size={13} strokeWidth={2} />
                                All Events
                            </span>
                        </Button>
                    </motion.div>
                </div>

                {/* ── Event grid ── */}
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
                    }}
                >
                    {displayed.map((event, index) => (
                        <EventCard key={event.id} event={event} hideOnMobile={index >= 3} />
                    ))}
                </motion.div>

                {/* ── View all CTA strip ── */}
                <motion.div
                    className="flex items-center gap-6"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                    <div className="flex-1 h-px bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.15))]" />
                    <Button href="/events" variant="gold" size="none" className="px-8 py-[11px] text-[10px] tracking-[0.22em]">
                        <span className="flex items-center gap-1.5">
                            <Ticket size={13} strokeWidth={2} />
                            View All {events.length} Events
                        </span>
                    </Button>
                    <div className="flex-1 h-px bg-[linear-gradient(to_left,transparent,rgba(255,215,0,0.15))]" />
                </motion.div>

            </div>
        </section>
    );
}
