"use client";

import { animate, useInView, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { mixHex, smoothstep } from "@/lib/format";
import { Eyebrow, Reveal, Swatches, useSelectedVariant } from "./ui";

/** t: 0 = 4:30 PM daylight → 1 = 10:30 PM night */
function clockFor(t: number) {
  const mins = 16 * 60 + 30 + Math.round(t * 360);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} PM`;
}

const STARS = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 977) % 1200,
  y: (i * 331) % 300,
  r: ((i * 7) % 3) * 0.5 + 0.6,
}));

const WINDOWS = Array.from({ length: 34 }, (_, i) => ({
  x: 40 + ((i * 113) % 1120),
  y: 300 + ((i * 47) % 120),
  on: (i * 37) % 100,
}));

export default function DayNight() {
  const variant = useSelectedVariant();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const mv = useMotionValue(0.05);
  const [t, setT] = useState(0.05);
  const [ledOn, setLedOn] = useState(true);
  const [touched, setTouched] = useState(false);
  useMotionValueEvent(mv, "change", setT);

  useEffect(() => {
    if (!inView || touched) return;
    const c = animate(mv, 0.92, { duration: 3.6, ease: [0.45, 0, 0.2, 1], delay: 0.3 });
    return () => c.stop();
  }, [inView, touched, mv]);

  const night = smoothstep(0.35, 0.85, t);
  const glow = ledOn ? smoothstep(0.25, 0.75, t) * 0.85 + 0.15 : 0;

  const c = useMemo(
    () => ({
      skyTop: t < 0.5 ? mixHex("#7fb6ff", "#ff8a5c", t * 2) : mixHex("#ff8a5c", "#05060d", Math.min(1, (t - 0.5) * 2.6)),
      skyBot: t < 0.5 ? mixHex("#d7ecff", "#ffc48a", t * 2) : mixHex("#ffc48a", "#121426", Math.min(1, (t - 0.5) * 2.6)),
      city: mixHex("#8796b4", "#0b0d18", night),
      ground: mixHex("#3d4456", "#07080d", night),
      figure: mixHex("#20242f", "#03040a", night),
    }),
    [t, night],
  );

  const sunY = 120 + t * 420;
  const moonY = 420 - night * 300;
  const leash = "M486 372 C560 470 700 470 822 418";
  const label =
    night < 0.2
      ? "By day, it's a clean everyday leash."
      : night < 0.7
        ? "As the light fades, GlowPaw starts to stand out."
        : ledOn
          ? "After dark, the leash glows — easy to see, easy to spot."
          : "Lights off. Notice how much harder it is to see?";

  return (
    <section id="after-dark" className="relative scroll-mt-20 px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>Day / night</Eyebrow>
            <h2 className="mt-4 max-w-[14ch] font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-6xl">
              Drag the sun down.
            </h2>
          </div>
          <p className="max-w-sm text-white/60">
            Move the slider from late afternoon to late night and watch what happens to the leash. Then flip the light off to compare.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div ref={ref} className="relative mt-12 overflow-hidden rounded-[28px] border border-white/[0.08]">
            <svg viewBox="0 0 1200 620" className="block h-auto w-full" role="img" aria-label={`Walking scene at ${clockFor(t)}. ${label}`}>
              <defs>
                <linearGradient id="dn-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={c.skyTop} />
                  <stop offset="1" stopColor={c.skyBot} />
                </linearGradient>
                <filter id="dn-blur" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="10" />
                </filter>
                <filter id="dn-wide" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="36" />
                </filter>
                <radialGradient id="dn-pool">
                  <stop offset="0" stopColor={variant.hex} stopOpacity="0.55" />
                  <stop offset="1" stopColor={variant.hex} stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1200" height="620" fill="url(#dn-sky)" />
              <g opacity={night}>
                {STARS.map((s, i) => (
                  <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={0.4 + (i % 5) * 0.12} />
                ))}
              </g>
              <circle cx="930" cy={sunY} r="46" fill="#fff4d6" opacity={1 - night} />
              <circle cx="930" cy={sunY} r="90" fill="#ffd9a0" opacity={(1 - night) * 0.25} filter="url(#dn-blur)" />
              <g opacity={night}>
                <circle cx="210" cy={moonY} r="30" fill="#eef1ff" />
                <circle cx="224" cy={moonY - 8} r="28" fill={c.skyTop} />
              </g>

              {/* skyline */}
              <path
                d="M0 430 V330 H70 V290 H130 V350 H190 V260 H260 V330 H320 V300 H400 V360 H470 V280 H520 V320 H600 V250 H680 V340 H740 V300 H820 V360 H880 V270 H960 V330 H1030 V290 H1100 V350 H1200 V430 Z"
                fill={c.city}
              />
              <g opacity={night}>
                {WINDOWS.map((w, i) => (
                  <rect key={i} x={w.x} y={w.y} width="7" height="9" fill="#ffd58a" opacity={w.on > 45 ? 0.75 : 0} />
                ))}
              </g>
              <rect y="430" width="1200" height="190" fill={c.ground} />
              <rect y="430" width="1200" height="3" fill="#fff" opacity={0.06} />

              {/* glow pool on the ground */}
              <ellipse cx="660" cy="520" rx="320" ry="40" fill="url(#dn-pool)" opacity={glow * night} />

              {/* walker */}
              <g fill={c.figure}>
                <circle cx="440" cy="232" r="21" />
                <path d="M418 262 Q440 252 462 262 L470 392 L410 392 Z" />
                <path d="M462 270 Q478 320 490 372 L480 376 Q466 330 452 290 Z" />
                <path d="M418 272 Q400 330 404 380 L414 380 Q414 332 428 290 Z" />
                <path d="M414 388 L392 526 L408 528 L440 400 Z" />
                <path d="M450 392 L486 524 L502 520 L466 388 Z" />
                <rect x="384" y="522" width="30" height="8" rx="4" />
                <rect x="484" y="516" width="30" height="8" rx="4" transform="rotate(-6 499 520)" />
              </g>

              {/* dog */}
              <g fill={c.figure}>
                <path d="M720 432 Q735 404 790 406 Q842 404 858 412 L880 392 Q890 380 904 384 L924 392 Q934 398 928 406 L912 412 Q906 438 880 446 Q870 460 840 462 L742 462 Q716 458 720 432 Z" />
                <path d="M890 384 L884 362 L900 378 Z" />
                <path d="M724 430 Q700 410 690 392 L696 388 Q712 404 732 420 Z" />
                <rect x="742" y="452" width="13" height="70" rx="6" />
                <rect x="768" y="452" width="13" height="66" rx="6" transform="rotate(8 774 452)" />
                <rect x="830" y="450" width="13" height="72" rx="6" transform="rotate(-8 836 450)" />
                <rect x="852" y="448" width="13" height="70" rx="6" />
              </g>
              {/* the dog's own collar (not included) */}
              <path d="M866 404 Q878 424 872 440" stroke={mixHex("#555b6b", "#14161d", night)} strokeWidth="7" fill="none" strokeLinecap="round" />

              {/* leash */}
              <path d={leash} stroke={variant.hex} strokeWidth="44" fill="none" filter="url(#dn-wide)" opacity={glow * 0.7 * night + glow * 0.1} />
              <path d={leash} stroke={variant.hex} strokeWidth="14" fill="none" filter="url(#dn-blur)" opacity={glow * 0.95} />
              <path
                d={leash}
                stroke={ledOn ? variant.hex : mixHex(variant.hex, "#0a0b10", night * 0.82)}
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                style={{ filter: `brightness(${0.7 + glow * 0.5})` }}
              />
              <path d={leash} stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" opacity={glow * 0.9} />
              <circle cx="486" cy="372" r="7" fill={c.figure} />
            </svg>

            {/* HUD */}
            <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-white/15 bg-black/30 px-4 py-2.5 backdrop-blur-md md:left-6 md:top-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">Local time</div>
              <div className="font-display text-xl font-medium tabular-nums text-white md:text-2xl">{clockFor(t)}</div>
            </div>
            <button
              onClick={() => setLedOn((v) => !v)}
              aria-pressed={ledOn}
              className="absolute right-4 top-4 flex items-center gap-3 rounded-full border border-white/15 bg-black/30 py-2 pl-4 pr-2 text-sm text-white backdrop-blur-md md:right-6 md:top-6"
            >
              LED {ledOn ? "on" : "off"}
              <span className={`relative h-6 w-11 rounded-full transition ${ledOn ? "bg-[var(--glow)]" : "bg-white/20"}`}>
                <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${ledOn ? "left-6" : "left-1"}`} />
              </span>
            </button>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <label htmlFor="time-slider" className="sr-only">
              Time of day
            </label>
            <input
              id="time-slider"
              type="range"
              min={0}
              max={1}
              step={0.001}
              value={t}
              onChange={(e) => {
                setTouched(true);
                mv.stop();
                mv.set(parseFloat(e.target.value));
              }}
              className="time-range w-full"
              aria-valuetext={clockFor(t)}
            />
            <div className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              <span>☀ Afternoon</span>
              <span>Night ☾</span>
            </div>
            <p className="mt-5 min-h-[3rem] text-lg text-white/80" aria-live="polite">
              {label}
            </p>
          </div>
          <div className="flex items-center gap-4 md:pl-10">
            <span className="text-sm text-white/50">Try a color</span>
            <Swatches size="sm" group="daynight" />
          </div>
        </div>
      </div>
    </section>
  );
}
