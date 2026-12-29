"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { prefersReducedMotion, watchScroll } from "@/lib/motion";
import { getSlot } from "@/lib/content";

/** A tall photo that travels from top to bottom inside its frame as the page scrolls. */
export function PanPhoto({ slot, sizes, className = "" }: { slot: string; sizes: string; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const s = getSlot(slot);

  useEffect(() => {
    const el = frame.current;
    const inner = el?.querySelector("img");
    if (!el || !inner) return;
    const place = (p: number) => {
      const range = inner.offsetHeight - el.clientHeight;
      inner.style.transform = `translate3d(0, ${(-range * p).toFixed(1)}px, 0)`;
    };
    if (prefersReducedMotion()) {
      place(0.4);
      return;
    }
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Holds briefly at both ends, so the top and bottom can be seen.
      const p = (vh - r.top) / (vh + r.height);
      place(Math.max(0, Math.min(1, (p - 0.18) / 0.64)));
    };
    update();
    return watchScroll(el, update);
  }, [slot]);

  if (!s.src) return null;
  return (
    <div ref={frame} data-pan="" className={`relative overflow-hidden bg-navy-100 ${className}`}>
      <Image
        src={s.src}
        alt={s.alt}
        width={s.width ?? 900}
        height={s.height ?? 1200}
        sizes={sizes}
        quality={80}
        className="absolute inset-x-0 top-0 h-auto min-h-full w-full object-cover"
      />
    </div>
  );
}
