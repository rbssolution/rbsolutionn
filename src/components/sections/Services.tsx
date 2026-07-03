"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Users, Building2, FileText, Settings, ArrowUpRight, CheckCircle2, Gamepad2 } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";

const services = [
    {
        title: "Manpower Supply",
        desc: "Precision recruitment for industrial, technical, and general labor requirements.",
        icon: Users,
        features: ["Skilled & Semi-skilled", "Technical Staffing", "General Labor"],
        color: "blue"
    },
    {
        title: "Facility Management",
        desc: "Advanced asset protection and technical maintenance for modern infrastructure.",
        icon: Building2,
        features: ["24/7 Monitoring", "Technical Support", "Janitorial Excellence"],
        color: "green"
    },
    {
        title: "Contract Staffing",
        desc: "End-to-end payroll management and flexible workforce scalability.",
        icon: FileText,
        features: ["Zero Liability", "Statutory Compliance", "Quick Scalability"],
        color: "orange"
    },
    {
        title: "Industrial Support",
        desc: "Specialized operational support for manufacturing and logistics centers.",
        icon: Settings,
        features: ["Project Management", "Material Handling", "Site Operations"],
        color: "purple"
    },
    {
        title: "Play Services",
        desc: "Immersive online gaming platforms and specialized eSports infrastructure solutions.",
        icon: Gamepad2,
        features: ["Gaming Portals", "Tournament Hosting", "Infrastructure Design"],
        color: "pink"
    },
];

export default function Services() {
    const router = useRouter();
    const { trigger } = useHaptics();

    return (
        <section id="services" className="py-24 md:py-40 bg-background relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[radial-gradient(#1E40AF_0.5px,transparent_0.5px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-[0.06]"></div>

            <div className="container px-6 mx-auto relative z-10">
                <div className="max-w-4xl mb-20 md:mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-primary font-mono text-xs tracking-[0.3em] uppercase mb-6 block">
                            Our Core Verticals
                        </span>
                        <h2 className="text-5xl md:text-7xl font-display font-bold text-heading leading-none tracking-tighter mb-8">
                            Engineered for <br />
                            <span className="text-secondary/40">Operational Precision.</span>
                        </h2>
                        <p className="text-xl text-text/70 max-w-xl font-light">
                            We provide high-impact workforce solutions integrated with modern compliance standards to drive your business forward.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                            viewport={{ once: true }}
                            className="group relative h-full"
                            onClick={() => {
                                trigger("light");
                                router.push('/services');
                            }}
                        >
                            <div className="glass-card rounded-[32px] p-8 md:p-12 h-full transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl hover:border-primary/20 cursor-pointer overflow-hidden group">
                                {/* Subtle Hover Gradient */}
                                <div className="absolute -inset-1 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="flex justify-between items-start mb-12">
                                        <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white scale-100 group-hover:scale-110 group-hover:bg-primary transition-all duration-500 shadow-xl">
                                            <service.icon size={32} strokeWidth={1.5} />
                                        </div>
                                        <div className="w-12 h-12 rounded-full border border-secondary/20 flex items-center justify-center text-secondary group-hover:border-primary group-hover:text-primary transition-all duration-500 -rotate-45 group-hover:rotate-0">
                                            <ArrowUpRight size={24} />
                                        </div>
                                    </div>

                                    <h3 className="text-3xl font-display font-bold text-heading mb-4 group-hover:text-primary transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-text/70 text-lg mb-8 leading-relaxed font-light">
                                        {service.desc}
                                    </p>

                                    <div className="mt-auto space-y-3">
                                        {service.features.map((feature, fIdx) => (
                                            <div key={fIdx} className="flex items-center gap-3 text-sm text-text/80 font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                                                <CheckCircle2 size={16} className="text-primary" />
                                                {feature}
                                            </div>
                                        ))}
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
