import { Link, Head, usePage } from '@inertiajs/react';
import { User, Users } from 'lucide-react';
import { motion } from 'motion/react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import { formatTime } from '@/constants';

interface Event {
    id: number; name: string; slug: string; description: string;
    type: 'individual' | 'group' | 'both' | 'duo';
    venue: string; event_start_date: string; event_end_date?: string;
    start_time: string; end_time: string; price: string;
    banner_image_desktop: string; banner_image_mobile: string;
}
interface Category { id: number; name: string; created_at: string; updated_at: string; }
interface ShowProps { event: Event; category: Category; has_capacity: boolean; registration_open: boolean; }

const formatDate = (date?: string) => {
    if (!date) return null;
    const d = new Date(date);
    return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
};

export default function Show({ event, category, has_capacity, registration_open }: ShowProps) {
    const { flash } = usePage<{ flash: { error?: string } }>().props;

    return (
        <Layout>
            <Head title={event.name} />

            {/* Flash error */}
            {flash?.error && (
                <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-20 pt-6">
                    <div className="px-5 py-4 rounded-sm font-raleway text-sm bg-[rgba(255,0,0,0.06)] border border-[rgba(255,0,0,0.35)] text-[#ff6b6b]">
                        {flash.error}
                    </div>
                </div>
            )}

            {/* ── Hero Banner ──────────────────────────────────── */}
            <div className="relative overflow-hidden h-[520px]">
                <img src={`/storage/${event.banner_image_desktop}`} alt={event.name}
                    className="absolute inset-0 h-full w-full hidden md:block object-cover object-top" />
                <img src={`/storage/${event.banner_image_mobile}`} alt={event.name}
                    className="absolute inset-0 h-full w-full block md:hidden object-cover object-top" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,#08060F_0%,rgba(8,6,15,0.55)_50%,rgba(8,6,15,0.2)_100%)]" />

                {/* Status badges */}
                <div className="absolute top-6 left-6 flex gap-2 flex-wrap">
                    {category.name !== 'STANDUP COMEDY' && (
                        <span className={`font-raleway text-[9px] uppercase px-3 py-1.5 rounded-sm bg-[rgba(8,6,15,0.85)] tracking-[0.2em] ${event.type === 'individual' ? 'border border-[#FF8C00]/60 text-[#FF8C00]' : 'border border-[#FFD700]/60 text-[#FFD700]'}`}>
                            {event.type === 'both' ? 'Individual & Group' : event.type} Registration
                        </span>
                    )}
                    {!registration_open && (
                        <span className="font-raleway text-[9px] uppercase px-3 py-1.5 rounded-sm bg-[rgba(255,0,0,0.7)] text-white tracking-[0.15em]">
                            Registrations Closed
                        </span>
                    )}
                    {!has_capacity && registration_open && (
                        <span className="font-raleway text-[9px] uppercase px-3 py-1.5 rounded-sm bg-[rgba(255,0,0,0.7)] text-white tracking-[0.15em]">
                            Event Full
                        </span>
                    )}
                </div>

                {/* Title block */}
                <div className="absolute bottom-0 left-0 w-full px-6 md:px-20 pb-10">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: 'easeOut' }}
                        >
                            <span className={`font-raleway text-[10px] uppercase block mb-2 tracking-[0.3em] ${event.type === 'individual' ? 'text-[#FF8C00]' : 'text-[#FFD700]'}`}>
                                {category.name}
                            </span>
                            <h1 className="font-cinzel lowercase leading-none mb-5 text-[clamp(2.8rem,8vw,6rem)] text-[#FFF8E7]">
                                {event.name}
                            </h1>
                            <div className="flex flex-wrap gap-6 font-raleway text-sm text-[rgba(255,248,231,0.6)]">
                                <span>{formatTime(event.start_time)} – {formatTime(event.end_time)}</span>
                                <span className="text-[rgba(255,215,0,0.55)]">·</span>
                                <span>{event.venue}</span>
                                <span className="text-[rgba(255,215,0,0.55)]">·</span>
                                <span>
                                    {formatDate(event.event_start_date)}
                                    {event.event_end_date && <> &amp; {formatDate(event.event_end_date)}</>}
                                </span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* ── Content ──────────────────────────────────────── */}
            <div className="max-w-7xl mx-auto px-6 md:px-20 py-16">
                <div className="grid gap-12 lg:grid-cols-3">

                    {/* Description */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className={`w-1 h-7 rounded-full shrink-0 ${event.type === 'individual' ? 'bg-[#FF8C00] shadow-[0_0_10px_#FF8C00]' : 'bg-[#FFD700] shadow-[0_0_10px_#FFD700]'}`} />
                                <h2 className="font-cinzel lowercase text-3xl leading-none text-[#FFF8E7]">
                                    Overview
                                </h2>
                            </div>
                            <div
                                className="prose prose-invert prose-lg max-w-none font-raleway leading-relaxed text-[rgba(255,248,231,0.55)]"
                                dangerouslySetInnerHTML={{ __html: event.description }}
                            />
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <motion.div
                            className="sticky top-6 flex flex-col gap-4"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            {/* Registration card */}
                            <div className={`overflow-hidden rounded-sm bg-[rgba(255,248,231,0.02)] border border-[rgba(255,215,0,0.1)] ${event.type === 'individual' ? 'border-t-2 border-t-[#FF8C00]' : 'border-t-2 border-t-[#FFD700]'}`}>
                                <div className="p-6 flex flex-col gap-5">
                                    <div className="flex flex-col gap-1">
                                        <span className="font-raleway text-[9px] uppercase text-[rgba(255,215,0,0.65)] tracking-[0.25em]">
                                            Registration Fee
                                        </span>
                                        <span className={`font-cinzel lowercase leading-none text-[clamp(2.5rem,6vw,3.5rem)] ${event.type === 'individual' ? 'text-[#FF8C00] drop-shadow-[0_0_16px_#FF8C0060]' : 'text-[#FFD700] drop-shadow-[0_0_16px_#FFD70060]'}`}>
                                            ₹{parseFloat(event.price).toLocaleString()}
                                        </span>
                                        {category.name === 'STANDUP COMEDY' && event.type === 'group' && (
                                            <span className="font-raleway text-[10px] text-[rgba(255,248,231,0.65)]">Per Person</span>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-3 pt-4 border-t border-[rgba(255,215,0,0.08)]">
                                        {!registration_open ? (
                                            <div className="px-4 py-3 rounded-sm text-center font-raleway text-sm bg-[rgba(255,0,0,0.06)] border border-[rgba(255,0,0,0.3)] text-[#ff6b6b]">
                                                Registrations are closed.
                                            </div>
                                        ) : !has_capacity ? (
                                            <div className="px-4 py-3 rounded-sm text-center font-raleway text-sm bg-[rgba(255,0,0,0.06)] border border-[rgba(255,0,0,0.3)] text-[#ff6b6b]">
                                                Capacity reached.
                                            </div>
                                        ) : (
                                            <>
                                                {(event.type === 'individual' || event.type === 'both') && (
                                                    <Button href={`/registration/individual/${event.slug}`} size="none" display="block"
                                                        className="border-[#FF8C00] text-[#FF8C00]">
                                                        <span className="flex items-center justify-center gap-2">
                                                            <User size={14} strokeWidth={2} />
                                                            Individual Registration
                                                        </span>
                                                    </Button>
                                                )}
                                                {(event.type === 'group' || event.type === 'duo' || event.type === 'both') && (
                                                    <Button href={`/registration/group/${event.slug}`} variant="gold" size="none" display="block"
                                                        className="border-[#FFD700] text-[#FFD700]">
                                                        <span className="flex items-center justify-center gap-2">
                                                            <Users size={14} strokeWidth={2} />
                                                            {category.name === 'STANDUP COMEDY' && event.type === 'group'
                                                                ? 'Registration'
                                                                : (event.type === 'duo' ? 'Duo' : 'Group') + ' Registration'}
                                                        </span>
                                                    </Button>
                                                )}
                                            </>
                                        )}
                                    </div>

                                    {registration_open && has_capacity && (
                                        <p className="font-raleway text-center text-[9px] text-[rgba(255,248,231,0.45)] tracking-[0.15em]">
                                            Limited spots available
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Event details card */}
                            <div className="rounded-sm p-5 flex flex-col gap-4 bg-[rgba(255,248,231,0.02)] border border-[rgba(255,215,0,0.07)]">
                                <h4 className="font-cinzel lowercase text-xl leading-none text-[#FFF8E7]">
                                    Event Details
                                </h4>
                                <div className="flex flex-col gap-3">
                                    {[
                                        { label: 'Date', value: `${formatDate(event.event_start_date)}${event.event_end_date ? ` & ${formatDate(event.event_end_date)}` : ''}` },
                                        { label: 'Time', value: `${formatTime(event.start_time)} – ${formatTime(event.end_time)}` },
                                        { label: 'Venue', value: event.venue },
                                    ].map(({ label, value }) => (
                                        <div key={label} className="flex flex-col gap-0.5 border-b border-[rgba(255,215,0,0.1)] pb-3">
                                            <span className="font-raleway text-[9px] uppercase font-semibold text-[rgba(255,215,0,0.75)] tracking-[0.22em]">
                                                {label}
                                            </span>
                                            <span className="font-raleway text-sm text-[rgba(255,248,231,0.9)]">
                                                {value}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <Link href="/events"
                                className="font-raleway text-center text-[10px] uppercase transition-colors duration-200 text-[rgba(255,248,231,0.6)] tracking-[0.2em] hover:text-[#FFD700]">
                                ← Back to Events
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
