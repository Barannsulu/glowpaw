"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { faqs } from "@/content/copy";
import { Eyebrow, Reveal } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-20 px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-6xl">
            Good questions.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="border-t border-white/10">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-b border-white/10">
                  <button
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className={`text-lg transition md:text-xl ${isOpen ? "text-white" : "text-white/80"}`}>{f.q}</span>
                    <span className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-full border transition ${isOpen ? "border-[var(--glow)] shadow-[0_0_14px_color-mix(in_oklab,var(--glow)_50%,transparent)]" : "border-white/15"}`}>
                      <span className="absolute h-px w-3 bg-current" />
                      <motion.span className="absolute h-3 w-px bg-current" animate={{ scaleY: isOpen ? 0 : 1 }} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-6 leading-relaxed text-white/60">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
