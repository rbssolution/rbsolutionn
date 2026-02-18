"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Users, Building2, FileText, Settings, ShieldCheck, Clock, CheckCircle2, Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Contact from "@/components/sections/Contact";

const serviceDetails = [
    {
        title: "Manpower Supply",
        icon: Users,
        desc: "We provide high-quality skilled, semi-skilled, and unskilled workforce tailored to your specific industrial needs.",
        features: ["Skilled Technical Staff", "General Labor & Helpers", "Warehouse Personnel", "Production Line Operators"],
        gradient: "from-primary/20 to-transparent",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Facility Management",
        icon: Building2,
        desc: "Comprehensive solutions for maintaining your physical assets and ensuring a seamless working environment.",
        features: ["Professional Housekeeping", "Technical Maintenance (MEP)", "Security & Surveillance", "Landscaping & Horticulture"],
        gradient: "from-secondary/20 to-transparent",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Contract Staffing",
        icon: FileText,
        desc: "Flexible staffing models that allow you to scale your workforce up or down based on project demands without legal overheads.",
        features: ["Short-term Assignments", "Long-term Projects", "Payroll Outsourcing", "Regulatory Compliance Management"],
        gradient: "from-cta/20 to-transparent",
        image: "/Services/Contract Staffing.png",
    },
    {
        title: "Industrial Support",
        icon: Settings,
        desc: "Niche industrial services to keep your operations running at peak efficiency around the clock.",
        features: ["Shut-down Maintenance", "Material Handling", "Loading & Unloading", "Factory Housekeeping"],
        gradient: "from-primary/10 to-transparent",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Play Services",
        icon: Gamepad2,
        desc: "End-to-end solutions for the digital entertainment sector, from high-performance gaming portals to professional tournament hosting.",
        features: ["Cloud Gaming Portals", "eSports Tournament Management", "Gaming Cafe Infrastructure", "Community Platforms"],
        gradient: "from-secondary/30 to-transparent",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    },
];

export default function ServicesPage() {
    const router = useRouter();
    return (
        <main className="pt-20 md:pt-32 min-h-screen bg-background overflow-x-hidden">
            <div className="container px-4 sm:px-6 mx-auto py-10 md:py-20">
                <div className="max-w-4xl mb-10 md:mb-20 text-center md:text-left mx-auto md:mx-0">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block"
                    >
                        Capabilities
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-7xl font-display font-medium text-heading tracking-tight leading-tight mb-6 md:mb-8"
                    >
                        Workforce Solutions <br /> For The <span className="text-primary">Modern Enterprise.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-base sm:text-xl text-text/70 max-w-2xl leading-relaxed mx-auto md:mx-0"
                    >
                        We provide a comprehensive ecosystem of manpower, maintenance, and operational support designed to drive industrial efficiency.
                    </motion.p>
                </div>

                <div className="grid gap-12 lg:gap-24">
                    {serviceDetails.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group"
                        >
                            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center overflow-hidden">
                                <div className={`order-2 ${idx % 2 !== 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                                    <div className="w-16 h-16 bg-white rounded-2xl border border-secondary/10 flex items-center justify-center text-text mb-8 shadow-sm group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-500">
                                        <service.icon size={32} />
                                    </div>
                                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-heading mb-4 md:mb-6">{service.title}</h2>
                                    <p className="text-base sm:text-lg text-text/70 mb-6 md:mb-8 leading-relaxed">
                                        {service.desc}
                                    </p>

                                    <div className="grid sm:grid-cols-2 gap-4 mb-10">
                                        {service.features.map((feat, i) => (
                                            <div key={i} className="flex items-center gap-3 text-text/80 font-medium">
                                                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                                                    <CheckCircle2 size={14} className="text-primary" />
                                                </div>
                                                <span className="text-sm">{feat}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Button
                                        variant="default"
                                        onClick={() => router.push('/contact')}
                                        className="rounded-full px-8 shadow-lg bg-cta hover:bg-white hover:text-cta transition-all"
                                    >
                                        Inquire Now
                                    </Button>
                                </div>

                                <div className={`order-1 ${idx % 2 !== 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                                    <div className="relative aspect-[4/3] sm:aspect-[4/3] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-2xl group/img">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover transition-transform duration-1000 group-hover/img:scale-110"
                                        />
                                        <div className={`absolute inset-0 bg-gradient-to-tr ${service.gradient} opacity-40 group-hover/img:opacity-20 transition-opacity`} />

                                        {/* Decorative Overlay */}
                                        <div className="absolute inset-0 border-[16px] border-white/10 m-6 rounded-[1.5rem] pointer-events-none" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <section className="bg-background py-12">
                <div className="container px-6 mx-auto">
                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-secondary/20 to-transparent"></div>
                </div>
            </section>

            <Contact />
        </main>
    );
}
