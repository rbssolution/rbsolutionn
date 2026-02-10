"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Factory, Truck, HardHat, Building2, Briefcase, ChevronRight, Globe, Layers, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Contact from "@/components/sections/Contact";

const industries = [
    {
        name: "Manufacturing",
        icon: Factory,
        desc: "End-to-end personnel support for high-precision assembly lines, quality control, and heavy machinery operations.",
        points: ["Automotive Components", "Textile & Garments", "Chemical & Pharma", "FMCG Units"],
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070",
    },
    {
        name: "Warehousing & Logistics",
        icon: Truck,
        desc: "Optimized staffing for complex supply chains, managing everything from bulk loading to precision inventory tracking.",
        points: ["E-commerce Hubs", "Cold Storage", "3PL Providers", "Custom Bonded WH"],
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2070",
    },
    {
        name: "Real Estate & Construction",
        icon: HardHat,
        desc: "Skilled labor and technical supervisors for large-scale infrastructure and high-rise commercial projects.",
        points: ["Site Engineering", "Safety Supervision", "MEP Installations", "Project Management"],
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2070",
    },
    {
        name: "Corporate & IT Parks",
        icon: Building2,
        desc: "Premium facility management and support staff for world-class business centers and technology hubs.",
        points: ["Front-desk Operations", "Facility MEP", "Integrated Security", "Waste Management"],
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070",
    },
    {
        name: "Retail & Hospitality",
        icon: Briefcase,
        desc: "Customer-centric workforce trained to deliver excellence in high-traffic retail and luxury hospitality environments.",
        points: ["Showroom Staff", "Housekeeping", "Event Management", "Back-office Support"],
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070",
    },
];

export default function IndustriesPage() {
    const router = useRouter();
    return (
        <main className="pt-20 md:pt-32 min-h-screen bg-white">
            {/* Hero Section */}
            <section className="py-10 md:py-20 relative overflow-hidden bg-slate-900 text-white">
                <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1531834357945-f4aa458532c5?auto=format&fit=crop&q=80&w=2071')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/80 to-transparent"></div>

                <div className="container px-6 mx-auto relative z-10">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2 text-electric font-mono text-sm tracking-widest uppercase mb-6"
                        >
                            <Globe size={16} /> Global Expertise • Local Impact
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-display font-medium tracking-tight mb-8"
                        >
                            Driving Success Across <span className="text-electric">Every Sector.</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-slate-300 leading-relaxed mb-10"
                        >
                            From heavy industry to high-tech corporate environments, we deliver specialized workforce solutions that meet the unique challenges of your industry.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* Industries Grid */}
            <section className="py-12 md:py-24">
                <div className="container px-6 mx-auto">
                    <div className="grid gap-12 md:gap-24">
                        {industries.map((industry, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}
                            >
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-12 h-12 bg-electric/10 rounded-xl flex items-center justify-center text-electric">
                                            <industry.icon size={24} />
                                        </div>
                                        <h2 className="text-3xl font-display font-bold text-midnight">{industry.name}</h2>
                                    </div>
                                    <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                        {industry.desc}
                                    </p>

                                    <div className="grid grid-cols-2 gap-4 mb-10">
                                        {industry.points.map((p, idx) => (
                                            <div key={idx} className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                                                <Zap size={14} className="text-electric" /> {p}
                                            </div>
                                        ))}
                                    </div>

                                    <Button variant="outline" className="group" onClick={() => router.push('/case-studies')}>
                                        Explore Project Cases <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </div>

                                <div className="flex-1 w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl relative">
                                    <img src={industry.image} alt={industry.name} className="w-full h-full object-cover transition-all duration-700" />
                                    <div className="absolute inset-0 bg-electric/5 mix-blend-multiply"></div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


            <Contact />
        </main>
    );
}
