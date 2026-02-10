"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function About() {
    const router = useRouter();
    return (
        <section id="why-us" className="py-12 md:py-24 bg-white relative overflow-hidden">
            <div className="container px-6 mx-auto relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-electric font-mono text-sm tracking-widest uppercase mb-4 block"
                    >
                        Our Legacy
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-display font-bold text-midnight mb-8 leading-tight"
                    >
                        Where Indian Talent Meets <br />
                        <span className="text-electric">Industrial Precision.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-slate-600 mb-12 leading-relaxed"
                    >
                        We Work India Enterprises is a professionally managed services firm specializing in manpower outsourcing, facility operations, and industrial workforce deployment. Our mission is to simplify workforce management while ensuring productivity, safety, and 100% regulatory compliance.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 border-y border-slate-100 py-12"
                    >
                        {[
                            { label: "Personnel", value: "5000+" },
                            { label: "Enterprise Clients", value: "100+" },
                            { label: "Compliance", value: "100%" },
                            { label: "Retention", value: "99%" },
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-3xl font-bold text-midnight mb-1">{stat.value}</div>
                                <div className="text-[10px] text-slate-400 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        <Button
                            variant="outline"
                            size="lg"
                            className="rounded-full px-8 text-midnight border-slate-300 hover:border-electric hover:text-electric group"
                            onClick={() => router.push('/about')}
                        >
                            Learn More About Our Story <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
