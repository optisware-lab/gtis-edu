import { addCanvas, createLoop, pixelRatio, type Mount } from "./engine";
import { bindTriangle, createProgram } from "./gl";

const VERT = `attribute vec2 a;varying vec2 p;void main(){p=a;gl_Position=vec4(a,0.,1.);}`;

/* p runs -1..1 across the lens. The middle magnifies; towards the rim the
   sampling point swings outwards past the edge, which is what bends the image. */
const FRAG = `precision highp float;
varying vec2 p;
uniform sampler2D img;
uniform vec2 centre;   // lens centre, px in the frame
uniform float radius;  // lens radius, px
uniform vec2 frame;    // frame size, px
uniform vec2 cover;    // object-fit: cover scale
uniform float px;      // one device pixel in lens units

vec3 pick(float r, vec2 dir, float spread){
  float mid = r / 1.75;
  float rim = pow(smoothstep(.62, 1., r), 2.2);
  float s = mix(mid, 1.42 - .5 * r, rim) * (1. + spread * rim);
  vec2 at = centre + vec2(dir.x, -dir.y) * s * radius;
  vec2 uv = (at / frame - .5) * cover + .5;
  return texture2D(img, clamp(uv, .001, .999)).rgb;
}
void main(){
  float r = length(p);
  float mask = 1. - smoothstep(1. - 2.5 * px, 1., r);
  if (mask <= 0.) { gl_FragColor = vec4(0.); return; }
  vec2 dir = r > 0. ? p / r : vec2(0.);
  vec3 c = vec3(pick(r, dir, -.05).r, pick(r, dir, 0.).g, pick(r, dir, .05).b);

  vec2 light = normalize(vec2(-.6, .8));
  float facing = dot(dir, light);
  float edge = smoothstep(.86, .985, r);
  c *= 1. - .22 * smoothstep(.7, 1., r) * (1. - abs(facing));       // rim thickness
  c += edge * pow(max(facing, 0.), 2.5) * .95;                      // key light on the rim
  c += edge * pow(max(-facing, 0.), 4.) * .6;                       // light leaving opposite
  vec2 g = (p - light * .6) * mat2(.8, .6, -.6, .8);
  c += .38 * exp(-dot(g * vec2(3.2, 8.), g * vec2(3.2, 8.)));       // soft window glint
  c += .05;
  gl_FragColor = vec4(min(c, 1.) * mask, mask);
}`;

/** Round glass lens over the <img> inside `host`. */
export const mount: Mount = async (host, { still }) => {
  const img = host.querySelector("img");
  if (!img) return null;
  if (!img.complete || !img.naturalWidth) {
    await new Promise<void>((done, fail) => {
      img.addEventListener("load", () => done(), { once: true });
      img.addEventListener("error", () => fail(new Error("Lens image failed")), { once: true });
    });
  }

  const lens = document.createElement("div");
  lens.className = "glass-lens";
  lens.setAttribute("aria-hidden", "true");
  host.appendChild(lens);
  const canvas = addCanvas(lens);
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) {
    lens.remove();
    return null;
  }

  let prog: ReturnType<typeof createProgram>;
  try {
    prog = createProgram(gl, VERT, FRAG);
  } catch (error) {
    lens.remove();
    throw error;
  }
  const { program, u } = prog;
  gl.useProgram(program);
  bindTriangle(gl);
  const texture = gl.createTexture();
  const upload = () => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    for (const [k, v] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    ])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
  };
  upload();

  const dpr = pixelRatio();
  let w = 0;
  let h = 0;
  let size = 0;
  const pos = { x: 0, y: 0, tx: 0, ty: 0 };

  const draw = () => {
    lens.style.transform = `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`;
    gl.uniform2f(u.centre, pos.x, pos.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const rest = () => {
    pos.tx = w * Number(host.dataset.restX ?? 0.5);
    pos.ty = h * Number(host.dataset.restY ?? 0.45);
  };

  const layout = () => {
    w = host.clientWidth;
    h = host.clientHeight;
    size = Math.round(Math.max(132, Math.min(230, Math.min(w, h) * 0.46)));
    lens.style.width = lens.style.height = `${size}px`;
    canvas.width = canvas.height = Math.round(size * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const boxRatio = w / h;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    gl.uniform2f(u.frame, w, h);
    gl.uniform2f(u.cover, Math.min(1, boxRatio / imgRatio), Math.min(1, imgRatio / boxRatio));
    gl.uniform1f(u.radius, size / 2);
    gl.uniform1f(u.px, 2 / canvas.width);
    rest();
    pos.x = pos.tx;
    pos.y = pos.ty;
    draw();
  };
  layout();

  const loop = createLoop((dt) => {
    const k = 1 - Math.pow(0.0008, dt);
    pos.x += (pos.tx - pos.x) * k;
    pos.y += (pos.ty - pos.y) * k;
    draw();
    return Math.abs(pos.tx - pos.x) + Math.abs(pos.ty - pos.y) > 0.1;
  });

  const move = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    pos.tx = Math.max(0, Math.min(w, ((e.clientX - r.left) / r.width) * w));
    pos.ty = Math.max(0, Math.min(h, ((e.clientY - r.top) / r.height) * h));
    loop.wake();
  };
  const leave = () => {
    rest();
    loop.wake();
  };
  if (!still) {
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerdown", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
  }

  const resize = new ResizeObserver(() => {
    if (host.clientWidth && (host.clientWidth !== w || host.clientHeight !== h)) layout();
  });
  resize.observe(host);
  // next/image may swap in a larger file after a resize.
  const reload = () => {
    upload();
    draw();
  };
  img.addEventListener("load", reload);
  const lost = () => lens.remove();
  canvas.addEventListener("webglcontextlost", lost);

  return {
    start: loop.start,
    stop: loop.stop,
    destroy() {
      loop.stop();
      resize.disconnect();
      img.removeEventListener("load", reload);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
      canvas.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      lens.remove();
    },
  };
};
