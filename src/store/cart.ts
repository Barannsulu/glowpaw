"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { product } from "@/config/product";

export type CartLine = { variantId: string; quantity: number };

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  notice: string | null;
  selectedVariantId: string;
  add: (variantId: string, quantity?: number) => void;
  setQuantity: (variantId: string, quantity: number) => void;
  remove: (variantId: string) => void;
  clear: () => void;
  open: (notice?: string | null) => void;
  close: () => void;
  setNotice: (notice: string | null) => void;
  selectVariant: (variantId: string) => void;
};

const cap = (q: number) => Math.max(1, Math.min(product.maxQtyPerLine, Math.floor(q)));

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      notice: null,
      selectedVariantId: product.variants[0].id,
      add: (variantId, quantity = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => l.variantId === variantId);
          const lines = existing
            ? s.lines.map((l) =>
                l.variantId === variantId ? { ...l, quantity: cap(l.quantity + quantity) } : l,
              )
            : [...s.lines, { variantId, quantity: cap(quantity) }];
          return { lines };
        }),
      setQuantity: (variantId, quantity) =>
        set((s) => ({
          lines:
            quantity <= 0
              ? s.lines.filter((l) => l.variantId !== variantId)
              : s.lines.map((l) => (l.variantId === variantId ? { ...l, quantity: cap(quantity) } : l)),
        })),
      remove: (variantId) => set((s) => ({ lines: s.lines.filter((l) => l.variantId !== variantId) })),
      clear: () => set({ lines: [] }),
      open: (notice = null) => set({ isOpen: true, notice }),
      close: () => set({ isOpen: false, notice: null }),
      setNotice: (notice) => set({ notice }),
      selectVariant: (selectedVariantId) => set({ selectedVariantId }),
    }),
    {
      name: "glowpaw-cart",
      version: 2,
      // Color ids changed in v2 — drop carts saved with old ids.
      migrate: () => ({ lines: [], selectedVariantId: product.variants[0].id }),
      partialize: (s) => ({ lines: s.lines, selectedVariantId: s.selectedVariantId }),
    },
  ),
);

export const selectCount = (s: CartState) => s.lines.reduce((n, l) => n + l.quantity, 0);
export const selectSubtotal = (s: CartState) =>
  s.lines.reduce((n, l) => n + l.quantity * product.priceCents, 0);
