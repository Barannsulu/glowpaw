"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { details, product } from "@/config/product";
import { modes, steps } from "@/content/copy";
import { Eyebrow, Reveal } from "./ui";

/* ───────── Light modes ───────── */

const MODE_ANIM = {
  constant: { filter: "brightness(1)" },
  fast: {
    filter: ["brightness(1.05)", "brightness(0.3)", "brightness(1.05)"],
    transition: { duration: 0.45, repeat: Infinity, ease: "linear" as const },
  },
  slow: {
    filter: ["brightness(1.05)", "brightness(1.05)", "brightness(0.3)", "brightness(0.3)", "brightness(1.05)"],
    transition: { duration: 1.8, repeat: Infinity, ease: "easeInOut" as const },
  },
};

export function LightModes() {
  const [mode, setMode] = useState<(typeof modes)[number]["key"]>("constant");
  return (
    <section id="modes" className="scroll-mt-20 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Light modes</Eyebrow>
            <h2 className="mt-4 max-w-[14ch] font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-6xl">
              Steady, fast or slow.
            </h2>
          </div>
          <p className="max-w-sm text-white/60">
            One button, {modes.length} modes. Tap a mode below to preview it.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-12 overflow-hidden rounded-[28px] border border-white/[0.08] bg-black">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_60%,rgba(255,45,58,.22),transparent_70%)]" />
            <motion.div key={mode} animate={MODE_ANIM[mode]} className="relative mx-auto aspect-[1000/470] max-w-5xl">
              <Image src="/products/red-coiled.webp" alt={`Red leash in ${mode} mode`} fill sizes="(min-width: 1024px) 1000px, 100vw" className="object-cover" />
            </motion.div>
            <span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">Shown in Red</span>
          </div>
        </Reveal>

        <div role="radiogroup" aria-label="Light mode preview" className="mt-6 grid grid-cols-3 gap-3">
          {modes.map((m) => {
            const active = m.key === mode;
            return (
              <button
                key={m.key}
                role="radio"
                aria-checked={active}
                onClick={() => setMode(m.key)}
                className={`relative rounded-2xl border px-4 py-4 text-left transition md:px-6 md:py-5 ${
                  active ? "border-transparent" : "border-white/10 hover:border-white/25"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mode-pill"
                    className="absolute inset-0 rounded-2xl border border-[var(--glow)] bg-[color-mix(in_oklab,var(--glow)_10%,transparent)] shadow-[0_0_30px_-6px_var(--glow)]"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative block font-display text-base font-medium md:text-xl">{m.name}</span>
                <span className="relative mt-1 block text-xs text-white/50 md:text-sm">{m.hint}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── Details ───────── */

export function Details() {
  const [active, setActive] = useState(0);
  return (
    <section id="features" className="scroll-mt-20 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow>Up close</Eyebrow>
          <h2 className="mt-4 max-w-[16ch] font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-6xl">
            Simple to use. <span className="text-white/40">Built for every day.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-[1fr_1fr] md:items-center md:gap-16">
          <Reveal className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--glow)_30%,transparent),transparent_65%)] blur-2xl" />
            <AnimatePresence mode="popLayout">
              <motion.div
                key={details[active].key}
                initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-[8%] overflow-hidden rounded-full border border-white/20 bg-white shadow-[0_40px_120px_-30px_rgba(0,0,0,.9)]"
              >
                <Image src={details[active].src} alt={details[active].title} fill sizes="480px" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </Reveal>

          <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {details.map((d, i) => {
              const on = i === active;
              return (
                <li key={d.key}>
                  <button
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    aria-pressed={on}
                    className="group flex w-full items-center gap-5 py-4 text-left"
                  >
                    <span
                      className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-full border bg-white transition ${
                        on ? "border-[var(--glow)] shadow-[0_0_18px_var(--glow)]" : "border-white/10 opacity-60 group-hover:opacity-100"
                      }`}
                    >
                      <Image src={d.src} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                    <span className="flex-1">
                      <span className={`block font-display text-lg transition ${on ? "text-white" : "text-white/70"}`}>{d.title}</span>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.span
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="block overflow-hidden text-sm text-white/55"
                          >
                            <span className="block pt-1">{d.body}</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                    <span className={`font-mono text-xs text-white/35 transition ${on ? "text-[var(--glow)]" : ""}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────── Charging ───────── */

export function Charging() {
  const { specs } = product;
  const stats = [
    { big: specs.chargeTime.replace("About ", "~").replace(" hours", ""), unit: "hr", label: "to full charge" },
    { big: specs.runTime.replace("Up to ", "").replace(" hours", ""), unit: "hr", label: "of light, max" },
    { big: specs.chargePort, unit: "", label: "charging port" },
  ];
  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center md:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[670/695] overflow-hidden rounded-[28px] border border-white/[0.08]">
            <Image src="/products/charging.webp" alt="Red GlowPaw leash charging over USB" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <Eyebrow>Rechargeable</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-6xl">
              Plug in. <span className="text-glow">Light up.</span>
            </h2>
            <p className="mt-5 max-w-md text-white/60">
              A built-in battery charges from a power bank, wall adapter or computer. No disposable batteries to replace.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 md:p-5">
                <div className="font-display text-2xl font-semibold md:text-4xl">
                  {s.big}
                  {s.unit && <span className="ml-1 text-base text-white/50 md:text-lg">{s.unit}</span>}
                </div>
                <div className="mt-1 text-xs text-white/50 md:text-sm">{s.label}</div>
              </div>
            ))}
          </Reveal>
          <p className="mt-3 text-xs text-white/35">Charge and run times as rated by the manufacturer.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06} className="relative border-t border-white/10 pt-5">
                <span className="absolute -top-px left-0 h-px w-10 bg-[var(--glow)] shadow-[0_0_12px_var(--glow)]" />
                <div className="font-mono text-xs tracking-[0.2em] text-white/40">{s.n}</div>
                <h3 className="mt-2 font-display text-lg font-medium">{s.title}</h3>
                <p className="mt-1 text-sm text-white/55">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
