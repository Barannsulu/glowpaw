"use client";

import Link from "next/link";
import { product, site } from "@/config/product";
import { formatPrice } from "@/lib/format";
import LeashArt from "./LeashArt";
import { Logo, Reveal, useSelectedVariant } from "./ui";
import { useBuy } from "./useBuy";

export function FinalCta() {
  const variant = useSelectedVariant();
  const { addToCart } = useBuy();
  return (
    <section className="relative overflow-hidden px-5 py-28 md:px-8 md:py-40">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_60%,color-mix(in_oklab,var(--glow)_20%,transparent),transparent_70%)]" />
      <LeashArt shot="sweep" color={variant.hex} className="pointer-events-none absolute inset-x-[-20%] top-1/2 -z-10 w-[140%] -translate-y-1/2 opacity-40 md:inset-x-0 md:w-full" />
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-[clamp(2.6rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          Light up the <span className="text-glow">walk.</span>
        </h2>
        <p className="mt-6 text-white/60">
          {product.fullName} · {variant.name} · {formatPrice(product.priceCents)}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button className="btn-glow" onClick={() => addToCart(variant.id)}>
            Add to cart
          </button>
          <a href="#shop" className="btn-ghost">
            Choose a color
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] px-5 pb-28 pt-12 md:px-8 md:pb-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Logo />
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/55" aria-label="Footer">
          <Link href="/#shop" className="hover:text-white">Shop</Link>
          <Link href="/#faq" className="hover:text-white">FAQ</Link>
          <Link href="/shipping" className="hover:text-white">Shipping</Link>
          <Link href="/returns" className="hover:text-white">Returns</Link>
          <Link href="/privacy" className="hover:text-white">Privacy</Link>
          <Link href="/terms" className="hover:text-white">Terms</Link>
          <a href={`mailto:${site.contactEmail}`} className="hover:text-white">Contact</a>
        </nav>
        <p className="text-sm text-white/35">© {site.copyrightYear} {site.legalName}. {site.brand} is operated by {site.legalName}.</p>
      </div>
    </footer>
  );
}
