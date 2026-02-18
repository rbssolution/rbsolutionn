"use client";

import { motion } from "framer-motion";
import { Users, ShieldCheck, Globe, Award, TrendingUp, Handshake } from "lucide-react";
import Contact from "@/components/sections/Contact";

const stats = [
    { label: "Personnel Managed", value: "10,000+", icon: Users },
    { label: "Client Satisfaction", value: "98%", icon: Award },
    { label: "Cities Presence", value: "25+", icon: Globe },
    { label: "Operational Excellence", value: "ISO Certified", icon: ShieldCheck },
];

const values = [
    {
        title: "Unwavering Compliance",
        desc: "We operate with 100% legal transparency, handling all PF, ESIC, and labor law regulations so you don't have to.",
        icon: ShieldCheck
    },
    {
        title: "Client-Centricity",
        desc: "Every partnership is unique. We design custom workforce models that align perfectly with your operational goals.",
        icon: Handshake
    },
    {
        title: "Technological Edge",
        desc: "We leverage modern HRMS and deployment tech to ensure real-time attendance, payroll, and performance tracking.",
        icon: TrendingUp
    }
];

export default function AboutPage() {
    return (
        <main className="pt-20 md:pt-32 min-h-screen bg-background">
            {/* Intro section */}
            <section className="py-12 md:py-24 relative overflow-hidden">
                <div className="container px-4 sm:px-6 mx-auto relative z-10">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
                        <div className="w-full lg:w-1/2">
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-primary font-mono text-xs sm:text-sm tracking-widest uppercase mb-4 block"
                            >
                                Company Legacy
                            </motion.span>
                            <motion.h1
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-heading tracking-tight leading-[1.1] mb-6 md:mb-8"
                            >
                                Building the <span className="text-primary">Backbone</span> of Indian Industry.
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-base sm:text-xl text-text/70 leading-relaxed mb-4 md:mb-6"
                            >
                                We Work India Enterprises was founded with a singular vision: to bridge the gap between India&apos;s immense talent pool and the growing demands of the industrial sector.
                            </motion.p>
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-sm sm:text-lg text-text/60 leading-relaxed"
                            >
                                Today, we stand as one of the most trusted names in workforce solutions, providing end-to-end manpower and facility services to some of the largest enterprises in India.
                            </motion.p>
                        </div>

                        <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 sm:gap-6">
                            {stats.map((s, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white border border-secondary/10 rounded-2xl p-4 sm:p-6 flex flex-col items-center text-center group hover:shadow-xl transition-all"
                                >
                                    <div className="p-2 sm:p-3 bg-background rounded-xl text-primary mb-3 sm:mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                        <s.icon size={20} />
                                    </div>
                                    <div className="text-xl sm:text-3xl font-mono font-bold text-text mb-1">{s.value}</div>
                                    <div className="text-[9px] sm:text-[10px] text-text/40 uppercase tracking-widest leading-tight">{s.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-12 md:py-24 bg-background relative overflow-hidden">
                <div className="container px-4 sm:px-6 mx-auto relative z-10">
                    <div className="grid sm:grid-cols-2 gap-6 md:gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white border border-secondary/10 p-6 md:p-12 rounded-[1.5rem] md:rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 group"
                        >
                            <div className="w-14 h-14 md:w-20 md:h-20 bg-background rounded-2xl flex items-center justify-center mb-5 md:mb-8 p-3 md:p-4 shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform duration-500">
                                <img src="/logo/mission.png" alt="Mission Logo" className="w-full h-full object-contain" />
                            </div>
                            <h2 className="text-2xl md:text-4xl font-display font-bold mb-3 md:mb-6 text-heading">Our Mission</h2>
                            <p className="text-text/70 text-sm md:text-lg leading-relaxed">
                                To empower Indian businesses by providing reliable, skilled, and compliant workforce solutions that drive industrial growth and operational excellence.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white border border-secondary/10 p-6 md:p-12 rounded-[1.5rem] md:rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 group"
                        >
                            <div className="w-14 h-14 md:w-20 md:h-20 bg-background rounded-2xl flex items-center justify-center mb-5 md:mb-8 p-3 md:p-4 shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform duration-500">
                                <img src="/logo/vision.png" alt="Vision Logo" className="w-full h-full object-contain" />
                            </div>
                            <h2 className="text-2xl md:text-4xl font-display font-bold mb-3 md:mb-6 text-heading">Our Vision</h2>
                            <p className="text-text/70 text-sm md:text-lg leading-relaxed">
                                To become India&apos;s most trusted and innovative institutional workforce provider, setting the gold standard in compliance and client partnership.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* National Reach Section */}
            <section className="py-12 md:py-24 bg-white relative overflow-hidden">
                <div className="container px-4 sm:px-6 mx-auto">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-display font-medium text-heading mb-4 md:mb-6">Our National <span className="text-primary">Footprint.</span></h2>
                            <p className="text-base md:text-lg text-text/70 leading-relaxed mb-6">
                                We operate across all major industrial hubs in India, ensuring that your enterprise receives consistent, high-quality service regardless of location.
                            </p>
                            <div className="space-y-3">
                                {[
                                    "Presence in 25+ Cities",
                                    "Regional Deployment Centers",
                                    "Localized Recruitment Channels",
                                    "24/7 Operations Support"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div>
                                        <span className="text-text/80 font-medium text-sm md:text-base">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative min-h-[300px] sm:min-h-[400px] md:min-h-[550px] bg-background rounded-[2rem] md:rounded-[3.5rem] border border-secondary/20 overflow-hidden shadow-2xl group"
                        >
                            <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    frameBorder="0"
                                    scrolling="no"
                                    marginHeight={0}
                                    marginWidth={0}
                                    src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=India&amp;t=p&amp;z=5&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                                    className="scale-110"
                                ></iframe>
                            </div>

                            {/* Pointer Overlays */}
                            <div className="absolute inset-0 z-10 pointer-events-none">
                                {[
                                    { name: "Delhi", t: "28%", l: "41%" },
                                    { name: "Mumbai", t: "62%", l: "32%" },
                                    { name: "Pune", t: "66%", l: "35%" },
                                    { name: "Indore", t: "51%", l: "41%" },
                                    { name: "Bangalore", t: "82%", l: "44%" },
                                    { name: "Kolkata", t: "51%", l: "74%" },
                                    { name: "Chennai", t: "85%", l: "57%" },
                                    { name: "Ahmedabad", t: "53%", l: "28%" },
                                    { name: "Hyderabad", t: "70%", l: "49%" },
                                ].map((city, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        transition={{ delay: 0.05 * i, type: "spring" }}
                                        viewport={{ once: true }}
                                        className="absolute group z-20 pointer-events-auto"
                                        style={{ top: city.t, left: city.l }}
                                    >
                                        <div className="relative">
                                            <div className="absolute -inset-3 bg-primary/20 rounded-full animate-ping group-hover:bg-primary/40 transition-colors"></div>
                                            <div className="relative w-4 h-4 bg-white rounded-full flex items-center justify-center border-2 border-primary group-hover:scale-125 transition-transform shadow-lg shadow-primary/50">
                                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                            </div>
                                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-text text-white text-[10px] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 pointer-events-none whitespace-nowrap shadow-xl border border-white/10">
                                                {city.name}
                                                <div className="absolute top-full left-1/2 -translate-x-1/2 border-x-[6px] border-x-transparent border-t-[6px] border-t-text"></div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-white/90 backdrop-blur-md border border-secondary/20 px-3 sm:px-5 py-2 sm:py-3 rounded-full shadow-lg z-30 flex items-center gap-2 sm:gap-3">
                                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                                <span className="text-[9px] sm:text-[10px] font-bold text-text tracking-widest uppercase">Live Operational Grid</span>
                            </div>

                            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-text text-white p-3 sm:p-5 rounded-2xl sm:rounded-3xl shadow-2xl z-30 border border-white/10">
                                <div className="flex items-center gap-3 sm:gap-4">
                                    <div>
                                        <div className="text-base sm:text-xl font-bold font-mono">25+ Cities</div>
                                        <div className="text-[8px] sm:text-[9px] text-white/40 uppercase tracking-widest">Active Hubs</div>
                                    </div>
                                    <div className="w-[1px] h-6 sm:h-8 bg-white/20"></div>
                                    <Globe size={20} className="text-secondary" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-12 md:py-24">
                <div className="container px-4 sm:px-6 mx-auto">
                    <div className="text-center mb-10 md:mb-16">
                        <h2 className="text-3xl md:text-4xl font-display font-medium text-heading tracking-tight">What We Stand For.</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                        {values.map((v, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-6 md:p-8 border border-secondary/10 rounded-2xl hover:bg-white hover:shadow-xl transition-all"
                            >
                                <v.icon size={28} className="text-primary mb-4 md:mb-6" />
                                <h3 className="text-lg md:text-xl font-bold text-heading mb-3 md:mb-4">{v.title}</h3>
                                <p className="text-text/70 leading-relaxed text-sm">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Contact />
        </main>
    );
}
