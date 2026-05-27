"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Collections() {
  return (
    <section id="collections" className="section bg-cream-50">
      <div className="absolute inset-0 bg-cream-mesh opacity-70 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeader
          eyebrow="Our Collections"
          title={
            <>
              Curated for every
              <br />
              <em className="font-light text-copper-400">chapter</em> of life.
            </>
          }
          description="From your child's first steps to your grandfather's evening shawl — six considered collections, all under one trusted roof."
          align="split"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {collections.map((c, i) => (
            <CollectionCard
              key={c.slug}
              c={c}
              index={i}
              tall={i === 0 || i === 4}
            />
          ))}
        </div>

        {/* Editorial closing line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="mt-20 md:mt-28 max-w-3xl"
        >
          <p className="font-display text-2xl md:text-3xl lg:text-4xl text-ink-900 leading-snug tracking-editorial">
            <em className="font-light text-copper-400">Hand-picked.</em>{" "}
            Honestly priced. Rooted in Tezpur.{" "}
            <span className="text-ink-400">
              Every garment passes through experienced hands before it touches our shelves.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function CollectionCard({
  c,
  index,
  tall,
}: {
  c: (typeof import("@/lib/data").collections)[number];
  index: number;
  tall?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.9,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/collections/${c.slug}`}
        className="group relative block tilt-3d"
      >
        <article
          className={`relative overflow-hidden rounded-2xl bg-ink-900 ${
            tall ? "aspect-[3/4]" : "aspect-[4/5]"
          }`}
        >
          {/* Image */}
          <div
            className="absolute inset-0 bg-cover bg-center scale-105 group-hover:scale-110 transition-transform duration-[1.4s] ease-out"
            style={{ backgroundImage: `url(${c.hero})` }}
          />
          {/* Tone overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/15 to-ink-950/10" />
          <div className="absolute inset-0 bg-gradient-to-tr from-copper-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          {/* Badge */}
          {c.badge && (
            <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full glass-ink text-[10px] uppercase tracking-[0.25em] text-cream-50">
              {c.badge}
            </div>
          )}

          {/* Number */}
          <div className="absolute top-5 right-5 font-display italic text-cream-50/60 text-sm tabular">
            {String(index + 1).padStart(2, "0")} / {6}
          </div>

          {/* Content */}
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-cream-50">
            <div className="text-[10px] uppercase tracking-[0.32em] text-cream-100/70 mb-3">
              {c.category}
            </div>
            <div className="flex items-end justify-between gap-4">
              <h3 className="font-display text-3xl md:text-4xl tracking-editorial leading-[1.05] flex-1">
                {c.title}
              </h3>
              <div className="w-11 h-11 rounded-full bg-cream-50 grid place-items-center shrink-0 group-hover:bg-copper-400 transition-all duration-500">
                <ArrowUpRight className="w-4 h-4 text-ink-900 group-hover:text-cream-50 transition-colors" />
              </div>
            </div>
            <p className="mt-3 text-sm text-cream-100/80 leading-relaxed max-w-[28ch]">
              {c.blurb}
            </p>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
