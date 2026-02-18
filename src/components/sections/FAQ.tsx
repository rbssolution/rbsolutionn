"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "How quickly can you deploy manpower?",
        answer: "We maintain a ready pool of verified candidates and can typically deploy standard skilled/unskilled workforce within 24-48 hours. Specialized roles may take 3-5 days depending on the requirement.",
    },
    {
        question: "Are your workers compliant with labor laws?",
        answer: "Absolutely. We are fully compliant with all statutory regulations including PF, ESIC, Minimum Wages Act, and Contract Labour (Regulation & Abolition) Act. We handle all payroll and legal liabilities.",
    },
    {
        question: "Do you provide replacements if a worker leaves?",
        answer: "Yes, we guarantee immediate replacement. Our retention rate is high (99%), but in case of specialized needs or attrition, we provide a backup resource within 24 hours at no extra cost.",
    },
    {
        question: "Which industries do you primarily serve?",
        answer: "Our core expertise lies in Manufacturing, Warehousing & Logistics, Construction, IT Parks, Retail, and Hospitality sectors. We also cater to healthcare and educational institutions.",
    },
    {
        question: "Do you offer facility management services?",
        answer: "Yes, we provide end-to-end facility management including housekeeping, security, technical maintenance (MEP), and landscaping services for corporate and industrial premises.",
    },
];

const logos = [
    { name: "Tata", src: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg" },
    { name: "Reliance", src: "https://upload.wikimedia.org/wikipedia/commons/ce/Reliance_Industries_Logo.svg" },
    { name: "L&T", src: "https://upload.wikimedia.org/wikipedia/commons/e/e5/L%26T.png" },
    { name: "Godrej", src: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Godrej_Logo.svg" },
    { name: "Amazon", src: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" }
];

export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 bg-background relative overflow-hidden">
            {/* Texture & Depth */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[80px] pointer-events-none -translate-x-1/2 translate-y-1/2"></div>

            <div className="container px-6 mx-auto max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">Common Queries</span>
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-heading mb-6">
                        Your Questions, <span className="text-primary">Answered.</span>
                    </h2>
                </motion.div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`border rounded-2xl overflow-hidden transition-all duration-300 ${activeIndex === index
                                ? "bg-white border-primary shadow-md"
                                : "bg-transparent border-secondary/20 hover:border-primary/30"
                                }`}
                        >
                            <button
                                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left"
                            >
                                <span className={`text-lg font-medium transition-colors ${activeIndex === index ? "text-text" : "text-text/70"}`}>
                                    {faq.question}
                                </span>
                                <span className={`p-2 rounded-full transition-colors ${activeIndex === index ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}`}>
                                    {activeIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                                </span>
                            </button>

                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="p-6 pt-0 text-text/70 leading-relaxed border-t border-secondary/10">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {/* Integration Logos / Clients */}
                <div className="mt-24 pt-12 border-t border-secondary/10">
                    <p className="text-center text-text/40 text-sm font-mono uppercase tracking-widest mb-8">Trusted by Industry Leaders</p>
                    <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16 opacity-80 hover:opacity-100 transition-all duration-500">
                        {logos.map((logo) => (
                            <img key={logo.name} src={logo.src} alt={logo.name} className="h-8 md:h-12 w-auto object-contain transition-all grayscale opacity-50 hover:grayscale-0 hover:opacity-100" />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
