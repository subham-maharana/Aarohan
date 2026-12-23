"use client";

import { useEffect, useRef } from "react";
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
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const el = containerRef.current;
    if (!el) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let rafId: number | null = null;
    let running = false;

    const applyTransforms = () => {
      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(${cur.x * -12}px, ${cur.y * -10}px, 0) scale(1.02)`;
      }
      if (cardRef.current) {
        cardRef.current.style.transform = `rotateX(${-cur.y * 0.75}deg) rotateY(${cur.x * 0.9}deg)`;
      }
    };

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      applyTransforms();

      if (Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
        rafId = null;
      }
    };

    const start = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      start();
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      start();
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex w-full items-center justify-center p-4 sm:p-8 lg:p-14 overflow-hidden bg-[#AAAAAC]"
      style={{ perspective: "1400px" }}
    >
      {/* Default Paper LiquidMetal shader with direct DOM ref parallax */}
      <div
        ref={bgLayerRef}
        className="pointer-events-none absolute -inset-[6%] will-change-transform"
        style={{ transform: "translate3d(0px, 0px, 0) scale(1.02)" }}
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
        ref={cardRef}
        className="relative z-10 w-full max-w-[1016px] p-2 sm:p-2.5 rounded-[16px] sm:rounded-[20px] border border-white/75 bg-white/30 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.22),inset_0_1px_1px_rgba(255,255,255,0.85),inset_0_-1px_1px_rgba(255,255,255,0.5)] will-change-transform"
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
