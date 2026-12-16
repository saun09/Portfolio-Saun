/**
 * Interactive fluid background (WebGL2), written for this site.
 *
 * A small "stable fluids" simulation (Jos Stam's method): the pointer injects
 * velocity and orange/lime dye; each frame the fluid is advected, made
 * divergence-free with a few Jacobi pressure iterations, and drawn as a soft,
 * premultiplied-alpha layer behind the page.
 *
 * Loaded lazily by BaseLayout on the first pointer/touch movement, and never
 * when the visitor prefers reduced motion or has data saver on.
 */

// ---- Tuning ---------------------------------------------------------------
const SIM_RES = 128; // velocity/pressure grid (short side)
const DYE_RES = 512; // dye texture (short side); halved on small screens
const PRESSURE_ITERATIONS = 16;
const VELOCITY_DISSIPATION = 0.6;
const DYE_DISSIPATION = 1.1;
const CURL = 22; // swirliness
const SPLAT_RADIUS = 0.22; // percent of screen
const SPLAT_FORCE = 5200;
const INTENSITY = 0.9; // overall brightness of the dye (the luminance cap below still applies)
// Max relative luminance of the final backdrop (page bg #151312 is ~0.007).
// At 0.032, muted text (#a39d96, L≈0.343) keeps (0.343+0.05)/(0.032+0.05) ≈ 4.8:1.
const MAX_LUMINANCE = 0.032;
const IDLE_STOP_MS = 7000; // stop rendering after this long without input
const CANVAS_SCALE = 0.75; // render at 75% of CSS pixels (fluid is soft anyway)

// Dye colours: a slow cycle through electric blue → violet → magenta.
// These hues complement the page's orange and lime, and (unlike orange/lime)
// stay vivid at the low brightness needed to keep text readable. Neighbouring
// hues also mix cleanly where swirls overlap, instead of turning muddy.
const HUE_FROM = 225; // electric blue
const HUE_TO = 320; // magenta
const HUE_SPEED = 0.00045; // per ms
const DYE_AMOUNT = 0.22;

// ---- Shaders ---------------------------------------------------------------
const VS = `#version 300 es
precision highp float;
in vec2 aPosition;
out vec2 vUv, vL, vR, vT, vB;
uniform vec2 texelSize;
void main () {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FS_HEAD = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv, vL, vR, vT, vB;
out vec4 o;
`;

