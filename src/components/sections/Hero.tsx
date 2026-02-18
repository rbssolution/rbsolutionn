"use client";

import { useRouter } from "next/navigation";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import TextType from "@/components/ui/TextType";
import {
    Users, Building2, MapPin, ArrowRight, ShieldCheck, Zap,
    TrendingUp, CheckCircle2, Clock, Star, Activity, Award
} from "lucide-react";

// Animated counter hook
function useCounter(target: number, duration: number = 2, delay: number = 0) {
    const [value, setValue] = useState(0);
    useEffect(() => {
        const timer = setTimeout(() => {
            const controls = animate(0, target, {
                duration,
                ease: "easeOut",
                onUpdate: (v) => setValue(Math.round(v)),
            });
            return controls.stop;
        }, delay * 1000);
        return () => clearTimeout(timer);
    }, [target, duration, delay]);
    return value;
}

// Live activity feed items
const activityItems = [
    { icon: CheckCircle2, color: "text-green-500", bg: "bg-green-50", label: "Worker Deployed", loc: "Mumbai, MH", time: "2m ago" },
    { icon: ShieldCheck, color: "text-primary", bg: "bg-primary/10", label: "Compliance Verified", loc: "Pune, MH", time: "5m ago" },
    { icon: Users, color: "text-orange-500", bg: "bg-orange-50", label: "Team Onboarded", loc: "Delhi, NCR", time: "12m ago" },
    { icon: Star, color: "text-yellow-500", bg: "bg-yellow-50", label: "Client Rated 5★", loc: "Bengaluru, KA", time: "18m ago" },
];

