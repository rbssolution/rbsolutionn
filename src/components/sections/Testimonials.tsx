"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        quote: "We Work India Enterprises scaled our factory workforce by 200% in just two weeks. Their compliance management is flawless.",
        author: "Rajesh Kumar",
        role: "Plant Head, AutoComp Manufacturing",
        rating: 5
    },
    {
        quote: "The facility management team deployed by them transformed our IT park's operations. Professionalism at its best.",
        author: "Sneha Gupta",
        role: "Operations Manager, TechSpace Parks",
        rating: 5
    },
    {
        quote: "Finally, a manpower agency that understands industrial requirements. Their trained staff hit the ground running from day one.",
        author: "Amit Patel",
        role: "Director, Patel Logistics",
        rating: 5
    },
    {
        quote: "Their specialized teams for shutdown maintenance saved us 3 days of downtime last quarter. Highly recommended.",
        author: "Vikram Singh",
        role: "Plant Manager, Steel Bridge Corp",
        rating: 5
    },
    {
        quote: "Zero compliance issues since we transitioned our payroll and contract staffing to We Work India. A reliable partner.",
        author: "Priya Sharma",
        role: "HR Director, Zenith IT Solutions",
        rating: 5
    },
    {
        quote: "Excellent response time. Whenever we need extra hands for warehouse loading, they deliver within 24 hours.",
        author: "Sanjay Mehta",
        role: "Logistics Lead, Rapid Express",
        rating: 5
    }
];

export default function Testimonials() {
    // Duplicate the list to create the infinite effect
    const duplicatedTestimonials = [...testimonials, ...testimonials];

    return (
        <section className="py-12 md:py-24 bg-white relative overflow-hidden">
            {/* Background Decorative */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-electric/5 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

            <div className="container px-6 mx-auto relative z-10 mb-10 md:mb-16">
                <div className="text-center">
                    <span className="text-electric font-mono text-sm tracking-widest uppercase mb-4 block">Client Voices</span>
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-midnight">
                        Trusted by <span className="text-electric">Business Leaders.</span>
                    </h2>
                </div>
            </div>

            {/* Infinite Marquee Wrapper */}
            <div className="relative flex overflow-hidden py-10">
                <motion.div
                    className="flex gap-8 whitespace-nowrap"
                    animate={{
                        x: ["0%", "-50%"],
                    }}
                    transition={{
                        duration: 40,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                    whileHover={{ transition: { duration: 60 } }} // Slow down on hover
                >
                    {duplicatedTestimonials.map((t, i) => (
                        <div
                            key={i}
                            className="w-[300px] sm:w-[350px] md:w-[450px] flex-shrink-0 bg-white border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:border-electric/20 transition-all group relative"
                        >
                            <Quote className="absolute top-6 right-8 w-12 h-12 text-slate-50 opacity-10 group-hover:text-electric/10 group-hover:opacity-100 transition-all" />

                            <div className="flex gap-1 mb-6">
                                {[...Array(t.rating)].map((_, r) => (
                                    <Star key={r} size={16} className="text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>

                            <p className="text-slate-600 mb-8 leading-relaxed italic whitespace-normal text-lg">
                                "{t.quote}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-midnight text-lg">
                                    {t.author[0]}
                                </div>
                                <div>
                                    <div className="font-bold text-midnight">{t.author}</div>
                                    <div className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">
                                        {t.role}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Gradient Masks for smooth fade */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none"></div>
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none"></div>
            </div>
        </section>
    );
}
