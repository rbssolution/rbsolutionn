"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useHaptics } from "@/hooks/useHaptics";

export default function WhatsAppButton() {
    const { trigger } = useHaptics();
    return (
        <motion.a
            href="https://wa.me/919876543210" // Replace with actual number
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trigger("medium")}
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center group active:scale-90 touch-manipulation"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.1 }}
        >
            <MessageCircle size={32} fill="white" className="group-hover:animate-pulse" />
            <span className="absolute right-full mr-4 bg-white/90 backdrop-blur text-slate-800 px-3 py-1 rounded-lg text-xs font-bold shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                Chat with us
            </span>
        </motion.a>
    );
}
