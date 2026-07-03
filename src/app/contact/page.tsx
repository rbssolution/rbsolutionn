"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, Clock, ShieldCheck, Phone } from "lucide-react";
import Contact from "@/components/sections/Contact";

export default function ContactPage() {
    return (
        <main className="pt-20 md:pt-32 min-h-screen bg-background">
            <div className="container px-4 sm:px-6 mx-auto py-8 md:py-20 pt-6">
                {/* Header */}
                <div className="text-center mb-10 md:mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-primary font-mono text-xs sm:text-sm tracking-widest uppercase mb-4 block"
                    >
                        Connect With Us
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-heading tracking-tight leading-tight mb-4 md:mb-6"
                    >
                        Let&apos;s Start a <span className="text-primary">Partnership.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-base sm:text-lg text-text/70 max-w-xl mx-auto"
                    >
                        Whether you&apos;re scaling a warehouse or looking for professional facility management, our team is ready to deliver.
                    </motion.p>
                </div>

                <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                    {/* Left side info */}
                    <div className="lg:col-span-5 space-y-6">
                        {[
                            { icon: Mail, title: "Email Support", detail: "raghuvendrabposulution@gmail.com" },
                            { icon: Phone, title: "Phone", detail: "+91 8750454030" },
                            { icon: ShieldCheck, title: "UDYAM Registration", detail: "UDYAM-UP-28-0191694" },
                            { icon: Clock, title: "Operating Hours", detail: "Mon – Sat: 09:00 AM – 07:00 PM" }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + (i * 0.1) }}
                                className="flex gap-4 sm:gap-6 items-start group bg-white rounded-2xl p-5 sm:p-6 border border-primary/10 shadow-sm hover:shadow-md transition-all sm:flex-row"
                            >
                                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-background rounded-xl border border-primary/10 flex items-center justify-center text-text/40 group-hover:text-primary group-hover:border-primary/30 transition-all shadow-sm shrink-0">
                                    <item.icon size={22} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-heading mb-1 text-sm sm:text-base">{item.title}</h3>
                                    <p className="text-text/60 text-xs sm:text-sm leading-relaxed break-all">{item.detail}</p>
                                </div>
                            </motion.div>
                        ))}

                        <div className="p-6 sm:p-8 bg-gradient-to-br from-primary to-primary/90 rounded-3xl text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-cta/20 rounded-full blur-[40px]"></div>
                            <div className="relative z-10 flex flex-row items-center gap-4 sm:gap-6">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                                    <MessageCircle size={28} />
                                </div>
                                <div className="min-w-0">
                                    <div className="font-bold text-base sm:text-lg">Instant Support</div>
                                    <p className="text-white/60 text-xs sm:text-sm">Response time: ~30 mins</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right side form */}
                    <div className="lg:col-span-7">
                        <div className="bg-white rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem] border border-primary/10 shadow-2xl overflow-hidden p-5 sm:p-8 md:p-12">
                            <Contact minimal={true} />
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
