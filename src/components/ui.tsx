"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { useSyncExternalStore } from "react";
import { getVariant, product } from "@/config/product";
import { useCart } from "@/store/cart";

const noop = () => () => {};
/** true on the client after hydration, false during SSR — avoids cart-count mismatches. */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}

export function useSelectedVariant() {
  const id = useCart((s) => s.selectedVariantId);
  return getVariant(id) ?? product.variants[0];
}

export function Reveal({
  delay = 0,
  y = 28,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/50">
      <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-[var(--glow)] shadow-[0_0_10px_var(--glow)]" />
      {children}
    </p>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
        <circle cx="8" cy="11" r="3.2" fill="var(--glow)" />
        <circle cx="14" cy="6.5" r="3.2" fill="var(--glow)" />
        <circle cx="21" cy="7.5" r="3.2" fill="var(--glow)" />
        <circle cx="26" cy="13" r="3.2" fill="var(--glow)" />
        <path d="M17 14c5 0 9 6 9 10s-4 5-9 3c-5 2-10 1-10-3s4-10 10-10z" fill="var(--glow)" />
        <g style={{ filter: "blur(3px)" }} opacity="0.7">
          <path d="M17 14c5 0 9 6 9 10s-4 5-9 3c-5 2-10 1-10-3s4-10 10-10z" fill="var(--glow)" />
        </g>
      </svg>
      <span className="font-display text-[15px] font-semibold tracking-[0.18em]">GLOWPAW</span>
    </span>
  );
}

export function Swatches({ size = "md", showLabel = false, group }: { size?: "sm" | "md"; showLabel?: boolean; group: string }) {
  const selected = useCart((s) => s.selectedVariantId);
  const select = useCart((s) => s.selectVariant);
  const dim = size === "sm" ? "h-7 w-7" : "h-10 w-10";
  return (
    <div role="radiogroup" aria-label="Leash color" className="flex flex-wrap items-center gap-3">
      {product.variants.map((v) => {
        const active = v.id === selected;
        return (
          <button
            key={v.id}
            role="radio"
            aria-checked={active}
            aria-label={v.name}
            title={v.name}
            onClick={() => select(v.id)}
            className={`group relative grid ${dim} place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/70`}
          >
            {active && (
              <motion.span
                layoutId={`swatch-ring-${group}`}
                className="absolute -inset-1.5 rounded-full border border-white/70"
                transition={{ type: "spring", stiffness: 500, damping: 34 }}
              />
            )}
            <span
              className="h-full w-full rounded-full transition-transform duration-300 group-hover:scale-110"
              style={{
                background: v.strap
                  ? `radial-gradient(circle at 35% 30%, #4a4d57 0%, ${v.strap} 55%)`
                  : `radial-gradient(circle at 35% 30%, #fff 0%, ${v.hex} 38%, ${v.hex} 70%, rgba(0,0,0,.35) 100%)`,
                boxShadow: `${v.strap ? `inset 0 0 0 3px ${v.hex}, ` : ""}${active ? `0 0 22px ${v.hex}, 0 0 4px ${v.hex}` : `0 0 10px ${v.hex}55`}`,
              }}
            />
            {showLabel && <span className="sr-only">{v.name}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function QtyStepper({
  value,
  onChange,
  min = 1,
  compact = false,
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  compact?: boolean;
}) {
  const h = compact ? "h-9" : "h-12";
  return (
    <div className={`inline-flex ${h} items-center rounded-full border border-white/15 bg-white/[0.03]`}>
      <button
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
        className={`${compact ? "w-8" : "w-11"} h-full text-lg text-white/70 transition hover:text-white disabled:opacity-30`}
        disabled={value <= min}
      >
        −
      </button>
      <span className={`${compact ? "w-6" : "w-8"} text-center font-mono text-sm tabular-nums`} aria-live="polite">
        {value}
      </span>
      <button
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(product.maxQtyPerLine, value + 1))}
        className={`${compact ? "w-8" : "w-11"} h-full text-lg text-white/70 transition hover:text-white disabled:opacity-30`}
        disabled={value >= product.maxQtyPerLine}
      >
        +
      </button>
    </div>
  );
}
