"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { moments } from "@/content/copy";
import { Eyebrow } from "./ui";

function MomentCard({ i }: { i: number }) {
  const m = moments[i];
  return (
    <article className="group relative flex aspect-[4/5] w-full shrink-0 flex-col justify-end overflow-hidden rounded-[28px] border border-white/[0.08] p-7 md:aspect-auto md:h-[72vh] md:w-[min(40vw,540px)] md:p-9">
      <Image
        src={m.photo}
        alt={m.title}
        fill
        sizes="(min-width:768px) 40vw, 100vw"
        className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      <span className="absolute right-5 top-5 rounded-full border border-white/25 bg-black/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75 backdrop-blur">
        Collar not included
      </span>
      <div className="relative">
        <div className="font-mono text-xs tracking-[0.25em] text-white/60">{m.time}</div>
        <h3 className="mt-2 font-display text-2xl font-medium tracking-tight md:text-3xl">{m.title}</h3>
        <p className="mt-2 max-w-sm text-white/70">{m.body}</p>
      </div>
    </article>
  );
}

export default function Lifestyle() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  useLayoutEffect(() => {
    const measure = () => {
      const el = track.current;
      if (el) setDistance(Math.max(0, el.scrollWidth - window.innerWidth + 48));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);

  return (
    <section ref={ref} className="relative md:h-[260vh]">
      <div className="px-5 py-24 md:sticky md:top-0 md:flex md:h-screen md:items-center md:overflow-hidden md:px-0 md:py-0">
        <motion.div ref={track} style={{ x }} className="flex flex-col gap-5 md:flex-row md:gap-6 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] max-md:!transform-none">
          <div className="mb-8 flex shrink-0 flex-col justify-center md:mb-0 md:w-[min(38vw,480px)] md:pr-10">
            <Eyebrow>After sunset</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-6xl">
              Made for the hours the sun skips.
            </h2>
            <p className="mt-5 max-w-sm text-white/60">
              Shorter days don&apos;t mean shorter walks. GlowPaw is for every outing that starts — or ends — in the dark.
            </p>
          </div>
          {moments.map((_, i) => (
            <MomentCard key={i} i={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
