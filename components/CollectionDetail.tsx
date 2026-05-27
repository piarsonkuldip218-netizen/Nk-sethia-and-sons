"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { business, collections, type Collection } from "@/lib/data";

type Props = { collection: Collection };

export default function CollectionDetail({ collection: c }: Props) {
  const otherCollections = collections.filter((x) => x.slug !== c.slug).slice(0, 3);

  return (
    <>
      {/* HERO — image-first cinematic */}
      <section className="relative h-[100svh] min-h-[640px] bg-ink-900 text-cream-50 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${c.hero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-ink-950/30 to-ink-950/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/60 via-transparent to-transparent" />

        <div className="relative z-10 h-full flex flex-col">
          <div className="h-28 md:h-32" />

          <div className="flex-1 flex items-end">
            <div className="w-full max-w-7xl mx-auto px-5 md:px-8 pb-20 md:pb-28">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Link
                  href="/#collections"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-cream-100/75 hover:text-cream-50 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  All Collections
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-cream-100/80"
              >
                <span className="w-9 h-px bg-copper-200/70" />
                {c.category}
                {c.badge && (
                  <span className="px-3 py-1 rounded-full glass-ink ml-2">
                    {c.badge}
                  </span>
                )}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 font-display tracking-editorial leading-[0.95] text-cream-50"
              >
                <span className="block text-6xl md:text-8xl lg:text-9xl font-light">
                  {c.title.split(" ")[0]}
                </span>
                {c.title.split(" ").slice(1).join(" ") && (
                  <span className="block text-6xl md:text-8xl lg:text-9xl italic font-light text-copper-200 -mt-2">
                    {c.title.split(" ").slice(1).join(" ")}
                  </span>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.65 }}
                className="mt-8 max-w-xl text-base md:text-lg text-cream-100/80 leading-relaxed font-light"
              >
                {c.blurb}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-10 flex flex-col sm:flex-row gap-3"
              >
                <a
                  href={business.whatsappText(c.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 btn-ivory px-7 py-4 rounded-full font-medium tracking-tight"
                >
                  <MessageCircle className="w-4 h-4" />
                  Enquire on WhatsApp
                </a>
                <a
                  href={business.phoneHref}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-medium text-cream-50 border border-cream-50/30 hover:bg-cream-50/10 backdrop-blur transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call store
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* STORY + HIGHLIGHTS */}
      <section className="section bg-cream-50">
        <div className="relative max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className="text-[11px] uppercase tracking-[0.3em] text-ink-400 inline-flex items-center gap-3"
              >
                <span className="w-8 h-px bg-current opacity-40" />
                The Story
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: 0.05 }}
                className="font-display tracking-editorial leading-[1] mt-5 text-4xl md:text-5xl lg:text-6xl text-ink-900"
              >
                Why customers come back for our{" "}
                <em className="font-light text-copper-400">
                  {c.category.toLowerCase()}
                </em>
                .
              </motion.h2>

              <div className="mt-8 space-y-5 max-w-xl">
                {c.description.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.1 }}
                    className="text-ink-600 leading-relaxed text-base md:text-lg"
                  >
                    {p}
                  </motion.p>
                ))}
              </div>
            </div>

            {/* Highlights card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9 }}
              className="lg:col-span-5 lg:sticky lg:top-32"
            >
              <div className="bg-cream-100 border border-ink-900/8 rounded-2xl p-7 md:p-8 shadow-editorial">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-ink-400">
                  <Sparkles className="w-3.5 h-3.5 text-copper-400" />
                  What we stock
                </div>
                <ul className="mt-6 divide-y divide-ink-900/8">
                  {c.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-3 py-3.5 text-ink-900"
                    >
                      <div className="w-7 h-7 rounded-full bg-copper-50 grid place-items-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-copper-500" strokeWidth={2.5} />
                      </div>
                      <span className="text-[15px]">{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-ink-900/8">
                  <div className="text-[10px] uppercase tracking-[0.28em] text-ink-400 mb-3">
                    Materials
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {c.materials.map((m) => (
                      <span
                        key={m}
                        className="px-3 py-1.5 rounded-full bg-cream-50 border border-ink-900/8 text-xs text-ink-600"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section bg-cream-100/60 border-y border-ink-900/5">
        <div className="relative max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex items-end justify-between gap-6 mb-10 md:mb-14">
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-ink-400 inline-flex items-center gap-3">
                <span className="w-8 h-px bg-current opacity-40" />
                Gallery
              </div>
              <h3 className="font-display tracking-editorial leading-[1] mt-4 text-4xl md:text-5xl text-ink-900">
                A look <em className="font-light text-copper-400">inside</em>.
              </h3>
            </div>
            <div className="hidden md:block text-sm text-ink-400 max-w-xs text-right">
              Visit the store for the full range — what you see online is a
              fraction of what's on our shelves.
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-4">
            {c.gallery.map((src, i) => (
              <motion.div
                key={src + i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative overflow-hidden rounded-2xl bg-ink-900 ${
                  i === 0 ? "md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto" : ""
                } ${i === 1 ? "md:col-span-5 aspect-[4/5]" : ""} ${
                  i === 2 ? "md:col-span-3 aspect-square" : ""
                } ${i === 3 ? "md:col-span-2 aspect-square" : ""}`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-[1.4s] ease-out"
                  style={{ backgroundImage: `url(${src})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/30 to-transparent" />
                <div className="absolute bottom-3 left-4 text-cream-50/70 font-display italic text-xs tabular">
                  {String(i + 1).padStart(2, "0")} / {c.gallery.length}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="bg-ink-900 text-cream-50 relative overflow-hidden py-20 md:py-28">
        <div
          className="orb-soft w-[420px] h-[420px] -top-32 -left-20 bg-copper-400/15"
          aria-hidden
        />
        <div className="relative max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.3em] text-cream-100/55 inline-flex items-center gap-3">
              <span className="w-8 h-px bg-copper-200/70" />
              Ready to visit?
            </div>
            <h3 className="mt-5 font-display tracking-editorial text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              Step inside our store and see the
              <br />
              <em className="font-light text-copper-200">full range.</em>
            </h3>
            <p className="mt-5 text-cream-100/70 max-w-lg leading-relaxed">
              {business.address.line1}, {business.address.line2},{" "}
              {business.address.city}. Open today 9 AM – 8 PM.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href={business.phoneHref}
              className="group flex items-center justify-between gap-4 btn-ivory rounded-full pl-7 pr-3 py-3 font-medium"
            >
              <span className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <span>Call {business.phone}</span>
              </span>
              <span className="w-10 h-10 rounded-full bg-ink-900 grid place-items-center group-hover:bg-copper-500 transition-colors">
                <ArrowUpRight className="w-4 h-4 text-cream-50" />
              </span>
            </a>
            <a
              href={business.whatsappText(c.title)}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 rounded-full pl-7 pr-3 py-3 font-medium text-cream-50 border border-cream-50/25 hover:bg-cream-50/10 transition-colors"
            >
              <span className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4" />
                Message us about {c.title}
              </span>
              <span className="w-10 h-10 rounded-full bg-cream-50 grid place-items-center">
                <ArrowUpRight className="w-4 h-4 text-ink-900" />
              </span>
            </a>
            <a
              href={business.mapLink}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 rounded-full pl-7 pr-3 py-3 font-medium text-cream-50 border border-cream-50/25 hover:bg-cream-50/10 transition-colors"
            >
              <span className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                Get directions
              </span>
              <span className="w-10 h-10 rounded-full bg-cream-50 grid place-items-center">
                <ArrowUpRight className="w-4 h-4 text-ink-900" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* OTHER COLLECTIONS */}
      <section className="section bg-cream-50">
        <div className="relative max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex items-end justify-between gap-6 mb-10 md:mb-14">
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-ink-400 inline-flex items-center gap-3">
                <span className="w-8 h-px bg-current opacity-40" />
                Continue browsing
              </div>
              <h3 className="font-display tracking-editorial leading-[1] mt-4 text-4xl md:text-5xl text-ink-900">
                More from our <em className="font-light text-copper-400">house</em>.
              </h3>
            </div>
            <Link
              href="/#collections"
              className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-ink-900 editorial-link"
            >
              All collections →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherCollections.map((o, i) => (
              <motion.div
                key={o.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
              >
                <Link
                  href={`/collections/${o.slug}`}
                  className="group block relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-900"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center scale-105 group-hover:scale-110 transition-transform duration-[1.4s] ease-out"
                    style={{ backgroundImage: `url(${o.hero})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-7 text-cream-50">
                    <div className="text-[10px] uppercase tracking-[0.32em] text-cream-100/70">
                      {o.category}
                    </div>
                    <div className="mt-2 flex items-end justify-between gap-3">
                      <h4 className="font-display text-2xl md:text-3xl tracking-editorial leading-[1.05]">
                        {o.title}
                      </h4>
                      <div className="w-9 h-9 rounded-full bg-cream-50 grid place-items-center group-hover:bg-copper-400 transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5 text-ink-900 group-hover:text-cream-50 transition-colors" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
