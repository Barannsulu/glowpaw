import type { Metadata } from "next";
import { policies } from "@/config/product";
import { Email, PolicyPage, Section } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Return & Refund Policy — GlowPaw" };

const r = policies.returns;

export default function ReturnsPage() {
  return (
    <PolicyPage title="Return & Refund Policy" intro={`You can return your leash within ${r.days} days of delivery.`}>
      <Section title={`${r.days}-day returns`}>
        <p>If you&apos;re not happy with your order, you can request a return within {r.days} days of the delivery date.</p>
        <p>To be eligible, the leash must be in its original condition, undamaged, and returned with all parts and packaging it came with.</p>
      </Section>
      <Section title="How to start a return">
        <p>
          Email <Email /> with your order details (the email address you used at checkout and your name). We&apos;ll reply with return instructions and the
          address to send it to. Please don&apos;t send items back without contacting us first.
        </p>
      </Section>
      <Section title="Return shipping">
        {r.customerPaysReturnShipping ? (
          <p>Return shipping costs are paid by the customer and are not refunded, unless the item arrived defective, damaged or incorrect.</p>
        ) : (
          <p>Return shipping is free — we&apos;ll cover it.</p>
        )}
        <p>We recommend using a trackable shipping service, as we can&apos;t issue a refund for a return we don&apos;t receive.</p>
      </Section>
      <Section title="Defective, damaged or wrong items">
        <p>
          If your leash arrives defective, damaged, or isn&apos;t the color you ordered, email us within {r.days} days of delivery, ideally with a photo.
          We&apos;ll send a replacement or issue a full refund, and we&apos;ll cover the return shipping.
        </p>
      </Section>
      <Section title="Refunds">
        <p>
          Once we receive and inspect your return, we&apos;ll email you to confirm. Approved refunds are issued to your original payment method. Depending on your
          bank or card issuer, it may take 5–10 business days for the refund to appear.
        </p>
      </Section>
      <Section title="Exchanges">
        <p>Want a different color? Email us and we&apos;ll help — the simplest way is usually to return the original and place a new order.</p>
      </Section>
    </PolicyPage>
  );
}
