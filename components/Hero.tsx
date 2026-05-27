"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, MapPin, Star } from "lucide-react";
import { business, heroVideo, marqueeWords } from "@/lib/data";

const HeroAccent3D = dynamic(() => import("./HeroAccent3D"), {
  ssr: false,
  loading: () => null,
});

const fade = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.15 + i * 0.1,
    },
  }),
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-ink-900 text-cream-50"
    >
      {/* Video layer */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={heroVideo.poster}
      >
        <source src={heroVideo.src} type="video/mp4" />
      </video>

      {/* Cinematic gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/55 via-ink-950/30 to-ink-950/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/70 via-transparent to-ink-950/40" />

      {/* 3D floating accent (top right) */}
      <div className="absolute right-0 top-0 w-[55%] md:w-[42%] h-[60%] md:h-[80%] opacity-90 mix-blend-screen pointer-events-none">
        <HeroAccent3D />
      </div>

      {/* Floating soft orbs (CSS) */}
      <div
        className="orb-soft w-[420px] h-[420px] -top-32 -left-24 bg-copper-300/40"
        aria-hidden
      />
      <div
        className="orb-soft w-[320px] h-[320px] bottom-10 left-1/3 bg-copper-100/30 animate-float-slower"
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 min-h-[100svh] flex flex-col">
        {/* Spacer for nav */}
        <div className="h-28 md:h-32" />

        {/* Main grid */}
        <div className="flex-1 flex items-center">
          <div className="w-full max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-12 gap-6 items-end pb-20 md:pb-28">
            {/* Eyebrow + tagline */}
            <motion.div
              custom={0}
              variants={fade}
              initial="hidden"
              animate="show"
              className="col-span-12 md:col-span-7"
            >
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.32em] text-cream-200/80">
                <span className="w-9 h-px bg-copper-200/70" />
                Tezpur · Assam · Since {business.established}
              </div>
            </motion.div>

            <motion.div
              custom={1}
              variants={fade}
              initial="hidden"
              animate="show"
              className="col-span-12 md:col-span-9"
            >
              <h1 className="font-display tracking-editorial leading-[0.95] text-cream-50">
                <span className="block text-[18vw] sm:text-[14vw] md:text-[10vw] lg:text-[152px] font-light">
                  Sethia
                </span>
                <span className="block text-[18vw] sm:text-[14vw] md:text-[10vw] lg:text-[152px] italic font-light text-cream-100 -mt-3 md:-mt-6">
                  <span className="text-copper-200">&amp;</span> Sons.
                </span>
              </h1>
            </motion.div>

            {/* Bottom row */}
            <motion.div
              custom={2}
              variants={fade}
              initial="hidden"
              animate="show"
              className="col-span-12 md:col-span-5"
            >
              <p className="text-base md:text-lg text-cream-100/80 leading-relaxed font-light max-w-md">
                Tezpur's house of fabric and apparel — where every weave is
                hand-picked and every customer is welcomed like family.
              </p>
            </motion.div>

            <motion.div
              custom={3}
              variants={fade}
              initial="hidden"
              animate="show"
              className="col-span-12 md:col-span-7 flex flex-col sm:flex-row md:items-end md:justify-end gap-4"
            >
              <a
                href="#collections"
                className="group inline-flex items-center gap-2 btn-ivory px-7 py-4 rounded-full font-medium tracking-tight"
              >
                Explore Collections
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-medium text-cream-50 border border-cream-50/30 hover:bg-cream-50/10 backdrop-blur transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Visit the store
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom info strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="border-t border-cream-50/10 backdrop-blur-sm bg-ink-950/40"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-xs md:text-sm text-cream-100/75">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.round(business.rating)
                        ? "fill-copper-200 text-copper-200"
                        : "text-cream-50/30"
                    }`}
                  />
                ))}
              </div>
              <span className="tabular">
                <strong className="font-medium text-cream-50">
                  {business.rating}
                </strong>{" "}
                · {business.reviewCount}+ Google reviews
              </span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-cream-50/20" />
            <div className="hidden sm:block">{business.address.line1}</div>
            <div className="hidden md:block w-px h-4 bg-cream-50/20" />
            <div className="hidden md:block">
              Open today · 9 AM – 8 PM
            </div>
          </div>
        </motion.div>

        {/* Marquee at very bottom */}
        <div className="border-t border-cream-50/10 bg-ink-950 py-5 overflow-hidden">
          <div className="marquee gap-10 text-cream-100/40">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center gap-10 pr-10">
                {marqueeWords.map((w) => (
                  <span
                    key={`${i}-${w}`}
                    className="font-display italic text-2xl md:text-3xl whitespace-nowrap flex items-center gap-10"
                  >
                    {w}
                    <span className="w-1.5 h-1.5 rounded-full bg-copper-300" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
