"use client";

import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import { useSelectedVariant } from "./ui";

/** Pushes the selected leash color into a global --glow CSS variable. */
export default function GlowRoot({ children }: { children: React.ReactNode }) {
  const variant = useSelectedVariant();
  useEffect(() => {
    document.documentElement.style.setProperty("--glow", variant.hex);
  }, [variant.hex]);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
