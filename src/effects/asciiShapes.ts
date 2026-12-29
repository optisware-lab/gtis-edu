import { addCanvas, createLoop, pixelRatio, type Engine, type Mount } from "./engine";

export type ShapeName = "block" | "book" | "cap";
export type AsciiEngine = Engine & { morphTo(shape: ShapeName): void };

const POINTS = 20000;
const RAMP = " .,:;-~=+*xoXO#%@";
const MORPH_SECONDS = 1.3;

/** x, y, z, normal x, y, z, accent (1 = school gold) per point. */
const STRIDE = 7;

type Face = {
  area: number;
  /** Maps u, v in 0..1 to a point and its normal. */
  at: (u: number, v: number) => [number, number, number, number, number, number, number];
};

/** Flat rectangle spanned by a and b from corner o. */
function quad(o: number[], a: number[], b: number[], n: number[], accent = 0): Face {
  const len = (v: number[]) => Math.hypot(v[0], v[1], v[2]);
  return {
    area: len(a) * len(b),
    at: (u, v) => [o[0] + a[0] * u + b[0] * v, o[1] + a[1] * u + b[1] * v, o[2] + a[2] * u + b[2] * v, n[0], n[1], n[2], accent],
  };
}

function box(cx: number, cy: number, cz: number, w: number, h: number, d: number, accent = 0): Face[] {
  const [x, y, z] = [cx - w / 2, cy - h / 2, cz - d / 2];
  return [
    quad([x, y, z + d], [w, 0, 0], [0, h, 0], [0, 0, 1], accent),
    quad([x, y, z], [w, 0, 0], [0, h, 0], [0, 0, -1], accent),
    quad([x, y, z], [0, 0, d], [0, h, 0], [-1, 0, 0], accent),
    quad([x + w, y, z], [0, 0, d], [0, h, 0], [1, 0, 0], accent),
    quad([x, y + h, z], [w, 0, 0], [0, 0, d], [0, 1, 0], accent),
    quad([x, y, z], [w, 0, 0], [0, 0, d], [0, -1, 0], accent),
  ];
}

/** A preschool building block with a raised stud on each visible side. */
function block(): Face[] {
  const s = 1.5;
  const stud = (axis: 0 | 1 | 2, sign: number): Face[] => {
    const r = 0.4;
    const place = (a: number, b: number, c: number) => {
      const out = [0, 0, 0];
      out[axis] = c * sign;
      out[(axis + 1) % 3] = a;
      out[(axis + 2) % 3] = b;
      return out;
    };
    return [
      {
        area: Math.PI * r * r * 1.5,
        at: (u, v) => {
          const t = u * Math.PI * 2;
          const q = Math.sqrt(v) * r;
          const [x, y, z] = place(Math.cos(t) * q, Math.sin(t) * q, s / 2 + 0.2);
          const [a, b, c] = place(0, 0, 1);
          return [x, y, z, a, b, c, 1];
        },
      },
      {
        area: 2 * Math.PI * r * 0.2 * 1.5,
        at: (u, v) => {
          const t = u * Math.PI * 2;
          const [x, y, z] = place(Math.cos(t) * r, Math.sin(t) * r, s / 2 + 0.2 * v);
          const [a, b, c] = place(Math.cos(t), Math.sin(t), 0);
          return [x, y, z, a, b, c, 1];
        },
      },
    ];
  };
  return [...box(0, 0, 0, s, s, s), ...stud(0, 1), ...stud(0, -1), ...stud(1, 1), ...stud(1, -1), ...stud(2, 1), ...stud(2, -1)];
}

/** An open book: two curved page blocks over a cover, spine down the middle. */
function book(): Face[] {
  const w = 1.35;
  const h = 1.75;
  const curve = (t: number) => 0.34 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.62) + 0.06;
  const pages = (side: number): Face[] => [
    {
      area: w * h * 3,
      at: (u, v) => {
        const slope = (curve(u + 0.01) - curve(u - 0.01)) / (0.02 * w);
        const l = Math.hypot(slope, 1);
        // Alternate raised rows so the page reads as lines of text.
        const line = u > 0.16 && u < 0.88 && v > 0.12 && v < 0.88 && Math.floor(v * 17) % 2 === 0;
        return [side * u * w, (v - 0.5) * h, curve(u), (-slope * side) / l, line ? 0.75 : 0, line ? 0.1 : 1 / l, 0];
      },
    },
    quad([side * w, -h / 2, -0.12], [0, h, 0], [0, 0, curve(1) + 0.12], [side, 0, 0]),
    {
      area: w * 0.35 * 2,
      at: (u, v) => {
        const top = v > 0.5;
        const k = top ? v * 2 - 1 : v * 2;
        return [side * u * w, top ? h / 2 : -h / 2, -0.12 + (curve(u) + 0.12) * k, 0, top ? 1 : -1, 0, 0];
      },
    },
    ...box(side * 0.74, 0, -0.17, 1.5, h + 0.16, 0.07, 1),
  ];
  return [...pages(-1), ...pages(1)];
}

