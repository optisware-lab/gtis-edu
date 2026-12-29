"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, watchScroll } from "@/lib/motion";

const DIM = 0.16;
const OVERLAP = 5; // how many words are part-way at once

/** Each word goes from 16% to full opacity as the paragraph moves up the screen. */
export function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
    const shown = new Float32Array(words.length).fill(-1);
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top reaches 88% of the screen, 1 when the bottom reaches 55%.
      const p = (vh * 0.88 - r.top) / (vh * 0.33 + r.height);
      const lead = p * (words.length + OVERLAP);
      words.forEach((w, i) => {
        const o = Math.round((DIM + (1 - DIM) * Math.max(0, Math.min(1, (lead - i) / OVERLAP))) * 100) / 100;
        if (Math.abs(o - shown[i]) < 0.005) return;
        shown[i] = o;
        w.style.opacity = String(o);
      });
    };
    update();
    const unwatch = watchScroll(el, update);
    return () => {
      unwatch();
      words.forEach((w) => (w.style.opacity = ""));
    };
  }, [text]);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span data-word="">{w}</span>{" "}
        </span>
      ))}
    </p>
  );
}
