"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Collections() {
  return (
    <section id="collections" className="section">
      <div
        className="orb bg-gold-400/15 w-[500px] h-[500px] -top-40 right-0 animate-float-slow"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Our Collections"
          title="Curated for every chapter of life"
          description="From your child's first steps to grandfather's evening shawl — six considered collections, all under one trusted roof."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: (i % 3) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative glass glass-shine rounded-3xl overflow-hidden"
              style={{ willChange: "transform" }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center scale-105 group-hover:scale-110 transition-transform duration-[1.2s] ease-out"
                  style={{ backgroundImage: `url(${c.image})` }}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${c.accent}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl md:text-[26px] text-cream leading-tight">
                    {c.title}
                  </h3>
                  <div className="w-10 h-10 rounded-full glass grid place-items-center group-hover:bg-gold-gradient transition-all duration-500 shrink-0">
                    <ArrowUpRight className="w-4 h-4 text-gold-200 group-hover:text-ink-900 transition-colors" />
                  </div>
                </div>
                <p className="mt-3 text-sm text-cream/65 leading-relaxed">
                  {c.blurb}
                </p>
                <div className="mt-5 h-px bg-gradient-to-r from-gold-300/40 via-gold-200/10 to-transparent" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
