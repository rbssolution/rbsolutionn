"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { TrendingUp, Users, Clock, Trophy, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";

const cases = [
    {
        client: "Global Logistics Leader",
        sector: "Logistics",
        challenge: "Need to scale workforce by 300% for festive season peak while maintaining split-shift efficiency.",
        solution: "Deployed a dedicated recruitment team in 5 cities, onboarding 1,200 verified personnel in 18 days.",
        metric: "300% Scaling",
        metricLabel: "Workforce Expansion",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2070"
    },
    {
        client: "Fortune 500 Automotive Plant",
        sector: "Manufacturing",
        challenge: "High attrition rate and lack of specialized technical labor affecting production uptime.",
        solution: "Implemented an 'On-Site Management' model with specialized skill-training hubs near the factory.",
        metric: "Zero Downtime",
        metricLabel: "Operational Uptime",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070"
    },
    {
        client: "Premium Tech Park",
        sector: "Facility Management",
        challenge: "Legacy facility partner struggling with integrated security and modern MEP requirements.",
        solution: "Complete facilities overhaul with digital attendance tracking and specialized energy-saving MEP protocols.",
        metric: "22% Savings",
        metricLabel: "Energy & Maintenance",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070"
    }
];

export default function CaseStudiesPage() {
    const router = useRouter();
    return (
        <main className="pt-32 min-h-screen bg-background">
            <div className="container px-4 sm:px-6 mx-auto py-10 md:py-20">
                <div className="max-w-3xl mb-12 md:mb-20 text-center mx-auto">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block"
                    >
                        Proof of Excellence
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl sm:text-4xl md:text-6xl font-display font-medium text-heading tracking-tight mb-5 md:mb-8"
                    >
                        Real Challenges. <span className="text-primary">Tangible Results.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-lg text-text/70 leading-relaxed"
                    >
                        Explore how we've helped India's most ambitious enterprises solve complex workforce and operational bottlenecks.
                    </motion.p>
                </div>

                <div className="space-y-16 md:space-y-32">
                    {cases.map((cs, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center`}
                        >
                            <div className={`${i % 2 !== 0 ? "lg:order-2" : ""}`}>
                                <div className="text-primary font-mono text-xs uppercase tracking-widest mb-4">{cs.sector}</div>
                                <h2 className="text-2xl sm:text-4xl font-display font-medium text-heading mb-5 md:mb-8">{cs.client}</h2>

                                <div className="space-y-8">
                                    <div>
                                        <h3 className="text-sm font-bold text-text/40 uppercase tracking-wider mb-2">The Challenge</h3>
                                        <p className="text-text/70 leading-relaxed">{cs.challenge}</p>
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-text/40 uppercase tracking-wider mb-2">Our Solution</h3>
                                        <p className="text-text/70 leading-relaxed">{cs.solution}</p>
                                    </div>
                                </div>

                                <div className="mt-8 md:mt-12 p-5 sm:p-8 bg-white border border-primary/10 rounded-3xl flex items-center gap-5 sm:gap-8 group hover:shadow-xl transition-all">
                                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                        <TrendingUp size={32} />
                                    </div>
                                    <div>
                                        <div className="text-3xl font-mono font-bold text-heading">{cs.metric}</div>
                                        <div className="text-xs text-text/40 uppercase tracking-widest">{cs.metricLabel}</div>
                                    </div>
                                </div>
                            </div>

                            <div className={`relative h-[260px] sm:h-[380px] md:h-[500px] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden group shadow-2xl ${i % 2 !== 0 ? "lg:order-1" : ""}`}>
                                <img src={cs.image} alt={cs.client} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA — Light Mode */}
                <div className="mt-16 md:mt-32 p-8 sm:p-12 bg-gradient-to-br from-primary to-primary/90 rounded-[2rem] sm:rounded-[3rem] text-white overflow-hidden relative shadow-2xl shadow-primary/15">
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-cta/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-xl">
                            <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-medium mb-4 md:mb-6">Want to see more industry-specific cases?</h2>
                            <p className="text-white/70 text-lg">Download our master case study deck with detailed metrics and references.</p>
                        </div>
                        <Button
                            variant="default"
                            size="lg"
                            className="whitespace-nowrap bg-cta hover:bg-white hover:text-primary transition-all"
                            onClick={() => router.push('/contact')}
                        >
                            Download Case Deck
                        </Button>
                    </div>
                </div>
            </div>
        </main>
    );
}
