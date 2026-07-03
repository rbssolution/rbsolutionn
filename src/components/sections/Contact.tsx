"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { CheckCircle, Loader2, Users, Building2, Gamepad2, MessageSquare } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";
import { Turnstile } from "@marsidev/react-turnstile";

type FormData = {
    name: string;
    company: string;
    service: string;
    city: string;
    message: string;
};

const enquiryTypes = [
    { label: "General", icon: MessageSquare, value: "General Enquiry" },
    { label: "Manpower", icon: Users, value: "Manpower Supply" },
    { label: "Facility", icon: Building2, value: "Facility Management" },
    { label: "Play Services", icon: Gamepad2, value: "Play Services" },
];

export default function Contact({ minimal = false }: { minimal?: boolean }) {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [referenceId, setReferenceId] = useState("");
    const [enquiryType, setEnquiryType] = useState(enquiryTypes[0].value);
    const [turnstileToken, setTurnstileToken] = useState("");
    const { trigger } = useHaptics();

    const generateRefId = () => {
        const now = new Date();
        const date = now.toISOString().slice(0, 10).replace(/-/g, "");
        const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
        return `RBPO-${date}-${rand}`;
    };

    const onSubmit = async (data: FormData) => {
        if (!turnstileToken) {
            alert("Please complete the security check.");
            return;
        }

        trigger("light");
        const refId = generateRefId();
        setReferenceId(refId);
        setIsSubmitting(true);
        try {
            // Updated to point to our internal secure API route instead of Web3Forms directly
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    ...data,
                    enquiry_type: enquiryType,
                    reference_id: refId,
                    token: turnstileToken,
                }),
            });

            const result = await response.json();
            if (response.ok) {
                trigger("success");
                setIsSuccess(true);
            } else {
                throw new Error(result.error || "Submission failed");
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
            <div className={`flex items-center justify-center min-h-[400px] ${minimal ? "" : "py-20 bg-background relative"}`}>
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center p-6 sm:p-10 bg-white/80 backdrop-blur-xl rounded-2xl border border-primary/20 shadow-xl max-w-[90vw]"
                >
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-3xl font-display font-bold text-heading mb-2">Enquiry Received.</h3>
                    <p className="text-text/60 max-w-md mx-auto mb-4">
                        Thank you for contacting Raghavendra BPO Solution. Our team will reach out within 24 hours.
                    </p>

                    {/* Reference ID Badge */}
                    <div className="my-6 mx-auto inline-flex flex-col items-center gap-1 bg-primary/5 border border-primary/20 rounded-2xl px-6 py-4">
                        <span className="text-[10px] font-bold text-primary/60 uppercase tracking-widest">Your Reference ID</span>
                        <span className="text-xl font-mono font-bold text-primary tracking-wider select-all">{referenceId}</span>
                        <span className="text-[10px] text-text/40">Save this ID for future correspondence</span>
                    </div>

                    <Button variant="outline" onClick={() => setIsSuccess(false)} className="text-text border-secondary/10 hover:bg-background mt-2">
                        Back to Site
                    </Button>
                </motion.div>
            </div>
        );
    }

    const formContent = (
        <div className={`max-w-4xl mx-auto bg-white/60 backdrop-blur-lg border border-secondary/10 rounded-[2rem] p-5 sm:p-8 md:p-12 shadow-2xl ${minimal ? "shadow-none border-none bg-transparent backdrop-blur-none p-0" : ""}`}>
            {!minimal && (
                <div className="text-center mb-10 md:mb-12">
                    <span className="text-primary font-mono text-sm tracking-widest uppercase mb-4 block">Get Started</span>
                    <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold text-heading mb-4">
                        Partner With India&apos;s Leading <span className="text-primary">Workforce Provider.</span>
                    </h2>
                    <p className="text-text/70 text-sm sm:text-base">
                        Fill out the form below for a customized quote or consultation.
                    </p>
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                {/* ── Enquiry Type Toggle ── */}
                <div className="space-y-3">
                    <label className="text-sm font-semibold text-text/80 block">Enquiry Type</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 p-1.5 bg-background rounded-2xl border border-secondary/20">
                        {enquiryTypes.map((type) => {
                            const isActive = enquiryType === type.value;
                            return (
                                <motion.button
                                    key={type.value}
                                    type="button"
                                    onClick={() => {
                                        setEnquiryType(type.value);
                                        trigger("light");
                                    }}
                                    whileTap={{ scale: 0.96 }}
                                    className={`relative flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl text-xs font-bold tracking-wide transition-all duration-300 cursor-pointer ${isActive
                                        ? "bg-white text-primary shadow-md shadow-primary/10 border border-primary/20"
                                        : "text-text/40 hover:text-text/70 hover:bg-white/50"
                                        }`}
                                >
                                    <type.icon size={18} className={isActive ? "text-primary" : "text-text/30"} />
                                    <span>{type.label}</span>
                                    {isActive && (
                                        <motion.div
                                            layoutId="enquiry-indicator"
                                            className="absolute inset-0 rounded-xl ring-2 ring-primary/30"
                                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                        />
                                    )}
                                </motion.button>
                            );
                        })}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* ── Full Name ── */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text/80">Full Name</label>
                        <input
                            {...register("name", { required: true })}
                            className="w-full bg-background border border-secondary/20 rounded-xl px-4 py-3.5 text-base text-text focus:outline-none focus:border-primary transition-colors focus:bg-white"
                            placeholder="John Doe"
                        />
                        {errors.name && <span className="text-xs text-red-500">Name is required</span>}
                    </div>

                    {/* ── Company Name ── */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text/80">Company</label>
                        <input
                            {...register("company")}
                            className="w-full bg-background border border-secondary/20 rounded-xl px-4 py-3.5 text-base text-text focus:outline-none focus:border-primary transition-colors focus:bg-white"
                            placeholder="Your Company Ltd"
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* ── Service Needed ── */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text/80">Service Needed</label>
                        <select
                            {...register("service", { required: true })}
                            className="w-full bg-background border border-secondary/20 rounded-xl px-4 py-3.5 text-base text-text focus:outline-none focus:border-primary transition-colors focus:bg-white"
                        >
                            <option value="">Select a Service</option>
                            <option value="Manpower Supply">Manpower Supply</option>
                            <option value="Facility Management">Facility Management</option>
                            <option value="Contract Staffing">Contract Staffing</option>
                            <option value="Industrial Support">Industrial Support</option>
                            <option value="Play Services">Play Services</option>
                            <option value="Other">Other</option>
                        </select>
                        {errors.service && <span className="text-xs text-red-500">Please select a service</span>}
                    </div>

                    {/* ── City ── */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text/80">City</label>
                        <input
                            {...register("city", { required: true })}
                            className="w-full bg-background border border-secondary/20 rounded-xl px-4 py-3.5 text-base text-text focus:outline-none focus:border-primary transition-colors focus:bg-white"
                            placeholder="e.g. Noida"
                        />
                        {errors.city && <span className="text-xs text-red-500">City is required</span>}
                    </div>
                </div>

                {/* ── Message ── */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-text/80">Requirement Details</label>
                    <textarea
                        {...register("message")}
                        className="w-full bg-background border border-secondary/20 rounded-xl px-4 py-3 text-base text-text focus:outline-none focus:border-primary transition-colors h-32 resize-none focus:bg-white"
                        placeholder="Tell us about your requirements — number of workers, duration, location, specific skills..."
                    />
                </div>

                {/* Bot Protection */}
                <div className="w-full flex justify-center py-2">
                    <Turnstile 
                        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA"} 
                        onSuccess={(token) => setTurnstileToken(token)}
                    />
                </div>

                <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    className="w-full rounded-xl h-14 text-base font-bold shadow-lg shadow-cta/20 bg-cta hover:bg-cta/90"
                    disabled={isSubmitting || !turnstileToken}
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="animate-spin mr-2 h-4 w-4" />
                            Sending...
                        </>
                    ) : (
                        `Submit ${enquiryType} Enquiry →`
                    )}
                </Button>
                
                <p className="text-xs text-center text-text/40 mt-2">
                    Protected by Cloudflare Turnstile.
                </p>
            </form>
        </div>
    );

    if (minimal) return formContent;

    return (
        <section id="contact" className="py-16 md:py-32 bg-background relative overflow-hidden">
            {/* Background Depth */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.03)_0%,transparent_70%)] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container px-4 sm:px-6 mx-auto relative z-10">
                {formContent}
            </div>
        </section>
    );
}
