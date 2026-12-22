"use client";

import { useEffect, useRef, useState } from "react";
import { LiquidMetalBg } from "./LiquidMetalBg";

interface InteractiveShowcaseProps {
  imageSrc: string;
  imageAlt: string;
}

export function InteractiveShowcase({
  imageSrc,
  imageAlt,
}: InteractiveShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const [motion, setMotion] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let running = false;

    const tick = () => {
      const target = targetRef.current;
      const cur = currentRef.current;
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      setMotion({ x: cur.x, y: cur.y });

      if (Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.002) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const start = () => {
      if (!running) {
        running = true;
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const el = containerRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      targetRef.current = {
        x: Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)),
        y: Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)),
      };
      start();
    };

    const onLeave = () => {
      targetRef.current = { x: 0, y: 0 };
      start();
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex w-full items-center justify-center p-4 sm:p-8 lg:p-14 overflow-hidden bg-[#AAAAAC]"
      style={{ perspective: "1400px" }}
    >
      {/* Default Paper LiquidMetal shader with subtle parallax overscan */}
      <div
        className="pointer-events-none absolute -inset-[6%] will-change-transform"
        style={{
          transform: `translate3d(${motion.x * -12}px, ${motion.y * -10}px, 0) scale(1.02)`,
        }}
      >
        <LiquidMetalBg
          variant="light"
          speed={0.8}
          scale={1.0}
          repetition={2}
          contour={0.4}
          distortion={0.07}
          softness={0.08}
          angle={70}
          className="size-full"
        />
      </div>

      <div
        className="relative z-10 w-full max-w-[1016px] p-2 sm:p-2.5 rounded-[16px] sm:rounded-[20px] border border-white/75 bg-white/30 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.22),inset_0_1px_1px_rgba(255,255,255,0.85),inset_0_-1px_1px_rgba(255,255,255,0.5)] will-change-transform"
        style={{
          transform: `rotateX(${-motion.y * 0.75}deg) rotateY(${motion.x * 0.9}deg)`,
        }}
      >
        <div
          className="aspect-[1901/1398] w-full rounded-[10px] sm:rounded-[14px] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)] isolate"
          style={{ backgroundColor: "#FFFFFF" }}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            width={1901}
            height={1398}
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover object-top select-none bg-white"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
