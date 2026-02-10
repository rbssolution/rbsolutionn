"use client";

import FAQ from "@/components/sections/FAQ";
import { motion } from "framer-motion";

export default function FAQPage() {
    return (
        <main className="pt-20 md:pt-32 min-h-screen bg-white">
            <div className="container px-6 mx-auto pt-10 md:pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mb-12"
                >
                    <span className="text-electric font-mono text-sm tracking-widest uppercase mb-4 block">Help Center</span>
                    <h1 className="text-5xl md:text-7xl font-display font-medium text-midnight tracking-tight leading-tight">
                        Frequently Asked <br /> <span className="text-electric">Questions.</span>
                    </h1>
                </motion.div>
            </div>

            <FAQ />

            <section className="py-12 md:py-24 bg-slate-50 border-t border-slate-200">
                <div className="container px-6 mx-auto text-center">
                    <h2 className="text-3xl font-display font-medium text-midnight mb-6">Still have questions?</h2>
                    <p className="text-slate-600 mb-8 max-w-xl mx-auto text-lg">
                        Can't find the answer you're looking for? Please chat with our friendly team.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button
                            onClick={() => window.location.href = '/contact'}
                            className="bg-midnight text-white px-8 py-4 rounded-xl font-bold hover:bg-electric transition-colors"
                        >
                            Contact Support
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
}
