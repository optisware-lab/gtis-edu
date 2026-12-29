"use client";

import { useRef } from "react";
import { useEngine } from "@/lib/motion";

const load = () => import("@/effects/particleText").then((m) => m.mount);

/** The page h1. Real text at all times; dots are drawn on top once they load. */
export function ParticleHeadline({ id, className = "" }: { id: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEngine(ref, load);
  return (
    <h1 ref={ref} id={id} className={`particle-headline relative ${className}`}>
      <span data-particle-line="#ffffff" className="block whitespace-nowrap text-[clamp(2.3rem,4.2vw,4.4rem)] font-medium italic leading-none tracking-tight">
        every child is a
      </span>{" "}
      <span
        data-particle-line="#fbcb33"
        className="block whitespace-nowrap text-[clamp(4.3rem,7.9vw,8.8rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-gold-400"
      >
        treasure
      </span>{" "}
      <span data-particle-line="#ffffff" className="block whitespace-nowrap text-[clamp(2.3rem,4.2vw,4.4rem)] font-medium italic leading-none tracking-tight">
        here
      </span>
    </h1>
  );
}
