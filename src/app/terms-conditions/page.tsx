"use client";

import { motion } from "framer-motion";

export default function TermsConditionsPage() {
    return (
        <main className="pt-32 min-h-screen bg-background">
            <div className="container px-6 mx-auto py-20 max-w-4xl">
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-display font-medium text-heading tracking-tight mb-8"
                >
                    Terms & <span className="text-primary">Conditions.</span>
                </motion.h1>
                <div className="prose prose-purple lg:prose-lg text-text/70">
                    <p>Last updated: February 2026</p>
                    <p>
                        Welcome to We Work India Enterprises. By accessing or using our website and services, you agree to be bound by these Terms & Conditions.
                    </p>
                    {/* Add more terms content here */}
                </div>
            </div>
        </main>
    );
}
