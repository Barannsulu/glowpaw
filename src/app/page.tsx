import CartDrawer from "@/components/CartDrawer";
import { FinalCta, Footer } from "@/components/Closing";
import DayNight from "@/components/DayNight";
import Faq from "@/components/Faq";
import GlowRoot from "@/components/GlowRoot";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Lifestyle from "@/components/Lifestyle";
import Marquee from "@/components/Marquee";
import { Charging, Details, LightModes } from "@/components/ProductStory";
import Shop from "@/components/Shop";
import StickyBar from "@/components/StickyBar";
import { product } from "@/config/product";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.fullName,
  brand: { "@type": "Brand", name: "GlowPaw" },
  offers: {
    "@type": "Offer",
    priceCurrency: "USD",
    price: (product.priceCents / 100).toFixed(2),
    availability: "https://schema.org/InStock",
  },
};

export default function Home() {
  return (
    <GlowRoot>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Shop />
        <LightModes />
        <Details />
        <Lifestyle />
        <Charging />
        <DayNight />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <CartDrawer />
      <StickyBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </GlowRoot>
  );
}
