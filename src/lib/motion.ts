"use client";

import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react";
import type { Engine, Mount } from "@/effects/engine";

const REDUCED = "(prefers-reduced-motion: reduce)";
/** Mouse-driven, wide screens: the only place the fluid simulation runs. */
export const DESKTOP = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

const subscribers = new Map<string, (cb: () => void) => () => void>();
function subscribeTo(query: string) {
  let fn = subscribers.get(query);
  if (!fn) {
    fn = (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    };
    subscribers.set(query, fn);
  }
  return fn;
}

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    subscribeTo(query),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useReducedMotion = () => useMediaQuery(REDUCED);
export const prefersReducedMotion = () => window.matchMedia(REDUCED).matches;

/** Calls `cb` when `el` enters or leaves the screen, or the tab is hidden. */
export function watchVisibility(el: Element, cb: (visible: boolean) => void, rootMargin = "0px") {
  let onScreen = false;
  let last: boolean | null = null;
  const update = () => {
    const visible = onScreen && !document.hidden;
    if (visible !== last) cb((last = visible));
  };
  const io = new IntersectionObserver(
    (entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      update();
    },
    { rootMargin },
  );
  io.observe(el);
  document.addEventListener("visibilitychange", update);
  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", update);
  };
}

/** Runs `update` once per frame while scrolling, only when `el` is near the screen. */
export function watchScroll(el: Element, update: () => void) {
  let raf = 0;
  const request = () => {
    if (!raf)
      raf = requestAnimationFrame(() => {
        raf = 0;
        update();
      });
  };
  const detach = () => {
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", request);
  };
  const unwatch = watchVisibility(
    el,
    (visible) => {
      detach();
      if (visible) {
        window.addEventListener("scroll", request, { passive: true });
        window.addEventListener("resize", request, { passive: true });
      }
      // Also settle the final state on the way out (fast scrolls, anchor jumps).
      request();
    },
    "10% 0px",
  );
  return () => {
    unwatch();
    detach();
    cancelAnimationFrame(raf);
  };
}

/**
 * Downloads an effect only when its host is near the screen, runs it only while
 * it is on screen, and mounts a still version under reduced motion.
 * `load` must be a stable, module-level function.
 */
export function useEngine<E extends Engine = Engine>(
  hostRef: RefObject<HTMLElement | null>,
  load: () => Promise<Mount<E>>,
  enabled = true,
) {
  const engineRef = useRef<E | null>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !enabled) return;
    let disposed = false;
    let requested = false;
    let visible = false;
    let engine: E | null = null;

    const mount = async () => {
      requested = true;
      try {
        const create = await load();
        if (disposed) return;
        const made = await create(host, { still });
        if (!made) return;
        if (disposed) return made.destroy();
        engine = engineRef.current = made;
        host.dataset.effect = "ready";
        if (visible && !still) engine.start();
      } catch (error) {
        // Effects are decoration: the page underneath is complete without them.
        console.warn("Effect unavailable", error);
      }
    };

    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || requested) return;
        near.disconnect();
        void mount();
      },
      { rootMargin: "300px 0px" },
    );
    near.observe(host);

    const unwatch = watchVisibility(host, (v) => {
      visible = v;
      if (still || !engine) return;
      if (v) engine.start();
      else engine.stop();
    });

    return () => {
      disposed = true;
      near.disconnect();
      unwatch();
      engine?.destroy();
      engineRef.current = null;
      delete host.dataset.effect;
    };
  }, [hostRef, load, enabled, still]);

  return engineRef;
}
