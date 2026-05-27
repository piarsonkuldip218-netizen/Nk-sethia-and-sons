"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { business } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  return (
    <section id="contact" className="section bg-cream-50">
      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeader
          eyebrow="Visit / Reach"
          title={
            <>
              Step into our
              <br />
              <em className="font-light text-copper-400">store.</em>
            </>
          }
          description="We'd love to show you our latest arrivals in person. Drop by — or call ahead for a quick query."
          align="split"
        />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-ink-900 shadow-editorial"
          >
            <div className="relative aspect-[4/3] md:aspect-[16/11]">
              <iframe
                title="NK Sethia & Sons location"
                src={business.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full grayscale-[0.25] contrast-[0.95]"
                style={{ border: 0 }}
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink-900/10" />
            </div>

            {/* Floating callout */}
            <div className="absolute left-5 right-5 bottom-5 md:left-7 md:right-auto md:bottom-7 md:max-w-sm glass-light rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-copper-gradient grid place-items-center shrink-0">
                  <MapPin className="w-4 h-4 text-cream-50" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.28em] text-ink-400">
                    Find us inside
                  </div>
                  <div className="font-display italic text-xl text-ink-900 mt-1">
                    Jain Market, Mahabhairab
                  </div>
                  <a
                    href={business.mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-copper-500 hover:text-copper-600 transition-colors"
                  >
                    Open in Maps →
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info cards */}
          <div className="lg:col-span-5 grid gap-4">
            <InfoCard
              icon={MapPin}
              title="Address"
              delay={0.1}
            >
              <p className="text-ink-600 text-sm leading-relaxed">
                {business.address.line1}
                <br />
                {business.address.line2}
                <br />
                {business.address.city}
              </p>
            </InfoCard>

            <InfoCard
              icon={Phone}
              title="Speak to us"
              delay={0.2}
            >
              <a
                href={business.phoneHref}
                className="block font-display text-2xl text-ink-900 hover:text-copper-500 transition-colors"
              >
                {business.phone}
              </a>
              <a
                href={business.whatsappText()}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm text-ink-600 hover:text-copper-500 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Send us a message on WhatsApp
              </a>
            </InfoCard>

            <InfoCard icon={Clock} title="Store hours" delay={0.3}>
              <ul className="space-y-1.5 text-sm">
                {business.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between gap-4 text-ink-600"
                  >
                    <span>{h.day}</span>
                    <span className="text-ink-900 font-medium tabular">
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </InfoCard>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
  delay = 0,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay }}
      className="bg-cream-100/80 border border-ink-900/5 rounded-2xl p-6 shine"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-ink-900 grid place-items-center shrink-0">
          <Icon className="w-4 h-4 text-cream-50" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[10px] uppercase tracking-[0.28em] text-ink-400">
            {title}
          </div>
          <div className="mt-2">{children}</div>
        </div>
      </div>
    </motion.div>
  );
}
