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

/**
 * Stripe Tax: set STRIPE_AUTOMATIC_TAX=true once Stripe Tax is set up
 * (Dashboard → Tax: head office address + at least one registration).
 * Prices are tax-exclusive: sales tax is added on top at checkout, as is usual in the US.
 */
export function isAutomaticTaxEnabled(): boolean {
  return process.env.STRIPE_AUTOMATIC_TAX?.trim().toLowerCase() === "true";
}
