import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getVariant, policies, product } from "@/config/product";
import type { CheckoutRequest } from "@/lib/checkout";
import { getShippingRateIds, getStripe, isAutomaticTaxEnabled } from "@/lib/stripe";

const freeShipping: Stripe.Checkout.SessionCreateParams.ShippingOption.ShippingRateData = {
  type: "fixed_amount",
  display_name: "Free shipping",
  fixed_amount: { amount: 0, currency: product.currency },
  tax_behavior: "exclusive",
  delivery_estimate: {
    minimum: { unit: "business_day", value: policies.shipping.estimateDays.min },
    maximum: { unit: "business_day", value: policies.shipping.estimateDays.max },
  },
};

/**
 * POST /api/checkout
 *
 * Validates the cart against server-side product data (client prices are
 * never trusted) and creates a Stripe Checkout Session.
 */
export async function POST(req: Request) {
  let body: CheckoutRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request", message: "Invalid request." }, { status: 400 });
  }

  const lines = (Array.isArray(body?.lines) ? body.lines : []).filter(
    (l) => getVariant(l?.variantId) && Number.isInteger(l.quantity) && l.quantity > 0,
  );
  if (lines.length === 0) {
    return NextResponse.json({ error: "empty_cart", message: "Your cart is empty." }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: "checkout_unavailable", message: "Checkout opens soon. We're connecting secure payments — your cart is saved." },
      { status: 503 },
    );
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = lines.map((l) => {
    const v = getVariant(l.variantId)!;
    const quantity = Math.min(l.quantity, product.maxQtyPerLine);
    return v.stripePriceId
      ? { price: v.stripePriceId, quantity }
      : {
          quantity,
          price_data: {
            currency: product.currency,
            unit_amount: product.priceCents,
            tax_behavior: "exclusive",
            product_data: {
              tax_code: product.taxCode,
              name: `${product.fullName} — ${v.name}`,
              description: "Leash only. Collar not included.",
              metadata: { variantId: v.id },
            },
          },
        };
  });

  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? new URL(req.url).origin;
  const shippingRates = getShippingRateIds();
  const automaticTax = isAutomaticTaxEnabled();

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      shipping_address_collection: { allowed_countries: ["US"] },
      ...(shippingRates.length
        ? { shipping_options: shippingRates.map((shipping_rate) => ({ shipping_rate })) }
        : policies.shipping.free && { shipping_options: [{ shipping_rate_data: freeShipping }] }),
      phone_number_collection: { enabled: true },
      ...(automaticTax && { automatic_tax: { enabled: true } }),
      metadata: { cart: lines.map((l) => `${l.variantId}x${l.quantity}`).join(",") },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/#shop`,
    });
    if (!session.url) throw new Error("Stripe returned no checkout URL");
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[checkout] Stripe error:", err);
    return NextResponse.json(
      { error: "stripe_error", message: "We couldn't start checkout. Please try again in a moment." },
      { status: 502 },
    );
  }
}
