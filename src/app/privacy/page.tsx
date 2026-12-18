import type { Metadata } from "next";
import { site } from "@/config/product";
import { Email, PolicyPage, Section } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Privacy Policy — GlowPaw" };

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy Policy" intro={`This policy explains what information ${site.legalName} (doing business as ${site.brand}) collects when you visit our website or place an order, and how we use it.`}>
      <Section title="Information we collect">
        <p>
          <strong className="text-white/85">When you place an order:</strong> your name, email address, shipping address, phone number and the items you
          bought. Checkout is handled by our payment processor, Stripe.
        </p>
        <p>
          <strong className="text-white/85">Payment details:</strong> card and other payment details are entered on Stripe&apos;s secure checkout page and
          processed by Stripe. We never see or store your full card number.
        </p>
        <p>
          <strong className="text-white/85">When you browse:</strong> your cart is saved in your own browser (local storage) so it&apos;s still there when you come
          back. Our hosting provider may automatically log technical information such as your IP address and browser type to keep the site secure and running.
        </p>
        <p>
          <strong className="text-white/85">When you contact us:</strong> your email address and anything you include in your message.
        </p>
      </Section>
      <Section title="How we use it">
        <p>We use your information to process and ship your order, send order and shipping updates, handle returns and refunds, answer your questions, prevent fraud, and meet legal and tax obligations.</p>
      </Section>
      <Section title="Who we share it with">
        <p>We share information only with service providers that help us run the store, and only as needed:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Stripe — payment processing and receipts</li>
          <li>Shipping carriers — to deliver your order</li>
          <li>Our website hosting provider</li>
        </ul>
        <p>We may also disclose information if required by law. We do not sell your personal information, and we don&apos;t share it for targeted advertising.</p>
      </Section>
      <Section title="Cookies and tracking">
        <p>
          We don&apos;t use advertising or analytics cookies. Stripe may use cookies on its checkout page for security and fraud prevention; see Stripe&apos;s
          privacy policy for details.
        </p>
      </Section>
      <Section title="How long we keep it">
        <p>We keep order records for as long as needed to fulfill orders, handle returns, and meet legal, tax and accounting requirements.</p>
      </Section>
      <Section title="Your choices and rights">
        <p>
          You can ask us to access, correct or delete the personal information we hold about you by emailing <Email />. Depending on your state (for example,
          California), you may have additional privacy rights; we&apos;ll honor requests as required by applicable law. We won&apos;t discriminate against you for
          making a request.
        </p>
      </Section>
      <Section title="Children">
        <p>Our store is not directed to children under 13, and we don&apos;t knowingly collect their personal information.</p>
      </Section>
      <Section title="Changes">
        <p>We may update this policy from time to time. The &ldquo;last updated&rdquo; date above shows when it last changed.</p>
      </Section>
      <Section title="Contact">
        <p>
          Questions about privacy? Email <Email />.
        </p>
      </Section>
    </PolicyPage>
  );
}
