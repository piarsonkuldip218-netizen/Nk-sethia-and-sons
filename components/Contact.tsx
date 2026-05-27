"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { business } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div
        className="orb bg-gold-400/15 w-[420px] h-[420px] -bottom-32 -right-24 animate-float"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="Visit Us"
          title="Step inside our store"
          description="We'd love to show you our latest arrivals in person. Drop by — or call ahead for a quick query."
        />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-strong rounded-3xl overflow-hidden p-2"
          >
            <div className="relative aspect-[4/3] md:aspect-[16/11] rounded-2xl overflow-hidden">
              <iframe
                title="NK Sethia & Sons location"
                src={business.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full grayscale-[0.3] contrast-[0.95]"
                style={{ border: 0 }}
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold-300/15 rounded-2xl" />
            </div>
          </motion.div>

          {/* Info cards */}
          <div className="lg:col-span-5 grid gap-4">
            <InfoCard
              icon={MapPin}
              title="Our Address"
              delay={0}
              cta={{ label: "Open in Maps", href: business.mapLink }}
            >
              <p className="text-cream/75 text-sm leading-relaxed">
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
              delay={0.1}
              cta={{ label: "Call Now", href: business.phoneHref }}
            >
              <p className="text-cream/75 text-sm">
                <a
                  href={business.phoneHref}
                  className="hover:text-gold-200 transition-colors"
                >
                  {business.phone}
                </a>
              </p>
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm text-gold-200 hover:text-gold-100 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp us
              </a>
            </InfoCard>

            <InfoCard icon={Clock} title="Store Hours" delay={0.2}>
              <ul className="space-y-1.5 text-sm">
                {business.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between gap-4 text-cream/75"
                  >
                    <span>{h.day}</span>
                    <span className="text-gold-100 font-medium">{h.time}</span>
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
  cta,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  delay?: number;
  cta?: { label: string; href: string };
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay }}
      className="glass glass-shine rounded-2xl p-6"
    >
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-gold-gradient grid place-items-center shadow-gold shrink-0">
          <Icon className="w-5 h-5 text-ink-900" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-xl text-cream">{title}</h3>
          <div className="mt-2">{children}</div>
          {cta && (
            <a
              href={cta.href}
              target={cta.href.startsWith("http") ? "_blank" : undefined}
              rel={cta.href.startsWith("http") ? "noreferrer" : undefined}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold-200 hover:text-gold-100 transition-colors"
            >
              {cta.label}
              <span aria-hidden>→</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
