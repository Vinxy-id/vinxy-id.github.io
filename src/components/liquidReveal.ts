/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Draws two pictures of the same square frame, with the second one showing
 * through a liquid blob that follows the pointer and shrinks away behind it.
 * All positions are fractions of the frame, with y pointing down.
 */

const MAX_BLOBS = 24;
const HEAD_RADIUS = 0.09;
const TRAIL_LIFE = 1300;
const TRAIL_GAP = 0.03;
const FILL_MS = 750;
const FULL_RADIUS = 1.6;
const MAX_CANVAS = 800;

const VERTEX = `#version 300 es
in vec2 corner;
out vec2 uv;
void main() {
  uv = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D base;
uniform sampler2D alternate;
uniform vec3 blobs[${MAX_BLOBS}];
uniform int count;
uniform float time;

const float BLEND = 0.02;

void main() {
  // Slow ripples bend the space, so the edge never looks like plain circles
  vec2 p = uv;
  p += 0.014 * vec2(sin(uv.y * 23.0 + time * 1.7), cos(uv.x * 21.0 - time * 1.4));
  p += 0.007 * vec2(sin(uv.y * 47.0 - time * 2.3), cos(uv.x * 43.0 + time * 2.0));

  // Smooth union: blobs that come close melt together
  float sum = 0.0;
  for (int i = 0; i < count; i++) {
    sum += exp(min((blobs[i].z - distance(p, blobs[i].xy)) / BLEND, 80.0));
  }
  float field = BLEND * log(max(sum, 1e-30));
  float edge = max(fwidth(field), 1e-4);
  float mask = smoothstep(-edge, edge, field);

  color = mix(texture(base, uv, -0.5), texture(alternate, uv, -0.5), mask);
}`;

interface Point {
  x: number;
  y: number;
}

export interface LiquidReveal {
  /** Pointer is over the picture at this point */
  move(point: Point): void;
  /** Pointer left; what is still visible shrinks away */
  leave(): void;
  /** Flood the whole frame with the second picture, or drain it again */
  fill(on: boolean, from: Point): void;
  destroy(): void;
}

/** What the page should show: one of the still pictures, or the moving canvas */
export type LiquidState = 'base' | 'moving' | 'alternate';

export function createLiquidReveal(
  canvas: HTMLCanvasElement,
  base: HTMLImageElement,
  alternate: HTMLImageElement,
  onState: (state: LiquidState) => void,
  onLost: () => void
): LiquidReveal | null {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  [base, alternate].forEach((image, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  });
  gl.uniform1i(gl.getUniformLocation(program, 'base'), 0);
  gl.uniform1i(gl.getUniformLocation(program, 'alternate'), 1);
  const blobsAt = gl.getUniformLocation(program, 'blobs');
  const countAt = gl.getUniformLocation(program, 'count');
  const timeAt = gl.getUniformLocation(program, 'time');

  const data = new Float32Array(MAX_BLOBS * 3);
  const head = { x: 0.5, y: 0.3, radius: 0 };
  let target: Point = { x: 0.5, y: 0.3 };
  let hovering = false;
  let trail: (Point & { radius: number; born: number })[] = [];
  let flood = { on: false, x: 0.5, y: 0.3, level: 0 };
  let frame = 0;
  let last = 0;

  const draw = (now: number) => {
    const dt = Math.min(Math.max(now - last, 0), 50);
    last = now;

    // The head glides after the pointer, which gives the liquid its weight
    const glide = 1 - Math.exp(-dt / 70);
    head.x += (target.x - head.x) * glide;
    head.y += (target.y - head.y) * glide;
    head.radius += ((hovering ? HEAD_RADIUS : 0) - head.radius) * (1 - Math.exp(-dt / (hovering ? 130 : 260)));

    const previous = trail[trail.length - 1];
    if (hovering && (!previous || Math.hypot(head.x - previous.x, head.y - previous.y) > TRAIL_GAP)) {
      trail.push({ x: head.x, y: head.y, radius: head.radius * 0.92, born: now });
    }
    trail = trail.filter((blob) => now - blob.born < TRAIL_LIFE).slice(-(MAX_BLOBS - 2));

    const step = dt / FILL_MS;
    flood.level = Math.min(1, Math.max(0, flood.level + (flood.on ? step : -step)));

    let count = 0;
    const add = (x: number, y: number, radius: number) => {
      data.set([x, y, radius], count * 3);
      count++;
    };
    for (const blob of trail) {
      const age = (now - blob.born) / TRAIL_LIFE;
      // Goes slightly below zero, so a blob is fully gone before it is removed
      add(blob.x, blob.y, (blob.radius + 0.07) * (1 - age * age) - 0.07);
    }
    if (head.radius > 0.002) add(head.x, head.y, head.radius * 1.35 - HEAD_RADIUS * 0.35);
    if (flood.level > 0) add(flood.x, flood.y, flood.level ** 2 * FULL_RADIUS - 0.05);

    const size = Math.min(MAX_CANVAS, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
    if (canvas.width !== size) {
      canvas.width = canvas.height = size;
      gl.viewport(0, 0, size, size);
    }
    gl.uniform3fv(blobsAt, data);
    gl.uniform1i(countAt, count);
    gl.uniform1f(timeAt, (now / 1000) % 1000);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // Nothing left to animate: hand over to the still picture and stop working
    const full = flood.on && flood.level === 1;
    if (full || (count === 0 && !hovering && !flood.on)) {
      frame = 0;
      trail = [];
      onState(full ? 'alternate' : 'base');
      return;
    }
    onState('moving');
    frame = requestAnimationFrame(draw);
  };

  const start = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  };

  const handleLost = () => {
    cancelAnimationFrame(frame);
    onLost();
  };
  canvas.addEventListener('webglcontextlost', handleLost);

  return {
    move(point) {
      target = point;
      if (!hovering && head.radius < 0.01) Object.assign(head, point);
      hovering = true;
      if (!(flood.on && flood.level === 1)) start();
    },
    leave() {
      hovering = false;
    },
    fill(on, from) {
      // Halfway through, only the direction changes, so the blob does not jump
      const moving = flood.level > 0 && flood.level < 1;
      flood = { ...(moving ? flood : { ...from, level: flood.level }), on };
      start();
    },
    destroy() {
      cancelAnimationFrame(frame);
      canvas.removeEventListener('webglcontextlost', handleLost);
    },
  };
}
