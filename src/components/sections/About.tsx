"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Trophy, Users2, Timer, Globe2 } from "lucide-react";

export default function About() {
    const router = useRouter();
    return (
        <section id="why-us" className="py-24 md:py-40 bg-background relative overflow-hidden">
            <div className="container px-6 mx-auto relative z-10">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-24">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-mono text-xs tracking-[0.4em] uppercase mb-6 block"
                        >
                            The Foundation
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-8xl font-display font-bold text-heading mb-10 leading-none tracking-tighter"
                        >
                            Industrial Heritage. <br />
                            <span className="text-secondary/50">Modern Expertise.</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-xl md:text-2xl text-text/70 max-w-3xl mx-auto leading-relaxed font-light"
                        >
                            We Work India Enterprises is a professionally managed services firm specializing in
                            high-scale manpower outsourcing and industrial operations. We bridge the gap
                            between infrastructure demands and human potential.
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24"
                    >
                        {[
                            { label: "Active Workers", value: "5000+", icon: Users2 },
                            { label: "Elite Partners", value: "120+", icon: Trophy },
                            { label: "Compliance", value: "100%", icon: Timer },
                            { label: "Scale", value: "PAN INDIA", icon: Globe2 },
                        ].map((stat, i) => (
                            <div key={i} className="flex flex-col items-center group">
                                <div className="w-12 h-12 rounded-2xl bg-white/50 flex items-center justify-center text-secondary group-hover:bg-primary group-hover:text-white transition-all duration-500 mb-6 border border-secondary/10">
                                    <stat.icon size={24} strokeWidth={1.5} />
                                </div>
                                <div className="text-4xl font-display font-bold text-heading mb-2">{stat.value}</div>
                                <div className="text-[10px] text-text/50 uppercase tracking-[0.2em] font-mono">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>

                    <motion.div
                        className="flex justify-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        <Button
                            variant="outline"
                            size="lg"
                            className="h-16 px-12 rounded-2xl text-text border-secondary/20 hover:border-primary hover:text-primary group text-lg transition-all"
                            onClick={() => router.push('/about')}
                        >
                            Our Full Operational Story <ArrowRight size={20} className="ml-3 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </motion.div>
                </div>
            </div>

            {/* Split Decorative Element */}
            <div className="absolute top-1/2 left-0 w-32 h-[1px] bg-secondary/10 hidden lg:block"></div>
            <div className="absolute top-1/2 right-0 w-32 h-[1px] bg-secondary/10 hidden lg:block"></div>
        </section>
    );
}
