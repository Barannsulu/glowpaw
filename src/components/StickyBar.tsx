"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { product } from "@/config/product";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/store/cart";
import { useSelectedVariant } from "./ui";
import { useBuy } from "./useBuy";

/** Mobile buy bar: shows once the hero is passed and the buy box is off-screen. */
export default function StickyBar() {
  const variant = useSelectedVariant();
  const { addToCart } = useBuy();
  const cartOpen = useCart((s) => s.isOpen);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const box = document.getElementById("buy-box");
    let boxVisible = false;
    const update = () => setShow(window.scrollY > window.innerHeight * 0.7 && !boxVisible);
    const io = new IntersectionObserver(([e]) => {
      boxVisible = e.isIntersecting;
      update();
    });
    if (box) io.observe(box);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && !cartOpen && (
        <motion.div
          initial={{ y: "120%" }}
          animate={{ y: 0 }}
          exit={{ y: "120%" }}
          transition={{ type: "spring", stiffness: 300, damping: 32 }}
          className="fixed inset-x-3 bottom-3 z-30 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-2/85 p-2.5 pl-4 backdrop-blur-xl md:hidden"
          style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
        >
          <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: variant.hex, boxShadow: `0 0 12px ${variant.hex}` }} />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-medium">{variant.name}</p>
            <p className="font-mono text-xs text-white/55">{formatPrice(product.priceCents)}</p>
          </div>
          <button className="btn-glow h-11 px-5 text-sm" onClick={() => addToCart(variant.id)}>
            Add to cart
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
