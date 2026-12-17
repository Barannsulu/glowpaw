import { product } from "@/config/product";

const words = ["Light up the walk", `${product.variants.length} colors`, `${product.specs.lightModes.length} light modes`, `${product.specs.chargePort} rechargeable`, "Leash only — bring your collar"];

export default function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {words.map((w) => (
        <span key={w} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-xl font-medium tracking-tight text-white/80 md:text-3xl">{w}</span>
          <span className="text-[var(--glow)] drop-shadow-[0_0_8px_var(--glow)]">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative overflow-hidden border-y border-white/[0.07] bg-white/[0.015] py-5 md:py-7" aria-hidden>
      <div className="marquee flex w-max">
        {row}
        {row}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
