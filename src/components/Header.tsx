"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { selectCount, useCart } from "@/store/cart";
import { Logo, useHydrated } from "./ui";

const nav = [
  { href: "#shop", label: "Shop" },
  { href: "#modes", label: "Light modes" },
  { href: "#features", label: "Details" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  const count = useCart(selectCount);
  const open = useCart((s) => s.open);
  const hydrated = useHydrated();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? "border-b border-white/[0.06] bg-ink/70 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <a href="#top" aria-label="GlowPaw home">
          <Logo />
        </a>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="link-glow text-sm text-white/65 transition hover:text-white">
              {n.label}
            </a>
          ))}
        </nav>
        <button
          onClick={() => open()}
          className="relative inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-sm transition hover:border-white/30"
          aria-label={`Open cart${hydrated && count ? `, ${count} items` : ""}`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
            <path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span className="hidden sm:inline">Cart</span>
          <AnimatePresence>
            {hydrated && count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                className="grid h-5 min-w-5 place-items-center rounded-full bg-[var(--glow)] px-1 font-mono text-[11px] font-semibold text-ink shadow-[0_0_14px_var(--glow)]"
              >
                {count}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </header>
  );
}
