"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { product } from "@/config/product";
import { formatPrice } from "@/lib/format";
import { Swatches, useSelectedVariant } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const variant = useSelectedVariant();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative isolate min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(55%_55%_at_72%_50%,color-mix(in_oklab,var(--glow)_18%,transparent),transparent_70%)]" />

      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-6 px-5 pb-16 pt-24 md:grid-cols-[1fr_1.05fr] md:gap-10 md:px-8 md:pt-20">
        {/* copy */}
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/55"
          >
            LED rechargeable dog leash
          </motion.p>

          <h1 className="mt-5 font-display text-[clamp(2.7rem,7.4vw,6.4rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
            {["Every walk,", "lit up."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i === 1 ? "text-glow" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
            className="mt-6 max-w-md text-base leading-relaxed text-white/65 md:text-lg"
          >
            A rechargeable LED leash in {product.variants.length} colors with {product.specs.lightModes.length} light modes — so
            the walk you both love doesn&apos;t end at dusk.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#shop" className="btn-glow">
              Shop now <span className="opacity-60">·</span> {formatPrice(product.priceCents)}
            </a>
            <a href="#modes" className="btn-ghost">
              See the light modes
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <Swatches size="sm" group="hero" />
            <motion.span
              key={variant.id}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-white/55"
            >
              {variant.name}
            </motion.span>
          </motion.div>
        </motion.div>

        {/* photo composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease }}
          className="relative order-1 md:order-2"
        >
          <motion.div style={{ y: photoY, scale: photoScale }} className="relative aspect-[1000/865] w-full">
            <Image
              src="/products/colors-hanging.webp"
              alt="Seven GlowPaw LED leashes glowing in the dark"
              fill
              priority
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover [mask-image:radial-gradient(75%_75%_at_50%_45%,black_55%,transparent_100%)]"
            />
          </motion.div>

          <motion.figure
            style={{ y: cardY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8, ease }}
            className="absolute -bottom-6 left-0 hidden w-[34%] overflow-hidden rounded-2xl border border-white/15 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] sm:block md:-left-10"
          >
            <Image src="/products/walk-blue.webp" alt="Evening walk with the blue leash" width={400} height={400} className="h-auto w-full" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">
              Collar not included
            </figcaption>
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.1, ease }}
            className="absolute right-2 top-4 grid h-24 w-24 place-items-center rounded-full border border-white/15 bg-ink/60 text-center backdrop-blur-md md:right-0 md:h-28 md:w-28"
          >
            <div>
              <div className="font-display text-3xl font-semibold leading-none md:text-4xl">{product.variants.length}</div>
              <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/60">colors</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