export default function Hero() {
    const router = useRouter();
    const deployed = useCounter(4872, 2.5, 0.5);
    const clients = useCounter(120, 2, 0.8);
    const compliance = useCounter(100, 2.2, 1);

    return (
        <section className="relative w-full min-h-screen pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden flex flex-col justify-center bg-background">
            {/* Liquid Background Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[100px] animate-float"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/5 rounded-full animate-orbit opacity-20"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-secondary/10 rounded-full opacity-10"></div>
            </div>

            <div className="container relative z-10 px-6 mx-auto">
                <div className="grid lg:grid-cols-12 gap-12 xl:gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        className="lg:col-span-7"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary font-mono text-[10px] tracking-[0.2em] uppercase mb-8">
                            <Zap size={12} className="animate-pulse" />
                            Premium Workforce Solutions
                        </div>

                        <div className="min-h-[200px] md:min-h-[260px] lg:min-h-[380px] flex items-center">
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-heading mb-8 leading-[1.05] w-full">
                                <TextType
                                    text={[
                                        "Empowering India's Industrial Growth",
                                        "Reliable Manpower, Zero Compliance Risks",
                                        "The Future of Workforce Excellence"
                                    ]}
                                    typingSpeed={120}
                                    pauseDuration={2500}
                                    deletingSpeed={70}
                                    showCursor
                                    cursorCharacter={
                                        <span className="inline-block w-3 h-3 md:w-5 md:h-5 bg-cta rounded-full shadow-[0_0_15px_rgba(249,115,22,0.6)] align-middle ml-2" />
                                    }
                                    className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cta to-primary animate-gradient-text bg-[length:200%_auto]"
                                />
                            </h1>
                        </div>

                        <p className="text-xl md:text-2xl text-text/80 mb-12 max-w-2xl leading-relaxed font-light">
                            Revolutionizing manpower supply and facility management across India with 100% compliance and tech-enabled reliability.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 items-center">
                            <Button
                                variant="default"
                                size="lg"
                                className="h-16 px-12 text-lg shadow-xl hover:shadow-primary/30 transition-all rounded-2xl group relative overflow-hidden"
                                onClick={() => router.push('/contact')}
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Start Your Project <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </Button>

                            <div className="flex items-center gap-4 py-2 px-6 rounded-2xl bg-white/50 border border-secondary/20 backdrop-blur-sm">
                                <ShieldCheck className="text-green-600" size={24} />
                                <div className="text-left">
                                    <div className="text-[10px] font-mono text-text/40 uppercase tracking-wider">Status</div>
                                    <div className="text-sm font-bold text-text">ISO 9001 Certified</div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-20 grid grid-cols-3 gap-8">
                            {[
                                { label: "Skilled Personnel", val: "5k+", icon: Users },
                                { label: "Corporate Clients", val: "120+", icon: Building2 },
                                { label: "Operations Hubs", val: "15+", icon: MapPin }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 + (i * 0.1) }}
                                    className="relative group"
                                >
                                    <div className="text-3xl md:text-4xl font-display font-bold text-heading mb-1 group-hover:text-primary transition-colors">
                                        {stat.val}
                                    </div>
                                    <div className="text-[11px] font-mono text-text/50 uppercase tracking-widest leading-tight">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* ── RIGHT: Workforce Command Center Dashboard ── */}
                    <motion.div
                        className="lg:col-span-5 relative hidden lg:block"
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
                    >
                        {/* Ambient glow */}
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/8 blur-[90px] rounded-full pointer-events-none" />

                        {/* Main Dashboard Card */}
                        <div
                            className="relative rounded-3xl overflow-hidden shadow-2xl"
                            style={{
                                background: "rgba(255,255,255,0.72)",
                                backdropFilter: "blur(24px)",
                                border: "1px solid rgba(124,58,237,0.12)",
                            }}
                        >
                            {/* Top accent line */}
                            <div className="h-[3px] w-full bg-gradient-to-r from-primary via-cta to-secondary" />

                            <div className="p-6 space-y-5">
                                {/* Header */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                                            <Activity size={18} className="text-white" />
                                        </div>
                                        <div>
                                            <div className="text-[11px] font-mono text-text/40 uppercase tracking-widest">Live Dashboard</div>
                                            <div className="text-sm font-bold text-heading">Workforce Command Center</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 border border-green-200">
                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                        <span className="text-[10px] font-bold text-green-700 uppercase tracking-wide">Live</span>
                                    </div>
                                </div>

                                {/* KPI Row */}
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { label: "Deployed", value: deployed, suffix: "", color: "text-primary", bg: "bg-primary/8", icon: Users },
                                        { label: "Clients", value: clients, suffix: "+", color: "text-cta", bg: "bg-orange-50", icon: Building2 },
                                        { label: "Compliance", value: compliance, suffix: "%", color: "text-green-600", bg: "bg-green-50", icon: ShieldCheck },
                                    ].map((kpi, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 16 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.6 + i * 0.12 }}
                                            className={`${kpi.bg} rounded-2xl p-3.5 flex flex-col gap-1`}
                                        >
                                            <kpi.icon size={14} className={`${kpi.color} opacity-70`} />
                                            <div className={`text-2xl font-display font-bold ${kpi.color}`}>
                                                {kpi.value.toLocaleString()}{kpi.suffix}
                                            </div>
                                            <div className="text-[10px] font-mono text-text/50 uppercase tracking-wider">{kpi.label}</div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Deployment Progress Bar */}
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[11px] font-mono text-text/50 uppercase tracking-wider">Monthly Deployment Target</span>
                                        <span className="text-[11px] font-bold text-primary">87%</span>
                                    </div>
                                    <div className="h-2 w-full bg-primary/10 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                                            initial={{ width: 0 }}
                                            animate={{ width: "87%" }}
                                            transition={{ duration: 1.8, ease: "easeOut", delay: 0.8 }}
                                        />
                                    </div>
                                    <div className="flex justify-between">
                                        {["Manufacturing", "Logistics", "Facility", "IT"].map((seg, i) => (
                                            <div key={i} className="flex items-center gap-1">
                                                <div className="w-1.5 h-1.5 rounded-full" style={{ background: `hsl(${260 + i * 20}, 70%, ${55 + i * 5}%)` }} />
                                                <span className="text-[9px] text-text/40 font-mono">{seg}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Live Activity Feed */}
                                <div className="space-y-2">
                                    <div className="text-[10px] font-mono text-text/40 uppercase tracking-widest mb-1">Recent Activity</div>
                                    {activityItems.map((item, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 1 + i * 0.15 }}
                                            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-primary/4 transition-colors cursor-default"
                                        >
                                            <div className={`w-7 h-7 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                                                <item.icon size={13} className={item.color} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="text-[11px] font-semibold text-text truncate">{item.label}</div>
                                                <div className="text-[10px] text-text/40 font-mono">{item.loc}</div>
                                            </div>
                                            <div className="text-[9px] text-text/30 font-mono flex-shrink-0">{item.time}</div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Floating Compliance Badge */}
                        <motion.div
                            className="absolute -bottom-5 -left-10 z-20"
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div
                                className="flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl"
                                style={{
                                    background: "rgba(255,255,255,0.85)",
                                    backdropFilter: "blur(20px)",
                                    border: "1px solid rgba(124,58,237,0.15)",
                                }}
                            >
                                <div className="relative w-10 h-10 flex-shrink-0">
                                    <svg viewBox="0 0 40 40" className="w-10 h-10 -rotate-90">
                                        <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(124,58,237,0.1)" strokeWidth="3.5" />
                                        <motion.circle
                                            cx="20" cy="20" r="16" fill="none"
                                            stroke="url(#complianceGrad)" strokeWidth="3.5"
                                            strokeLinecap="round"
                                            strokeDasharray={`${2 * Math.PI * 16}`}
                                            initial={{ strokeDashoffset: 2 * Math.PI * 16 }}
                                            animate={{ strokeDashoffset: 2 * Math.PI * 16 * 0.0 }}
                                            transition={{ duration: 2, ease: "easeOut", delay: 1.2 }}
                                        />
                                        <defs>
                                            <linearGradient id="complianceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" stopColor="#7C3AED" />
                                                <stop offset="100%" stopColor="#F97316" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Award size={14} className="text-primary" />
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-mono text-text/40 uppercase tracking-wider">Compliance Score</div>
                                    <div className="text-sm font-bold text-text">100% Verified</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Trend Badge */}
                        <motion.div
                            className="absolute -top-4 -right-6 z-20"
                            animate={{ y: [0, 6, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        >
                            <div
                                className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl shadow-lg"
                                style={{
                                    background: "rgba(255,255,255,0.88)",
                                    backdropFilter: "blur(16px)",
                                    border: "1px solid rgba(249,115,22,0.2)",
                                }}
                            >
                                <div className="w-7 h-7 rounded-lg bg-orange-50 flex items-center justify-center">
                                    <TrendingUp size={13} className="text-cta" />
                                </div>
                                <div>
                                    <div className="text-[9px] font-mono text-text/40 uppercase tracking-wider">Growth</div>
                                    <div className="text-xs font-bold text-cta">+34% YoY</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent md:block hidden"></div>
        </section>
    );
}
