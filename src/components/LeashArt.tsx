"use client";

import { motion } from "framer-motion";
import { useId, useMemo } from "react";
export type GalleryShot = "sweep" | "coil" | "handle" | "clip";

type Props = {
  shot: GalleryShot;
  color: string;
  /** 0 = light off, 1 = fully lit */
  lit?: number;
  draw?: boolean;
  className?: string;
};

function spiral(cx: number, cy: number) {
  const pts: string[] = [];
  const turns = 2.6;
  const steps = 220;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * turns * Math.PI * 2;
    const r = 70 + 34 * (t / (Math.PI * 2));
    const x = cx + r * Math.cos(t);
    const y = cy + r * 0.62 * Math.sin(t) + Math.sin(t * 2.3) * 6;
    pts.push(`${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

const SHOTS: Record<
  GalleryShot,
  { viewBox: string; path: string; width: number; clip?: [number, number, number, number]; housing?: [number, number, number] }
> = {
  sweep: {
    viewBox: "0 0 1200 700",
    path: "M270 290 C250 170 90 160 82 262 C76 350 205 372 270 290 C380 370 360 575 565 548 C770 520 760 300 945 330 C1045 346 1072 420 1084 470",
    width: 15,
    clip: [1088, 478, -12, 1.25],
    housing: [270, 290, -38],
  },
  coil: {
    viewBox: "0 0 800 700",
    path: spiral(400, 350),
    width: 13,
    clip: [400 + 158, 350 + 12, -60, 1.1],
    housing: [470, 350, 90],
  },
  handle: {
    viewBox: "0 0 800 800",
    path: "M400 590 C150 590 120 120 400 120 C680 120 650 590 400 590 L400 860",
    width: 30,
    housing: [400, 600, 0],
  },
  clip: {
    viewBox: "0 0 800 800",
    path: "M-40 90 C180 120 300 260 372 410",
    width: 30,
    clip: [384, 432, -26, 3],
  },
};

function Clip({ x, y, rot, s, metalId }: { x: number; y: number; rot: number; s: number; metalId: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <circle r="11" fill="none" stroke={`url(#${metalId})`} strokeWidth="5" />
      <rect x="-14" y="10" width="28" height="56" rx="10" fill={`url(#${metalId})`} />
      <path d="M-14 62 C-14 92 14 92 14 62" fill="none" stroke={`url(#${metalId})`} strokeWidth="6" />
      <rect x="-3" y="20" width="6" height="26" rx="3" fill="#0b0d12" opacity="0.55" />
    </g>
  );
}

function Housing({ x, y, rot, color, lit }: { x: number; y: number; rot: number; color: string; lit: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x="-22" y="-34" width="44" height="68" rx="14" fill="#14161d" stroke="#2a2e38" strokeWidth="2" />
      <rect x="-14" y="-26" width="28" height="52" rx="9" fill="#1b1e27" />
      <circle cy="-8" r="5" fill={color} opacity={0.3 + lit * 0.7} />
      <circle cy="-8" r="9" fill={color} opacity={lit * 0.35} style={{ filter: "blur(4px)" }} />
    </g>
  );
}

export default function LeashArt({ shot, color, lit = 1, draw = false, className }: Props) {
  const uid = useId().replace(/:/g, "");
  const cfg = SHOTS[shot];
  const ids = useMemo(
    () => ({ blur: `b${uid}`, wide: `w${uid}`, metal: `m${uid}` }),
    [uid],
  );
  const W = cfg.width;
  const drawProps = draw
    ? {
        initial: { pathLength: 0 },
        animate: { pathLength: 1 },
        transition: { duration: 2.4, ease: [0.65, 0, 0.35, 1] as const, delay: 0.3 },
      }
    : {};

  return (
    <svg viewBox={cfg.viewBox} className={className} aria-hidden="true" fill="none">
      <defs>
        <filter id={ids.blur} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={W * 0.7} />
        </filter>
        <filter id={ids.wide} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={W * 2.6} />
        </filter>
        <linearGradient id={ids.metal} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f6fb" />
          <stop offset="0.45" stopColor="#9aa1b0" />
          <stop offset="0.7" stopColor="#d9dde6" />
          <stop offset="1" stopColor="#5d6372" />
        </linearGradient>
      </defs>

      {/* far halo */}
      <motion.path
        d={cfg.path}
        stroke={color}
        strokeWidth={W * 4}
        strokeLinecap="round"
        filter={`url(#${ids.wide})`}
        style={{ opacity: lit * 0.55, transition: "opacity .5s" }}
        {...drawProps}
      />
      {/* strap body (visible by day) */}
      <motion.path
        d={cfg.path}
        stroke={color}
        strokeWidth={W}
        strokeLinecap="round"
        style={{ opacity: 0.55 + lit * 0.45, filter: `saturate(${0.55 + lit * 0.6}) brightness(${0.55 + lit * 0.6})`, transition: "opacity .5s, filter .5s" }}
        {...drawProps}
      />
      {/* near bloom */}
      <motion.path
        d={cfg.path}
        stroke={color}
        strokeWidth={W * 1.6}
        strokeLinecap="round"
        filter={`url(#${ids.blur})`}
        style={{ opacity: lit * 0.9, transition: "opacity .5s" }}
        {...drawProps}
      />
      {/* hot core */}
      <motion.path
        d={cfg.path}
        stroke="#ffffff"
        strokeWidth={W * 0.32}
        strokeLinecap="round"
        style={{ opacity: lit * 0.85, transition: "opacity .5s" }}
        {...drawProps}
      />
      {/* stitch texture by day */}
      <path
        d={cfg.path}
        stroke="#000"
        strokeOpacity={0.25 * (1 - lit)}
        strokeWidth={W * 0.12}
        strokeDasharray={`${W * 0.5} ${W * 0.5}`}
      />

      {cfg.housing && (
        <motion.g initial={draw ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <Housing x={cfg.housing[0]} y={cfg.housing[1]} rot={cfg.housing[2]} color={color} lit={lit} />
        </motion.g>
      )}
      {cfg.clip && (
        <motion.g
          initial={draw ? { opacity: 0, scale: 0.8 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: draw ? 2.4 : 0, duration: 0.5 }}
          style={{ transformOrigin: `${cfg.clip[0]}px ${cfg.clip[1]}px` }}
        >
          <Clip x={cfg.clip[0]} y={cfg.clip[1]} rot={cfg.clip[2]} s={cfg.clip[3]} metalId={ids.metal} />
        </motion.g>
      )}
    </svg>
  );
}
