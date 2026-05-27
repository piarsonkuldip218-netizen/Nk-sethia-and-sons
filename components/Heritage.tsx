"use client";

import { motion } from "framer-motion";
import { heritage, stats } from "@/lib/data";

export default function Heritage() {
  return (
    <section id="heritage" className="section bg-ink-900 text-cream-50">
      <div
        className="orb-soft w-[480px] h-[480px] top-1/3 -left-32 bg-copper-400/15"
        aria-hidden
      />
      <div
        className="orb-soft w-[360px] h-[360px] bottom-0 -right-20 bg-copper-300/12 animate-float-slower"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: -20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center scale-105"
                style={{ backgroundImage: `url(${heritage.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />

              {/* Edition stamp */}
              <div className="absolute top-6 left-6 right-6 flex items-start justify-between text-cream-50/85">
                <div>
                  <div className="font-display italic text-3xl">Est.</div>
                  <div className="font-display text-5xl tabular leading-none">
                    1985
                  </div>
                </div>
                <div className="text-right text-[10px] uppercase tracking-[0.32em]">
                  Edition
                  <br />
                  no. 40
                </div>
              </div>

              {/* Bottom card */}
              <div className="absolute left-6 right-6 bottom-6 glass-ink rounded-2xl p-5">
                <div className="text-[10px] uppercase tracking-[0.3em] text-cream-100/60">
                  A house Tezpur grew up with
                </div>
                <p className="font-display italic text-2xl mt-2 leading-tight text-cream-50">
                  Two generations.
                  <br />
                  One trust.
                </p>
              </div>
            </div>

            <div className="absolute -inset-3 rounded-[18px] border border-cream-50/8 -z-10" />
          </motion.div>

          {/* Text side */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="text-[11px] uppercase tracking-[0.3em] text-cream-100/60"
            >
              <span className="inline-flex items-center gap-3">
                <span className="w-8 h-px bg-copper-200/70" />
                {heritage.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.05 }}
              className="font-display tracking-editorial leading-[1] mt-5 text-5xl md:text-6xl lg:text-[72px] text-cream-50"
            >
              A house Tezpur
              <br />
              <em className="font-light text-copper-200">grew up with.</em>
            </motion.h2>

            <div className="mt-8 space-y-5 max-w-xl">
              {heritage.body.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.1 }}
                  className="text-cream-100/75 leading-relaxed"
                >
                  {p}
                </motion.p>
              ))}
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9 }}
          className="mt-20 md:mt-28 border-t border-cream-50/10 pt-10 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-5xl md:text-6xl text-cream-50 tabular tracking-editorial leading-none">
                {s.value}
                {s.suffix && (
                  <span className="text-copper-200 ml-1">{s.suffix}</span>
                )}
              </div>
              <div className="mt-3 text-[10px] uppercase tracking-[0.28em] text-cream-100/55">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
