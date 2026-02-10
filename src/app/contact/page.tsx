"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Clock, Globe } from "lucide-react";
import Contact from "@/components/sections/Contact";

export default function ContactPage() {
    return (
        <main className="pt-20 md:pt-32 min-h-screen bg-slate-50">
            <div className="container px-6 mx-auto py-10 md:py-20">
                <div className="grid lg:grid-cols-12 gap-16 items-start">
                    {/* Left side info */}
                    <div className="lg:col-span-5 pt-8">
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-electric font-mono text-sm tracking-widest uppercase mb-4 block"
                        >
                            Connect With Us
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-display font-medium text-midnight tracking-tight leading-tight mb-8"
                        >
                            Let's Start a <span className="text-electric">Partnership.</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-lg text-slate-600 mb-12"
                        >
                            Whether you're scaling a warehouse or looking for professional facility management, our team is ready to deliver.
                        </motion.p>

                        <div className="grid gap-8">
                            {[
                                { icon: MapPin, title: "Our Headquarters", detail: "123, Industrial Area, Vijay Nagar, Indore, MP 452010" },
                                { icon: Phone, title: "Phone / WhatsApp", detail: "+91 98765 43210" },
                                { icon: Mail, title: "Email Support", detail: "info@weworkindia.com" },
                                { icon: Clock, title: "Operating Hours", detail: "Mon - Sat: 09:00 AM - 07:00 PM" }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + (i * 0.1) }}
                                    className="flex gap-6 items-start group"
                                >
                                    <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-electric group-hover:border-electric/30 transition-all shadow-sm">
                                        <item.icon size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-midnight mb-1">{item.title}</h3>
                                        <p className="text-slate-500 text-sm leading-relaxed">{item.detail}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-16 p-8 bg-midnight rounded-3xl text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-electric/20 rounded-full blur-[40px]"></div>
                            <div className="relative z-10 flex items-center gap-6">
                                <div className="w-14 h-14 bg-electric rounded-full flex items-center justify-center">
                                    <MessageCircle size={32} />
                                </div>
                                <div>
                                    <div className="font-bold text-lg">Instant Support</div>
                                    <p className="text-slate-400 text-sm">Average response time: 30 minutes</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right side form - reusing component */}
                    <div className="lg:col-span-7">
                        <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden p-6 md:p-12">
                            <Contact minimal={true} />
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
