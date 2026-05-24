"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <motion.a
        href={SITE.phoneHref}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="group relative grid place-items-center h-12 w-12 rounded-full bg-emergency-600 text-white shadow-premium ring-4 ring-emergency-500/20"
        aria-label="Call now"
      >
        <Phone className="h-5 w-5" />
        <span className="absolute inset-0 rounded-full bg-emergency-500 animate-ping opacity-30" />
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-full bg-emergency-600 text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-soft">
          Emergency Call
        </span>
      </motion.a>

      <motion.a
        href={`${SITE.whatsappHref}?text=${encodeURIComponent(
          "Hello, I would like to book an appointment for my child at Sheikhpura Children's Hospital."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="group relative grid place-items-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-premium ring-4 ring-[#25D366]/20 hover:scale-105 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" strokeWidth={2.2} />
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-full bg-white border border-border text-foreground text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-soft">
          Chat with us
        </span>
      </motion.a>
    </div>
  );
}
