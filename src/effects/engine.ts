/**
 * Contract shared by every canvas / WebGL effect. An engine owns the canvas it
 * appends to `host`, draws one still frame when `still` is true, and only runs
 * its animation loop between start() and stop().
 */
export type Engine = {
  start(): void;
  stop(): void;
  destroy(): void;
};

export type MountOptions = { still: boolean };

export type Mount<E extends Engine = Engine> = (
  host: HTMLElement,
  options: MountOptions,
) => E | null | Promise<E | null>;

/** requestAnimationFrame loop. Return false from `frame` to go to sleep until wake(). */
export function createLoop(frame: (dt: number, now: number) => boolean | void) {
  let raf = 0;
  let last = 0;
  let active = false;
  const tick = (now: number) => {
    raf = 0;
    const dt = last ? Math.min((now - last) / 1000, 1 / 20) : 1 / 60;
    last = now;
    const keep = frame(dt, now) !== false;
    if (keep && active && !raf) raf = requestAnimationFrame(tick);
    if (!keep) last = 0;
  };
  const wake = () => {
    if (active && !raf) raf = requestAnimationFrame(tick);
  };
  return {
    wake,
    start() {
      active = true;
      wake();
    },
    stop() {
      active = false;
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    },
  };
}

/** Appends a canvas that fills `host` and never takes pointer events. */
export function addCanvas(host: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
  host.appendChild(canvas);
  return canvas;
}

export const pixelRatio = (max = 2) => Math.min(window.devicePixelRatio || 1, max);
