"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { business, navLinks } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 px-4 md:px-8 pt-4"
    >
      <nav
        className={`mx-auto max-w-7xl flex items-center justify-between rounded-2xl px-5 md:px-7 py-3 transition-all duration-500 ${
          scrolled ? "glass-strong" : "glass"
        }`}
      >
        <a href="#top" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gold-gradient grid place-items-center shadow-gold">
              <span className="font-display text-ink-900 text-xl font-bold leading-none">
                N
              </span>
            </div>
            <div className="absolute inset-0 rounded-xl bg-gold-gradient blur-md opacity-40 -z-10 group-hover:opacity-70 transition-opacity" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg md:text-xl text-cream tracking-wide">
              NK Sethia
            </div>
            <div className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] text-gold-200/80">
              & Sons
            </div>
          </div>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative px-4 py-2 text-sm text-cream/80 hover:text-cream transition-colors group"
              >
                <span>{link.label}</span>
                <span className="absolute left-4 right-4 -bottom-px h-px bg-gold-gradient scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={business.phoneHref}
            className="hidden md:inline-flex items-center gap-2 gold-button px-5 py-2.5 rounded-full text-sm font-semibold"
          >
            <Phone className="w-4 h-4" />
            Call Store
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden w-10 h-10 grid place-items-center rounded-xl glass"
          >
            {open ? (
              <X className="w-5 h-5 text-gold-200" />
            ) : (
              <Menu className="w-5 h-5 text-gold-200" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden mx-auto max-w-7xl mt-3 glass-strong rounded-2xl p-3"
          >
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 text-cream/85 hover:text-gold-200 hover:bg-white/5 rounded-xl transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={business.phoneHref}
                  className="flex items-center justify-center gap-2 gold-button px-5 py-3 rounded-xl text-sm font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  Call {business.phone}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
