"use client";

import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";

export type LearnSlide = { slot: string; title: string; kicker: string };

/** Photo carousel with arrows and dots (GIUC "where we learn by doing"). */
export function LearnCarousel({ slides }: { slides: LearnSlide[] }) {
  const reduce = useReducedMotion();
  const [[i, dir], set] = useState<[number, number]>([0, 1]);
  const go = (d: number) => set(([n]) => [(n + d + slides.length) % slides.length, d]);
  const s = slides[i];

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] shadow-lift" aria-live="polite">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={s.slot}
            custom={dir}
            initial={reduce ? { opacity: 0 } : { x: `${dir * 100}%` }}
            animate={reduce ? { opacity: 1 } : { x: "0%" }}
            exit={reduce ? { opacity: 0 } : { x: `${dir * -100}%` }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Photo slot={s.slot} showCaption={false} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">{s.kicker}</p>
              <p className="mt-1 text-2xl font-extrabold uppercase">{s.title}</p>
            </div>
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous activity"
          className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy-900 shadow hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next activity"
          className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy-900 shadow hover:bg-white"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div className="mt-5 flex gap-2" aria-hidden="true">
        {slides.map((x, n) => (
          <span key={x.slot} className={`h-1.5 rounded-full transition-all duration-500 ${n === i ? "w-10 bg-gold-500" : "w-4 bg-ivory-200"}`} />
        ))}
      </div>
    </div>
  );
}
