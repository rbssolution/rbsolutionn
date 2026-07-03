"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        quote: "Raghavendra BPO Solution scaling our manufacturing unit by 300% within a month was exceptional. Their compliance standards are unparalleled.",
        author: "Vikram Malhotra",
        role: "Head of Operations, NexGen Manufacturing",
        rating: 5
    },
    {
        quote: "Transformative results in facility management. Their tech-driven approach to housekeeping is exactly what our IT park needed.",
        author: "Ayesha Khan",
        role: "Facility Manager, CyberBreeze Parks",
        rating: 5
    },
    {
        quote: "The only manpower partner that delivers on the promise of 100% compliance. They are a core part of our logistics success.",
        author: "Rohan Das",
        role: "VP Logistics, BlueStar Supply Chain",
        rating: 5
    },
    {
        quote: "Reliability is rare in this industry, but Raghavendra BPO has been a beacon of consistency for our retail operations.",
        author: "Kavita Reddy",
        role: "Regional HR, RetailGiant India",
        rating: 5
    }
];

export default function Testimonials() {
    const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

    return (
        <section className="py-24 md:py-40 bg-background relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-primary/3 opacity-50"></div>

            <div className="container px-6 mx-auto relative z-10 mb-20 md:mb-32">
                <div className="max-w-3xl">
                    <span className="text-primary font-mono text-xs tracking-[0.4em] uppercase mb-6 block">Our Impact</span>
                    <h2 className="text-5xl md:text-7xl font-display font-bold text-heading leading-tight tracking-tight">
                        Partners in <br />
                        <span className="text-secondary/50">Transformation.</span>
                    </h2>
                </div>
            </div>

            {/* Infinite Marquee Wrapper */}
            <div className="relative flex overflow-hidden">
                <motion.div
                    className="flex gap-10 whitespace-nowrap py-10"
                    animate={{
                        x: ["0%", "-33.33%"],
                    }}
                    transition={{
                        duration: 30,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                >
                    {duplicatedTestimonials.map((t, i) => (
                        <div
                            key={i}
                            className="w-[350px] md:w-[500px] flex-shrink-0 glass-card rounded-[40px] p-10 md:p-14 transition-all duration-500 hover:scale-[1.02] group relative border-primary/5"
                        >
                            <Quote className="absolute top-10 right-10 w-20 h-20 text-primary opacity-[0.06] group-hover:opacity-[0.1] group-hover:scale-110 transition-all duration-700" />

                            <div className="relative z-10">
                                <div className="flex gap-1 mb-8">
                                    {[...Array(t.rating)].map((_, r) => (
                                        <Star key={r} size={18} className="text-cta fill-cta" />
                                    ))}
                                </div>

                                <p className="text-text text-xl md:text-2xl mb-12 leading-relaxed font-light whitespace-normal italic">
                                    &ldquo;{t.quote}&rdquo;
                                </p>

                                <div className="flex items-center gap-5">
                                    <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center font-bold text-2xl shadow-lg group-hover:bg-cta transition-colors duration-500">
                                        {t.author[0]}
                                    </div>
                                    <div>
                                        <div className="text-xl font-bold text-text mb-1">{t.author}</div>
                                        <div className="text-xs text-text/40 uppercase tracking-widest font-mono">
                                            {t.role}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Gradient Masks */}
                <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-background via-background/80 to-transparent z-20 pointer-events-none"></div>
                <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-background via-background/80 to-transparent z-20 pointer-events-none"></div>
            </div>

            {/* CTA Overlay — Light Mode */}
            <div className="container px-6 mx-auto relative z-10 mt-20">
                <div className="bg-gradient-to-br from-primary to-primary/90 rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden group shadow-2xl shadow-primary/20">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1)_0%,transparent_60%)]"></div>
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cta/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                    <div className="relative z-10">
                        <h3 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 tracking-tighter">
                            Ready to Elevate Your <br className="hidden md:block" /> Workforce?
                        </h3>
                        <button className="h-16 px-12 rounded-2xl bg-cta text-white font-bold text-lg hover:bg-white hover:text-primary transition-all shadow-2xl cursor-pointer">
                            Join Our Network
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
