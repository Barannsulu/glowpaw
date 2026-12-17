import type { CartLine } from "@/store/cart";

export type CheckoutRequest = { lines: CartLine[] };
export type CheckoutResponse = { url: string } | { error: string; message: string };

export class CheckoutUnavailableError extends Error {}

/**
 * Client entry point for checkout. Posts the cart to /api/checkout,
 * which (once Stripe is connected) returns a hosted Checkout URL.
 */
export async function startCheckout(lines: CartLine[]): Promise<void> {
  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lines } satisfies CheckoutRequest),
  });
  const data = (await res.json().catch(() => null)) as CheckoutResponse | null;

  if (res.ok && data && "url" in data) {
    window.location.assign(data.url);
    return;
  }
  throw new CheckoutUnavailableError(
    data && "message" in data ? data.message : "Checkout is unavailable right now.",
  );
}
