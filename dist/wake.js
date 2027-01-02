/* ==========================================================================
   CURSOR WAKE: a liquid trail that bends the product and lights it up
   ==========================================================================
   1. A small, invisible "field" remembers where the pointer moved and how fast.
   2. The product images are redrawn in one canvas behind the copy, in exactly
      the place GSAP and the CSS put them on every frame.
   3. The shader reads the field to bend, color-split and light each image.

   The real images stay in the page and keep their layout and animation. If
   WebGL is missing, slow or turned off, they simply show as before. */

import { WAKE } from "./wake-settings.js";

const IMAGES = ".pl-b1, .pl-01, .pl-b2, .pl-sm-1, .pl-b3, .pl-02, .pl-05, .pl-06, .pl-07, .pl-08";

const VERTEX = `#version 300 es
in vec2 corner;
uniform vec2 screen;    // canvas size in CSS pixels
uniform vec2 center;    // image center
uniform vec2 box;       // image size plus margin
uniform vec4 matrix;    // rotation and scale
uniform float full;     // 1 = cover the whole canvas
out vec2 local;         // position in the image, in its own pixels
out vec2 uv;            // position on the screen, 0 to 1
void main() {
  local = corner * box * 0.5;
  vec2 p = center + vec2(matrix.x * local.x + matrix.z * local.y, matrix.y * local.x + matrix.w * local.y);
  gl_Position = full > 0.5
    ? vec4(corner, 0.0, 1.0)
    : vec4(p.x / screen.x * 2.0 - 1.0, 1.0 - p.y / screen.y * 2.0, 0.0, 1.0);
  uv = gl_Position.xy * 0.5 + 0.5;
}`;

// One pass: move the old wake along with itself, soften it, fade it, add the new stroke
const FIELD = `#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D field;
uniform vec2 texel, from, to, velocity;
uniform float aspect, radius, keep, step_;
out vec4 color;
void main() {
  vec2 flow = texture(field, uv).xy;
  vec2 at = uv - flow * step_ * vec2(1.0 / aspect, 1.0) * 0.12;
  vec3 old = texture(field, at).xyz * 0.4
    + (texture(field, at + vec2(texel.x, 0.0)).xyz + texture(field, at - vec2(texel.x, 0.0)).xyz
    +  texture(field, at + vec2(0.0, texel.y)).xyz + texture(field, at - vec2(0.0, texel.y)).xyz) * 0.15;
  old *= keep;
  vec2 ratio = vec2(aspect, 1.0);
  vec2 p = (uv - from) * ratio, line = (to - from) * ratio;
  float along = clamp(dot(p, line) / max(dot(line, line), 1e-6), 0.0, 1.0);
  float distance_ = length(p - line * along);
  float stroke = exp(-distance_ * distance_ / (radius * radius));
  float speed = min(length(velocity), 1.0);
  color = vec4(mix(old.xy, velocity, stroke * speed * 0.55), max(old.z, stroke * min(speed * 2.4, 1.0)), 1.0);
}`;

const WAKE_AT = `
uniform sampler2D field;
uniform vec2 texel;
uniform float bend;
// How far to shift the picture here, in screen heights
vec2 wakeShift(vec2 uv) {
  float left = texture(field, uv - vec2(texel.x * 2.0, 0.0)).z, right = texture(field, uv + vec2(texel.x * 2.0, 0.0)).z;
  float down = texture(field, uv - vec2(0.0, texel.y * 2.0)).z, up = texture(field, uv + vec2(0.0, texel.y * 2.0)).z;
  return (texture(field, uv).xy * 0.055 + vec2(left - right, down - up) * 0.035) * bend;
}`;

