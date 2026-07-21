import { motion } from 'motion/react';
import { FileText, Ticket } from 'lucide-react';
import Button from '@/components/ui/Button';

const DETAILS = [
    { icon: '◈', text: '30 & 31 October 2026' },
    { icon: '◈', text: 'NHCE, Bengaluru' },
    { icon: '◈', text: '₹20 Lakhs in Prizes' },
];

export default function RegisterCTA() {
    return (
        <section className="relative overflow-hidden pt-16 pb-28 md:pt-20 md:pb-36 px-6">

            {/* top divider */}
            <div className="absolute top-0 left-0 right-0 h-px bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.2),rgba(255,140,0,0.35),rgba(255,215,0,0.2),transparent)]" />

            {/* layered background */}
            <div className="absolute inset-0 pointer-events-none">
                {/* deep radial warm centre */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,rgba(140,45,0,0.28)_0%,rgba(8,6,15,0)_65%)]" />
                {/* subtle vignette edges */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_50%,transparent_40%,rgba(4,2,10,0.65)_100%)]" />
                {/* top + bottom hairlines */}
                <div className="absolute top-0 left-0 right-0 h-px bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.3),rgba(255,140,0,0.5),rgba(255,215,0,0.3),transparent)]" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-[linear-gradient(to_right,transparent,rgba(255,215,0,0.3),rgba(255,140,0,0.5),rgba(255,215,0,0.3),transparent)]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8 text-center">

                {/* eyebrow */}
                <motion.div
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                >
                    <div className="w-8 h-px bg-[rgba(255,215,0,0.45)]" />
                    <span className="font-cinzel text-[8px] lowercase tracking-[6px] text-[rgba(255,215,0,0.55)]">Registrations Open</span>
                    <div className="w-8 h-px bg-[rgba(255,215,0,0.45)]" />
                </motion.div>

                {/* heading */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, ease: 'easeOut', delay: 0.08 }}
                >
                    <h2 className="font-cinzel lowercase leading-none text-[clamp(3.5rem,10vw,7.5rem)] text-[#FFF8E7] tracking-[0.02em]">
                        Your Stage
                    </h2>
                    <h2 className="font-cinzel lowercase leading-none text-[clamp(3.5rem,10vw,7.5rem)] tracking-[0.02em] bg-[linear-gradient(135deg,#FF8C00_0%,#FFD700_50%,#FF8C00_100%)] bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] drop-shadow-[0_0_40px_rgba(255,140,0,0.35)]">
                        Awaits You
                    </h2>
                </motion.div>

                {/* date + venue pill */}
                <motion.div
                    className="flex items-center gap-3 flex-wrap justify-center"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                >
                    {DETAILS.map(({ icon, text }) => (
                        <span key={text}
                            className="flex items-center gap-2 font-raleway text-sm font-semibold tracking-[0.1em] px-4 py-1.5 rounded-sm border border-[rgba(255,215,0,0.15)] text-[rgba(255,248,231,0.55)]">
                            <span className="text-[10px] text-[rgba(255,215,0,0.7)]">{icon}</span>
                            {text}
                        </span>
                    ))}
                </motion.div>

                {/* CTA buttons */}
                <motion.div
                    className="flex items-center gap-4 flex-wrap justify-center pt-2"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: 0.32 }}
                >
                    <Button href="/events" variant="gold" size="lg">
                        <span className="flex items-center gap-2">
                            <Ticket size={16} strokeWidth={2} />
                            Register Now
                        </span>
                    </Button>
                    <Button href="/brochure" size="none" className="px-9 py-3.5 text-[11px] tracking-[0.25em]">
                        <span className="flex items-center gap-2">
                            <FileText size={14} strokeWidth={2} />
                            View Brochure
                        </span>
                    </Button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
                >
                    <a href="/registration/bulk" className="font-raleway text-sm font-semibold tracking-[0.05em] text-[rgba(255,248,231,0.45)] underline decoration-[rgba(255,215,0,0.3)] underline-offset-4 transition-colors hover:text-[rgba(255,215,0,0.8)]">
                        Bringing a large college group? Register in bulk →
                    </a>
                </motion.div>

            </div>
        </section>
    );
}
