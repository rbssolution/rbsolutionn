"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { CheckCircle, Loader2 } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";

type FormData = {
    name: string;
    email: string;
    phone: string;
    company: string;
    service: string;
    city: string;
    message: string;
};

export default function Contact({ minimal = false }: { minimal?: boolean }) {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const { trigger } = useHaptics();

    const onSubmit = async (data: FormData) => {
        trigger("light");
        setIsSubmitting(true);
        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "52956263-2e85-45f7-87a2-4fd692004f99", // Fallback to provided key for testing
                    ...data,
                    subject: `New Enquiry from ${data.name} - ${data.company}`,
                }),
            });

            const result = await response.json();
            if (result.success) {
                trigger("success");
                setIsSuccess(true);
            } else {
                throw new Error(result.message || "Submission failed");
            }
        } catch (error: any) {
            console.error("Submit Error:", error);
            trigger("error");
            alert("Something went wrong. Please try again or contact us directly on WhatsApp.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className={`flex items-center justify-center min-h-[400px] ${minimal ? "" : "py-20 bg-slate-50 relative"}`}>
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center p-8 bg-white/80 backdrop-blur-xl rounded-2xl border border-electric/20 shadow-xl"
                >
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-3xl font-display font-bold text-midnight mb-2">Enquiry Received.</h3>
                    <p className="text-slate-600 max-w-md mx-auto mb-8">
                        Thank you for contacting We Work India Enterprises. Our team will reach out within 24 hours.
                    </p>
                    <Button variant="outline" onClick={() => setIsSuccess(false)} className="text-midnight border-slate-200 hover:bg-slate-50">
                        Back to Site
                    </Button>
                </motion.div>
            </div>
        );
    }

    const formContent = (
        <div className={`max-w-4xl mx-auto bg-white/60 backdrop-blur-lg border border-slate-200 rounded-3xl p-8 md:p-12 shadow-2xl ${minimal ? "shadow-none border-none bg-transparent backdrop-blur-none p-0" : ""}`}>
            <div className="text-center mb-12">
                <span className="text-electric font-mono text-sm tracking-widest uppercase mb-4 block">Get Started</span>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-midnight mb-4">
                    Partner With India's Leading <span className="text-electric">Workforce Provider.</span>
                </h2>
                <p className="text-slate-600">
                    Fill out the form below for a customized quote or consultation.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Full Name</label>
                        <input
                            {...register("name", { required: true })}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-base text-midnight focus:outline-none focus:border-electric transition-colors focus:bg-white"
                            placeholder="John Doe"
                        />
                        {errors.name && <span className="text-xs text-red-500">Required</span>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Company Name</label>
                        <input
                            {...register("company", { required: true })}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-base text-midnight focus:outline-none focus:border-electric transition-colors focus:bg-white"
                            placeholder="Enterprise Ltd."
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Phone / WhatsApp</label>
                        <input
                            {...register("phone", { required: true })}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-base text-midnight focus:outline-none focus:border-electric transition-colors focus:bg-white"
                            placeholder="+91 98765 43210"
                        />
                        {errors.phone && <span className="text-xs text-red-500">Required</span>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Work Email</label>
                        <input
                            {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-base text-midnight focus:outline-none focus:border-electric transition-colors focus:bg-white"
                            placeholder="john@company.com"
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Service Needed</label>
                        <select
                            {...register("service", { required: true })}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-base text-midnight focus:outline-none focus:border-electric transition-colors focus:bg-white"
                        >
                            <option value="">Select Service</option>
                            <option value="Manpower Supply">Manpower Supply</option>
                            <option value="Facility Management">Facility Management</option>
                            <option value="Contract Staffing">Contract Staffing</option>
                            <option value="Industrial Support">Industrial Support</option>
                            <option value="Project Deployment">Project Deployment</option>
                            <option value="Other">Other</option>
                        </select>
                        {errors.service && <span className="text-xs text-red-500">Required</span>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">City / Location</label>
                        <input
                            {...register("city", { required: true })}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-base text-midnight focus:outline-none focus:border-electric transition-colors focus:bg-white"
                            placeholder="e.g. Pune, Mumbai"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Requirement Details</label>
                    <textarea
                        {...register("message")}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-base text-midnight focus:outline-none focus:border-electric transition-colors h-32 resize-none focus:bg-white"
                        placeholder="Number of workers needed, duration, specific skills..."
                    />
                </div>

                <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    className="w-full md:w-auto md:px-12"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="animate-spin mr-2 h-4 w-4" />
                            Sending...
                        </>
                    ) : (
                        "Request Consultation"
                    )}
                </Button>
            </form>
        </div>
    );

    if (minimal) return formContent;

    return (
        <section id="contact" className="py-16 md:py-32 bg-slate-50 relative overflow-hidden">
            {/* Background Depth */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(76,111,255,0.03)_0%,transparent_70%)] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-electric/5 to-transparent pointer-events-none"></div>
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-sky-100/40 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container px-6 mx-auto relative z-10">
                {formContent}
            </div>
        </section>
    );
}
