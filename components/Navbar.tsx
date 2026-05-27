"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { business, navLinks } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-5 md:px-8 transition-all duration-500 ${
          scrolled ? "" : ""
        }`}
      >
        <div
          className={`flex items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? "glass-light px-5 md:px-7 py-2.5"
              : "px-1 md:px-2 py-1"
          }`}
        >
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 md:w-10 md:h-10 rounded-full bg-ink-900 grid place-items-center">
              <span className="font-display italic text-cream-50 text-lg md:text-xl leading-none -mt-0.5">
                N
              </span>
            </div>
            <div className="leading-none">
              <div className="font-display text-lg md:text-xl text-ink-900 tracking-editorial">
                Sethia
                <span className="italic font-light text-copper-400 ml-1">&amp;</span>
                <span className="italic font-light"> Sons</span>
              </div>
              <div className="text-[9px] md:text-[10px] uppercase tracking-[0.32em] text-ink-400 mt-1">
                Est. {business.established} · Tezpur
              </div>
            </div>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative px-4 py-2 text-sm text-ink-600 hover:text-ink-900 transition-colors editorial-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={business.phoneHref}
              className="hidden md:inline-flex items-center gap-2 btn-copper px-5 py-2.5 rounded-full text-sm font-medium tracking-tight"
            >
              <Phone className="w-4 h-4" strokeWidth={2.2} />
              Visit / Call
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="md:hidden w-10 h-10 grid place-items-center rounded-full glass-light"
            >
              {open ? (
                <X className="w-5 h-5 text-ink-900" />
              ) : (
                <Menu className="w-5 h-5 text-ink-900" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="md:hidden mx-5 mt-3 glass-light rounded-3xl p-3"
          >
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-3.5 text-ink-900 hover:bg-cream-100 rounded-2xl transition-colors font-display text-lg"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={business.phoneHref}
                  className="flex items-center justify-center gap-2 btn-copper px-5 py-3.5 rounded-2xl text-sm font-medium"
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
