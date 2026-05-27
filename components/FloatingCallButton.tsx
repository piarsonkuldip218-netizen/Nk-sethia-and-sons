"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { business } from "@/lib/data";

export default function FloatingCallButton() {
  return (
    <motion.a
      href={business.phoneHref}
      initial={{ opacity: 0, scale: 0.5, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-40 group"
      aria-label="Call NK Sethia & Sons"
    >
      <span className="relative flex w-14 h-14 md:w-16 md:h-16">
        <span className="hidden md:block absolute inset-0 rounded-full bg-gold-400/40 animate-ping" />
        <span className="relative inline-flex w-full h-full rounded-full bg-gold-gradient shadow-gold items-center justify-center group-hover:scale-105 transition-transform">
          <Phone className="w-5 h-5 md:w-6 md:h-6 text-ink-900" />
        </span>
      </span>
    </motion.a>
  );
}
