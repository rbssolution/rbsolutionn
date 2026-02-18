"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Factory, Truck, Building2, HardHat, ChevronRight, Briefcase, Boxes } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";

const industries = [
    {
        name: "Manufacturing",
        icon: Factory,
        desc: "Precision staffing for high-output assembly lines and complex production units.",
        color: "blue"
    },
    {
        name: "Logistics",
        icon: Truck,
        desc: "Optimized workforce for rapid fulfillment centers and distribution hubs.",
        color: "orange"
    },
    {
        name: "Construction",
        icon: HardHat,
        desc: "Certified technical staff and supervisors for large-scale real estate projects.",
        color: "indigo"
    },
    {
        name: "Corporate",
        icon: Building2,
        desc: "Elite facility management and support services for modern business districts.",
        color: "sky"
    },
    {
        name: "Retail",
        icon: Briefcase,
        desc: "Dynamic personnel for high-traffic retail environments and hospitality chains.",
        color: "rose"
    },
    {
        name: "Specialized",
        icon: Boxes,
        desc: "Custom workforce strategies for unique industrial requirements and projects.",
        color: "amber"
    }
];

export default function Industries() {
    const router = useRouter();
    const { trigger } = useHaptics();

    return (
        <section id="industries" className="py-24 md:py-48 bg-background relative overflow-hidden">
            {/* Massive Background Glows */}
            <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            <div className="container px-6 mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 mb-24 items-end">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary font-mono text-xs tracking-[0.4em] uppercase mb-6 block">Industry Coverage</span>
                        <h2 className="text-5xl md:text-7xl font-display font-bold text-heading tracking-tight leading-none">
                            Deep Expertise <br />
                            <span className="text-secondary/50">Across All Sectors.</span>
                        </h2>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl text-text/70 font-light leading-relaxed"
                    >
                        Our specialized recruitment protocols ensure that we deliver industry-specific talent that understands your operational unique environment.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {industries.map((industry, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                            className="group"
                            onClick={() => {
                                trigger("light");
                                router.push('/industries');
                            }}
                        >
                            <div className="glass-card h-full rounded-[40px] p-10 border-white/50 hover:border-primary/30 hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden relative">
                                {/* Large Faded Icon Background */}
                                <div className="absolute -bottom-8 -right-8 opacity-[0.03] group-hover:opacity-[0.08] group-hover:scale-110 transition-all duration-700">
                                    <industry.icon size={200} />
                                </div>

                                <div className="relative z-10">
                                    <div className="w-16 h-16 rounded-3xl bg-white shadow-xl flex items-center justify-center text-text mb-10 group-hover:bg-primary group-hover:text-white transition-all duration-500 border border-secondary/10">
                                        <industry.icon size={28} strokeWidth={1.5} />
                                    </div>

                                    <h3 className="text-3xl font-display font-bold text-heading mb-4">{industry.name}</h3>
                                    <p className="text-text/60 text-lg mb-8 font-light leading-relaxed">
                                        {industry.desc}
                                    </p>

                                    <div className="flex items-center text-primary text-sm font-bold opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                                        Explore Sector <ChevronRight size={18} className="ml-1" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
