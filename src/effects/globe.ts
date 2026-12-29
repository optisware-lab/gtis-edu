import { addCanvas, createLoop, pixelRatio, type Engine, type Mount } from "./engine";
import { CITIES, HOME, type City } from "./cities";
import { LAND_BITS, LAND_LAT_MAX, LAND_LAT_MIN, LAND_STEP } from "./land";

export type GlobeEngine = Engine & { focus(city: City | null): void };

const RAD = Math.PI / 180;
type Vec = [number, number, number];

/** lon 0, lat 0 faces the viewer (+z); y is up. */
const toVec = (lat: number, lon: number): Vec => [
  Math.cos(lat * RAD) * Math.sin(lon * RAD),
  Math.sin(lat * RAD),
  Math.cos(lat * RAD) * Math.cos(lon * RAD),
];

function decodeLand() {
  const bytes = atob(LAND_BITS);
  const out: number[] = [];
  let bit = 0;
  for (let lat = LAND_LAT_MIN; lat <= LAND_LAT_MAX; lat += LAND_STEP) {
    const n = Math.round((360 * Math.cos(lat * RAD)) / LAND_STEP);
    for (let i = 0; i < n; i++, bit++)
      if ((bytes.charCodeAt(bit >> 3) >> (bit & 7)) & 1) out.push(...toVec(lat, -180 + (360 * i) / n));
  }
  return new Float32Array(out);
}

const ARC_STEPS = 56;
function arcTo(city: City) {
  const a = toVec(HOME.lat, HOME.lon);
  const b = toVec(city.lat, city.lon);
  const angle = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const lift = 0.08 + angle * 0.16;
  return Array.from({ length: ARC_STEPS + 1 }, (_, i): Vec => {
    const t = i / ARC_STEPS;
    const p = Math.sin((1 - t) * angle) / Math.sin(angle);
    const q = Math.sin(t * angle) / Math.sin(angle);
    const r = 1 + Math.sin(t * Math.PI) * lift;
    return [(a[0] * p + b[0] * q) * r, (a[1] * p + b[1] * q) * r, (a[2] * p + b[2] * q) * r];
  });
}

