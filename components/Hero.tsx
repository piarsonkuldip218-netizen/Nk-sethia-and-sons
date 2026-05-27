"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, Star } from "lucide-react";
import { business } from "@/lib/data";

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.1 },
  }),
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-28 pb-20"
    >
      {/* Floating gold orbs */}
      <div
        className="orb bg-gold-400/40 w-[420px] h-[420px] -top-32 -left-24 animate-float"
        aria-hidden
      />
      <div
        className="orb bg-amber-300/25 w-[360px] h-[360px] top-1/3 -right-24 animate-float-slow"
        aria-hidden
      />
      <div
        className="orb bg-yellow-500/20 w-[300px] h-[300px] bottom-0 left-1/3 animate-float"
        aria-hidden
        style={{ animationDelay: "-3s" }}
      />

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      {/* Hero image with glass overlay */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=2000&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/90 via-ink-950/70 to-ink-950" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          custom={0}
          variants={fade}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs md:text-sm text-gold-100 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-300" />
          <span className="tracking-[0.2em] uppercase">
            Established in Tezpur · Assam
          </span>
        </motion.div>

        <motion.h1
          custom={1}
          variants={fade}
          initial="hidden"
          animate="show"
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[88px] leading-[1.02] tracking-tight"
        >
          <span className="block text-cream/95">NK Sethia</span>
          <span className="block text-gold-gradient italic font-medium mt-1">
            & Sons
          </span>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-7 max-w-2xl mx-auto text-base md:text-lg text-cream/70 leading-relaxed"
        >
          {business.tagline}. A clothing house where every weave is chosen with
          care — and every customer is welcomed like family.
        </motion.p>

        <motion.div
          custom={3}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#collections"
            className="gold-button px-7 py-3.5 rounded-full font-semibold inline-flex items-center gap-2"
          >
            Explore Collections
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="glass glass-shine px-7 py-3.5 rounded-full font-medium text-cream inline-flex items-center gap-2 hover:border-gold-300/40 transition-colors"
          >
            <MapPin className="w-4 h-4 text-gold-300" />
            Visit Our Store
          </a>
        </motion.div>

        <motion.div
          custom={4}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-14 inline-flex flex-wrap items-center justify-center gap-3 glass rounded-full px-5 py-2.5"
        >
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.round(business.rating)
                    ? "fill-gold-300 text-gold-300"
                    : "text-cream/30"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-cream/85">
            <strong className="text-gold-100 font-semibold">
              {business.rating}
            </strong>{" "}
            on Google
          </span>
          <span className="w-1 h-1 rounded-full bg-cream/30" />
          <span className="text-sm text-cream/70">
            {business.reviewCount}+ verified reviews
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border border-gold-300/40 grid place-items-start p-1.5">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-gold-300"
          />
        </div>
      </motion.div>
    </section>
  );
}
