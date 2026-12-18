import Link from "next/link";
import { policies, site } from "@/config/product";
import { Footer } from "./Closing";
import { Logo } from "./ui";

export const policyLinks = [
  { href: "/shipping", label: "Shipping" },
  { href: "/returns", label: "Returns" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function PolicyPage({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-white/[0.07] px-5 py-5 md:px-8">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link href="/" aria-label="GlowPaw home">
            <Logo />
          </Link>
          <Link href="/#shop" className="link-glow text-sm text-white/65 hover:text-white">
            Shop
          </Link>
        </div>
      </header>
      <main className="px-5 pb-20 pt-14 md:px-8 md:pt-20">
        <article className="policy mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--glow)]">Policies</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{title}</h1>
          {intro && <p className="mt-6 text-lg text-white/70">{intro}</p>}
          <p className="mt-4 text-sm text-white/40">Last updated {policies.lastUpdated}</p>
          <div className="mt-10">{children}</div>
          <nav aria-label="Policies" className="mt-16 flex flex-wrap gap-3 border-t border-white/[0.07] pt-8 text-sm">
            {policyLinks.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full border border-white/15 px-4 py-2 text-white/65 hover:border-white/40 hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-white/65">{children}</div>
    </section>
  );
}

export function Email() {
  return (
    <a href={`mailto:${site.contactEmail}`} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-[var(--glow)]">
      {site.contactEmail}
    </a>
  );
}
