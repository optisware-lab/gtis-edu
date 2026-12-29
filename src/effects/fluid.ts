import { addCanvas, createLoop, type Mount } from "./engine";
import { bindTriangle, createProgram } from "./gl";

/**
 * Small WebGL2 fluid simulation (stable-fluids method: advect, add swirl,
 * project to divergence-free) that carries coloured smoke behind the pointer.
 * It lies over the page in two layers, so text keeps its contrast: `host`
 * multiplies like ink, which shows on light areas, and an optional sibling
 * ([data-smoke-tint]) shifts hue but not brightness, which shows on dark ones.
 */
const VERT = `#version 300 es
in vec2 a;out vec2 uv;void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;

const head = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 uv;out vec4 o;`;

const SPLAT = `${head}
uniform sampler2D src;uniform float aspect;uniform vec2 at;uniform vec3 add;uniform float r;
void main(){vec2 d=uv-at;d.x*=aspect;o=vec4(texture(src,uv).rgb+add*exp(-dot(d,d)/r),1.);}`;

const ADVECT = `${head}
uniform sampler2D vel;uniform sampler2D src;uniform vec2 texel;uniform float dt;uniform float fade;
void main(){vec2 c=uv-dt*texture(vel,uv).xy*texel;o=vec4(texture(src,c).rgb/(1.+fade*dt),1.);}`;

const CURL = `${head}
uniform sampler2D vel;uniform vec2 texel;
void main(){float l=texture(vel,uv-vec2(texel.x,0.)).y,r=texture(vel,uv+vec2(texel.x,0.)).y,
b=texture(vel,uv-vec2(0.,texel.y)).x,t=texture(vel,uv+vec2(0.,texel.y)).x;o=vec4(.5*(r-l-t+b),0.,0.,1.);}`;

const SWIRL = `${head}
uniform sampler2D vel;uniform sampler2D curl;uniform vec2 texel;uniform float dt;
void main(){float l=texture(curl,uv-vec2(texel.x,0.)).x,r=texture(curl,uv+vec2(texel.x,0.)).x,
b=texture(curl,uv-vec2(0.,texel.y)).x,t=texture(curl,uv+vec2(0.,texel.y)).x,c=texture(curl,uv).x;
vec2 f=.5*vec2(abs(t)-abs(b),abs(r)-abs(l));f/=length(f)+1e-4;f*=18.*c*vec2(1.,-1.);
o=vec4(clamp(texture(vel,uv).xy+f*dt,-1000.,1000.),0.,1.);}`;

const DIVERGE = `${head}
uniform sampler2D vel;uniform vec2 texel;
void main(){vec2 c=texture(vel,uv).xy;float l=texture(vel,uv-vec2(texel.x,0.)).x,r=texture(vel,uv+vec2(texel.x,0.)).x,
b=texture(vel,uv-vec2(0.,texel.y)).y,t=texture(vel,uv+vec2(0.,texel.y)).y;
if(uv.x-texel.x<0.)l=-c.x;if(uv.x+texel.x>1.)r=-c.x;if(uv.y-texel.y<0.)b=-c.y;if(uv.y+texel.y>1.)t=-c.y;
o=vec4(.5*(r-l+t-b),0.,0.,1.);}`;

const PRESSURE = `${head}
uniform sampler2D prs;uniform sampler2D div;uniform vec2 texel;
void main(){float l=texture(prs,uv-vec2(texel.x,0.)).x,r=texture(prs,uv+vec2(texel.x,0.)).x,
b=texture(prs,uv-vec2(0.,texel.y)).x,t=texture(prs,uv+vec2(0.,texel.y)).x;
o=vec4((l+r+b+t-texture(div,uv).x)*.25,0.,0.,1.);}`;

const PROJECT = `${head}
uniform sampler2D prs;uniform sampler2D vel;uniform vec2 texel;
void main(){float l=texture(prs,uv-vec2(texel.x,0.)).x,r=texture(prs,uv+vec2(texel.x,0.)).x,
b=texture(prs,uv-vec2(0.,texel.y)).x,t=texture(prs,uv+vec2(0.,texel.y)).x;
o=vec4(texture(vel,uv).xy-.5*vec2(r-l,t-b),0.,1.);}`;

/* The dye's r, g and b hold amounts of blue, gold and crimson smoke. PALE is
   the darkest each may turn a white background; HUE is used at TINT opacity. */
