import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { formatPrice } from "@/lib/format";
import { getStripe } from "@/lib/stripe";
import ClearCart from "./ClearCart";

export const metadata: Metadata = { title: "Order confirmed — GlowPaw", robots: { index: false } };

type Props = { searchParams: Promise<{ session_id?: string }> };

function Shell({ paid, children }: { paid: boolean; children: React.ReactNode }) {
  return (
    <div className="max-w-lg text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--glow)] text-2xl text-ink shadow-[0_0_40px_var(--glow)]">
        {paid ? "✓" : "…"}
      </div>
      {children}
      <Link href="/" className="btn-ghost mt-10">
        Back to GlowPaw
      </Link>
    </div>
  );
}

async function OrderStatus({ searchParams }: Props) {
  const { session_id } = await searchParams;
  await io(); // the Stripe SDK reads the clock; keep this lookup per-request
  const stripe = getStripe();

  let paid = false;
  let email: string | null | undefined;
  let total: number | null = null;
  if (stripe && session_id?.startsWith("cs_")) {
    try {
      const s = await stripe.checkout.sessions.retrieve(session_id);
      paid = s.payment_status === "paid";
      email = s.customer_details?.email;
      total = s.amount_total;
    } catch {
      /* invalid id — show the generic state */
    }
  }

  return (
    <Shell paid={paid}>
      {paid && <ClearCart />}
      <h1 className="mt-8 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
        {paid ? "Thank you — order confirmed." : "We're confirming your order."}
      </h1>
      <p className="mt-5 text-white/60">
        {paid
          ? `A receipt${email ? ` is on its way to ${email}` : " will be emailed to you"}.${total != null ? ` Total paid: ${formatPrice(total)}.` : ""}`
          : "If you completed payment, you'll receive a receipt by email shortly."}
      </p>
    </Shell>
  );
}

export default function SuccessPage(props: Props) {
  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden px-5">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_50%_50%,color-mix(in_oklab,var(--glow)_22%,transparent),transparent_70%)]" />
      <Suspense
        fallback={
          <Shell paid={false}>
            <h1 className="mt-8 font-display text-4xl font-semibold tracking-[-0.03em] md:text-5xl">Confirming your order…</h1>
          </Shell>
        }
      >
        <OrderStatus searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
