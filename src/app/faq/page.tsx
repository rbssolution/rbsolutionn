"use client";

import FAQ from "@/components/sections/FAQ";
import { motion } from "framer-motion";

export default function FAQPage() {
    return (
        <main className="pt-20 md:pt-32 min-h-screen bg-background">
            <div className="container px-4 sm:px-6 mx-auto pt-10 md:pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mb-12"
                >
                    <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">Help Center</span>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-heading tracking-tight leading-tight">
                        Frequently Asked <br /> <span className="text-primary">Questions.</span>
                    </h1>
                </motion.div>
            </div>

            <FAQ />

            <section className="py-12 md:py-24 bg-white/50 border-t border-secondary/10">
                <div className="container px-4 sm:px-6 mx-auto text-center">
                    <h2 className="text-2xl sm:text-3xl font-display font-medium text-heading mb-4 sm:mb-6">Still have questions?</h2>
                    <p className="text-text/70 mb-8 max-w-xl mx-auto text-lg">
                        Can&apos;t find the answer you&apos;re looking for? Please chat with our friendly team.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button
                            onClick={() => window.location.href = '/contact'}
                            className="bg-cta text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-cta/20 w-full sm:w-auto"
                        >
                            Contact Support
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
}
