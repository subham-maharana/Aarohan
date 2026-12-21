import { LiquidMetalBg } from "./LiquidMetalBg";

interface SectionBadgeProps {
  label: string;
  variant?: "light" | "dark";
}

export function SectionBadge({
  label,
  variant = "light",
}: SectionBadgeProps) {
  const isDark = variant === "dark";

  return (
    <div className="inline-flex items-center justify-center p-[2px] rounded-md overflow-hidden relative shadow-[0_2px_4px_rgba(0,0,0,0.08),0_1px_2px_-1px_rgba(0,0,0,0.06)] w-fit">
      <LiquidMetalBg
        variant={isDark ? "dark" : "border"}
        speed={0.8}
        repetition={3}
        className="absolute inset-0 size-full"
      />
      <div
        className={`relative z-10 inline-flex items-center gap-1.5 py-1 pl-1 pr-2.5 rounded-[4px] ${
          isDark
            ? "bg-[#0E0B0A]"
            : "bg-gradient-to-b from-[#FCFCFE] to-[#F2F2F2]"
        }`}
      >
        <img
          src="/images/badge-icon.avif"
          alt=""
          aria-hidden="true"
          className="size-4.5 rounded-[2px] object-cover shrink-0 grayscale"
        />
        <span
          className={`font-mono font-medium uppercase whitespace-nowrap text-xs leading-4 tracking-[0.02em] ${
            isDark ? "text-white" : "text-[#0E0B0A]"
          }`}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