const SHOW = `${head}
uniform sampler2D src;uniform float tint;
const mat3 PALE=mat3(.85,.94,1., 1.,.94,.66, 1.,.91,.94);
const mat3 HUE=mat3(.35,.3,1., 1.,.72,.0, .95,.12,.38);
const float TINT=.42;
void main(){
  vec3 d=max(texture(src,uv).rgb,0.);
  float sum=d.r+d.g+d.b;
  vec3 mixed=d/max(sum,1e-4);
  float a=1.-exp(-sum*2.4);
  if(tint>.5){a*=TINT;o=vec4(HUE*mixed*a,a);}
  else o=vec4(mix(vec3(1.),PALE*mixed,a),1.);
}`;

type Target = { fbo: WebGLFramebuffer; tex: WebGLTexture; w: number; h: number };
type Double = { read: Target; write: Target; swap(): void };

/** One dye channel per school colour: blue, gold, crimson. */
const INKS = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

export const mount: Mount = (host, { still }) => {
  const canvas = addCanvas(host);
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl || !gl.getExtension("EXT_color_buffer_float")) {
    canvas.remove();
    return null;
  }
  gl.getExtension("OES_texture_float_linear");

  const build = (frag: string) => createProgram(gl, VERT, frag);
  let p: Record<"splat" | "advect" | "curl" | "swirl" | "diverge" | "pressure" | "project" | "show", ReturnType<typeof build>>;
  try {
    p = {
      splat: build(SPLAT),
      advect: build(ADVECT),
      curl: build(CURL),
      swirl: build(SWIRL),
      diverge: build(DIVERGE),
      pressure: build(PRESSURE),
      project: build(PROJECT),
      show: build(SHOW),
    };
  } catch (error) {
    canvas.remove();
    throw error;
  }
  bindTriangle(gl);

  const target = (w: number, h: number): Target => {
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    const fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { fbo, tex, w, h };
  };
  const double = (w: number, h: number): Double => {
    const d = {
      read: target(w, h),
      write: target(w, h),
      swap() {
        [d.read, d.write] = [d.write, d.read];
      },
    };
    return d;
  };
  const free = (...list: Target[]) =>
    list.forEach((t) => {
      gl.deleteTexture(t.tex);
      gl.deleteFramebuffer(t.fbo);
    });

  let vel: Double | null = null;
  let dye!: Double;
  let prs!: Double;
  let div!: Target;
  let curl!: Target;
  let w = 1;
  let h = 1;

  const dispose = () => {
    if (vel) free(vel.read, vel.write, dye.read, dye.write, prs.read, prs.write, div, curl);
  };

  const layout = () => {
    dispose();
    w = Math.max(1, host.clientWidth);
    h = Math.max(1, host.clientHeight);
    canvas.width = Math.round(w / 2); // smoke is soft: half resolution is plenty
    canvas.height = Math.round(h / 2);
    const fit = (short: number) => {
      const a = w / h;
      return a > 1 ? [Math.round(short * a), short] : [short, Math.round(short / a)];
    };
    const [sw, sh] = fit(112);
    const [dw, dh] = fit(300);
    vel = double(sw, sh);
    prs = double(sw, sh);
    div = target(sw, sh);
    curl = target(sw, sh);
    dye = double(dw, dh);
  };

  const bindPass = (prog: ReturnType<typeof build>, textures: Record<string, Target>, to: Target | null) => {
    gl.useProgram(prog.program);
    Object.entries(textures).forEach(([name, t], i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t.tex);
      gl.uniform1i(prog.u[name], i);
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.fbo : null);
    gl.viewport(0, 0, to ? to.w : canvas.width, to ? to.h : canvas.height);
  };
  const run = () => gl.drawArrays(gl.TRIANGLES, 0, 3);

  const splat = (field: Double, x: number, y: number, add: number[], r: number) => {
    bindPass(p.splat, { src: field.read }, field.write);
    gl.uniform1f(p.splat.u.aspect, w / h);
    gl.uniform2f(p.splat.u.at, x, y);
    gl.uniform3f(p.splat.u.add, add[0], add[1], add[2]);
    gl.uniform1f(p.splat.u.r, r);
    run();
    field.swap();
  };

  const step = (dt: number) => {
    if (!vel) return;
    const texel = [1 / vel.read.w, 1 / vel.read.h] as const;

    bindPass(p.curl, { vel: vel.read }, curl);
    gl.uniform2f(p.curl.u.texel, ...texel);
    run();

    bindPass(p.swirl, { vel: vel.read, curl }, vel.write);
    gl.uniform2f(p.swirl.u.texel, ...texel);
    gl.uniform1f(p.swirl.u.dt, dt);
    run();
    vel.swap();

    bindPass(p.diverge, { vel: vel.read }, div);
    gl.uniform2f(p.diverge.u.texel, ...texel);
    run();

    for (let i = 0; i < 18; i++) {
      bindPass(p.pressure, { prs: prs.read, div }, prs.write);
      gl.uniform2f(p.pressure.u.texel, ...texel);
      run();
      prs.swap();
    }

    bindPass(p.project, { prs: prs.read, vel: vel.read }, vel.write);
    gl.uniform2f(p.project.u.texel, ...texel);
    run();
    vel.swap();

    const advect = (field: Double, fade: number) => {
      bindPass(p.advect, { vel: vel!.read, src: field.read }, field.write);
      gl.uniform2f(p.advect.u.texel, ...texel);
      gl.uniform1f(p.advect.u.dt, dt);
      gl.uniform1f(p.advect.u.fade, fade);
      run();
      field.swap();
    };
    advect(vel, 0.9);
    advect(dye, 1.7);
  };

  // One WebGL context feeds both layers: the tint pass is copied to a 2D canvas.
  const tintHost = host.previousElementSibling;
  const tintCanvas = tintHost instanceof HTMLElement && tintHost.dataset.smokeTint !== undefined ? addCanvas(tintHost) : null;
  const tintCtx = tintCanvas?.getContext("2d") ?? null;

  const show = () => {
    if (tintCanvas && tintCtx) {
      if (tintCanvas.width !== canvas.width || tintCanvas.height !== canvas.height) {
        tintCanvas.width = canvas.width;
        tintCanvas.height = canvas.height;
      }
      bindPass(p.show, { src: dye.read }, null);
      gl.uniform1f(p.show.u.tint, 1);
      run();
      tintCtx.globalCompositeOperation = "copy";
      tintCtx.drawImage(canvas, 0, 0);
    }
    bindPass(p.show, { src: dye.read }, null);
    gl.uniform1f(p.show.u.tint, 0);
    run();
  };

  layout();

  if (still) {
    // Still version: a few drops of colour, developed off screen and frozen.
    const compose = () => {
      [
        [0.16, 0.7, 260, -120, 0],
        [0.5, 0.35, -180, 160, 1],
        [0.84, 0.66, -220, -140, 0],
        [0.68, 0.24, 160, 120, 2],
      ].forEach(([x, y, vx, vy, ink]) => {
        splat(vel!, x, y, [vx, vy, 0], 0.012);
        splat(dye, x, y, INKS[ink].map((v) => v * 0.9), 0.014);
      });
      for (let i = 0; i < 45; i++) step(1 / 60);
      show();
    };
    compose();
    const resize = new ResizeObserver(() => {
      if (!host.clientWidth || (host.clientWidth === w && host.clientHeight === h)) return;
      layout();
      compose();
    });
    resize.observe(host);
    return {
      start() {},
      stop() {},
      destroy() {
        resize.disconnect();
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        canvas.remove();
        tintCanvas?.remove();
      },
    };
  }

  show();

  let pending: { x: number; y: number; dx: number; dy: number } | null = null;
  let last: { x: number; y: number } | null = null;
  let travelled = 0;
  let quiet = 0;

  const loop = createLoop((dt) => {
    if (pending && vel) {
      const { x, y, dx, dy } = pending;
      pending = null;
      quiet = 0;
      travelled += Math.hypot(dx * w, dy * h);
      const phase = (travelled / 520) % INKS.length;
      const i = Math.floor(phase);
      const k = phase - i;
      const ink = INKS[i].map((v, c) => v * (1 - k) + INKS[(i + 1) % INKS.length][c] * k);
      const amount = Math.min(0.42, 0.08 + Math.hypot(dx * w, dy * h) * 0.009);
      splat(vel, x, y, [dx * w * 9, dy * h * 9, 0], 0.0012);
      splat(dye, x, y, ink.map((v) => v * amount), 0.0011);
    } else quiet += dt;
    step(dt);
    show();
    return quiet < 6; // the smoke has faded: sleep until the pointer returns
  });

  const move = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    const r = host.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = 1 - (e.clientY - r.top) / r.height;
    if (last) {
      const dx = x - last.x + (pending?.dx ?? 0);
      const dy = y - last.y + (pending?.dy ?? 0);
      pending = { x, y, dx, dy };
      loop.wake();
    }
    last = { x, y };
  };
  const leave = () => {
    last = null;
  };
  window.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);

  const resize = new ResizeObserver(() => {
    if (!host.clientWidth || (host.clientWidth === w && host.clientHeight === h)) return;
    layout();
    show();
  });
  resize.observe(host);

  const lost = () => {
    loop.stop();
    canvas.remove();
    tintCanvas?.remove();
  };
  canvas.addEventListener("webglcontextlost", lost);

  return {
    start: loop.start,
    stop: loop.stop,
    destroy() {
      loop.stop();
      resize.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
      tintCanvas?.remove();
    },
  };
};
