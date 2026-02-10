"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Factory, Truck, Building2, HardHat, CheckCircle, ChevronRight, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useHaptics } from "@/hooks/useHaptics";

const industries = [
    {
        name: "Manufacturing",
        icon: Factory,
        desc: "Skilled operators & helpers for assembly lines.",
        color: "bg-blue-500",
    },
    {
        name: "Warehousing & Logistics",
        icon: Truck,
        desc: "Loaders, packers, and forklift operators.",
        color: "bg-orange-500",
    },
    {
        name: "Real Estate & Construction",
        icon: HardHat,
        desc: "Masons, electricians, and site supervisors.",
        color: "bg-yellow-500",
    },
    {
        name: "Corporate & IT Parks",
        icon: Building2,
        desc: "Facility management & security personnel.",
        color: "bg-indigo-500",
    },
    {
        name: "Retail & Hospitality",
        icon: Briefcase,
        desc: "Front desk, housekeeping, and support staff.",
        color: "bg-pink-500",
    },
];

export default function Industries() {
    const router = useRouter();
    const { trigger } = useHaptics();

    return (
        <section id="industries" className="py-12 md:py-24 bg-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-slate-100 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-electric/5 rounded-full blur-[100px] pointer-events-none"></div>

            {/* Subtle Grid Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(76,111,255,0.03)_1.5px,transparent_1.5px)] bg-[size:40px_40px] pointer-events-none"></div>

            <div className="container px-6 mx-auto relative z-10">
                <div className="text-center mb-10 md:mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-electric font-mono text-xs tracking-widest uppercase mb-4 block"
                    >
                        Sectors We Serve
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-display font-bold text-midnight mb-6"
                    >
                        Specialized Workforce for <br /> <span className="text-electric">Every Major Industry.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-600 max-w-2xl mx-auto text-lg"
                    >
                        We understand the unique demands of different sectors. Our recruitment process is tailored to find the right fit for your specific industry needs.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {industries.map((industry, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-electric/30 transition-all group relative overflow-hidden cursor-pointer active:scale-[0.98] touch-manipulation"
                            onClick={() => {
                                trigger("light");
                                router.push('/industries');
                            }}
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <industry.icon size={80} className="text-midnight" />
                            </div>

                            <div className={`w-12 h-12 ${industry.color} rounded-xl flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-110 transition-transform`}>
                                <industry.icon size={24} />
                            </div>

                            <h3 className="text-xl font-bold text-midnight mb-2">{industry.name}</h3>
                            <p className="text-slate-600 mb-6 text-sm">{industry.desc}</p>

                            <div
                                className="flex items-center text-electric text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0 duration-300 cursor-pointer"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    trigger("light");
                                    router.push('/industries');
                                }}
                            >
                                Explore Sector Details <ChevronRight size={16} className="ml-1" />
                            </div>
                        </motion.div>
                    ))}

                    {/* CTA Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="bg-midnight rounded-2xl p-6 flex flex-col justify-center items-center text-center relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-electric/10 group-hover:bg-electric/20 transition-colors"></div>
                        <div className="relative z-10">
                            <h3 className="text-xl font-bold text-white mb-2">Your Industry Not Listed?</h3>
                            <p className="text-slate-300 mb-6 text-sm">We provide custom workforce solutions for niche sectors.</p>
                            <Button variant="default" size="sm" onClick={() => router.push('/contact')}>
                                Contact Us
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