const FS = {
  clear: `${FS_HEAD}
uniform sampler2D uTexture; uniform float value;
void main () { o = value * texture(uTexture, vUv); }`,

  splat: `${FS_HEAD}
uniform sampler2D uTarget; uniform float aspectRatio; uniform vec3 color; uniform vec2 point; uniform float radius;
void main () {
  vec2 p = vUv - point; p.x *= aspectRatio;
  vec3 s = exp(-dot(p, p) / radius) * color;
  o = vec4(texture(uTarget, vUv).xyz + s, 1.0);
}`,

  advection: `${FS_HEAD}
uniform sampler2D uVelocity; uniform sampler2D uSource; uniform vec2 texelSize; uniform float dt; uniform float dissipation;
void main () {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
  o = texture(uSource, coord) / (1.0 + dissipation * dt);
}`,

  divergence: `${FS_HEAD}
uniform sampler2D uVelocity;
void main () {
  float L = texture(uVelocity, vL).x; float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y; float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x; if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y; if (vB.y < 0.0) B = -C.y;
  o = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,

  curl: `${FS_HEAD}
uniform sampler2D uVelocity;
void main () {
  float L = texture(uVelocity, vL).y; float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x; float B = texture(uVelocity, vB).x;
  o = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`,

  vorticity: `${FS_HEAD}
uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;
void main () {
  float L = texture(uCurl, vL).x; float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x; float B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C; force.y *= -1.0;
  vec2 v = texture(uVelocity, vUv).xy + force * dt;
  o = vec4(clamp(v, -1000.0, 1000.0), 0.0, 1.0);
}`,

  pressure: `${FS_HEAD}
uniform sampler2D uPressure; uniform sampler2D uDivergence;
void main () {
  float L = texture(uPressure, vL).x; float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x; float B = texture(uPressure, vB).x;
  float div = texture(uDivergence, vUv).x;
  o = vec4((L + R + B + T - div) * 0.25, 0.0, 0.0, 1.0);
}`,

  gradient: `${FS_HEAD}
uniform sampler2D uPressure; uniform sampler2D uVelocity;
void main () {
  float L = texture(uPressure, vL).x; float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x; float B = texture(uPressure, vB).x;
  vec2 v = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
  o = vec4(v, 0.0, 1.0);
}`,

  display: `${FS_HEAD}
uniform sampler2D uTexture; uniform float intensity; uniform float maxLuminance; uniform vec3 bg;
vec3 toLinear (vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
float luminance (vec3 c) { return dot(toLinear(clamp(c, 0.0, 1.0)), vec3(0.2126, 0.7152, 0.0722)); }
void main () {
  vec3 glow = min(texture(uTexture, vUv).rgb, vec3(1.0)) * intensity;
  // Keep colours clean: strip most of the grey component that builds up
  // where swirls overlap, so mixes stay vivid instead of greying out.
  glow = max(glow - 0.6 * min(glow.r, min(glow.g, glow.b)), 0.0);
  // Readability guard: we draw the final pixel (page background + glow) and
  // cap its relative luminance, so text on top keeps WCAG AA contrast
  // (muted grey text stays at >= 4.5:1). Bisection finds the largest scale k.
  float k = 1.0;
  if (luminance(bg + glow) > maxLuminance) {
    float lo = 0.0, hi = 1.0;
    for (int i = 0; i < 10; i++) {
      float mid = 0.5 * (lo + hi);
      if (luminance(bg + glow * mid) > maxLuminance) hi = mid; else lo = mid;
    }
    k = lo;
  }
  o = vec4(bg + glow * k, 1.0); // opaque: the canvas is the page background
}`,
};

// ---- Types -----------------------------------------------------------------
interface Program { prog: WebGLProgram; u: Record<string, WebGLUniformLocation> }
interface FBO { tex: WebGLTexture; fbo: WebGLFramebuffer; w: number; h: number; attach(id: number): number }
interface DoubleFBO { w: number; h: number; read: FBO; write: FBO; swap(): void }

export interface FluidHandle { stop(): void; pointer(e: PointerEvent | Touch): void }

export function startFluid(canvas: HTMLCanvasElement): FluidHandle | null {
  const gl = canvas.getContext('webgl2', {
    alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false,
    preserveDrawingBuffer: false, powerPreference: 'low-power',
  });
  if (!gl) return null;
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;

  // ---- Program helpers
  function shader(type: number, src: string) {
    const s = gl!.createShader(type)!;
    gl!.shaderSource(s, src);
    gl!.compileShader(s);
    if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS)) throw new Error(gl!.getShaderInfoLog(s) ?? 'shader');
    return s;
  }
  const vs = shader(gl.VERTEX_SHADER, VS);
  function program(fsSrc: string): Program {
    const prog = gl!.createProgram()!;
    gl!.attachShader(prog, vs);
    gl!.attachShader(prog, shader(gl!.FRAGMENT_SHADER, fsSrc));
    gl!.bindAttribLocation(prog, 0, 'aPosition');
    gl!.linkProgram(prog);
    if (!gl!.getProgramParameter(prog, gl!.LINK_STATUS)) throw new Error(gl!.getProgramInfoLog(prog) ?? 'link');
    const u: Record<string, WebGLUniformLocation> = {};
    const n = gl!.getProgramParameter(prog, gl!.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) {
      const name = gl!.getActiveUniform(prog, i)!.name;
      u[name] = gl!.getUniformLocation(prog, name)!;
    }
    return { prog, u };
  }

  let P: Record<keyof typeof FS, Program>;
  try {
    P = Object.fromEntries(Object.entries(FS).map(([k, src]) => [k, program(src)])) as typeof P;
  } catch {
    return null; // shader compile failed: silently skip the effect
  }

  // ---- Full-screen quad
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(0);

  function blit(target: FBO | null) {
    if (target) {
      gl!.viewport(0, 0, target.w, target.h);
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, target.fbo);
    } else {
      gl!.viewport(0, 0, gl!.drawingBufferWidth, gl!.drawingBufferHeight);
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
    }
    gl!.drawElements(gl!.TRIANGLES, 6, gl!.UNSIGNED_SHORT, 0);
  }

  // ---- Framebuffers
  function fbo(w: number, h: number, internal: number, format: number): FBO {
    gl!.activeTexture(gl!.TEXTURE0);
    const tex = gl!.createTexture()!;
    gl!.bindTexture(gl!.TEXTURE_2D, tex);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, internal, w, h, 0, format, gl!.HALF_FLOAT, null);
    const fb = gl!.createFramebuffer()!;
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, fb);
    gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, tex, 0);
    gl!.viewport(0, 0, w, h);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    return {
      tex, fbo: fb, w, h,
      attach(id) { gl!.activeTexture(gl!.TEXTURE0 + id); gl!.bindTexture(gl!.TEXTURE_2D, tex); return id; },
    };
  }
  function doubleFbo(w: number, h: number, internal: number, format: number): DoubleFBO {
    let a = fbo(w, h, internal, format);
    let b = fbo(w, h, internal, format);
    return {
      w, h,
      get read() { return a; },
      get write() { return b; },
      swap() { [a, b] = [b, a]; },
    };
  }
  function res(r: number) {
    const W = gl!.drawingBufferWidth, H = gl!.drawingBufferHeight;
    const aspect = W > H ? W / H : H / W;
    const min = Math.round(r), max = Math.round(r * aspect);
    return W > H ? { w: max, h: min } : { w: min, h: max };
  }

  let velocity: DoubleFBO, dye: DoubleFBO, pressure: DoubleFBO, divergence: FBO, curl: FBO;
  function initFramebuffers() {
    const s = res(SIM_RES);
    const d = res(window.innerWidth < 768 ? DYE_RES / 2 : DYE_RES);
    velocity = doubleFbo(s.w, s.h, gl!.RG16F, gl!.RG);
    dye = doubleFbo(d.w, d.h, gl!.RGBA16F, gl!.RGBA);
    pressure = doubleFbo(s.w, s.h, gl!.R16F, gl!.RED);
    divergence = fbo(s.w, s.h, gl!.R16F, gl!.RED);
    curl = fbo(s.w, s.h, gl!.R16F, gl!.RED);
  }

  function resize() {
    const w = Math.max(1, Math.round(window.innerWidth * CANVAS_SCALE));
    const h = Math.max(1, Math.round(window.innerHeight * CANVAS_SCALE));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      initFramebuffers();
    }
  }
  resize();

  // ---- Simulation step
  function step(dt: number) {
    gl!.disable(gl!.BLEND);
    const tx = 1 / velocity.w, ty = 1 / velocity.h;

    gl!.useProgram(P.curl.prog);
    gl!.uniform2f(P.curl.u.texelSize, tx, ty);
    gl!.uniform1i(P.curl.u.uVelocity, velocity.read.attach(0));
    blit(curl);

    gl!.useProgram(P.vorticity.prog);
    gl!.uniform2f(P.vorticity.u.texelSize, tx, ty);
    gl!.uniform1i(P.vorticity.u.uVelocity, velocity.read.attach(0));
    gl!.uniform1i(P.vorticity.u.uCurl, curl.attach(1));
    gl!.uniform1f(P.vorticity.u.curl, CURL);
    gl!.uniform1f(P.vorticity.u.dt, dt);
    blit(velocity.write); velocity.swap();

    gl!.useProgram(P.divergence.prog);
    gl!.uniform2f(P.divergence.u.texelSize, tx, ty);
    gl!.uniform1i(P.divergence.u.uVelocity, velocity.read.attach(0));
    blit(divergence);

    gl!.useProgram(P.clear.prog);
    gl!.uniform1i(P.clear.u.uTexture, pressure.read.attach(0));
    gl!.uniform1f(P.clear.u.value, 0.8);
    blit(pressure.write); pressure.swap();

    gl!.useProgram(P.pressure.prog);
    gl!.uniform2f(P.pressure.u.texelSize, tx, ty);
    gl!.uniform1i(P.pressure.u.uDivergence, divergence.attach(0));
    for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
      gl!.uniform1i(P.pressure.u.uPressure, pressure.read.attach(1));
      blit(pressure.write); pressure.swap();
    }

    gl!.useProgram(P.gradient.prog);
    gl!.uniform2f(P.gradient.u.texelSize, tx, ty);
    gl!.uniform1i(P.gradient.u.uPressure, pressure.read.attach(0));
    gl!.uniform1i(P.gradient.u.uVelocity, velocity.read.attach(1));
    blit(velocity.write); velocity.swap();

    gl!.useProgram(P.advection.prog);
    gl!.uniform2f(P.advection.u.texelSize, tx, ty);
    gl!.uniform1f(P.advection.u.dt, dt);
    const v = velocity.read.attach(0);
    gl!.uniform1i(P.advection.u.uVelocity, v);
    gl!.uniform1i(P.advection.u.uSource, v);
    gl!.uniform1f(P.advection.u.dissipation, VELOCITY_DISSIPATION);
    blit(velocity.write); velocity.swap();

    gl!.uniform1i(P.advection.u.uVelocity, velocity.read.attach(0));
    gl!.uniform1i(P.advection.u.uSource, dye.read.attach(1));
    gl!.uniform1f(P.advection.u.dissipation, DYE_DISSIPATION);
    blit(dye.write); dye.swap();
  }

  function render() {
    gl!.useProgram(P.display.prog);
    gl!.uniform1i(P.display.u.uTexture, dye.read.attach(0));
    gl!.uniform1f(P.display.u.intensity, INTENSITY);
    gl!.uniform1f(P.display.u.maxLuminance, MAX_LUMINANCE);
    gl!.uniform3f(P.display.u.bg, 0x15 / 255, 0x13 / 255, 0x12 / 255); // --color-bg #151312
    blit(null);
  }

  function splat(x: number, y: number, dx: number, dy: number, color: [number, number, number]) {
    const aspect = canvas.width / canvas.height;
    let radius = SPLAT_RADIUS / 100;
    if (aspect > 1) radius *= aspect;
    gl!.useProgram(P.splat.prog);
    gl!.uniform1f(P.splat.u.aspectRatio, aspect);
    gl!.uniform2f(P.splat.u.point, x, y);
    gl!.uniform1f(P.splat.u.radius, radius);
    gl!.uniform1i(P.splat.u.uTarget, velocity.read.attach(0));
    gl!.uniform3f(P.splat.u.color, dx, dy, 0);
    blit(velocity.write); velocity.swap();
    gl!.uniform1i(P.splat.u.uTarget, dye.read.attach(0));
    gl!.uniform3f(P.splat.u.color, ...color);
    blit(dye.write); dye.swap();
  }

  // ---- Input
  const ptr = { x: 0, y: 0, dx: 0, dy: 0, moved: false, init: false };
  function pointer(e: PointerEvent | Touch) {
    const x = e.clientX / window.innerWidth;
    const y = 1 - e.clientY / window.innerHeight;
    if (ptr.init) {
      const aspect = canvas.width / canvas.height;
      let dx = x - ptr.x, dy = y - ptr.y;
      if (aspect < 1) dx *= aspect;
      if (aspect > 1) dy /= aspect;
      ptr.dx += dx; ptr.dy += dy;
      ptr.moved = true;
    }
    ptr.x = x; ptr.y = y; ptr.init = true;
    lastInput = performance.now();
    wake();
  }
  const onPointer = (e: PointerEvent) => pointer(e);
  const onTouch = (e: TouchEvent) => { if (e.touches[0]) pointer(e.touches[0]); };
  const onTouchStart = (e: TouchEvent) => { ptr.init = false; onTouch(e); };

  function hsv(h: number, s: number, v: number): [number, number, number] {
    const f = (n: number) => {
      const k = (n + h / 60) % 6;
      return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
    };
    return [f(5), f(3), f(1)];
  }
  function dyeColor(t: number): [number, number, number] {
    const k = (Math.sin(t * HUE_SPEED) + 1) / 2;
    const [r, g, b] = hsv(HUE_FROM + (HUE_TO - HUE_FROM) * k, 0.9, 1);
    return [r * DYE_AMOUNT, g * DYE_AMOUNT, b * DYE_AMOUNT];
  }

  // ---- Loop
  let raf = 0;
  let running = false;
  let last = performance.now();
  let lastInput = performance.now();

  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    if (ptr.moved) {
      splat(ptr.x, ptr.y, ptr.dx * SPLAT_FORCE, ptr.dy * SPLAT_FORCE, dyeColor(now));
      ptr.dx = ptr.dy = 0;
      ptr.moved = false;
    }
    step(dt);
    render();
    if (now - lastInput > IDLE_STOP_MS) { running = false; return; } // faded out: rest
    raf = requestAnimationFrame(frame);
  }
  function wake() {
    if (running || document.hidden) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function sleep() { cancelAnimationFrame(raf); running = false; }

  let resizeTimer = 0;
  const onResize = () => { clearTimeout(resizeTimer); resizeTimer = window.setTimeout(resize, 150); };
  const onVisibility = () => (document.hidden ? sleep() : wake());

  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouch, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  return {
    pointer,
    stop() {
      sleep();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
