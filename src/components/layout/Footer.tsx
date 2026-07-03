"use client";

import Link from "next/link";
import { Linkedin, Instagram, Facebook, Mail, ShieldCheck, ArrowUpRight, Phone, MapPin } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gradient-to-b from-background to-primary/5 pt-24 pb-12 relative overflow-hidden text-sm border-t border-primary/10">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[radial-gradient(#1E40AF_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]"></div>

            <div className="container px-6 mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
                    <div className="md:col-span-5">
                        <Link href="/" className="inline-block mb-10 group">
                            <img
                                src="/logo.svg"
                                alt="Raghavendra BPO Solution Logo"
                                className="h-16 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-text/60 mb-6 leading-relaxed max-w-md text-lg font-light">
                            Delivering excellence in information service activities and business process outsourcing solutions with 100% compliance.
                        </p>
                        <div className="flex items-start gap-3 mb-4 text-text/60">
                            <MapPin size={16} className="text-primary shrink-0 mt-1" />
                            <span className="text-sm leading-relaxed">Sector 62, No. 2103A, Plot No. A41, New Okhla, Industrial Area Phase 2, Noida, UP - 201301</span>
                        </div>
                        <div className="flex items-center gap-3 mb-8 text-text/60">
                            <Phone size={16} className="text-primary shrink-0" />
                            <a href="tel:+918750454030" className="text-sm hover:text-primary transition-colors">+91 8750454030</a>
                        </div>
                        <div className="flex gap-4">
                            {[Linkedin, Facebook, Instagram].map((Icon, i) => (
                                <div key={i} className="w-12 h-12 bg-primary/5 border border-primary/10 rounded-2xl flex items-center justify-center text-text/40 hover:text-white hover:bg-primary transition-all cursor-pointer shadow-sm group">
                                    <Icon size={20} className="group-hover:scale-110 transition-transform" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-2 md:col-start-7">
                        <h4 className="text-heading font-bold mb-8 text-lg">Solutions</h4>
                        <ul className="space-y-4 text-text/50">
                            {[
                                { name: "Manpower", href: "/services" },
                                { name: "FM Services", href: "/services" },
                                { name: "Compliance", href: "/compliance" },
                                { name: "Industries", href: "/industries" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="hover:text-primary transition-colors flex items-center gap-2 group">
                                        {link.name}
                                        <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-heading font-bold mb-8 text-lg">Company</h4>
                        <ul className="space-y-4 text-text/50">
                            {[
                                { name: "About Story", href: "/about" },
                                { name: "Case Studies", href: "/case-studies" },
                                { name: "FAQ", href: "/faq" },
                                { name: "Contact", href: "/contact" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="hover:text-primary transition-colors flex items-center gap-2 group">
                                        {link.name}
                                        <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-heading font-bold mb-8 text-lg">Contact</h4>
                        <ul className="space-y-6 text-text/50">
                            <li className="group cursor-pointer">
                                <div className="text-[10px] uppercase tracking-widest mb-1 text-text/30">Inquiries</div>
                                <a href="mailto:raghuvendrabposulution@gmail.com" className="text-text/70 hover:text-primary transition-colors break-all text-sm">
                                    raghuvendrabposulution@gmail.com
                                </a>
                            </li>
                            <li>
                                <div className="text-[10px] uppercase tracking-widest mb-1 text-text/30">Registration</div>
                                <div className="flex items-center gap-2 text-text/70">
                                    <ShieldCheck size={16} className="text-primary" />
                                    <span className="text-sm">UDYAM-UP-28-0191694</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-text/30 font-mono text-xs">
                        © {currentYear} RAGHAVENDRA BPO SOLUTION • BUILT FOR SCALE
                    </div>
                    <div className="flex gap-8 text-text/40 text-xs font-medium">
                        <Link href="/privacy-policy" className="hover:text-primary transition-colors uppercase tracking-widest">Privacy</Link>
                        <Link href="/terms-conditions" className="hover:text-primary transition-colors uppercase tracking-widest">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
