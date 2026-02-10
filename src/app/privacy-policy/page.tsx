"use client";

import { motion } from "framer-motion";

export default function PrivacyPolicyPage() {
    return (
        <main className="pt-32 min-h-screen bg-white">
            <div className="container px-6 mx-auto py-20 max-w-4xl">
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-display font-medium text-midnight tracking-tight mb-8"
                >
                    Privacy Policy
                </motion.h1>
                <div className="prose prose-slate lg:prose-lg">
                    <p>Last updated: [Date]</p>
                    <p>
                        At We Work India Enterprises, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.
                    </p>
                    {/* Add more privacy policy content here */}
                </div>
            </div>
        </main>
    );
}
