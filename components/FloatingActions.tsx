"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { business } from "@/lib/data";

type Props = {
  collectionTitle?: string;
};

export default function FloatingActions({ collectionTitle }: Props) {
  const whatsappHref = business.whatsappText(collectionTitle);

  return (
    <div className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-50 flex flex-col items-end gap-3">
      {/* WhatsApp */}
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp NK Sethia & Sons"
        initial={{ opacity: 0, scale: 0.5, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="group relative w-14 h-14 md:w-[60px] md:h-[60px] rounded-full bg-[#25D366] grid place-items-center shadow-lift"
      >
        <span className="hidden md:block absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping" />
        <svg
          viewBox="0 0 32 32"
          className="relative w-6 h-6 md:w-7 md:h-7 fill-white"
          aria-hidden
        >
          <path d="M16 2C8.27 2 2 8.27 2 16c0 2.78.81 5.36 2.2 7.54L2 30l6.66-2.15A13.94 13.94 0 0 0 16 30c7.73 0 14-6.27 14-14S23.73 2 16 2Zm0 25.6c-2.34 0-4.55-.66-6.4-1.9l-.46-.3-3.96 1.28 1.3-3.85-.3-.48A11.6 11.6 0 0 1 4.4 16C4.4 9.6 9.6 4.4 16 4.4S27.6 9.6 27.6 16 22.4 27.6 16 27.6Zm6.55-8.69c-.36-.18-2.13-1.05-2.46-1.17-.33-.12-.57-.18-.81.18-.24.36-.93 1.17-1.14 1.41-.21.24-.42.27-.78.09-.36-.18-1.52-.56-2.9-1.79-1.07-.95-1.79-2.13-2-2.49-.21-.36-.02-.55.16-.73.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.81-1.95-1.11-2.67-.29-.7-.59-.6-.81-.61-.21-.01-.45-.01-.69-.01-.24 0-.63.09-.96.45-.33.36-1.26 1.23-1.26 3 0 1.77 1.29 3.48 1.47 3.72.18.24 2.55 3.9 6.18 5.46.86.37 1.54.59 2.07.76.87.28 1.66.24 2.29.15.7-.1 2.13-.87 2.43-1.71.3-.84.3-1.56.21-1.71-.09-.15-.33-.24-.69-.42Z" />
        </svg>
      </motion.a>

      {/* Call */}
      <motion.a
        href={business.phoneHref}
        aria-label="Call NK Sethia & Sons"
        initial={{ opacity: 0, scale: 0.5, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.45, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="group relative w-14 h-14 md:w-[60px] md:h-[60px] rounded-full btn-copper grid place-items-center shadow-lift"
      >
        <Phone
          className="relative w-5 h-5 md:w-6 md:h-6 text-cream-50"
          strokeWidth={2.2}
        />
      </motion.a>

      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.7, duration: 0.5 }}
        className="hidden lg:block absolute right-[72px] bottom-2 px-3 py-1.5 rounded-full glass-light text-xs text-ink-900 whitespace-nowrap"
      >
        {collectionTitle ? `Enquire about ${collectionTitle}` : "We're here to help"}
      </motion.div>
    </div>
  );
}
