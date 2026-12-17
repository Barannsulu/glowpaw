"use client";

import { useEffect } from "react";
import { useCart } from "@/store/cart";

/** Empties the saved cart once payment is confirmed. */
export default function ClearCart() {
  useEffect(() => {
    useCart.getState().clear();
  }, []);
  return null;
}
