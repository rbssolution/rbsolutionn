"use client";

import { motion } from "framer-motion";
import { Users, ShieldCheck, Globe, Award, TrendingUp, Handshake } from "lucide-react";
import { Button } from "@/components/ui/Button";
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
        <main className="pt-20 md:pt-32 min-h-screen bg-white">
            {/* Intro section */}
            <section className="py-12 md:py-24 relative overflow-hidden">
                <div className="container px-6 mx-auto relative z-10">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2">
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-electric font-mono text-sm tracking-widest uppercase mb-4 block"
                            >
                                Company Legacy
                            </motion.span>
                            <motion.h1
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl md:text-7xl font-display font-medium text-midnight tracking-tight leading-[1.1] mb-8"
                            >
                                Building the <span className="text-electric">Backbone</span> of Indian Industry.
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-xl text-slate-600 leading-relaxed mb-8"
                            >
                                We Work India Enterprises was founded with a singular vision: to bridge the gap between India's immense talent pool and the growing demands of the industrial sector.
                            </motion.p>
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-lg text-slate-500 leading-relaxed"
                            >
                                Today, we stand as one of the most trusted names in workforce solutions, providing end-to-end manpower and facility services to some of the largest enterprises in India. Our commitment to compliance and operational precision has made us a preferred partner for industry leaders.
                            </motion.p>
                        </div>

                        <div className="lg:w-1/2 grid grid-cols-2 gap-6">
                            {stats.map((s, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all"
                                >
                                    <div className="p-3 bg-white rounded-xl text-electric mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                        <s.icon size={24} />
                                    </div>
                                    <div className="text-3xl font-mono font-bold text-midnight mb-1">{s.value}</div>
                                    <div className="text-[10px] text-slate-400 uppercase tracking-widest">{s.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-12 md:py-24 bg-white relative overflow-hidden">
                <div className="container px-6 mx-auto relative z-10">
                    <div className="grid md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-slate-50 border border-slate-200 p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-sm hover:shadow-xl hover:bg-white transition-all duration-500 group"
                        >
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl flex items-center justify-center mb-6 md:mb-8 p-3 md:p-4 shadow-lg shadow-electric/10 group-hover:scale-110 transition-transform duration-500">
                                <img src="/logo/mission.png" alt="Mission Logo" className="w-full h-full object-contain" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 md:mb-6 text-midnight">Our Mission</h2>
                            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                                To empower Indian businesses by providing reliable, skilled, and compliant workforce solutions that drive industrial growth and operational excellence.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-slate-50 border border-slate-200 p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-sm hover:shadow-xl hover:bg-white transition-all duration-500 group"
                        >
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl flex items-center justify-center mb-6 md:mb-8 p-3 md:p-4 shadow-lg shadow-electric/10 group-hover:scale-110 transition-transform duration-500">
                                <img src="/logo/vision.png" alt="Vision Logo" className="w-full h-full object-contain" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 md:mb-6 text-midnight">Our Vision</h2>
                            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                                To become India's most trusted and innovative institutional workforce provider, setting the gold standard in compliance and client partnership.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* National Reach Section */}
            <section className="py-12 md:py-24 bg-slate-50 relative overflow-hidden">
                <div className="container px-6 mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl font-display font-medium text-midnight mb-6">Our National <span className="text-electric">Footprint.</span></h2>
                            <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                We operate across all major industrial hubs in India, ensuring that your enterprise receives consistent, high-quality service regardless of location.
                            </p>
                            <div className="space-y-4">
                                {[
                                    "Presence in 25+ Cities",
                                    "Regional Deployment Centers",
                                    "Localized Recruitment Channels",
                                    "24/7 Operations Support"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-electric"></div>
                                        <span className="text-slate-700 font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative min-h-[350px] md:min-h-[550px] bg-slate-100 rounded-[2rem] md:rounded-[3.5rem] border border-slate-200 overflow-hidden shadow-2xl group"
                        >
                            {/* Real Map Layer (Iframe) */}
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
                                            <div className="absolute -inset-3 bg-electric/20 rounded-full animate-ping group-hover:bg-electric/40 transition-colors"></div>
                                            <div className="relative w-4 h-4 bg-white rounded-full flex items-center justify-center border-2 border-electric group-hover:scale-125 transition-transform shadow-lg shadow-electric/50">
                                                <div className="w-1.5 h-1.5 bg-electric rounded-full"></div>
                                            </div>

                                            {/* Tooltip */}
                                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-midnight text-white text-[10px] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 pointer-events-none whitespace-nowrap shadow-xl border border-white/10">
                                                {city.name}
                                                <div className="absolute top-full left-1/2 -translate-x-1/2 border-x-[6px] border-x-transparent border-t-[6px] border-t-midnight"></div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Status Overlay */}
                            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md border border-slate-200 px-5 py-3 rounded-full shadow-lg z-30 hidden md:flex items-center gap-3">
                                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                                <span className="text-[10px] font-bold text-midnight tracking-widest uppercase">Live Operational Grid</span>
                            </div>

                            <div className="absolute bottom-6 right-6 bg-midnight text-white p-5 rounded-3xl shadow-2xl z-30 hidden md:block border border-white/10">
                                <div className="flex items-center gap-4">
                                    <div>
                                        <div className="text-xl font-bold font-mono">25+ Cities</div>
                                        <div className="text-[9px] text-slate-400 uppercase tracking-widest">Active Hubs</div>
                                    </div>
                                    <div className="w-[1px] h-8 bg-white/20"></div>
                                    <Globe size={24} className="text-electric" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-12 md:py-24">
                <div className="container px-6 mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-display font-medium text-midnight tracking-tight">What We Stand For.</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {values.map((v, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors"
                            >
                                <v.icon size={32} className="text-electric mb-6" />
                                <h3 className="text-xl font-bold text-midnight mb-4">{v.title}</h3>
                                <p className="text-slate-600 leading-relaxed text-sm">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


            <Contact />
        </main>
    );
}
