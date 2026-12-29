import { addCanvas, createLoop, pixelRatio, type Mount } from "./engine";

const BLEED = 90; // room around the heading for scattered dots
const REACH = 95; // pointer radius, CSS px

type Dots = {
  n: number;
  x: Float32Array;
  y: Float32Array;
  hx: Float32Array;
  hy: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  /** Draw groups: one line of the headline each. */
  groups: { start: number; end: number; sprite: HTMLCanvasElement; size: number }[];
};

/**
 * Redraws each [data-particle-line] inside `host` as dots. The real heading
 * stays in the page (it only turns transparent once the dots are ready), so its
 * layout, SEO and accessibility are untouched.
 */
export const mount: Mount = async (host, { still }) => {
  await document.fonts.ready;
  const canvas = addCanvas(host);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return null;
  }
  canvas.style.inset = `${-BLEED}px`;
  canvas.style.width = canvas.style.height = `calc(100% + ${BLEED * 2}px)`;

  const dpr = pixelRatio();
  const pointer = { x: -9999, y: -9999, on: false };
  let dots: Dots | null = null;
  let width = 0;
  let height = 0;

  const makeSprite = (color: string, size: number) => {
    const s = document.createElement("canvas");
    s.width = s.height = Math.max(2, Math.ceil(size * dpr));
    const c = s.getContext("2d")!;
    c.fillStyle = color;
    c.beginPath();
    c.arc(s.width / 2, s.height / 2, s.width / 2, 0, Math.PI * 2);
    c.fill();
    return s;
  };

  const build = () => {
    const box = host.getBoundingClientRect();
    width = Math.round(box.width) + BLEED * 2;
    height = Math.round(box.height) + BLEED * 2;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const px: number[] = [];
    const py: number[] = [];
    const groups: Dots["groups"] = [];

    for (const line of host.querySelectorAll<HTMLElement>("[data-particle-line]")) {
      const r = line.getBoundingClientRect();
      const css = getComputedStyle(line);
      const fontSize = parseFloat(css.fontSize);
      // Thin, small lettering needs a finer grid than the big keyword.
      const gap = Math.max(2, Math.min(6, fontSize / 22));
      const res = 2; // sampling resolution
      const off = document.createElement("canvas");
      const pad = Math.ceil(fontSize * 0.35);
      off.width = Math.ceil((r.width + pad * 2) * res);
      off.height = Math.ceil((r.height + pad * 2) * res);
      const o = off.getContext("2d", { willReadFrequently: true })!;
      o.scale(res, res);
      o.font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
      if ("letterSpacing" in o) o.letterSpacing = css.letterSpacing === "normal" ? "0px" : css.letterSpacing;
      o.textBaseline = "alphabetic";
      const text = line.textContent ?? "";
      const m = o.measureText(text);
      const baseline = pad + r.height / 2 + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
      const range = document.createRange();
      range.selectNodeContents(line);
      const textLeft = range.getBoundingClientRect().left - r.left;
      o.fillText(text, pad + textLeft, baseline);

      const { data } = o.getImageData(0, 0, off.width, off.height);
      const start = px.length;
      let row = 0;
      for (let y = 0; y < off.height / res; y += gap * 0.87, row++) {
        for (let x = row % 2 ? gap / 2 : 0; x < off.width / res; x += gap) {
          const i = (Math.floor(y * res) * off.width + Math.floor(x * res)) * 4 + 3;
          if (data[i] > 110) {
            px.push(r.left - box.left - pad + x + BLEED);
            py.push(r.top - box.top - pad + y + BLEED);
          }
        }
      }
      const size = gap * 0.76;
      groups.push({ start, end: px.length, size, sprite: makeSprite(line.dataset.particleLine || "#fff", size) });
    }

    const n = px.length;
    dots = {
      n,
      x: new Float32Array(px),
      y: new Float32Array(py),
      hx: new Float32Array(px),
      hy: new Float32Array(py),
      vx: new Float32Array(n),
      vy: new Float32Array(n),
      groups,
    };
  };

  const draw = () => {
    if (!dots) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    for (const g of dots.groups) {
      const half = g.size / 2;
      for (let i = g.start; i < g.end; i++) ctx.drawImage(g.sprite, dots.x[i] - half, dots.y[i] - half, g.size, g.size);
    }
  };

  const step = (dt: number) => {
    if (!dots) return false;
    const { n, x, y, hx, hy, vx, vy } = dots;
    const f = dt * 60;
    const damp = Math.pow(0.86, f);
    let energy = 0;
    for (let i = 0; i < n; i++) {
      let ax = (hx[i] - x[i]) * 0.045;
      let ay = (hy[i] - y[i]) * 0.045;
      if (pointer.on) {
        const dx = x[i] - pointer.x;
        const dy = y[i] - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < REACH * REACH) {
          const d = Math.sqrt(d2) || 1;
          const push = Math.pow(1 - d / REACH, 2) * 6.5;
          ax += (dx / d) * push;
          ay += (dy / d) * push;
        }
      }
      vx[i] = (vx[i] + ax * f) * damp;
      vy[i] = (vy[i] + ay * f) * damp;
      x[i] += vx[i] * f;
      y[i] += vy[i] * f;
      energy = Math.max(energy, Math.abs(vx[i]) + Math.abs(vy[i]) + Math.abs(hx[i] - x[i]) + Math.abs(hy[i] - y[i]));
    }
    draw();
    return pointer.on || energy > 0.05;
  };

  build();
  if (!dots) return null;
  if (!still) {
    // Arrive slightly loose and settle, without ever becoming unreadable.
    const d = dots as Dots;
    for (let i = 0; i < d.n; i++) {
      d.x[i] += (Math.random() - 0.5) * 16;
      d.y[i] += (Math.random() - 0.5) * 16;
    }
  }
  draw();

  const loop = createLoop(step);
  const zone = host.closest<HTMLElement>("section") ?? host;
  const move = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    pointer.on =
      pointer.x > -REACH && pointer.y > -REACH && pointer.x < width + REACH && pointer.y < height + REACH;
    if (pointer.on) loop.wake();
  };
  const leave = () => {
    pointer.on = false;
    loop.wake();
  };
  const up = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") leave();
  };
  if (!still) {
    zone.addEventListener("pointermove", move, { passive: true });
    zone.addEventListener("pointerdown", move, { passive: true });
    zone.addEventListener("pointerup", up);
    zone.addEventListener("pointercancel", leave);
    zone.addEventListener("pointerleave", leave);
  }

  let lastW = host.offsetWidth;
  let lastH = host.offsetHeight;
  const resize = new ResizeObserver(() => {
    // Zero size means the page is being left: nothing to draw.
    if (!host.offsetWidth || (host.offsetWidth === lastW && host.offsetHeight === lastH)) return;
    lastW = host.offsetWidth;
    lastH = host.offsetHeight;
    build();
    draw();
  });
  resize.observe(host);

  return {
    start: loop.start,
    stop: loop.stop,
    destroy() {
      loop.stop();
      resize.disconnect();
      zone.removeEventListener("pointermove", move);
      zone.removeEventListener("pointerdown", move);
      zone.removeEventListener("pointerup", up);
      zone.removeEventListener("pointercancel", leave);
      zone.removeEventListener("pointerleave", leave);
      canvas.remove();
    },
  };
};
