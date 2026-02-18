"use client";

import Link from "next/link";
import { Linkedin, Instagram, Facebook, Mail, ShieldCheck, ArrowUpRight } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-text pt-24 pb-12 relative overflow-hidden text-sm">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[radial-gradient(#7c3aed_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>

            <div className="container px-6 mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
                    <div className="md:col-span-5">
                        <Link href="/" className="inline-block mb-10 group">
                            <img
                                src="/logo.png"
                                alt="We Work India Logo"
                                className="h-20 w-auto object-contain brightness-0 invert"
                            />
                        </Link>
                        <p className="text-white/60 mb-10 leading-relaxed max-w-md text-lg font-light">
                            Revolutionizing India's workforce through precision recruitment,
                            rigorous compliance, and industrial excellence since 1994.
                        </p>
                        <div className="flex gap-4">
                            {[Linkedin, Facebook, Instagram].map((Icon, i) => (
                                <div key={i} className="w-12 h-12 glass-dark rounded-2xl flex items-center justify-center text-white/40 hover:text-white hover:bg-primary transition-all cursor-pointer shadow-xl group">
                                    <Icon size={20} className="group-hover:scale-110 transition-transform" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-2 md:col-start-7">
                        <h4 className="text-white font-bold mb-8 text-lg">Solutions</h4>
                        <ul className="space-y-4 text-white/40">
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
                        <h4 className="text-white font-bold mb-8 text-lg">Company</h4>
                        <ul className="space-y-4 text-white/40">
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
                        <h4 className="text-white font-bold mb-8 text-lg">Contact</h4>
                        <ul className="space-y-6 text-white/40">
                            <li className="group cursor-pointer">
                                <div className="text-[10px] uppercase tracking-widest mb-1 text-white/30">Inquiries</div>
                                <a href="mailto:wework1994@gmail.com" className="text-white hover:text-primary transition-colors break-all">
                                    wework1994@gmail.com
                                </a>
                            </li>
                            <li>
                                <div className="text-[10px] uppercase tracking-widest mb-1 text-white/30">Identification</div>
                                <div className="flex items-center gap-2 text-white/80">
                                    <ShieldCheck size={16} className="text-primary" />
                                    <span>GSTIN: 07ATCPH6231M1ZN</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-white/20 font-mono text-xs">
                        © {currentYear} WE WORK INDIA ENTERPRISES • BUILT FOR SCALE
                    </div>
                    <div className="flex gap-8 text-white/40 text-xs font-medium">
                        <Link href="/privacy-policy" className="hover:text-white transition-colors uppercase tracking-widest">Privacy</Link>
                        <Link href="/terms-conditions" className="hover:text-white transition-colors uppercase tracking-widest">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
