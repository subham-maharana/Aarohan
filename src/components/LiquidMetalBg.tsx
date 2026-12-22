"use client";

import { useEffect, useRef, useState } from "react";
import { LiquidMetal } from "@paper-design/shaders-react";

interface LiquidMetalBgProps {
  variant?: "light" | "dark" | "border" | "diamond";
  className?: string;
  speed?: number;
  repetition?: number;
  angle?: number;
  distortion?: number;
  contour?: number;
  scale?: number;
  softness?: number;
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
  softness,
}: LiquidMetalBgProps) {
  const isDark = variant === "dark";
  const isBorder = variant === "border";
  const isDiamond = variant === "diamond";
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
    : isDiamond
      ? "linear-gradient(135deg, #7A7A80 0%, #FFFFFF 50%, #3A3A3D 100%)"
      : "linear-gradient(115deg, #9A9A9F 0%, #FFFFFF 45%, #6E6E73 100%)";

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
      style={isDiamond ? undefined : { backgroundImage: fallbackGradient }}
    >
      {inView ? (
        <LiquidMetal
          style={{ width: "100%", height: "100%", display: "block" }}
          minPixelRatio={1}
          maxPixelCount={isDiamond ? 100000 : 1000000}
          colorBack={isDark ? "#0E0B0A" : isDiamond ? "#00000000" : "#AAAAAC"}
          colorTint={isDark ? "#7F7F82" : "#FFFFFF"}
          speed={speed ?? (isDiamond ? 0.9 : isBorder ? 0.85 : 0.7)}
          scale={scale ?? (isDiamond ? 0.85 : isBorder ? 2.0 : 1.0)}
          repetition={repetition ?? (isDiamond ? 2 : isBorder ? 2.4 : 2)}
          contour={contour ?? (isDiamond ? 0.4 : 0.4)}
          distortion={distortion ?? (isDiamond ? 0.07 : isBorder ? 0.06 : 0.07)}
          softness={softness ?? (isDark ? 0.2 : isDiamond ? 0.1 : 0.05)}
          angle={angle ?? 70}
          shiftRed={isDark ? 0.15 : 0.3}
          shiftBlue={isDark ? 0.15 : 0.3}
          shape={isDiamond ? "diamond" : "none"}
          fit={isDiamond ? "contain" : "cover"}
        />
      ) : isDiamond ? (
        <span
          className="block size-full rotate-45 rounded-[2px]"
          style={{ backgroundImage: fallbackGradient }}
        />
      ) : null}
    </div>
  );
}
