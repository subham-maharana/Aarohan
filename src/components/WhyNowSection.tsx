import { SectionBadge } from "./SectionBadge";
import { LiquidMetalBg } from "./LiquidMetalBg";

export function WhyNowSection() {
  return (
    <section
      id="evidence"
      className="scroll-mt-20 w-full bg-[#F5F5F5] border-y border-[#A8A8A833] py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-[1300px] flex-col gap-12 lg:gap-16 px-1 sm:px-4 lg:px-8">
        <div
          data-animate="fade-up"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="flex flex-col gap-4 max-w-[640px]">
            <SectionBadge label="Why Now" />
            <h2 className="font-sans font-normal text-3xl sm:text-[44px] sm:leading-[50.6px] tracking-[-0.02em] text-[#0E0B0A]">
              A repeatable global format meets falling sensing and AI costs.
            </h2>
          </div>
          <p className="font-sans text-sm sm:text-base leading-6 text-[#5C5C57] max-w-sm lg:text-right">
            One independent archive tracks HYROX performance across seasons—giving
            athletes a reason to compare and clubs a reason to measure.
          </p>
        </div>

        {/* Visual Bento Proof Grid */}
        <div
          data-animate-group
          className="grid grid-cols-1 lg:grid-cols-12 gap-4"
        >
          {/* Hero Growth Curve Card */}
          <article
            data-animate="item"
            className="lg:col-span-7 flex flex-col justify-between gap-8 rounded-2xl border border-[#E3E2DD] bg-white p-6 sm:p-8 shadow-[0_2px_16px_rgba(0,0,0,0.03)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6B6B66]">
                  Independent HYROX Archive
                </span>
                <div className="flex items-baseline gap-3">
                  <span
                    className="font-sans text-5xl sm:text-6xl leading-none tracking-[-0.04em] text-[#0E0B0A] tabular-nums"
                    data-count-to={744}
                    data-count-suffix="K"
                  >
                    744K
                  </span>
                  <span className="rounded-full bg-[#0E0B0A] px-2.5 py-1 font-mono text-[11px] text-white">
                    +146% YoY
                  </span>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <div className="font-mono text-[11px] text-[#6B6B66]">
                  2024–25 → 2025–26
                </div>
                <div className="font-sans text-xs text-[#0E0B0A] mt-0.5 tabular-nums">
                  301,818 → 744,286 results
                </div>
              </div>
            </div>

            {/* Sweeping Monochrome Growth Curve */}
            <div className="relative w-full pt-2">
              <svg
                viewBox="0 0 600 180"
                fill="none"
                className="w-full h-36 sm:h-44 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="growthArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0E0B0A" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#0E0B0A" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Horizontal guide hairlines */}
                <line x1="0" y1="36" x2="600" y2="36" stroke="#ECECE8" strokeDasharray="3 3" />
                <line x1="0" y1="92" x2="600" y2="92" stroke="#ECECE8" strokeDasharray="3 3" />
                <line x1="0" y1="148" x2="600" y2="148" stroke="#ECECE8" />
                {/* Area fill */}
                <path
                  data-animate="growth-area"
                  d="M 16 128 C 140 124, 240 108, 340 82 C 440 56, 510 30, 584 18 L 584 148 L 16 148 Z"
                  fill="url(#growthArea)"
                />
                {/* Sweeping line */}
                <path
                  data-animate="growth-line"
                  d="M 16 128 C 140 124, 240 108, 340 82 C 440 56, 510 30, 584 18"
                  stroke="#0E0B0A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Season 1 point */}
                <circle cx="16" cy="128" r="4.5" fill="#FAFAFA" stroke="#0E0B0A" strokeWidth="2" />
                <text x="16" y="170" fill="#6B6B66" fontSize="11" fontFamily="Geist Mono, monospace">
                  2024–25 (301.8K)
                </text>
                {/* Season 2 point */}
                <circle cx="584" cy="18" r="5" fill="#0E0B0A" />
                <circle cx="584" cy="18" r="10" fill="#0E0B0A" fillOpacity="0.12" />
                <text
                  x="584"
                  y="170"
                  textAnchor="end"
                  fill="#0E0B0A"
                  fontSize="11"
                  fontWeight="500"
                  fontFamily="Geist Mono, monospace"
                >
                  2025–26 (744.3K)
                </text>
              </svg>
            </div>
          </article>

          {/* Right Column: 3 Visual Stat Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {/* 3 Layers */}
            <article
              data-animate="item"
              className="flex items-center justify-between gap-5 rounded-2xl border border-[#E3E2DD] bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)]"
            >
              <div className="flex flex-col gap-1.5 min-w-0">
                <div
                  className="font-sans text-3xl sm:text-4xl leading-none tracking-[-0.04em] text-[#0E0B0A] tabular-nums"
                  data-count-to={3}
                  data-count-suffix=" Layers"
                >
                  3 Layers
                </div>
                <p className="font-sans text-sm leading-5 text-[#5C5C57]">
                  Movement &amp; sEMG sensing, personal model, and agentic AI.
                </p>
              </div>
              <div
                data-animate="layer-bars"
                className="flex flex-col gap-1.5 shrink-0 w-24"
                aria-hidden="true"
              >
                <span className="h-2.5 w-full rounded-xs bg-[#0E0B0A]" />
                <span className="h-2.5 w-4/5 ml-auto rounded-xs bg-[#7A7A80]" />
                <span className="h-2.5 w-3/5 ml-auto rounded-xs bg-[#D4D4D8]" />
              </div>
            </article>

            {/* 100% */}
            <article
              data-animate="item"
              className="flex items-center justify-between gap-5 rounded-2xl border border-[#E3E2DD] bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)]"
            >
              <div className="flex flex-col gap-1.5 min-w-0">
                <div
                  className="font-sans text-3xl sm:text-4xl leading-none tracking-[-0.04em] text-[#0E0B0A] tabular-nums"
                  data-count-to={100}
                  data-count-suffix="%"
                >
                  100%
                </div>
                <p className="font-sans text-sm leading-5 text-[#5C5C57]">
                  Coach-reviewed decisions in V1, with visible uncertainty.
                </p>
              </div>
              <div
                className="flex flex-col gap-1.5 shrink-0 w-24"
                aria-hidden="true"
              >
                <div className="h-2.5 w-full rounded-full bg-[#ECECE8] overflow-hidden">
                  <div
                    data-animate="coach-bar"
                    className="h-full w-full rounded-full bg-[#0E0B0A] origin-left"
                  />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6B6B66] text-right">
                  Coach Gate
                </span>
              </div>
            </article>

            {/* Zero — full clickable shader-bordered button card */}
            <a
              href="#helm"
              data-animate="item"
              className="group relative block rounded-2xl p-[2px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0B0A] focus-visible:ring-offset-2"
            >
              <LiquidMetalBg
                variant="border"
                speed={0.85}
                repetition={3}
                className="absolute inset-0 size-full"
              />
              <div className="relative z-10 flex items-center justify-between gap-5 rounded-[14px] bg-[#0E0B0A] group-hover:bg-[#191614] transition-colors p-6 text-white">
                <div className="flex flex-col gap-1.5 min-w-0">
                  <div className="font-sans text-3xl sm:text-4xl leading-none tracking-[-0.04em] text-white">
                    Zero
                  </div>
                  <p className="font-sans text-sm leading-5 text-white/75">
                    Hardware required to start—Helm runs independently in clubs.
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#F5F5F5] group-hover:bg-white font-mono uppercase text-xs leading-4 text-[#0E0B0A] transition-colors whitespace-nowrap">
                    Helm App →
                  </span>
                  <span className="font-mono text-[11px] text-white/50">
                    + Pilot Ready
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