const IMAGE = `#version 300 es
precision highp float;
in vec2 local, uv;
uniform sampler2D picture;
uniform vec2 drawn, screen;   // size the picture is drawn at, inside its box
uniform vec2 frame;           // the image box, which crops "cover" images
uniform vec4 matrix;
uniform float opacity, split, glow, blur;
uniform vec3 light;
${WAKE_AT}
out vec4 color;
vec4 pick(vec2 shift) {
  // Screen movement turned back into the image's own rotation and scale
  float det = matrix.x * matrix.w - matrix.y * matrix.z;
  vec2 s = vec2(matrix.w * shift.x - matrix.z * shift.y, matrix.x * shift.y - matrix.y * shift.x) / det;
  vec2 p = local - s;
  vec2 inside = smoothstep(frame * 0.5 + 0.5, frame * 0.5 - 0.5, abs(p));
  vec2 t = p / drawn + 0.5;
  vec2 valid = step(abs(t - 0.5), vec2(0.5));
  vec4 c = texture(picture, t);
  if (blur > 0.0) { // matches the CSS blur() on this image
    vec2 o = blur * 1.1 / drawn;
    float soft = log2(max(1.0, blur * 1.2 * float(textureSize(picture, 0).x) / drawn.x));
    c = textureLod(picture, t, soft) * 0.28
      + (textureLod(picture, t + vec2(o.x, 0.0), soft) + textureLod(picture, t - vec2(o.x, 0.0), soft)
      +  textureLod(picture, t + vec2(0.0, o.y), soft) + textureLod(picture, t - vec2(0.0, o.y), soft)) * 0.12
      + (textureLod(picture, t + o, soft) + textureLod(picture, t - o, soft)
      +  textureLod(picture, t + vec2(o.x, -o.y), soft) + textureLod(picture, t + vec2(-o.x, o.y), soft)) * 0.06;
  }
  return c * inside.x * inside.y * valid.x * valid.y;
}
void main() {
  vec2 shift = wakeShift(uv) * screen.y * vec2(1.0, -1.0);
  float energy = texture(field, uv).z;
  vec4 mid = pick(shift);
  color = mid;
  if (split > 0.0 && dot(shift, shift) > 0.05) {
    vec4 a = pick(shift * (1.0 + 0.45 * split)), b = pick(shift * (1.0 - 0.45 * split));
    // Only inside the product, so its outline stays clean on every background
    color.r = mix(mid.r, a.r / max(a.a, 0.001) * mid.a, a.a);
    color.b = mix(mid.b, b.b / max(b.a, 0.001) * mid.a, b.a);
  }
  // A soft sheen where the wake passes over the product
  float sheen = smoothstep(0.15, 1.0, energy) * 0.3 * min(glow, 1.5);
  color.rgb = mix(color.rgb, light * color.a, sheen);
  color *= opacity;
}`;

const GLOW = `#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D field;
uniform vec3 light, tint;
uniform float glow;
out vec4 color;
void main() {
  float energy = texture(field, uv).z;
  float outer = smoothstep(0.0, 0.55, energy), core = smoothstep(0.3, 1.0, energy);
  float alpha = clamp((outer * 0.42 + core * 0.45) * glow, 0.0, 1.0);
  color = vec4(mix(tint, light, core) * alpha, alpha);
}`;

const hex = (value) => [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);

