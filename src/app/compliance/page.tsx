"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldAlert, FileSearch, Scale, CheckCircle, ClipboardList, BookOpen, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const standards = [
    { title: "PF & ESIC", desc: "100% timely deposit of Provident Fund and Employee State Insurance contributions with transparent reporting." },
    { title: "Labor Licenses", desc: "Valid RC/Labor licenses for every state and city we operate in, ensuring no legal breaks." },
    { title: "Minimum Wages", desc: "Strict adherence to the Minimum Wages Act of relevant State Governments, ensuring fair compensation." },
    { title: "Statutory Audits", desc: "Quarterly internal audits to ensure all documentation and payments are beyond reproach." },
];

export default function CompliancePage() {
    const router = useRouter();
    return (
        <main className="pt-20 md:pt-32 min-h-screen bg-background">
            <div className="container px-4 sm:px-6 mx-auto py-10 md:py-20">
                <div className="text-center max-w-3xl mx-auto mb-10 md:mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block"
                    >
                        Zero Risk Partnership
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl sm:text-4xl md:text-6xl font-display font-medium text-heading tracking-tight mb-5 md:mb-8"
                    >
                        Compliance is Our <span className="text-primary">Non-Negotiable.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-lg text-text/70 leading-relaxed"
                    >
                        In the workforce industry, compliance isn't just a checkbox—it's the foundation of trust. We handle all statutory liabilities so you can focus on core business growth.
                    </motion.p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-24">
                    {/* Compliance Framework */}
                    <div className="space-y-6">
                        <h2 className="text-2xl sm:text-3xl font-display font-bold text-heading mb-5 md:mb-8">Our Compliance Framework</h2>
                        {standards.map((s, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex gap-4 sm:gap-6 p-5 sm:p-6 bg-white border border-primary/10 rounded-2xl shadow-sm hover:shadow-xl transition-all"
                            >
                                <div className="w-12 h-12 bg-background rounded-xl flex items-center justify-center text-text shrink-0">
                                    <CheckCircle size={24} className="text-green-500" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-heading mb-2">{s.title}</h3>
                                    <p className="text-text/60 text-sm leading-relaxed">{s.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Why it Matters — Light Mode */}
                    <div className="bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-6 sm:p-8 md:p-12 text-white relative overflow-hidden self-start">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-cta/15 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                        <div className="relative z-10">
                            <ShieldAlert size={48} className="text-white/80 mb-8" />
                            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-5 md:mb-8">Why Compliance <br /> Matters to You.</h2>
                            <ul className="space-y-6">
                                {[
                                    "Protects you from principal employer liabilities.",
                                    "Ensures zero work stoppages due to labor disputes.",
                                    "Builds your brand as an ethical enterprise.",
                                    "Guarantee of 100% verified and documented staff."
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4 items-start">
                                        <AlertCircle size={20} className="text-cta shrink-0 mt-1" />
                                        <span className="text-white/80 leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-12 p-6 bg-white/10 border border-white/15 rounded-2xl">
                                <div className="flex items-center gap-4 mb-3">
                                    <FileSearch className="text-cta" size={20} />
                                    <span className="font-bold text-white">Transparency Guarantee</span>
                                </div>
                                <p className="text-xs text-white/50">
                                    Get a dedicated compliance portal to download monthly challans, contribution histories, and insurance documents for every worker deployed at your site.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white border border-primary/10 rounded-3xl p-8 sm:p-12 text-center">
                    <Scale size={48} className="text-primary mx-auto mb-8" />
                    <h2 className="text-3xl font-display font-bold text-heading mb-6">Audited for Your Confidence.</h2>
                    <p className="text-text/70 mb-10 max-w-2xl mx-auto">
                        We welcome and encourage client-side audits. Our data rooms are always ready with updated records to demonstrate our adherence to the law.
                    </p>
                    <Button
                        variant="default"
                        onClick={() => router.push('/contact')}
                        className="bg-cta hover:bg-white hover:text-cta transition-all shadow-lg shadow-cta/20"
                    >
                        Download Compliance Deck
                    </Button>
                </div>
            </div>
        </main>
    );
}
