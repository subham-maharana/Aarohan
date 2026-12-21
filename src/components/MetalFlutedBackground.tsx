"use client";

import { useEffect, useRef, useState } from "react";
import { ShaderMount } from "@paper-design/shaders-react";

const fragmentShader = `#version 300 es
precision mediump float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;   // 0..1, origin bottom-left
uniform float u_hover;  // 0..1 smooth hover intensity
out vec4 fragColor;

// mediump-safe hash (avoids 43758.5453 overflow on mobile GPUs)
float hash(vec2 p){
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x),
             mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), f.x), f.y);
}

// Layer 1: obsidian (#0E0B0A) to dark silver (#8B8B91) & crisp speculars
float backdrop(vec2 p){
  float t = u_time * 0.5;
  p.x -= u_time * 0.024;
  p += 0.28 * (vec2(noise(p*3.0 + t), noise(p*3.0 - t + 7.3)) - 0.5);
  float d = p.y - (-0.06 + 0.49*(p.x + u_time*0.024));
  float band = exp(-d*d / 0.035) * (0.15 + 1.5*noise(p*4.0 + vec2(t, -t)));
  float c = p.y - (0.82 + 0.49*(p.x + u_time*0.024));
  band += 0.6 * exp(-c*c / 0.025) * noise(p*2.5 - t);
  return clamp(band, 0.0, 1.0);
}

void main(){
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = gl_FragCoord.xy / max(u_resolution.y, 1.0);
  vec2 m = u_mouse * vec2(aspect, 1.0);

  // Subtle & weighted pointer light-push + local rib lens boost
  vec2 toM = p - m;
  float dist2 = dot(toM, toM);
  float aura = u_hover * exp(-dist2 * 5.5);
  vec2 push = -toM * 0.14 * aura;

  // Layer 2: slanted ribs, about 60 degrees
  vec2 n = vec2(0.866, -0.5);
  float period = 0.09;
  float s = dot(p, n) / period - u_time * 0.23 - aura * 0.08;
  float f = fract(s);
  float c = f - 0.5;

  // Each rib bends what is behind it, most strongly near its edges
  float bend = (c * 2.0 + c*c*c * 10.0) * (1.0 + 0.15 * aura);

  // Dark silver palette: #0E0B0A darks, #8B8B91 dark silver base, #F5F5FA speculars
  vec3 colDark = vec3(0.055, 0.043, 0.039);
  vec3 colSilver = vec3(0.545, 0.545, 0.569);
  vec3 colHighlight = vec3(0.96, 0.96, 0.98);

  float edge = smoothstep(0.22, 0.5, abs(c));
  vec3 bandRGB;
  for (int i = 0; i < 3; i++) {
    float shift = float(i - 1) * (0.12 + 0.04 * aura) * edge;
    bandRGB[i] = backdrop(p + push + n * bend * period * (1.0 + shift));
  }

  vec3 col = mix(colSilver, colDark, bandRGB);

  // Rib lighting: crisp specular face, richer #0E0B0A shadow seam
  col = mix(col, colHighlight, (0.38 + 0.07 * aura) * smoothstep(0.5, 0.0, f));
  col = mix(col, colDark, 0.34 * smoothstep(0.80, 1.0, f));

  col += (hash(gl_FragCoord.xy) - 0.5) * 0.018;
  fragColor = vec4(col, 1.0);
}
`;

export function MetalFlutedBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState<[number, number]>([0.5, 0.5]);
  const [hover, setHover] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setStill(prefersReduced);
    if (prefersReduced) return;

    let targetMouse: [number, number] = [0.5, 0.5];
    let currentMouse: [number, number] = [0.5, 0.5];
    let targetHover = 0;
    let currentHover = 0;
    let frame = 0;

    const tick = () => {
      currentMouse = [
        currentMouse[0] + (targetMouse[0] - currentMouse[0]) * 0.08,
        currentMouse[1] + (targetMouse[1] - currentMouse[1]) * 0.08,
      ];
      currentHover += (targetHover - currentHover) * 0.08;

      setMouse(currentMouse);
      setHover(currentHover);

      const moving =
        Math.abs(currentMouse[0] - targetMouse[0]) > 0.001 ||
        Math.abs(currentMouse[1] - targetMouse[1]) > 0.001 ||
        Math.abs(currentHover - targetHover) > 0.002;

      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const startTick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const updateFromCoords = (clientX: number, clientY: number) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      if (!r.width || !r.height) return;

      const inside =
        clientX >= r.left &&
        clientX <= r.right &&
        clientY >= r.top &&
        clientY <= r.bottom;

      if (inside) {
        targetMouse = [
          (clientX - r.left) / r.width,
          1 - (clientY - r.top) / r.height,
        ];
        targetHover = 1;
      } else {
        targetHover = 0;
      }
      startTick();
    };

    const onPointerMove = (e: PointerEvent) =>
      updateFromCoords(e.clientX, e.clientY);
    const onPointerDown = (e: PointerEvent) =>
      updateFromCoords(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        updateFromCoords(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onLeave = () => {
      targetHover = 0;
      startTick();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onLeave, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onLeave);
      document.removeEventListener("mouseleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none select-none"
      style={{ position: "absolute", inset: 0 }}
    >
      <ShaderMount
        fragmentShader={fragmentShader}
        uniforms={{ u_mouse: mouse, u_hover: hover }}
        speed={still ? 0 : 1}
        minPixelRatio={1}
        maxPixelCount={1200000}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
}
