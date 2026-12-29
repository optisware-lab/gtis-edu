"use client";

import { useRef, type ReactNode } from "react";
import { useEngine } from "@/lib/motion";

const load = () => import("@/effects/glassLens").then((m) => m.mount);

/** Wraps one photo. A round glass lens follows the pointer (or a finger) over it. */
export function GlassLens({ children, className = "", restX = 0.5, restY = 0.45 }: { children: ReactNode; className?: string; restX?: number; restY?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEngine(ref, load);
  return (
    <div ref={ref} data-rest-x={restX} data-rest-y={restY} className={`touch-pan-y overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
