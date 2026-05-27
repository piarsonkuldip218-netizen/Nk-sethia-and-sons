"use client";

import { motion } from "framer-motion";
import { Award, Heart, Sparkles } from "lucide-react";
import { heritage, stats } from "@/lib/data";

const pillars = [
  {
    icon: Sparkles,
    title: "Hand-picked Quality",
    text: "Every fabric chosen for weave, finish and feel.",
  },
  {
    icon: Heart,
    title: "Family-first Service",
    text: "Two generations of customers, treated as our own.",
  },
  {
    icon: Award,
    title: "Honest Pricing",
    text: "Wholesale value with retail-grade attention.",
  },
];

export default function Heritage() {
  return (
    <section id="heritage" className="section">
      <div
        className="orb bg-amber-300/15 w-[480px] h-[480px] top-1/2 -left-32 animate-float"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden glass-strong">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${heritage.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 glass-strong rounded-2xl p-5">
                <div className="flex items-center gap-2 text-gold-200 text-xs uppercase tracking-[0.25em]">
                  <span className="w-6 h-px bg-gold-gradient" />
                  Since the eighties
                </div>
                <p className="font-display text-2xl text-cream mt-2 leading-tight">
                  A house Tezpur grew up with.
                </p>
              </div>
            </div>

            {/* Decorative gold frame echo */}
            <div className="absolute -inset-3 rounded-[32px] border border-gold-300/20 -z-10" />
            <div className="absolute -inset-6 rounded-[36px] border border-gold-300/10 -z-10" />
          </motion.div>

          {/* Text side */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3"
            >
              <span className="h-px w-8 bg-gold-gradient" />
              <span className="text-xs uppercase tracking-[0.3em] text-gold-200">
                {heritage.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-display text-4xl md:text-5xl lg:text-[56px] text-cream mt-5 leading-[1.05]"
            >
              {heritage.title}
            </motion.h2>

            <div className="mt-6 space-y-5">
              {heritage.body.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.1 }}
                  className="text-cream/70 leading-relaxed"
                >
                  {p}
                </motion.p>
              ))}
            </div>

            {/* Pillars */}
            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="glass rounded-2xl p-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold-gradient grid place-items-center shadow-gold">
                    <p.icon className="w-5 h-5 text-ink-900" />
                  </div>
                  <h4 className="font-display text-lg text-cream mt-3">
                    {p.title}
                  </h4>
                  <p className="text-sm text-cream/60 mt-1.5 leading-relaxed">
                    {p.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="mt-20 glass-strong rounded-3xl p-8 md:p-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl md:text-5xl text-gold-gradient">
                {s.value}
                {s.suffix && (
                  <span className="text-gold-300 ml-1">{s.suffix}</span>
                )}
              </div>
              <div className="mt-2 text-xs md:text-sm uppercase tracking-[0.2em] text-cream/55">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
