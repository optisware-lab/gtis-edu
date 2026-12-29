"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useReducedMotion } from "@/lib/motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Photo } from "@/components/ui/Photo";

export type GalleryEntry = {
  id: string;
  category: string;
  slotKey: string;
  src: string | null;
  alt: string;
  caption: string;
  illustrative?: boolean;
};

const EASE = [0.16, 1, 0.3, 1] as const;
const ratios = ["aspect-[4/5]", "aspect-[4/3]", "aspect-square", "aspect-[3/4]", "aspect-[4/3]", "aspect-[5/4]"];

export function Gallery({ items }: { items: GalleryEntry[] }) {
  const reduce = useReducedMotion();
  const categories = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.category)))], [items]);
  const [active, setActive] = useState("All");
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const visible = active === "All" ? items : items.filter((i) => i.category === active);

  const close = useCallback(() => {
    setOpenIdx(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setOpenIdx((i) => (i === null ? i : (i + d + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    if (openIdx === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && dialogRef.current) {
        const els = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [openIdx, close, step]);

  const current = openIdx !== null ? visible[openIdx] : null;

  return (
    <>
      <div role="group" aria-label="Filter photos by category" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={`relative min-h-11 rounded-full px-5 text-sm font-semibold transition-colors ${
              active === c ? "text-navy-950" : "text-navy-900 hover:bg-navy-900/5"
            }`}
          >
            {active === c && (
              <motion.span
                layoutId="gallery-pill"
                className="absolute inset-0 rounded-full bg-gold-400"
                transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
              />
            )}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "item" : "items"}
        {active !== "All" ? ` in ${active}` : ""}.
      </p>

      <LayoutGroup>
        <motion.ul layout className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <motion.li
                layout
                key={item.id}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mb-5 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    lastTrigger.current = e.currentTarget;
                    setOpenIdx(i);
                  }}
                  className={`group relative block w-full overflow-hidden rounded-[var(--radius-card)] ${ratios[i % ratios.length]}`}
                  aria-label={`Open larger view: ${item.caption}`}
                >
                  <Photo
                    slot={item.slotKey}
                    src={item.src}
                    alt={item.alt}
                    caption={item.caption}
                    illustrative={item.illustrative}
                    showCaption={false}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-left">
                    <span>
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold-300">{item.category}</span>
                      <span className="mt-1 block font-display text-xl text-ivory-50">{item.caption}</span>
                    </span>
                    <Expand className="h-5 w-5 text-ivory-50 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <AnimatePresence>
        {current && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${current.caption}, ${openIdx! + 1} of ${visible.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy-950/95 p-4 backdrop-blur-md sm:p-8"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="flex items-center justify-between text-ivory-100">
              <p className="text-sm">
                <span className="font-semibold text-gold-300">{current.category}</span> · {openIdx! + 1} / {visible.length}
              </p>
              <button type="button" onClick={close} aria-label="Close" className="grid h-12 w-12 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center py-6" onClick={(e) => e.target === e.currentTarget && close()}>
              <AnimatePresence mode="wait">
                <motion.figure
                  key={current.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="w-full max-w-5xl"
                >
                  <div className="relative aspect-[3/2] max-h-[72vh] w-full overflow-hidden rounded-2xl">
                    <Photo
                      slot={current.slotKey}
                      src={current.src}
                      alt={current.alt}
                      caption={current.caption}
                      illustrative={current.illustrative}
                      sizes="100vw"
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                  <figcaption className="mt-4 text-center font-display text-xl text-ivory-50">{current.caption}</figcaption>
                </motion.figure>
              </AnimatePresence>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-ivory-50 hover:bg-white/20 sm:left-2">
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-0 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-ivory-50 hover:bg-white/20 sm:right-2">
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
