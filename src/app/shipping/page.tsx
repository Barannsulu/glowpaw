import type { Metadata } from "next";
import { policies, site } from "@/config/product";
import { Email, PolicyPage, Section } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Shipping Policy — GlowPaw" };

const s = policies.shipping;

export default function ShippingPage() {
  return (
    <PolicyPage title="Shipping Policy" intro={`${s.free ? "Free shipping on every order" : "Shipping"} to addresses in ${site.shipsTo}.`}>
      <Section title="Where we ship">
        <p>We currently ship to addresses in {site.shipsTo} only. We do not ship internationally at this time.</p>
      </Section>
      <Section title="Shipping cost">
        <p>{s.free ? "Shipping is free on all orders — there is no minimum order amount." : "Shipping costs are shown at checkout before you pay."}</p>
      </Section>
      <Section title="Processing and delivery times">
        <p>Orders are packed and handed to the carrier within {s.processing} (Monday–Friday, excluding US holidays).</p>
        <p>Once shipped, delivery usually takes {s.transit}. Delivery times are estimates and are not guaranteed; carrier delays, weather and peak seasons can affect them.</p>
      </Section>
      <Section title="Tracking">
        <p>When your order ships, we&apos;ll email you tracking information where available.</p>
      </Section>
      <Section title="Address accuracy">
        <p>Please make sure your shipping address is complete and correct at checkout. If you notice a mistake, email us as soon as possible — we can update the address if the order hasn&apos;t shipped yet.</p>
      </Section>
      <Section title="Lost or damaged packages">
        <p>If your package shows as delivered but you can&apos;t find it, or it arrives damaged, contact us within 7 days of the delivery date and we&apos;ll work with you and the carrier to resolve it.</p>
      </Section>
      <Section title="Questions">
        <p>
          Email us at <Email />.
        </p>
      </Section>
    </PolicyPage>
  );
}
