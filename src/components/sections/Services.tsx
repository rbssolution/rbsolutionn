"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Users, Building2, FileText, Settings, ArrowUpRight } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";

const services = [
    {
        title: "Manpower Supply",
        desc: "Skilled & unskilled labor for factories, warehouses, and sites.",
        icon: Users,
        colSpan: "lg:col-span-2",
        gradient: "from-blue-500/10 to-transparent",
        stats: "5000+ Deployed"
    },
    {
        title: "Facility Management",
        desc: "Comprehensive housekeeping & technical maintenance.",
        icon: Building2,
        colSpan: "lg:col-span-1",
        gradient: "from-green-500/10 to-transparent",
        stats: "100% Uptime"
    },
    {
        title: "Contract Staffing",
        desc: "Flexible workforce on our payroll for short/long term needs.",
        icon: FileText,
        colSpan: "lg:col-span-1",
        gradient: "from-orange-500/10 to-transparent",
        stats: "Zero Liability"
    },
    {
        title: "Industrial Support",
        desc: "Specialized teams for shutdowns, material handling & projects.",
        icon: Settings,
        colSpan: "lg:col-span-2",
        gradient: "from-purple-500/10 to-transparent",
        stats: "Safety First"
    },
];

export default function Services() {
    const router = useRouter();
    const { trigger } = useHaptics();

    return (
        <section id="services" className="py-16 md:py-32 bg-slate-50 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 -left-20 w-[500px] h-[500px] bg-electric/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 -right-20 w-[600px] h-[600px] bg-sky-200/20 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container px-6 mx-auto relative z-10">
                <div className="mb-12 md:mb-20 flex flex-col md:flex-row justify-between items-end gap-6">
                    <div className="max-w-2xl">
                        <span className="text-electric font-mono text-sm tracking-widest uppercase mb-4 block">
              // Our Expertise
                        </span>
                        <h2 className="text-4xl md:text-5xl font-display font-medium text-midnight leading-tight">
                            Holistic Workforce <br /> <span className="text-slate-400">Ecosystem.</span>
                        </h2>
                    </div>
                    <div className="text-right">
                        <div className="text-sm font-mono text-slate-400 mb-2">OPERATIONAL STATUS</div>
                        <div className="flex items-center gap-2 justify-end">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-midnight font-bold">READY TO DEPLOY</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className={`group relative p-6 md:p-8 rounded-3xl border border-slate-200 bg-white hover:border-electric/30 hover:shadow-lg transition-all duration-300 active:scale-[0.98] cursor-pointer touch-manipulation ${service.colSpan}`}
                            onClick={() => {
                                trigger("light");
                                router.push('/services');
                            }}
                        >
                            {/* Hover Gradient */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}></div>

                            <div className="relative z-10 flex flex-col h-full justify-between">
                                <div className="mb-8">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 mb-6 group-hover:scale-110 group-hover:bg-white group-hover:text-electric transition-all duration-300 shadow-sm">
                                        <service.icon size={24} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-midnight mb-3 group-hover:text-electric transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed max-w-sm">
                                        {service.desc}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                                    <div className="px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-xs font-mono text-electric font-medium">
                                        {service.stats}
                                    </div>
                                    <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-electric group-hover:text-white group-hover:border-electric transition-all -rotate-45 group-hover:rotate-0">
                                        <ArrowUpRight size={16} />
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
