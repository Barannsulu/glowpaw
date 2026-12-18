# GlowPaw — single-product storefront

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Zustand (persisted cart)

```bash
npm install
npm run dev     # http://localhost:3000
```

## Where to edit

| What | File |
| --- | --- |
| **Price** (`priceCents: 2499`), colors, gallery images | `src/config/product.ts` |
| Contact email, shipping region, LLC legal name | `src/config/product.ts` → `site` |
| Return window, free shipping, processing/delivery times | `src/config/product.ts` → `policies` |
| Policy page text (Shipping, Returns, Privacy, Terms) | `src/app/{shipping,returns,privacy,terms}/page.tsx` |
| Feature copy, FAQ, lifestyle moments | `src/content/copy.ts` |

### Product photos
Photos live in `public/products/` and are listed in `gallery` in `src/config/product.ts`. Supplier originals are in `supplier-originals/`.

## Stripe Checkout

Wired up and ready — it switches on as soon as keys are present.

| File | Role |
| --- | --- |
| `src/app/api/checkout/route.ts` | Validates the cart server-side, creates a Checkout Session (US shipping address, phone). |
| `src/app/api/stripe/webhook/route.ts` | Verifies Stripe's signature; handles `checkout.session.completed` (add fulfillment there). |
| `src/app/checkout/success/page.tsx` | Order confirmation; empties the cart once paid. |
| `src/lib/stripe.ts` | Server-only Stripe client. |

### Setup (test mode first)
1. `cp .env.example .env.local`
2. Stripe Dashboard → Developers → API keys → copy the **test** secret key into `STRIPE_SECRET_KEY`.
3. Restart `npm run dev`, add to cart, Checkout → pay with card `4242 4242 4242 4242`, any future date, any CVC.

### Webhook
- **Local:** `stripe listen --forward-to localhost:3000/api/stripe/webhook` (Stripe CLI) → paste the printed `whsec_...` into `STRIPE_WEBHOOK_SECRET`.
- **Live:** Dashboard → Developers → Webhooks → add endpoint `https://YOUR-DOMAIN/api/stripe/webhook`, event `checkout.session.completed` → copy its signing secret.

### Shipping
Create shipping rates in Dashboard → Product catalog → Shipping rates, then list their ids in `STRIPE_SHIPPING_RATE_IDS`. Without them, checkout collects the address but charges no shipping.

### Sales tax (Stripe Tax)
1. Dashboard → Tax: add your head office address and a registration for each state where you collect tax (start with the state you ship from).
2. Set `STRIPE_AUTOMATIC_TAX=true` (locally in `.env.local`, on Netlify in Environment variables) and redeploy.

Checkout then calculates sales tax from the customer's shipping address and adds it on top of the price. The leash uses tax code `txcd_99999999` (General – Tangible Goods), set in `src/config/product.ts`. If you use Shipping rates, set their tax behavior in Stripe too. With the flag off, no tax is charged.

### Going live
Swap in `sk_live_...`, a live webhook secret, and your real `NEXT_PUBLIC_SITE_URL` in your host's environment settings (e.g. Vercel → Settings → Environment Variables).

## Before launch
- Swap in real product photos.
- Confirm the color list matches what you stock.
- Replace `hello@glowpaw.com` with your real inbox.
- Add shipping / returns / privacy / terms pages and link them in the footer.
- Add verified specs (length, run time, charging method, light modes) once confirmed.
