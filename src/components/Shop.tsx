"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useCart } from "@/store/cart";
import { policies, product, site } from "@/config/product";
import { formatPrice } from "@/lib/format";
import { Eyebrow, QtyStepper, Reveal, Swatches, useSelectedVariant } from "./ui";
import { useBuy } from "./useBuy";

const items = product.gallery;

function Gallery() {
  const [index, setIndex] = useState(0);
  const go = (d: number) => setIndex((i) => (i + d + items.length) % items.length);

  // Picking a color jumps to a photo of that color, when there is one.
  useEffect(
    () =>
      useCart.subscribe((s, prev) => {
        if (s.selectedVariantId === prev.selectedVariantId) return;
        const match = items.findIndex((p) => p.variant === s.selectedVariantId);
        if (match >= 0) setIndex(match);
      }),
    [],
  );

  const photo = items[index];
  const contain = photo.fit === "contain";

  return (
    <div className="md:sticky md:top-28">
      <div className="relative aspect-square overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#08090d]">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={photo.src}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
          >
            {contain && (
              <Image src={photo.src} alt="" fill aria-hidden sizes="10vw" className="scale-125 object-cover opacity-40 blur-2xl" />
            )}
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              draggable={false}
              priority={index === 0}
              sizes="(min-width: 768px) 55vw, 100vw"
              className={contain ? "object-contain" : "object-cover"}
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between bg-gradient-to-b from-black/50 to-transparent p-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
          <span>
            {photo.showsCollar && (
              <span className="rounded-full border border-white/25 bg-black/50 px-2.5 py-1 backdrop-blur">Collar shown not included</span>
            )}
          </span>
          <span className="tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex justify-end gap-2 p-4">
          {[-1, 1].map((d) => (
            <button
              key={d}
              onClick={() => go(d)}
              aria-label={d < 0 ? "Previous photo" : "Next photo"}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/50 backdrop-blur transition hover:border-white/50"
            >
              <svg viewBox="0 0 24 24" className={`h-4 w-4 ${d < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div className="no-scrollbar -mx-5 mt-3 flex gap-2.5 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-8 md:px-0">
        {items.map((p, i) => (
          <button
            key={p.src}
            onClick={() => setIndex(i)}
            aria-label={`Show photo: ${p.alt}`}
            aria-current={i === index}
            className={`relative aspect-square w-16 shrink-0 overflow-hidden rounded-xl border transition md:w-auto ${
              i === index
                ? "border-[var(--glow)] shadow-[0_0_16px_color-mix(in_oklab,var(--glow)_45%,transparent)]"
                : "border-white/[0.08] opacity-55 hover:opacity-100"
            }`}
          >
            <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

function BuyBox() {
  const variant = useSelectedVariant();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart, buyNow, pending } = useBuy();
  const { specs } = product;

  return (
    <div id="buy-box" className="flex flex-col">
      <Eyebrow>The leash</Eyebrow>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-5xl">{product.name}</h2>
      <p className="mt-3 text-white/55">
        Rechargeable · {specs.lightModes.length} light modes · {product.variants.length} colors
      </p>

      <div className="mt-7 flex items-baseline gap-3">
        <span className="font-display text-4xl font-medium tabular-nums">{formatPrice(product.priceCents)}</span>
        <span className="text-sm text-white/45">USD</span>
      </div>

      <div className="mt-8 border-t border-white/[0.08] pt-7">
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="text-white/55">Color</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={variant.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="font-medium"
              style={{ color: variant.hex, textShadow: `0 0 18px ${variant.hex}` }}
            >
              {variant.name}
            </motion.span>
          </AnimatePresence>
        </div>
        <Swatches group="buybox" />
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-7">
        <span className="text-sm text-white/55">Quantity</span>
        <QtyStepper value={qty} onChange={setQty} />
      </div>

      <div className="mt-8 grid gap-3">
        <button
          className="btn-glow h-14 w-full text-base"
          onClick={() => {
            addToCart(variant.id, qty);
            setAdded(true);
            setTimeout(() => setAdded(false), 1800);
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={added ? "a" : "b"} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>
              {added ? "Added to cart ✓" : `Add to cart — ${formatPrice(product.priceCents * qty)}`}
            </motion.span>
          </AnimatePresence>
        </button>
        <button className="btn-light h-14 w-full text-base" onClick={() => buyNow(variant.id, qty)} disabled={pending}>
          {pending ? "One moment…" : "Buy now"}
        </button>
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] text-sm">
        {[
          ["Light modes", specs.lightModes.join(" · ")],
          ["Charging", `${specs.chargePort} · ${specs.chargeTime.replace("About ", "~")}`],
          ["Light time", specs.runTime],
          ["Clip", "Metal snap hook"],
        ].map(([k, v]) => (
          <div key={k} className="bg-ink px-4 py-3.5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">{k}</dt>
            <dd className="mt-1 text-white/85">{v}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-6 space-y-3 text-sm text-white/60">
        <li className="flex gap-3">
          <Dot />
          <span>
            <strong className="font-medium text-white/85">Leash only.</strong> Collars shown in photos are not included — the leash clips
            onto your dog&apos;s own collar or harness.
          </span>
        </li>
        <li className="flex gap-3">
          <Dot />
          <span>
            Free shipping to addresses in {site.shipsTo}.{" "}
            <Link href="/returns" className="underline decoration-white/25 underline-offset-4 hover:text-white">
              {policies.returns.days}-day returns
            </Link>
            .
          </span>
        </li>
      </ul>
    </div>
  );
}

const Dot = () => <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--glow)] shadow-[0_0_8px_var(--glow)]" />;

export default function Shop() {
  return (
    <section id="shop" className="relative scroll-mt-20 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16 lg:gap-24">
        <Reveal className="min-w-0">
          <Gallery />
        </Reveal>
        <Reveal delay={0.1} className="min-w-0">
          <BuyBox />
        </Reveal>
      </div>
    </section>
  );
}
