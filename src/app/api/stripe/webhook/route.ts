import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

/**
 * POST /api/stripe/webhook
 *
 * Stripe calls this after payment. The signature is verified with
 * STRIPE_WEBHOOK_SECRET so nobody can fake an order.
 *
 * Add fulfillment where marked (e.g. forward the order to your supplier,
 * send to a spreadsheet, or email yourself). Orders are always visible in
 * the Stripe Dashboard → Payments as well.
 */
export async function POST(req: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json({ error: "Stripe is not configured" }, { status: 503 });
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing signature" }, { status: 400 });

  let event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), signature, secret);
  } catch (err) {
    console.error("[webhook] Signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      if (session.payment_status === "paid") {
        const items = await stripe.checkout.sessions.listLineItems(session.id, { limit: 50 });
        // ── Fulfillment goes here ──────────────────────────────
        console.log("[order] paid", {
          session: session.id,
          email: session.customer_details?.email,
          total: session.amount_total,
          items: items.data.map((i) => `${i.quantity} × ${i.description}`),
        });
      }
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
