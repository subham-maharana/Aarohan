interface AarohanLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function AarohanLogo({
  variant = "light",
  size = "md",
}: AarohanLogoProps) {
  const isDark = variant === "dark";
  const colorClass = isDark ? "text-[#F4F3EF]" : "text-[#0E0B0A]";
  const sizeClass =
    size === "sm" ? "h-[19px] sm:h-[20px]" : "h-[20px] sm:h-[23px]";

  return (
    <span className={`inline-flex items-center shrink-0 ${colorClass}`}>
      <svg
        viewBox="0 0 1800 240"
        fill="currentColor"
        role="img"
        aria-label="Aarohan"
        className={`w-auto shrink-0 ${sizeClass}`}
      >
        <path d="M140 8 L220 88 L200 108 L140 48 L80 108 L60 88 Z" />
        <path d="M140 72 L276 208 L252 232 L140 120 L28 232 L4 208 Z" />
        <path d="M418 70 H454 L508 182 H477 L436 97 L395 182 H364 Z" />
        <path d="M626 70 H662 L716 182 H685 L644 97 L603 182 H572 Z" />
        <path d="M796 70 H878 C908 70 924 84 924 104 C924 123 910 135 884 137 L926 182 H888 L850 138 H826 V182 H796 Z M826 91 V117 H873 C887 117 894 112 894 104 C894 96 887 91 873 91 Z" />
        <path d="M1060 70 A72 56 0 1 1 1060 182 A72 56 0 1 1 1060 70 Z M1060 91 A42 35 0 1 0 1060 161 A42 35 0 1 0 1060 91 Z" />
        <path d="M1220 70 H1250 V115 H1318 V70 H1348 V182 H1318 V137 H1250 V182 H1220 Z" />
        <path d="M1482 70 H1518 L1572 182 H1541 L1500 97 L1459 182 H1428 Z" />
        <path d="M1652 70 H1686 L1758 146 V70 H1788 V182 H1754 L1682 106 V182 H1652 Z" />
      </svg>
    </span>
  );
}
