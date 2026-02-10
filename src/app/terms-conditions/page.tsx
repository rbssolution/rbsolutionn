"use client";

import { motion } from "framer-motion";

export default function TermsConditionsPage() {
    return (
        <main className="pt-32 min-h-screen bg-white">
            <div className="container px-6 mx-auto py-20 max-w-4xl">
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-display font-medium text-midnight tracking-tight mb-8"
                >
                    Terms & Conditions
                </motion.h1>
                <div className="prose prose-slate lg:prose-lg">
                    <p>Last updated: [Date]</p>
                    <p>
                        Welcome to We Work India Enterprises. By accessing or using our website and services, you agree to be bound by these Terms & Conditions.
                    </p>
                    {/* Add more terms content here */}
                </div>
            </div>
        </main>
    );
}
