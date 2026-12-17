"use client";

import { useState } from "react";
import { CheckoutUnavailableError, startCheckout } from "@/lib/checkout";
import { useCart } from "@/store/cart";

export function useBuy() {
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);
  const [pending, setPending] = useState(false);

  const addToCart = (variantId: string, quantity = 1) => {
    add(variantId, quantity);
    open();
  };

  /** Skip the cart and go straight to checkout with just this item. */
  const buyNow = async (variantId: string, quantity = 1) => {
    setPending(true);
    try {
      await startCheckout([{ variantId, quantity }]);
    } catch (e) {
      add(variantId, quantity);
      open(e instanceof CheckoutUnavailableError ? e.message : "Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  };

  return { addToCart, buyNow, pending };
}
