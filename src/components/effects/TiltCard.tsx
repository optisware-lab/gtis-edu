"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const MAX = 8; // degrees

/** Turns a few degrees towards the pointer, with a glare that slides across and a soft shadow. */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = ref.current;
    const card = scene?.querySelector<HTMLElement>(".tilt-card");
    const glare = scene?.querySelector<HTMLElement>(".tilt-glare");
    if (!scene || !card || !glare || prefersReducedMotion()) return;
    let raf = 0;
    let x = 0.5;
    let y = 0.5;
    const paint = () => {
      raf = 0;
      card.style.transform = `rotateX(${(0.5 - y) * 2 * MAX}deg) rotateY(${(x - 0.5) * 2 * MAX}deg)`;
      glare.style.transform = `translate3d(${(x - 0.5) * 100}%, ${(y - 0.5) * 100}%, 0)`;
    };
    const move = (e: PointerEvent) => {
      const r = scene.getBoundingClientRect(); // the scene never rotates, so this stays steady
      x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      scene.dataset.active = "";
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      delete scene.dataset.active;
      card.style.transform = "";
    };
    const up = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") leave();
    };
    scene.addEventListener("pointermove", move, { passive: true });
    scene.addEventListener("pointerdown", move, { passive: true });
    scene.addEventListener("pointerup", up);
    scene.addEventListener("pointerleave", leave);
    scene.addEventListener("pointercancel", leave);
    return () => {
      leave();
      scene.removeEventListener("pointermove", move);
      scene.removeEventListener("pointerdown", move);
      scene.removeEventListener("pointerup", up);
      scene.removeEventListener("pointerleave", leave);
      scene.removeEventListener("pointercancel", leave);
    };
  }, []);

  return (
    <div ref={ref} className={`tilt-scene ${className}`}>
      <div className="tilt-card">
        <span className="tilt-shadow" aria-hidden="true" />
        {children}
        <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[var(--radius-card)]" aria-hidden="true">
          <span className="tilt-glare" />
        </span>
      </div>
    </div>
  );
}
