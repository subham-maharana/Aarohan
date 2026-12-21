"use client";

import { useEffect, useRef, useState } from "react";
import { LiquidMetal } from "@paper-design/shaders-react";

interface LiquidMetalBgProps {
  variant?: "light" | "dark" | "border";
  className?: string;
  speed?: number;
  repetition?: number;
  angle?: number;
  distortion?: number;
  contour?: number;
  scale?: number;
}

export function LiquidMetalBg({
  variant = "light",
  className = "",
  speed,
  repetition,
  angle,
  distortion,
  contour,
  scale,
}: LiquidMetalBgProps) {
  const isDark = variant === "dark";
  const isBorder = variant === "border";
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallbackGradient = isDark
    ? "linear-gradient(115deg, #0E0B0A 0%, #3A3837 45%, #0E0B0A 100%)"
    : "linear-gradient(115deg, #9A9A9F 0%, #FFFFFF 45%, #6E6E73 100%)";

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
      style={{ backgroundImage: fallbackGradient }}
    >
      {inView && (
        <LiquidMetal
          style={{ width: "100%", height: "100%", display: "block" }}
          minPixelRatio={1}
          maxPixelCount={1000000}
          colorBack={isDark ? "#0E0B0A" : "#B4B4B8"}
          colorTint={isDark ? "#7F7F82" : "#FFFFFF"}
          speed={speed ?? (isBorder ? 0.85 : 0.45)}
          scale={scale ?? (isBorder ? 2.2 : 1.0)}
          repetition={repetition ?? (isBorder ? 2.4 : 1.8)}
          contour={contour ?? 0}
          distortion={distortion ?? (isBorder ? 0.04 : 0.015)}
          softness={isDark ? 0.16 : 0.04}
          angle={angle ?? 66}
          shiftRed={isDark ? 0.08 : 0.12}
          shiftBlue={isDark ? 0.08 : 0.12}
          shape="none"
          fit="cover"
        />
      )}
    </div>
  );
}