/** A graduation cap: diamond board, skull cap and a gold tassel. */
function cap(): Face[] {
  const c = Math.SQRT1_2;
  const board = box(0, 0.32, 0, 2.05, 0.11, 2.05).map<Face>((f) => ({
    area: f.area,
    at: (u, v) => {
      const [x, y, z, a, b, d, g] = f.at(u, v);
      return [(x - z) * c, y, (x + z) * c, (a - d) * c, b, (a + d) * c, g];
    },
  }));
  const tube = (cx: number, cz: number, r0: number, r1: number, y0: number, y1: number, accent: number, boost = 1): Face => ({
    area: Math.PI * (r0 + r1) * Math.abs(y1 - y0) * boost,
    at: (u, v) => {
      const t = u * Math.PI * 2;
      const r = r0 + (r1 - r0) * v;
      return [cx + Math.cos(t) * r, y0 + (y1 - y0) * v, cz + Math.sin(t) * r, Math.cos(t), 0, Math.sin(t), accent];
    },
  });
  const edge = 1.18;
  return [
    ...board,
    tube(0, 0, 0.72, 0.8, 0.27, -0.42, 0, 2.5),
    tube(0, 0, 0.12, 0.09, 0.38, 0.47, 1, 3),
    // Cord from the button to the edge, then the tassel hanging down.
    ...box(edge / 2, 0.41, 0.04, edge, 0.05, 0.07, 1),
    tube(edge, 0.04, 0.04, 0.04, 0.42, -0.2, 1, 3),
    tube(edge, 0.04, 0.07, 0.15, -0.2, -0.72, 1, 2.5),
  ];
}

/** Spreads POINTS evenly over the faces, ordered so that a morph flows instead of swarming. */
function sample(faces: Face[]) {
  const total = faces.reduce((s, f) => s + f.area, 0);
  const pts: number[][] = [];
  for (const f of faces) {
    const n = Math.max(12, Math.round((POINTS * f.area) / total));
    for (let i = 0; i < n; i++) pts.push(f.at((i + 0.5) / n, (i * 0.7548776662466927) % 1));
  }
  while (pts.length < POINTS) pts.push(pts[(pts.length * 7919) % pts.length].slice());
  pts.length = POINTS;
  const key = (p: number[]) => Math.round((p[1] + 2) * 9) * 10 + Math.atan2(p[2], p[0]);
  pts.sort((a, b) => key(a) - key(b));
  const out = new Float32Array(POINTS * STRIDE);
  pts.forEach((p, i) => out.set(p, i * STRIDE));
  return out;
}

const builders: Record<ShapeName, () => Face[]> = { block, book, cap };
/** Resting tilt per shape, chosen so each one is recognisable. */
const tilt: Record<ShapeName, number> = { block: 0.5, book: -0.75, cap: 0.42 };

