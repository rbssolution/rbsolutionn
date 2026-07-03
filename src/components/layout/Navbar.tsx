"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useHaptics } from "@/hooks/useHaptics";

const navLinks = [
    { name: "Services", href: "/services" },
    { name: "Industries", href: "/industries" },
    { name: "About", href: "/about" },
    { name: "Compliance", href: "/compliance" },
];

export default function Navbar() {
    const router = useRouter();
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { trigger } = useHaptics();

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [mobileMenuOpen]);

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50) {
            setScrolled(true);
        } else {
            setScrolled(false);
        }
    });

    const toggleMenu = () => {
        trigger("light");
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        <>
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                className="fixed top-0 left-0 right-0 z-[100] px-6 py-4 md:py-6 pointer-events-none"
            >
                <div className={`container mx-auto max-w-7xl transition-all duration-700 pointer-events-auto rounded-[32px] flex items-center justify-between px-8 border ${scrolled
                    ? "h-20 bg-white/85 backdrop-blur-2xl shadow-[0_20px_50px_rgba(30,64,175,0.08)] scale-[0.97] border-primary/15 mt-4"
                    : "h-24 bg-white/50 backdrop-blur-md border-primary/5 shadow-xl mt-0"
                    }`}>
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group" onClick={() => trigger("light")}>
                        <img
                            src="/logo.svg"
                            alt="Raghavendra BPO Solution Logo"
                            className={`transition-all duration-700 object-contain ${scrolled ? "h-10 md:h-14" : "h-14 md:h-20"}`}
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-bold tracking-tight transition-all duration-300 relative group py-2 text-text/70 hover:text-primary"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[3px] bg-primary transition-all duration-300 group-hover:w-full rounded-full" />
                            </Link>
                        ))}
                    </nav>

                    {/* CTA */}
                    <div className="flex items-center gap-4">
                        <Button
                            variant="default"
                            size="sm"
                            className={`hidden md:flex rounded-2xl font-bold bg-cta hover:opacity-90 transition-all shadow-lg shadow-cta/20 ${scrolled ? "h-10 px-6 text-xs" : "h-12 px-8 text-sm"}`}
                            onClick={() => router.push('/contact')}
                        >
                            Get a Quote
                        </Button>

                        {/* Mobile Toggle */}
                        <button
                            className={`lg:hidden p-3 rounded-2xl transition-all active:scale-90 bg-primary/5 text-primary border border-primary/10 ${scrolled ? "p-2" : "p-3"}`}
                            onClick={toggleMenu}
                        >
                            {mobileMenuOpen ? <X size={scrolled ? 20 : 24} /> : <Menu size={scrolled ? 20 : 24} />}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-[90] bg-white/95 backdrop-blur-2xl lg:hidden flex flex-col pt-32 px-10"
                    >
                        <div className="flex flex-col gap-8">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="text-4xl font-display font-bold text-heading flex items-center justify-between group"
                                    >
                                        {link.name}
                                        <ArrowRight size={32} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-primary" />
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="mt-8"
                            >
                                <Button
                                    variant="default"
                                    size="lg"
                                    className="w-full h-16 rounded-3xl text-xl bg-cta hover:opacity-90 transition-all shadow-xl shadow-cta/20"
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        router.push('/contact');
                                    }}
                                >
                                    Start Your Project
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
