"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Users, Building2, MapPin, MessageCircle, ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
    const router = useRouter();

    return (
        <section className="relative w-full min-h-screen pt-20 md:pt-32 pb-12 md:pb-20 overflow-hidden flex flex-col justify-center bg-slate-50 selection:bg-electric/20">
            {/* Dynamic Ambient Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
                <div className="absolute top-[-20%] left-[20%] w-[800px] h-[800px] bg-electric/[0.03] rounded-full blur-[120px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] bg-sky-100/30 rounded-full blur-[100px] animate-float"></div>
                <div className="absolute top-[20%] right-[20%] w-[400px] h-[400px] bg-indigo-50/20 rounded-full blur-[80px]"></div>
            </div>

            <div className="container relative z-10 px-6 mx-auto grid lg:grid-cols-12 gap-12 items-center">
                {/* Left Content */}
                <motion.div
                    className="lg:col-span-7"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm mb-8 hover:bg-slate-50 transition-colors cursor-default">
                        <span className="flex h-4 w-4 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
                        </span>
                        <span className="text-xs font-mono text-slate-600 tracking-widest uppercase">
                            PAN-India Operations • ISO Certified
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-medium tracking-tight text-midnight mb-8 leading-[1.1]">
                        Powering Businesses With <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric via-midnight to-sky-500 animate-gradient-text">
                            Reliable Workforce Solutions
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed font-light">
                        We Work India Enterprises delivers end-to-end manpower supply, facility services, industrial support, and operational solutions across India.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 items-start">
                        <Button
                            variant="default"
                            size="lg"
                            className="h-14 px-10 text-base shadow-[0_4px_14px_0_rgba(76,111,255,0.39)] hover:shadow-[0_6px_20px_rgba(76,111,255,0.23)] hover:bg-electric-hover transition-all text-white font-bold rounded-none skew-x-[-10deg]"
                            onClick={() => router.push('/contact')}
                        >
                            <span className="skew-x-[10deg] flex items-center gap-2">
                                Get a Quote <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Button>
                        <Button variant="outline" size="lg" className="h-14 px-10 text-base border-slate-200 hover:bg-green-50 hover:text-green-600 hover:border-green-200 text-midnight rounded-none skew-x-[-10deg] group" onClick={() => window.open('https://wa.me/919876543210', '_blank')}>
                            <span className="skew-x-[10deg] flex items-center gap-2">
                                <MessageCircle size={24} className="text-green-500" /> WhatsApp Us
                            </span>
                        </Button>
                    </div>

                    <div className="mt-16 pt-8 border-t border-slate-200 grid grid-cols-3 gap-6">
                        {[
                            { label: "Workers", val: "500+", icon: Users },
                            { label: "Clients", val: "100+", icon: Building2 },
                            { label: "Cities", val: "10+", icon: MapPin }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + (i * 0.1) }}
                                className="relative group overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-slate-50/50 backdrop-blur-xl border border-slate-200/60 rounded-2xl group-hover:border-electric/30 transition-all duration-300 shadow-sm group-hover:shadow-xl group-hover:-translate-y-1" />

                                {/* Hover Accent Line */}
                                <div className="absolute top-0 left-0 w-[2px] h-0 bg-electric group-hover:h-full transition-all duration-500" />

                                <div className="relative p-5 z-10">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-electric/5 flex items-center justify-center text-electric group-hover:bg-electric group-hover:text-white transition-all duration-500 shadow-inner">
                                            <stat.icon size={22} strokeWidth={1.5} />
                                        </div>
                                        <div className="h-[1px] flex-1 bg-slate-100 group-hover:bg-electric/10 transition-colors" />
                                    </div>

                                    <div className="space-y-1">
                                        <div className="text-3xl font-mono font-bold text-midnight tracking-tight flex items-baseline gap-0.5">
                                            {stat.val}
                                        </div>
                                        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-[0.2em] font-medium group-hover:text-electric/70 transition-colors">
                                            {stat.label}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Right Dashboard UI */}
                <motion.div
                    className="lg:col-span-5 relative flex justify-center lg:justify-end lg:-translate-y-24"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, rotateX: 5 }}
                        animate={{ opacity: 1, scale: 1.25, rotateX: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative z-10 lg:origin-right"
                    >
                        <img
                            src="/hero.png"
                            alt="Workforce Dashboard"
                            className="w-full h-auto object-contain drop-shadow-2xl rounded-2xl"
                        />

                        {/* Decorative background glow matching the previous design */}
                        <div className="absolute -bottom-10 -left-10 w-full h-full bg-sky-200/20 rounded-full blur-[80px] -z-10"></div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 1, duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] text-slate-400 uppercase tracking-[0.2em]">Explore Our Services</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-slate-300 to-transparent"></div>
            </motion.div>
        </section>
    );
}