function start() {
  const stage = document.querySelector(".flavor-stage");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!stage || calm) return;

  const canvas = document.createElement("canvas");
  canvas.className = "wake-canvas";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl || !(gl.getExtension("EXT_color_buffer_half_float") || gl.getExtension("EXT_color_buffer_float"))) return;
  stage.prepend(canvas);

  /* ---------- Shaders ---------- */
  function program(fragment) {
    const handle = gl.createProgram();
    [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]].forEach(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(handle, shader);
    });
    gl.bindAttribLocation(handle, 0, "corner");
    gl.linkProgram(handle);
    const at = {};
    for (let i = 0; i < gl.getProgramParameter(handle, gl.ACTIVE_UNIFORMS); i++) {
      const { name } = gl.getActiveUniform(handle, i);
      at[name] = gl.getUniformLocation(handle, name);
    }
    return { handle, at };
  }
  const fieldPass = program(FIELD);
  const imagePass = program(IMAGE);
  const glowPass = program(GLOW);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  /* ---------- The field: two small textures that take turns ---------- */
  const FIELD_HEIGHT = 128;
  let fieldWidth = 0;
  let fields = [];
  function makeFields(aspect) {
    fields.forEach(({ texture, buffer }) => { gl.deleteTexture(texture); gl.deleteFramebuffer(buffer); });
    fieldWidth = Math.max(32, Math.round(FIELD_HEIGHT * aspect));
    fields = [0, 1].map(() => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, fieldWidth, FIELD_HEIGHT, 0, gl.RGBA, gl.HALF_FLOAT, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const buffer = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return { texture, buffer };
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  /* ---------- The images ---------- */
  const textures = new Map(); // shared when two images use the same file
  const images = [...stage.querySelectorAll(IMAGES)].map((element, order) => ({ element, order, texture: null }));
  function load(item) {
    const { element } = item;
    const upload = () => {
      if (!element.naturalWidth) return;
      if (!textures.has(element.src)) {
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, element);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        textures.set(element.src, texture);
      }
      item.texture = textures.get(element.src);
      element.classList.add("wake-image"); // the canvas draws it from now on
    };
    if (element.complete) upload();
    else element.addEventListener("load", upload, { once: true });
  }
  images.forEach(load);

  function stop() {
    running = false;
    images.forEach(({ element }) => element.classList.remove("wake-image"));
    canvas.remove();
  }
  canvas.addEventListener("webglcontextlost", stop);

  // Where the page has this image right now: position, rotation, opacity, crop
  function read({ element }, origin) {
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    if (!width || !height) return null;
    const rect = element.getBoundingClientRect();
    if (rect.bottom < origin.top || rect.top > origin.bottom || rect.right < 0 || rect.left > origin.right) return null;
    const style = getComputedStyle(element);
    if (style.visibility === "hidden") return null;
    let opacity = +style.opacity;
    let crop = null;
    for (let parent = element.parentElement; parent && parent !== stage; parent = parent.parentElement) {
      const css = getComputedStyle(parent);
      opacity *= +css.opacity;
      // Only the scene itself crops; the wrappers inside it do not
      if (parent.parentElement === stage && css.overflowY !== "visible") crop = parent.getBoundingClientRect();
    }
    if (opacity < 0.004) return null;
    const m = new DOMMatrixReadOnly(style.transform === "none" ? "" : style.transform);
    // object-fit
    const ratio = element.naturalWidth / element.naturalHeight;
    let drawn = [width, height];
    if (style.objectFit === "cover" || style.objectFit === "contain") {
      const wide = ratio > width / height;
      drawn = (style.objectFit === "cover") === wide ? [height * ratio, height] : [width, width / ratio];
    }
    const blur = parseFloat((style.filter.match(/blur\(([\d.]+)px\)/) || [])[1]) || 0;
    return {
      opacity, crop, blur, drawn, frame: [width, height], z: parseInt(style.zIndex, 10) || 0,
      matrix: [m.a, m.b, m.c, m.d],
      center: [rect.left + rect.width / 2 - origin.left, rect.top + rect.height / 2 - origin.top],
    };
  }

  /* ---------- Pointer: mouse, or a finger while scrolling ---------- */
  const pointer = { x: 0, y: 0, active: false };
  const smooth = { x: 0, y: 0, vx: 0, vy: 0 };
  const moveTo = (x, y, fresh) => {
    pointer.x = x;
    pointer.y = y;
    if (fresh || !pointer.active) { smooth.x = x; smooth.y = y; smooth.vx = smooth.vy = 0; }
    pointer.active = true;
  };
  window.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") moveTo(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener("touchstart", (e) => moveTo(e.touches[0].clientX, e.touches[0].clientY, true), { passive: true });
  window.addEventListener("touchmove", (e) => moveTo(e.touches[0].clientX, e.touches[0].clientY), { passive: true });

  /* ---------- Draw ---------- */
  const light = hex(WAKE.light);
  const tint = hex(WAKE.tint);
  let quality = Math.min(window.devicePixelRatio || 1, 2);
  let running = true;
  let last = performance.now();
  let slow = 0;
  let size = "";

  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    const passed = now - last;
    last = now;
    const origin = canvas.getBoundingClientRect();
    const stageBox = stage.getBoundingClientRect();
    if (stageBox.bottom < 0 || !origin.width) return; // the page has scrolled past
    const width = origin.width;
    const height = origin.height;
    const aspect = width / height;
    const dt = Math.min(passed, 50) / 1000;

    // Slow device: draw fewer pixels first, then hand back to the plain images
    slow = passed > 26 && passed < 250 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 50) {
      if (quality <= 1) return stop();
      quality = Math.max(1, quality - 0.5);
      slow = 0;
    }

    const key = `${Math.round(width)}x${Math.round(height)}@${quality}`;
    if (key !== size) {
      size = key;
      canvas.width = Math.round(width * quality);
      canvas.height = Math.round(height * quality);
      makeFields(aspect);
    }

    // Follow the pointer with a little weight, so the trail curves smoothly
    const before = { x: smooth.x, y: smooth.y };
    const ease = 1 - Math.exp(-dt * 14);
    smooth.x += (pointer.x - smooth.x) * ease;
    smooth.y += (pointer.y - smooth.y) * ease;
    const limit = (v) => Math.max(-1, Math.min(1, v));
    smooth.vx = limit((smooth.x - before.x) / height / Math.max(dt, 0.004) * 0.8);
    smooth.vy = limit(-(smooth.y - before.y) / height / Math.max(dt, 0.004) * 0.8);
    const place = (p) => [(p.x - origin.left) / width, 1 - (p.y - origin.top) / height];

    // 1. The field
    const [source, target] = fields;
    gl.activeTexture(gl.TEXTURE0);
    gl.disable(gl.BLEND);
    gl.disable(gl.SCISSOR_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.buffer);
    gl.viewport(0, 0, fieldWidth, FIELD_HEIGHT);
    gl.useProgram(fieldPass.handle);
    gl.bindTexture(gl.TEXTURE_2D, source.texture);
    gl.uniform1f(fieldPass.at.full, 1);
    gl.uniform1i(fieldPass.at.field, 0);
    gl.uniform2f(fieldPass.at.texel, 1 / fieldWidth, 1 / FIELD_HEIGHT);
    gl.uniform2fv(fieldPass.at.from, place(before));
    gl.uniform2fv(fieldPass.at.to, place(smooth));
    gl.uniform2f(fieldPass.at.velocity, pointer.active ? smooth.vx : 0, pointer.active ? smooth.vy : 0);
    gl.uniform1f(fieldPass.at.aspect, aspect);
    gl.uniform1f(fieldPass.at.radius, WAKE.size);
    gl.uniform1f(fieldPass.at.keep, Math.exp(-dt * 2.2 / WAKE.fade));
    gl.uniform1f(fieldPass.at.step_, dt);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    fields = [target, source];

    // 2. The light behind the product
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.bindTexture(gl.TEXTURE_2D, target.texture);
    gl.useProgram(glowPass.handle);
    gl.uniform1f(glowPass.at.full, 1);
    gl.uniform1i(glowPass.at.field, 0);
    gl.uniform3fv(glowPass.at.light, light);
    gl.uniform3fv(glowPass.at.tint, tint);
    gl.uniform1f(glowPass.at.glow, WAKE.glow);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // 3. The product images, in the same order as the page
    const visible = images
      .filter((item) => item.texture)
      .map((item) => ({ item, now: read(item, origin) }))
      .filter((entry) => entry.now)
      .sort((a, b) => a.now.z - b.now.z || a.item.order - b.item.order);
    if (!visible.length) return;
    gl.useProgram(imagePass.handle);
    gl.uniform1f(imagePass.at.full, 0);
    gl.uniform1i(imagePass.at.field, 0);
    gl.uniform1i(imagePass.at.picture, 1);
    gl.uniform2f(imagePass.at.texel, 1 / fieldWidth, 1 / FIELD_HEIGHT);
    gl.uniform2f(imagePass.at.screen, width, height);
    gl.uniform1f(imagePass.at.bend, WAKE.bend);
    gl.uniform1f(imagePass.at.split, WAKE.split);
    gl.uniform1f(imagePass.at.glow, WAKE.glow);
    gl.uniform3fv(imagePass.at.light, light);
    gl.activeTexture(gl.TEXTURE1);
    visible.forEach(({ item, now: state }) => {
      const [a, b, c, d] = state.matrix;
      const scale = Math.sqrt(Math.abs(a * d - b * c)) || 1;
      const margin = (height * 0.35 * WAKE.bend) / scale; // room for bent edges
      if (state.crop) {
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(
          Math.round((state.crop.left - origin.left) * quality),
          Math.round((height - (state.crop.bottom - origin.top)) * quality),
          Math.max(0, Math.round(state.crop.width * quality)),
          Math.max(0, Math.round(state.crop.height * quality))
        );
      } else gl.disable(gl.SCISSOR_TEST);
      gl.bindTexture(gl.TEXTURE_2D, item.texture);
      gl.uniform2fv(imagePass.at.center, state.center);
      gl.uniform2f(imagePass.at.box, state.frame[0] + margin, state.frame[1] + margin);
      gl.uniform2fv(imagePass.at.frame, state.frame);
      gl.uniform2fv(imagePass.at.drawn, state.drawn);
      gl.uniform4f(imagePass.at.matrix, a, b, c, d);
      gl.uniform1f(imagePass.at.opacity, state.opacity);
      gl.uniform1f(imagePass.at.blur, state.blur);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
  }
  requestAnimationFrame(frame);
}

try {
  start();
} catch (error) {
  console.warn("Cursor wake:", error);
  document.querySelectorAll(".wake-image").forEach((image) => image.classList.remove("wake-image"));
  document.querySelectorAll(".wake-canvas").forEach((canvas) => canvas.remove());
}
