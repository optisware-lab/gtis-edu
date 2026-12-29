"use client";

import { useEffect, useRef, useState } from "react";
import { DESKTOP, useEngine, useMediaQuery, useReducedMotion } from "@/lib/motion";

const load = () => import("@/effects/fluid").then((m) => m.mount);

/**
 * Coloured smoke that trails the pointer on every page. It never takes clicks,
 * and its blend modes keep text contrast (see fluid.ts). Desktop only; nothing
 * is downloaded until the mouse first moves.
 */
export function FluidCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery(DESKTOP);
  const reduced = useReducedMotion();
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    if (!desktop || reduced || moved) return;
    const first = (e: PointerEvent) => {
      if (e.pointerType === "mouse") setMoved(true);
    };
    window.addEventListener("pointermove", first, { passive: true });
    return () => window.removeEventListener("pointermove", first);
  }, [desktop, reduced, moved]);

  useEngine(ref, load, desktop && moved && !reduced);
  const layer = "pointer-events-none fixed inset-0 z-[90] overflow-hidden print:hidden";
  return (
    <>
      <div data-smoke-tint="" aria-hidden="true" className={`${layer} mix-blend-color`} />
      <div ref={ref} data-fluid="" aria-hidden="true" className={`${layer} mix-blend-multiply`} />
    </>
  );
}

/** The still version for reduced motion: a few settled drops of colour behind the footer. */
export function FooterSmoke() {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery(DESKTOP);
  const reduced = useReducedMotion();
  useEngine(ref, load, desktop && reduced);
  return <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden mix-blend-multiply" />;
}
