"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { getVariant, product } from "@/config/product";
import { CheckoutUnavailableError, startCheckout } from "@/lib/checkout";
import { formatPrice } from "@/lib/format";
import { selectCount, selectSubtotal, useCart } from "@/store/cart";
import { QtyStepper, useHydrated } from "./ui";

export default function CartDrawer() {
  const { isOpen, close, lines, setQuantity, remove, notice, setNotice } = useCart();
  const count = useCart(selectCount);
  const subtotal = useCart(selectSubtotal);
  const hydrated = useHydrated();
  const [pending, setPending] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [isOpen, close]);

  const checkout = async () => {
    setPending(true);
    setNotice(null);
    try {
      await startCheckout(lines);
    } catch (e) {
      setNotice(e instanceof CheckoutUnavailableError ? e.message : "Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <AnimatePresence>
      {hydrated && isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-white/10 bg-ink-2 outline-none"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
              <h2 className="font-display text-lg font-medium">
                Your cart <span className="text-white/40">({count})</span>
              </h2>
              <button onClick={close} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 hover:border-white/40">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {lines.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <p className="text-white/60">Your cart is empty.</p>
                    <a href="#shop" onClick={close} className="btn-ghost mt-6">
                      Shop the leash
                    </a>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-white/[0.07]">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => {
                      const v = getVariant(l.variantId);
                      if (!v) return null;
                      return (
                        <motion.li
                          key={l.variantId}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex gap-4 py-5"
                        >
                          <div className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-ink">
                            <span className="h-10 w-10 rounded-full" style={{ boxShadow: `0 0 0 5px ${v.hex}, 0 0 26px 6px ${v.hex}` }} />
                          </div>
                          <div className="flex flex-1 flex-col">
                            <div className="flex justify-between gap-3">
                              <div>
                                <p className="font-medium leading-tight">{product.name}</p>
                                <p className="mt-1 text-sm" style={{ color: v.hex }}>{v.name}</p>
                              </div>
                              <p className="font-mono text-sm tabular-nums">{formatPrice(product.priceCents * l.quantity)}</p>
                            </div>
                            <div className="mt-auto flex items-center justify-between pt-3">
                              <QtyStepper compact value={l.quantity} onChange={(n) => setQuantity(l.variantId, n)} />
                              <button onClick={() => remove(l.variantId)} className="text-xs text-white/45 underline-offset-4 hover:text-white hover:underline">
                                Remove
                              </button>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-white/[0.08] px-6 pb-8 pt-5">
                <p className="mb-4 text-xs text-white/45">Leash only — collar and harness not included.</p>
                <div className="flex items-baseline justify-between">
                  <span className="text-white/60">Subtotal</span>
                  <span className="font-display text-2xl tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <p className="mt-1 text-xs text-white/40">Free US shipping. Taxes, if any, calculated at checkout.</p>
                <AnimatePresence>
                  {notice && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      role="status"
                      className="mt-4 overflow-hidden rounded-xl border border-[color-mix(in_oklab,var(--glow)_40%,transparent)] bg-[color-mix(in_oklab,var(--glow)_10%,transparent)] px-4 py-3 text-sm text-white/85"
                    >
                      {notice}
                    </motion.p>
                  )}
                </AnimatePresence>
                <button className="btn-glow mt-5 h-14 w-full text-base" onClick={checkout} disabled={pending}>
                  {pending ? "One moment…" : "Checkout"}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
