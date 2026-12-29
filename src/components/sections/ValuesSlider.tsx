"use client";

import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Photo } from "@/components/ui/Photo";

export type ValueSlide = { title: string; subtitle: string; text: string; slot: string; color: string };

const EASE = [0.16, 1, 0.3, 1] as const;

/** GIUC "where values shape us" pattern: numbered value with image, auto-advancing. */
export function ValuesSlider({ slides }: { slides: ValueSlide[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = !paused && !reduce;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), 6500);
    return () => clearTimeout(t);
  }, [i, playing, slides.length]);

  const s = slides[i];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)}>
      <div className="relative min-h-[34rem] sm:min-h-[30rem] lg:min-h-[26rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.article
            key={s.title}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${s.title}`}
          >
            <div className={i % 2 ? "lg:order-2" : ""}>
              <span className="block text-[5.5rem] font-extrabold leading-none text-ivory-200 sm:text-[7rem]" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="-mt-6 text-[clamp(2rem,4vw,3rem)] font-extrabold uppercase leading-none tracking-tight text-navy-900 sm:-mt-8">
                {s.title}
              </h3>
              <p className="mt-3 text-sm font-bold uppercase tracking-[0.14em]" style={{ color: s.color }}>
                {s.subtitle}
              </p>
              {/* Hidden copies hold the height of the longest text, so nothing below moves */}
              <div className="mt-5 grid max-w-md text-[1.05rem] leading-relaxed text-muted">
                <p className="col-start-1 row-start-1">{s.text}</p>
                {slides.map((v) => (
                  <p key={v.title} className="invisible col-start-1 row-start-1" aria-hidden="true">
                    {v.text}
                  </p>
                ))}
              </div>
              <span className="mt-6 block h-[3px] w-12 rounded-full" style={{ background: s.color }} aria-hidden="true" />
            </div>
            <div className="relative">
              <span className="bubble -right-4 -top-4 h-24 w-24 bg-gold-300/60" aria-hidden="true" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] shadow-lift">
                <Photo slot={s.slot} sizes="(min-width: 1024px) 45vw, 100vw" className="h-full w-full" />
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center gap-4">
        <div role="tablist" aria-label="Choose a value" className="flex items-center gap-2">
          {slides.map((v, n) => (
            <button
              key={v.title}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={v.title}
              onClick={() => setI(n)}
              className="grid h-8 place-items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${n === i ? "w-10" : "w-4 bg-ivory-200"}`}
                style={n === i ? { background: v.color } : undefined}
              />
            </button>
          ))}
        </div>
        {!reduce && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="grid h-9 w-9 place-items-center rounded-full border border-ivory-200 text-navy-900 hover:bg-navy-100"
          >
            {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          </button>
        )}
      </div>
    </div>
  );
}
