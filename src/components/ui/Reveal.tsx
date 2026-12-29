"use client";

import { useLayoutEffect, useEffect, useRef, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Plays `from` → natural state once, when the element scrolls into view.
 * Content is server-rendered visible, so it never depends on JavaScript, and
 * whatever is already on screen at load stays put.
 */
function useReveal(from: Keyframe, duration: number, delay: number, margin: string) {
  const ref = useRef<HTMLElement>(null);
  const settings = useRef({ from, duration, delay, margin });

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return;
    const s = settings.current;
    el.style.opacity = "0";
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        el.style.opacity = "";
        el.animate([s.from, {}], { duration: s.duration, delay: s.delay * 1000, easing: EASE, fill: "backwards" });
      },
      { rootMargin: s.margin },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.style.opacity = "";
    };
  }, []);

  return ref;
}

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
} & Omit<HTMLAttributes<HTMLElement>, "children">;

/** Fades and lifts content into view once, when it scrolls into the viewport. */
export function Reveal({ children, delay = 0, y = 28, className, as = "div", ...rest }: RevealProps) {
  const ref = useReveal({ opacity: 0, transform: `translate3d(0, ${y}px, 0)` }, 900, delay, "0px 0px -8% 0px");
  const Comp = as as ElementType;
  return (
    <Comp ref={ref} data-reveal="" className={className} {...rest}>
      {children}
    </Comp>
  );
}

/** Image-style reveal: rises and settles from a slightly larger scale. */
export function ClipReveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useReveal({ opacity: 0, transform: "translate3d(0, 40px, 0) scale(0.97)" }, 1100, delay, "0px 0px -8% 0px");
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} data-reveal="" className={className}>
      {children}
    </div>
  );
}

/** Word-by-word headline entrance (CSS only). Text stays readable to assistive tech. */
export function SplitHeadline({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <span className="word-rise inline-block" style={{ "--d": `${delay + i * 0.07}s` } as CSSProperties}>
                {w}
              </span>
            </span>{" "}
          </span>
        ))}
      </span>
    </span>
  );
}
