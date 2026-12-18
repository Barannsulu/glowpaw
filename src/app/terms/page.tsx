import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/product";
import { Email, PolicyPage, Section } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Terms of Service — GlowPaw" };

const L = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-[var(--glow)]">
    {children}
  </Link>
);

export default function TermsPage() {
  return (
    <PolicyPage title="Terms of Service" intro={`These terms apply when you use this website or buy from ${site.legalName}, doing business as ${site.brand} ("we", "us"). By placing an order, you agree to them.`}>
      <Section title="The product">
        <p>
          We sell the GlowPaw LED rechargeable dog leash. <strong className="text-white/85">The leash is sold on its own — collars and harnesses are not
          included</strong>, including any shown in photos. Colors on screen may look slightly different from the actual product.
        </p>
      </Section>
      <Section title="Orders and pricing">
        <p>All prices are in US dollars. We ship to addresses in {site.shipsTo} only.</p>
        <p>
          An order is accepted once payment is completed and we send a confirmation. We may cancel an order — for example if an item is out of stock, a price
          was listed in error, or we suspect fraud. If we cancel, we&apos;ll refund you in full. Prices and availability may change without notice, but changes
          won&apos;t affect orders already confirmed.
        </p>
      </Section>
      <Section title="Payment">
        <p>Payments are processed securely by Stripe. Applicable sales tax, if any, is shown at checkout.</p>
      </Section>
      <Section title="Shipping and returns">
        <p>
          See our <L href="/shipping">Shipping Policy</L> and <L href="/returns">Return &amp; Refund Policy</L>.
        </p>
      </Section>
      <Section title="Using the leash safely">
        <p>
          Always supervise your dog on walks, check the leash and clip for wear before each use, and stop using it if it&apos;s damaged. Charge and care for it
          as described in the included instructions. The LED light
          helps you be seen but does not guarantee visibility — stay alert to traffic.
        </p>
      </Section>
      <Section title="Website content">
        <p>All text, images and design on this site belong to {site.legalName} or are used with permission, and may not be copied without our consent.</p>
      </Section>
      <Section title="Disclaimer and limitation of liability">
        <p>
          Except as stated in these terms or required by law, the product and this website are provided &ldquo;as is&rdquo;. To the fullest extent permitted by law,
          our total liability for any claim related to an order is limited to the amount you paid for that order, and we are not liable for indirect or
          consequential damages. Nothing in these terms limits rights you have under applicable consumer protection law.
        </p>
      </Section>
      <Section title="Changes">
        <p>We may update these terms from time to time. The version posted when you place your order applies to that order.</p>
      </Section>
      <Section title="Contact">
        <p>
          Email <Email />.
        </p>
      </Section>
    </PolicyPage>
  );
}