/** Canvas globe. The host takes the pointer and keyboard; see GlobeSection. */
export const mount: Mount<GlobeEngine> = (host, { still }) => {
  const canvas = addCanvas(host);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return null;
  }
  const land = decodeLand();
  const arcs = CITIES.map((city) => ({ city, path: arcTo(city), end: toVec(city.lat, city.lon) }));
  const home = toVec(HOME.lat, HOME.lon);
  const css = getComputedStyle(host);
  const color = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
  const gold = color("--color-gold-400", "#fbcb33");
  const sky = color("--color-navy-600", "#58a9de");
  const family = css.fontFamily;

  const dpr = pixelRatio();
  let w = 0;
  let h = 0;
  let R = 0;
  let sphere: CanvasGradient | null = null;

  // View rotation, in radians: yaw turns longitude, pitch tips latitude.
  const START = { yaw: -0.25, pitch: 0.24 };
  let yaw = START.yaw;
  let pitch = START.pitch;
  let spin = 0;
  let goal: { yaw: number; pitch: number } | null = null;
  let selected: City | null = null;
  let time = 0;
  let dragging = false;
  let hovering = false;
  let hold = 0;

  let sy = 0;
  let cy = 1;
  let sp = 0;
  let cp = 1;
  const turn = (v: Vec): Vec => {
    const x = v[0] * cy + v[2] * sy;
    const z = -v[0] * sy + v[2] * cy;
    return [x, v[1] * cp - z * sp, v[1] * sp + z * cp];
  };
  /** Hidden when behind the sphere's outline. */
  const hidden = (v: Vec) => v[2] < 0 && v[0] * v[0] + v[1] * v[1] < 1;

  const layout = () => {
    w = host.clientWidth;
    h = host.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    R = Math.min(w, h) * 0.4;
    sphere = ctx.createRadialGradient(w / 2 - R * 0.35, h / 2 - R * 0.45, R * 0.1, w / 2, h / 2, R);
    sphere.addColorStop(0, "rgba(42,143,208,.5)");
    sphere.addColorStop(0.65, "rgba(8,102,163,.38)");
    sphere.addColorStop(1, "rgba(88,169,222,.42)");
  };

  const ring = (at: (t: number) => Vec) => {
    ctx.beginPath();
    let pen = false;
    for (let i = 0; i <= 90; i++) {
      const v = turn(at((i / 90) * 360));
      if (v[2] < 0) {
        pen = false;
        continue;
      }
      const [x, y] = [w / 2 + v[0] * R, h / 2 - v[1] * R];
      if (pen) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      pen = true;
    }
    ctx.stroke();
  };

  const draw = () => {
    [sy, cy, sp, cp] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)];
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = sphere!;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, R, 0, Math.PI * 2);
    ctx.fill();

    // Land, in four depth bands so dots dim towards the edge.
    const dot = Math.max(1.5, R * 0.0135);
    for (let band = 0; band < 4; band++) {
      ctx.fillStyle = `rgba(228,242,251,${0.24 + band * 0.22})`;
      const lo = band / 4;
      for (let i = 0; i < land.length; i += 3) {
        const x = land[i] * cy + land[i + 2] * sy;
        const z0 = -land[i] * sy + land[i + 2] * cy;
        const z = land[i + 1] * sp + z0 * cp;
        if (z <= lo || z > lo + 0.25) continue;
        const y = land[i + 1] * cp - z0 * sp;
        const s = dot * (0.6 + z * 0.4);
        ctx.fillRect(w / 2 + x * R - s / 2, h / 2 - y * R - s / 2, s, s);
      }
    }

    // The two lines that meet just south of Tema.
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(251,203,51,.42)";
    ctx.setLineDash([3, 5]);
    ring((t) => toVec(0, t));
    ctx.beginPath();
    ring((t) => (t <= 180 ? toVec(t - 90, 0) : toVec(270 - t, 180)));
    ctx.setLineDash([]);

    ctx.lineCap = "round";
    arcs.forEach(({ city, path }, n) => {
      const on = selected === city;
      const travel = still ? 1 : ((time * 0.22 + n * 0.37) % 1.5) / 1.1;
      let prev: Vec | null = null;
      for (let i = 0; i <= ARC_STEPS; i++) {
        const v = turn(path[i]);
        if (prev && !hidden(v) && !hidden(prev)) {
          const t = i / ARC_STEPS;
          // A bright pulse runs along a quiet line.
          const pulse = still ? 0.4 : Math.max(0, 1 - Math.abs(t - travel) * 5);
          ctx.strokeStyle = gold;
          ctx.globalAlpha = Math.min(1, (on ? 0.85 : 0.3) + pulse * 0.7);
          ctx.lineWidth = on ? 2.4 : 1.2 + pulse * 0.9;
          ctx.beginPath();
          ctx.moveTo(w / 2 + prev[0] * R, h / 2 - prev[1] * R);
          ctx.lineTo(w / 2 + v[0] * R, h / 2 - v[1] * R);
          ctx.stroke();
        }
        prev = v;
      }
    });
    ctx.globalAlpha = 1;

    const small = R < 170;
    const label = (text: string, v: Vec, strong: boolean) => {
      const x = w / 2 + v[0] * R;
      const y = h / 2 - v[1] * R;
      ctx.font = `${strong ? 700 : 500} ${strong ? 15 : 12}px ${family}`;
      const wide = ctx.measureText(text).width;
      const left = x + 9 + wide > w - 4 ? x - 9 - wide : x + 9;
      ctx.lineWidth = 3.5;
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(5,47,79,.85)";
      ctx.strokeText(text, left, y + 4);
      ctx.fillStyle = strong ? gold : "#fff";
      ctx.fillText(text, left, y + 4);
    };
    for (const { city, end } of arcs) {
      const v = turn(end);
      if (v[2] < 0.08) continue;
      const on = selected === city;
      ctx.fillStyle = on ? gold : sky;
      ctx.beginPath();
      ctx.arc(w / 2 + v[0] * R, h / 2 - v[1] * R, on ? 5 : 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "#fff";
      ctx.stroke();
      if (on || !small) label(city.name, v, on);
    }
    const t = turn(home);
    if (t[2] > 0) {
      const x = w / 2 + t[0] * R;
      const y = h / 2 - t[1] * R;
      const beat = still ? 0.45 : (time * 0.6) % 1;
      ctx.globalAlpha = 1 - beat;
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 5 + beat * 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.arc(x, y, 5.5, 0, Math.PI * 2);
      ctx.fill();
      label(HOME.name, t, true);
    }
  };

  layout();
  draw();

  const loop = createLoop((dt) => {
    time += dt;
    if (goal) {
      const k = 1 - Math.pow(0.02, dt);
      yaw += (goal.yaw - yaw) * k;
      pitch += (goal.pitch - pitch) * k;
      if (Math.abs(goal.yaw - yaw) + Math.abs(goal.pitch - pitch) < 0.002) goal = null;
    } else if (!dragging) {
      yaw += spin * dt;
      spin *= Math.pow(0.12, dt);
      hold = Math.max(0, hold - dt);
      // Idle drift, held while someone is looking closely.
      if (!hovering && !selected && hold === 0 && document.activeElement !== host) yaw += 0.07 * dt;
    }
    draw();
  });

  const clampPitch = (v: number) => Math.max(-1.1, Math.min(1.1, v));
  let px = 0;
  let py = 0;
  let pt = 0;
  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    dragging = true;
    goal = null;
    spin = 0;
    [px, py, pt] = [e.clientX, e.clientY, e.timeStamp];
    host.setPointerCapture(e.pointerId);
    host.dataset.dragging = "";
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType === "mouse") hovering = true;
    if (!dragging) return;
    const dx = (e.clientX - px) / R;
    const dy = (e.clientY - py) / R;
    const dt = Math.max(8, e.timeStamp - pt) / 1000;
    yaw += dx;
    pitch = clampPitch(pitch + dy);
    spin = still ? 0 : Math.max(-4, Math.min(4, dx / dt));
    [px, py, pt] = [e.clientX, e.clientY, e.timeStamp];
    if (still) draw();
  };
  const up = (e: PointerEvent) => {
    if (dragging && e.timeStamp - pt > 90) spin = 0; // held still before release
    dragging = false;
    hold = 2.5;
    delete host.dataset.dragging;
  };
  const out = () => {
    hovering = false;
  };
  const key = (e: KeyboardEvent) => {
    const step = 0.2;
    const from = goal ?? { yaw, pitch };
    const next = { ...from };
    if (e.key === "ArrowLeft") next.yaw += step;
    else if (e.key === "ArrowRight") next.yaw -= step;
    else if (e.key === "ArrowUp") next.pitch = clampPitch(next.pitch + step);
    else if (e.key === "ArrowDown") next.pitch = clampPitch(next.pitch - step);
    else if (e.key === "Home") Object.assign(next, START);
    else return;
    e.preventDefault();
    spin = 0;
    go(next);
  };
  const go = (next: { yaw: number; pitch: number }) => {
    if (still) {
      ({ yaw, pitch } = next);
      draw();
    } else goal = next;
  };

  host.addEventListener("pointerdown", down);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerup", up);
  host.addEventListener("pointercancel", up);
  host.addEventListener("pointerleave", out);
  host.addEventListener("keydown", key);

  const resize = new ResizeObserver(() => {
    if (!host.clientWidth || (host.clientWidth === w && host.clientHeight === h)) return;
    layout();
    draw();
  });
  resize.observe(host);

  return {
    start: loop.start,
    stop: loop.stop,
    focus(city) {
      selected = city;
      spin = 0;
      hold = 2.5;
      // Look at the midpoint, so both Tema and the city are in view.
      const a = home;
      const b = city ? toVec(city.lat, city.lon) : home;
      const m: Vec = [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
      const lon = Math.atan2(m[0], m[2]);
      const lat = Math.atan2(m[1], Math.hypot(m[0], m[2]));
      const full = Math.PI * 2;
      let target = -lon;
      target += Math.round((yaw - target) / full) * full; // shortest way round
      go({ yaw: target, pitch: clampPitch(lat) });
      if (still) draw();
    },
    destroy() {
      loop.stop();
      resize.disconnect();
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerup", up);
      host.removeEventListener("pointercancel", up);
      host.removeEventListener("pointerleave", out);
      host.removeEventListener("keydown", key);
      canvas.remove();
    },
  };
};
