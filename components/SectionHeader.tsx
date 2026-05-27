"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left" | "split";
  inverted?: boolean;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  inverted = false,
}: Props) {
  const eyebrowColor = inverted ? "text-cream-100/70" : "text-ink-400";
  const titleColor = inverted ? "text-cream-50" : "text-ink-900";
  const descColor = inverted ? "text-cream-100/70" : "text-ink-600";

  if (align === "split") {
    return (
      <div className="grid md:grid-cols-12 gap-6 md:gap-12 mb-14 md:mb-20 items-end">
        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className={`text-[11px] uppercase tracking-[0.3em] ${eyebrowColor}`}
          >
            <span className="inline-flex items-center gap-3">
              <span className="w-8 h-px bg-current opacity-40" />
              {eyebrow}
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className={`font-display tracking-editorial leading-[1] mt-5 text-5xl md:text-6xl lg:text-7xl ${titleColor}`}
          >
            {title}
          </motion.h2>
        </div>
        {description && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="md:col-span-5"
          >
            <p className={`text-base md:text-lg leading-relaxed ${descColor}`}>
              {description}
            </p>
          </motion.div>
        )}
      </div>
    );
  }

  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignClass} mb-14 md:mb-20`}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className={`text-[11px] uppercase tracking-[0.3em] ${eyebrowColor} ${
          align === "center" ? "flex justify-center" : ""
        }`}
      >
        <span className="inline-flex items-center gap-3">
          <span className="w-8 h-px bg-current opacity-40" />
          {eyebrow}
          {align === "center" && (
            <span className="w-8 h-px bg-current opacity-40" />
          )}
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.05 }}
        className={`font-display tracking-editorial leading-[1] mt-5 text-5xl md:text-6xl lg:text-7xl ${titleColor}`}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className={`mt-6 text-base md:text-lg leading-relaxed ${descColor}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
