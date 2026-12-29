"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Counts up to `value` once seen. The final value is server-rendered for no-JS
 * and SEO, and an invisible copy holds its width so nothing shifts.
 */
export function Counter({ value, from = 0, duration = 1.8 }: { value: number; from?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Already on screen at load: leave the real number alone rather than flash back to the start.
    if (!el || prefersReducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return;
    let raf = 0;
    let begin = 0;
    el.textContent = String(from);
    const tick = (now: number) => {
      begin ||= now;
      const t = Math.min((now - begin) / (duration * 1000), 1);
      el.textContent = String(Math.round(from + (value - from) * (1 - Math.pow(1 - t, 4))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = String(value);
    };
  }, [value, from, duration]);

  return (
    <span className="inline-grid tabular-nums">
      <span className="sr-only">{value}</span>
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {value}
      </span>
      <span ref={ref} className="col-start-1 row-start-1 text-right" aria-hidden="true">
        {value}
      </span>
    </span>
  );
}
