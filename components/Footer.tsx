"use client";

import Link from "next/link";
import { business, collections, navLinks } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ink-900 text-cream-50 pt-20 pb-10 px-5 md:px-8 overflow-hidden">
      <div
        className="orb-soft w-[400px] h-[400px] -top-20 -right-20 bg-copper-400/12"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Big brand mark */}
        <div className="border-b border-cream-50/10 pb-12 mb-12">
          <div className="font-display tracking-editorial text-cream-50 leading-[0.9] text-7xl md:text-8xl lg:text-[160px]">
            Sethia
            <span className="italic text-copper-200 font-light"> &amp; Sons</span>
          </div>
          <p className="font-display italic text-cream-100/55 text-xl md:text-2xl mt-6 max-w-2xl leading-snug">
            Tezpur's house of fabric — since 1985.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-10">
          {/* About */}
          <div className="md:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.3em] text-cream-100/55">
              The House
            </div>
            <p className="mt-4 text-cream-100/70 text-sm leading-relaxed max-w-md">
              {business.shortAbout}
            </p>
          </div>

          {/* Collections */}
          <div className="md:col-span-3">
            <div className="text-[10px] uppercase tracking-[0.3em] text-cream-100/55">
              Collections
            </div>
            <ul className="mt-4 space-y-2.5">
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/collections/${c.slug}`}
                    className="text-sm text-cream-100/85 hover:text-copper-200 transition-colors editorial-link"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Reach */}
          <div className="md:col-span-4">
            <div className="text-[10px] uppercase tracking-[0.3em] text-cream-100/55">
              Reach Us
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-100/85">
              <li>
                <a
                  href={business.phoneHref}
                  className="hover:text-copper-200 transition-colors"
                >
                  {business.phone}
                </a>
              </li>
              <li className="leading-relaxed text-cream-100/65">
                {business.address.line1}
                <br />
                {business.address.city}
              </li>
              <li>
                <a
                  href={business.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-copper-200 hover:text-copper-100 transition-colors"
                >
                  Get directions →
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <div className="text-[10px] uppercase tracking-[0.3em] text-cream-100/55">
                Navigate
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm text-cream-100/85 hover:text-copper-200 transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-cream-50/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-xs text-cream-100/50">
            © {year} {business.name}. All rights reserved.
          </p>
          <p className="text-xs text-cream-100/50">
            Crafted with care · Tezpur, Assam · India
          </p>
        </div>
      </div>
    </footer>
  );
}
