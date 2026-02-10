"use client";

import Link from "next/link";
import { Linkedin, Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-50 border-t border-slate-200 relative overflow-hidden text-sm">
            <div className="container px-6 mx-auto py-16 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
                    <div className="md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-6 group">
                            <img
                                src="/logo.png"
                                alt="We Work India Logo"
                                className="h-20 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-slate-600 mb-6 leading-relaxed max-w-md">
                            India's premier workforce solutions provider. Delivering skilled manpower, facility management, and industrial support with 100% compliance.
                        </p>
                        <div className="flex gap-4">
                            {[Linkedin, Facebook, Instagram].map((Icon, i) => (
                                <div key={i} className="p-2 bg-white border border-slate-200 rounded-full hover:bg-electric hover:text-white transition-colors cursor-pointer text-slate-500 shadow-sm">
                                    <Icon size={16} />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-1">
                        <h4 className="text-midnight font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-slate-600">
                            {[
                                { name: "Home", href: "/" },
                                { name: "Services", href: "/services" },
                                { name: "Industries", href: "/industries" },
                                { name: "Compliance", href: "/compliance" },
                                { name: "Case Studies", href: "/case-studies" },
                                { name: "About", href: "/about" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="hover:text-electric transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-1">
                        <h4 className="text-midnight font-bold mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-slate-600">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-electric shrink-0 mt-0.5" />
                                <span>123, Industrial Area, Vijay Nagar, Indore, Madhya Pradesh - 452010</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-electric shrink-0" />
                                <a href="tel:+919876543210" className="hover:text-electric transition-colors">+91 98765 43210</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-electric shrink-0" />
                                <a href="mailto:info@weworkindia.com" className="hover:text-electric transition-colors">info@weworkindia.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-slate-500">
                        © {currentYear} We Work India Enterprises. All Rights Reserved.
                    </div>
                    <div className="flex gap-6 text-slate-500">
                        <Link href="/faq" className="hover:text-midnight transition-colors font-medium">FAQ</Link>
                        <Link href="/privacy-policy" className="hover:text-midnight transition-colors">Privacy Policy</Link>
                        <Link href="/terms-conditions" className="hover:text-midnight transition-colors">Terms & Conditions</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
