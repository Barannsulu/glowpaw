/**
 * ─────────────────────────────────────────────────────────────
 *  GlowPaw product configuration — the single source of truth.
 *  Edit price, colors, photos and specs here; the site follows.
 * ─────────────────────────────────────────────────────────────
 */

export type Variant = {
  /** Stable id used in the cart and sent to checkout. */
  id: string;
  /** Customer-facing color name. */
  name: string;
  /** Color of the light (used for glows and the site accent). */
  hex: string;
  /** Color of the nylon strap, if different from the light. */
  strap?: string;
  /** Optional Stripe Price id (price_...). */
  stripePriceId?: string;
};

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Variant shown in the photo — selecting that color jumps here. */
  variant?: string;
  /** "contain" for wide shots that shouldn't be cropped in a square frame. */
  fit?: "cover" | "contain";
  /** Photo shows a lit collar, which is NOT part of this product. */
  showsCollar?: boolean;
};

export const product = {
  id: "glowpaw-led-leash",
  name: "GlowPaw LED Leash",
  fullName: "GlowPaw LED Rechargeable Dog Leash",

  /** ← Temporary price. Edit in cents: 2499 = $24.99 */
  priceCents: 2499,
  currency: "usd",
  /** Stripe Tax product code. txcd_99999999 = General – Tangible Goods. */
  taxCode: "txcd_99999999",
  maxQtyPerLine: 10,

  /** The 7 colors shown in the supplier's line-up photo. Confirm with supplier. */
  variants: [
    { id: "pink", name: "Pink", hex: "#ff4fd2" },
    { id: "orange", name: "Orange", hex: "#ff8a1f" },
    { id: "red", name: "Red", hex: "#ff2d3a" },
    { id: "blue", name: "Blue", hex: "#3d8bff" },
    { id: "black", name: "Black", hex: "#ff3355", strap: "#15161b" },
    { id: "purple", name: "Purple", hex: "#b65cff" },
    { id: "green", name: "Green", hex: "#4dff3a" },
  ] satisfies Variant[] as Variant[],

  /** Product gallery, in order. */
  gallery: [
    { src: "/products/colors-hanging.webp", alt: "All seven GlowPaw leashes lit up", width: 1000, height: 865 },
    { src: "/products/walk-blue.webp", alt: "Blue GlowPaw leash on an evening walk", width: 1000, height: 1000, variant: "blue", showsCollar: true },
    { src: "/products/blue-night.webp", alt: "Blue leash glowing in the dark", width: 1000, height: 415, variant: "blue", fit: "contain" },
    { src: "/products/blue-day.webp", alt: "Blue leash with the light off", width: 1000, height: 575, fit: "contain" },
    { src: "/products/dog-green.webp", alt: "Green GlowPaw leash on a golden retriever", width: 1030, height: 1500, variant: "green", showsCollar: true },
    { src: "/products/lab-red.webp", alt: "Red GlowPaw leash on a Labrador", width: 1000, height: 1000, variant: "red", showsCollar: true },
    { src: "/products/red-coiled.webp", alt: "Red leash coiled and lit", width: 1000, height: 470, fit: "contain" },
    { src: "/products/colors-day.webp", alt: "Leashes in several colors", width: 750, height: 750 },
  ] satisfies Photo[] as Photo[],

  /**
   * Specs as stated by the supplier (product sheets). Verify against a
   * sample before launch — edit or delete any line here.
   */
  specs: {
    lightModes: ["Constant", "Fast flash", "Slow flash"],
    chargeTime: "About 2 hours",
    runTime: "Up to 10 hours",
    chargePort: "USB-C",
  },
};

export const details = [
  { key: "strip", src: "/products/detail/strip.webp", title: "LED light strip", body: "Runs along the strap so the leash itself lights up." },
  { key: "button", src: "/products/detail/button.webp", title: "One-touch button", body: "Press to switch on and cycle through the light modes." },
  { key: "port", src: "/products/detail/port.webp", title: "USB-C charging", body: "Built-in rechargeable battery. Plug in, top up, go." },
  { key: "clip", src: "/products/detail/clip.webp", title: "Metal snap clip", body: "Zinc-alloy hook that clips to your dog's collar or harness." },
  { key: "handle", src: "/products/detail/handle.webp", title: "Padded handle", body: "Soft lining inside the hand loop." },
  { key: "dring", src: "/products/detail/dring.webp", title: "D-ring", body: "Handy spot to hang a waste-bag holder." },
];

export const site = {
  brand: "GlowPaw",
  /** ← Replace with your real support inbox before launch. */
  contactEmail: "hello@glowpaw.com",
  shipsTo: "the United States",
  copyrightYear: 2026,
  /** ← Your LLC's exact legal name, e.g. "GlowPaw LLC". Shown on the policy pages. */
  legalName: "Boz LLC",
};

/** Store policies — edit here; the Shipping, Returns, Privacy and Terms pages read from this. */
export const policies = {
  lastUpdated: "December 18, 2026",
  shipping: {
    free: true,
    processing: "1–3 business days",
    transit: "3–7 business days",
    /** Delivery estimate shown at Stripe Checkout (processing + transit), in business days. */
    estimateDays: { min: 4, max: 10 },
  },
  returns: {
    days: 30,
    customerPaysReturnShipping: true,
  },
};

export function getVariant(id: string): Variant | undefined {
  return product.variants.find((v) => v.id === id);
}
