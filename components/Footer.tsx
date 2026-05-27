"use client";

import { business, navLinks } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative pt-16 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="glass-strong rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-12 gap-10">
            {/* Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-gold-gradient grid place-items-center shadow-gold">
                  <span className="font-display text-ink-900 text-xl font-bold">
                    N
                  </span>
                </div>
                <div className="leading-tight">
                  <div className="font-display text-xl text-cream">
                    NK Sethia
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.25em] text-gold-200/80">
                    & Sons
                  </div>
                </div>
              </div>
              <p className="mt-5 text-cream/65 text-sm leading-relaxed max-w-sm">
                {business.shortAbout}
              </p>
            </div>

            {/* Links */}
            <div className="md:col-span-3">
              <h4 className="text-xs uppercase tracking-[0.25em] text-gold-200">
                Explore
              </h4>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm text-cream/75 hover:text-gold-100 transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Reach */}
            <div className="md:col-span-4">
              <h4 className="text-xs uppercase tracking-[0.25em] text-gold-200">
                Reach Us
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
                <li>
                  <a
                    href={business.phoneHref}
                    className="hover:text-gold-100 transition-colors"
                  >
                    {business.phone}
                  </a>
                </li>
                <li className="leading-relaxed">
                  {business.address.line1}, {business.address.city}
                </li>
                <li>
                  <a
                    href={business.mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-gold-200 hover:text-gold-100 transition-colors"
                  >
                    Get Directions →
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-gold-300/15 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-cream/50">
              © {year} {business.name}. All rights reserved.
            </p>
            <p className="text-xs text-cream/45">
              Crafted with care · Tezpur, Assam
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
