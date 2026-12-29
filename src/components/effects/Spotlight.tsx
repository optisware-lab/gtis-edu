"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * One light shared by a group of cards. Every card holds its own copy, placed
 * at the same point on the page, so neighbours' borders catch it too.
 */
export function SpotlightGroup({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const group = ref.current;
    if (!group || prefersReducedMotion()) return;
    let raf = 0;
    let cx = 0;
    let cy = 0;
    const paint = () => {
      raf = 0;
      // Read every position first, then write, to avoid layout thrash.
      const cards = Array.from(group.querySelectorAll<HTMLElement>(".spot-card"));
      const boxes = cards.map((c) => c.getBoundingClientRect());
      cards.forEach((card, i) => {
        const at = `translate3d(${cx - boxes[i].left}px, ${cy - boxes[i].top}px, 0)`;
        card.querySelectorAll<HTMLElement>(".spot-light").forEach((l) => (l.style.transform = at));
      });
    };
    const move = (e: PointerEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      group.dataset.lit = "";
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const leave = () => delete group.dataset.lit;
    group.addEventListener("pointermove", move, { passive: true });
    group.addEventListener("pointerdown", move, { passive: true });
    group.addEventListener("pointerleave", leave);
    group.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(raf);
      leave();
      group.removeEventListener("pointermove", move);
      group.removeEventListener("pointerdown", move);
      group.removeEventListener("pointerleave", leave);
      group.removeEventListener("pointercancel", leave);
    };
  }, []);

  return (
    <ul ref={ref} className={`spot-group ${className}`}>
      {children}
    </ul>
  );
}

export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="spot-card h-full">
      <span className="spot-light spot-edge" aria-hidden="true" />
      <div className={`spot-panel ${className}`}>
        <span className="spot-light spot-glow" aria-hidden="true" />
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}
