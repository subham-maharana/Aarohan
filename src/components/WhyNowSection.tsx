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
          <div className="flex flex-col gap-4 max-w-[660px]">
            <SectionBadge label="Why Now" />
            <h2 className="font-sans font-normal text-3xl sm:text-[44px] sm:leading-[50.6px] tracking-[-0.02em] text-[#0E0B0A]">
              Three shifts just converged to make individual coaching practical.
            </h2>
          </div>
          <p className="font-sans text-sm sm:text-base leading-6 text-[#5C5C57] max-w-sm lg:text-right text-pretty">
            A standardized global race format, out-of-lab muscle sensing, and
            falling AI inference costs—all arriving at the same time.
          </p>
        </div>

        {/* Option A: 3 Converging Shifts Bento */}
        <div
          data-animate-group
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
        >
          {/* Shift 01 — Repeatable Format (Honest 2-Season Architectural Bar Chart) */}
          <article
            data-animate="item"
            className="lg:col-span-7 flex flex-col justify-between gap-8 rounded-2xl border border-[#E3E2DD] bg-white p-6 sm:p-8 shadow-[0_2px_16px_rgba(0,0,0,0.03)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B6B66]">
                  01 · Repeatable Format
                </span>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span
                    className="font-sans text-5xl sm:text-6xl leading-none tracking-[-0.04em] text-[#0E0B0A] tabular-nums"
                    data-count-to={744}
                    data-count-suffix="K"
                  >
                    744K
                  </span>
                  <span className="rounded-full bg-[#0E0B0A] px-2.5 py-1 font-mono text-[11px] text-white whitespace-nowrap">
                    +146.6% YoY
                  </span>
                </div>
                <p className="font-sans text-sm leading-5 text-[#5C5C57]">
                  Recorded HYROX results in an independent archive across two
                  consecutive seasons.
                </p>
              </div>
              <div className="rounded-lg border border-[#ECECE8] bg-[#FAFAFA] px-3 py-2 text-left sm:text-right">
                <div className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#6B6B66]">
                  Growth Multiple
                </div>
                <div className="font-sans text-lg font-medium text-[#0E0B0A] leading-tight tabular-nums">
                  2.47×
                </div>
              </div>
            </div>

            {/* Honest 2-Season Architectural Bar Comparison */}
            <div className="relative flex flex-col gap-3 pt-2">
              <div className="relative h-52 sm:h-60 w-full">
                {/* Y-axis guide lines */}
                {[
                  { label: "750K", top: "4%" },
                  { label: "500K", top: "36%" },
                  { label: "250K", top: "68%" },
                  { label: "0", top: "100%" },
                ].map((tick) => (
                  <div
                    key={tick.label}
                    className="absolute inset-x-0 flex items-center gap-3"
                    style={{ top: tick.top }}
                  >
                    <span className="w-9 shrink-0 text-right font-mono text-[11px] text-[#8E8E93] -translate-y-1/2 tabular-nums">
                      {tick.label}
                    </span>
                    <div
                      className={`h-px flex-1 ${
                        tick.label === "0"
                          ? "bg-[#D4D4D8]"
                          : "border-t border-dashed border-[#ECECE8]"
                      }`}
                    />
                  </div>
                ))}

                {/* Bars stage */}
                <div className="absolute inset-y-0 left-11 right-1 sm:left-12 sm:right-6 flex items-end justify-around gap-3 sm:gap-10 pt-[4%]">
                  {/* 2024–25 Bar (301,818 / 750,000 = 40.2%) */}
                  <div className="relative flex h-full flex-1 max-w-[160px] flex-col items-center justify-end">
                    <span className="mb-2 font-mono text-[11px] sm:text-xs font-medium text-[#5C5C57] tabular-nums">
                      301,818
                    </span>
                    <div
                      data-animate="bar-grow"
                      className="w-full rounded-t-md border border-b-0 border-[#D4D4D8] origin-bottom"
                      style={{
                        height: "40.2%",
                        backgroundImage:
                          "repeating-linear-gradient(-45deg, #F5F5F5, #F5F5F5 6px, #E7E7EA 6px, #E7E7EA 12px)",
                      }}
                    />
                  </div>

                  {/* Connector arrow */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex flex-col items-center justify-center self-center pb-6 text-[#6B6B66] shrink-0"
                  >
                    <span className="rounded-full border border-[#E3E2DD] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] text-[#0E0B0A] whitespace-nowrap">
                      +442,468 ↗
                    </span>
                  </div>

                  {/* 2025–26 Bar (744,286 / 750,000 = 99.2%) */}
                  <div className="relative flex h-full flex-1 max-w-[160px] flex-col items-center justify-end">
                    <span className="mb-2 font-mono text-[11px] sm:text-xs font-medium text-[#0E0B0A] tabular-nums">
                      744,286
                    </span>
                    <div
                      data-animate="bar-grow"
                      className="relative w-full rounded-t-md bg-[#0E0B0A] origin-bottom overflow-hidden shadow-[0_8px_24px_rgba(14,11,10,0.16)]"
                      style={{ height: "99.2%" }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-px bg-white/30"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* X-axis season labels */}
              <div className="ml-11 mr-1 sm:ml-12 sm:mr-6 flex items-center justify-around gap-3 sm:gap-10">
                <span className="flex-1 max-w-[160px] text-center font-mono text-[11px] uppercase tracking-[0.06em] text-[#6B6B66]">
                  2024–25
                </span>
                <span className="hidden sm:block w-[92px] shrink-0" aria-hidden="true" />
                <span className="flex-1 max-w-[160px] text-center font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#0E0B0A]">
                  2025–26
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ECECE8] pt-4 text-xs text-[#6B6B66]">
              <span className="font-sans">
                Fixed 8 × 1 km + 8 stations makes progress comparable across
                every season.
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#0E0B0A]">
                Verified Archive
              </span>
            </div>
          </article>

          {/* Right Column: Shifts 02 & 03 + Full Clickable Helm App Shader Button */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {/* Shift 02 — Out-of-lab Sensing */}
            <article
              data-animate="item"
              className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E3E2DD] bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B6B66]">
                    02 · Sensing · Lab → Floor
                  </span>
                  <h3 className="font-sans font-medium text-xl leading-6 tracking-[-0.02em] text-[#0E0B0A]">
                    Muscle &amp; motion sensing left the lab
                  </h3>
                </div>
                <span className="rounded-sm bg-[#F5F5F5] border border-[#E3E2DD] px-2 py-0.5 font-mono text-[11px] text-[#0E0B0A] whitespace-nowrap">
                  sEMG + IMU
                </span>
              </div>

              {/* Dual-signal waveform preview */}
              <div className="rounded-xl border border-[#ECECE8] bg-[#FAFAFA] px-4 py-3">
                <svg
                  viewBox="0 0 320 68"
                  fill="none"
                  className="w-full h-14 overflow-visible"
                  aria-hidden="true"
                >
                  {/* Baseline rules */}
                  <line x1="0" y1="22" x2="320" y2="22" stroke="#E7E7EA" strokeDasharray="2 3" />
                  <line x1="0" y1="52" x2="320" y2="52" stroke="#E7E7EA" strokeDasharray="2 3" />
                  {/* IMU smooth motion wave */}
                  <path
                    data-animate="signal-line"
                    d="M0 22 C 20 6, 40 38, 60 22 C 80 6, 100 38, 120 22 C 140 6, 160 38, 180 22 C 200 6, 220 38, 240 22 C 260 6, 280 38, 300 22 C 310 14, 315 18, 320 22"
                    stroke="#8E8E93"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  {/* sEMG electrical burst wave */}
                  <path
                    data-animate="signal-line"
                    d="M0 52 L24 52 L32 46 L40 58 L48 36 L56 64 L64 42 L72 56 L80 52 L118 52 L126 44 L134 60 L142 32 L150 66 L158 38 L166 58 L174 52 L212 52 L220 42 L228 60 L236 28 L244 68 L252 34 L260 60 L268 48 L276 52 L320 52"
                    stroke="#0E0B0A"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-[#6B6B66]">
                  <span>IMU cadence wave</span>
                  <span className="text-[#0E0B0A]">sEMG multi-day bursts</span>
                </div>
              </div>

              <p className="font-sans text-sm leading-5 text-[#5C5C57]">
                Smartphones count selected exercises under controlled conditions,
                and research now tracks surface EMG across multiple days.
              </p>
            </article>

            {/* Shift 03 — Falling AI Inference Cost */}
            <article
              data-animate="item"
              className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E3E2DD] bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B6B66]">
                    03 · AI Economics
                  </span>
                  <h3 className="font-sans font-medium text-xl leading-6 tracking-[-0.02em] text-[#0E0B0A]">
                    Reasoning cost dropped sharply
                  </h3>
                </div>
                <span className="rounded-sm bg-[#0E0B0A] px-2 py-0.5 font-mono text-[11px] text-white whitespace-nowrap">
                  Cost ↓
                </span>
              </div>

              {/* Clean descending step visual */}
              <div
                data-animate="cost-steps"
                className="flex items-end gap-2.5 rounded-xl border border-[#ECECE8] bg-[#FAFAFA] px-4 py-3.5 h-20"
                aria-hidden="true"
              >
                <div className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                  <span className="w-full h-[92%] rounded-t-xs bg-[#E3E2DD] origin-bottom" />
                </div>
                <div className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                  <span className="w-full h-[64%] rounded-t-xs bg-[#C7C7CC] origin-bottom" />
                </div>
                <div className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                  <span className="w-full h-[38%] rounded-t-xs bg-[#7A7A80] origin-bottom" />
                </div>
                <div className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                  <span className="w-full h-[18%] rounded-t-xs bg-[#0E0B0A] origin-bottom" />
                </div>
                <span className="pl-1 font-mono text-[11px] uppercase tracking-[0.05em] text-[#0E0B0A] whitespace-nowrap self-center">
                  Now
                </span>
              </div>

              <p className="font-sans text-sm leading-5 text-[#5C5C57]">
                Falling AI inference cost on general benchmarks makes continuous,
                per-athlete modeling viable beyond elite labs.
              </p>
            </article>

            {/* Full clickable Zero / Helm App shader button card */}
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
              <div className="relative z-10 flex items-center justify-between gap-5 rounded-[14px] bg-[#0E0B0A] group-hover:bg-[#191614] transition-colors px-6 py-5 text-white">
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="font-sans text-2xl sm:text-3xl leading-none tracking-[-0.04em] text-white">
                    Zero
                  </div>
                  <p className="font-sans text-xs sm:text-sm leading-5 text-white/75">
                    Hardware needed to start in clubs today.
                  </p>
                </div>
                <span className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#F5F5F5] group-hover:bg-white font-mono uppercase text-xs leading-4 text-[#0E0B0A] transition-colors whitespace-nowrap shrink-0">
                  Helm App →
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