export const mount: Mount<AsciiEngine> = async (host, { still }) => {
  await document.fonts.ready;
  const canvas = addCanvas(host);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return null;
  }
  const clouds = new Map<ShapeName, Float32Array>();
  const cloud = (s: ShapeName) => {
    let c = clouds.get(s);
    if (!c) clouds.set(s, (c = sample(builders[s]())));
    return c;
  };

  const first = (host.dataset.shape as ShapeName) || "block";
  let to = cloud(first);
  let from = to;
  let live: Float32Array | null = null;
  let progress = 1;
  let tiltFrom = tilt[first];
  let tiltTo = tilt[first];
  let time = 0.9;

  const css = getComputedStyle(host);
  const base = css.getPropertyValue("--ascii-base").trim() || "#ffffff";
  const accent = css.getPropertyValue("--ascii-accent").trim() || "#fbcb33";
  const dpr = pixelRatio();
  let cols = 0;
  let rows = 0;
  let cw = 0;
  let ch = 0;
  let depth = new Float32Array(0);
  let glyph = new Uint8Array(0);
  let gold = new Uint8Array(0);

  const layout = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const font = Math.max(8, Math.min(11, w / 46));
    ctx.font = `600 ${font}px ui-monospace, Consolas, Menlo, monospace`;
    cw = ctx.measureText("0").width;
    ch = font * 1.05;
    cols = Math.floor(w / cw);
    rows = Math.floor(h / ch);
    depth = new Float32Array(cols * rows);
    glyph = new Uint8Array(cols * rows);
    gold = new Uint8Array(cols * rows);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `600 ${font}px ui-monospace, Consolas, Menlo, monospace`;
    ctx.textBaseline = "top";
  };

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /** Current blend for one point; each point leaves slightly after the last. */
  const blend = (i: number) => (progress >= 1 ? 1 : ease(Math.max(0, Math.min(1, progress * 1.45 - (i / POINTS) * 0.45))));

  const draw = () => {
    depth.fill(-1e9);
    glyph.fill(0);
    gold.fill(0);
    const ry = Math.sin(time * 0.55) * 0.62;
    const rx = tiltFrom + (tiltTo - tiltFrom) * ease(Math.min(1, progress)) + Math.sin(time * 0.41) * 0.1;
    const [sy, cy, sx, cx] = [Math.sin(ry), Math.cos(ry), Math.sin(rx), Math.cos(rx)];
    const w = cols * cw;
    const h = rows * ch;
    const scale = Math.min(w, h) * 1.22;

    for (let i = 0; i < POINTS; i++) {
      const o = i * STRIDE;
      const k = blend(i);
      const j = 1 - k;
      const x = from[o] * j + to[o] * k;
      const y = from[o + 1] * j + to[o + 1] * k;
      const z = from[o + 2] * j + to[o + 2] * k;
      const nx = from[o + 3] * j + to[o + 3] * k;
      const ny = from[o + 4] * j + to[o + 4] * k;
      const nz = from[o + 5] * j + to[o + 5] * k;
      const X = x * cy + z * sy;
      const z1 = -x * sy + z * cy;
      const Y = y * cx - z1 * sx;
      const Z = y * sx + z1 * cx;
      const NX = nx * cy + nz * sy;
      const n1 = -nx * sy + nz * cy;
      const NY = ny * cx - n1 * sx;
      const NZ = ny * sx + n1 * cx;
      const persp = scale / (4.2 - Z);
      const col = Math.round((w / 2 + X * persp) / cw);
      const row = Math.round((h / 2 - Y * persp) / ch);
      if (col < 0 || row < 0 || col >= cols || row >= rows) continue;
      const cell = row * cols + col;
      if (Z <= depth[cell]) continue;
      depth[cell] = Z;
      const light = Math.max(0, NX * -0.42 + NY * 0.62 + NZ * 0.66);
      glyph[cell] = 2 + Math.round(Math.min(1, 0.1 + light * 0.92) * (RAMP.length - 3));
      gold[cell] = from[o + 6] * j + to[o + 6] * k > 0.5 ? 1 : 0;
    }

    ctx.clearRect(0, 0, host.clientWidth, host.clientHeight);
    const ox = (host.clientWidth - w) / 2;
    const oy = (host.clientHeight - h) / 2;
    for (const pass of [0, 1]) {
      ctx.fillStyle = pass ? accent : base;
      for (let r = 0; r < rows; r++) {
        let text = "";
        let any = false;
        for (let c = 0; c < cols; c++) {
          const cell = r * cols + c;
          const g = glyph[cell] && gold[cell] === pass ? RAMP[glyph[cell]] : " ";
          if (g !== " ") any = true;
          text += g;
        }
        if (any) ctx.fillText(text, ox, oy + r * ch);
      }
    }
  };

  layout();
  draw();

  const loop = createLoop((dt) => {
    time += dt;
    if (progress < 1) progress = Math.min(1, progress + dt / MORPH_SECONDS);
    draw();
  });

  const resize = new ResizeObserver(() => {
    if (!host.clientWidth) return;
    layout();
    draw();
  });
  resize.observe(host);

  return {
    start: loop.start,
    stop: loop.stop,
    morphTo(shape) {
      const next = cloud(shape);
      if (next === to) return;
      if (progress < 1) {
        // Interrupted: freeze the cloud where it is and carry on from there.
        live = new Float32Array(POINTS * STRIDE);
        for (let i = 0; i < POINTS; i++) {
          const k = blend(i);
          for (let s = i * STRIDE; s < (i + 1) * STRIDE; s++) live[s] = from[s] * (1 - k) + to[s] * k;
        }
        from = live;
        tiltFrom += (tiltTo - tiltFrom) * ease(progress);
      } else {
        from = to;
        tiltFrom = tiltTo;
      }
      to = next;
      tiltTo = tilt[shape];
      progress = still ? 1 : 0;
      if (still) draw();
    },
    destroy() {
      loop.stop();
      resize.disconnect();
      canvas.remove();
    },
  };
};
