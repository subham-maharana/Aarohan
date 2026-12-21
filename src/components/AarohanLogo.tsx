interface AarohanLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function AarohanLogo({
  variant = "light",
  size = "md",
}: AarohanLogoProps) {
  const isDark = variant === "dark";
  const topStroke = isDark ? "#525252" : "#CCCCCC";
  const midStroke = isDark ? "#A3A3A3" : "#7A7A7A";
  const bottomStroke = isDark ? "#F4F3EF" : "#0E0B0A";
  const textColor = isDark ? "text-[#F4F3EF]" : "text-[#0E0B0A]";
  const iconSize = size === "sm" ? { w: 22, h: 24 } : { w: 24, h: 26 };

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        width={iconSize.w}
        height={iconSize.h}
        viewBox="0 0 32 34"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M10 10L16 3L22 10"
          stroke={topStroke}
          strokeWidth="2.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M7 19L16 9L25 19"
          stroke={midStroke}
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M3 30L16 15L29 30"
          stroke={bottomStroke}
          strokeWidth="3.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
      <span
        className={`font-sans font-bold uppercase tracking-[0.22em] whitespace-nowrap text-[15px] leading-5 ${textColor}`}
      >
        AAROHAN
      </span>
    </span>
  );
}
