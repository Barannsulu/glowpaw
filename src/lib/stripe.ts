import Stripe from "stripe";

/** Server-only Stripe client. Returns null until STRIPE_SECRET_KEY is set. */
let client: Stripe | null = null;

export function getStripe(): Stripe | null {
  if (typeof window !== "undefined") throw new Error("getStripe() is server-only");
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  client ??= new Stripe(key);
  return client;
}

/** Optional comma-separated Stripe Shipping Rate ids (shr_...) shown at checkout. */
export function getShippingRateIds(): string[] {
  return (process.env.STRIPE_SHIPPING_RATE_IDS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}
