import { ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SectionBadge } from "@/components/SectionBadge";
import { PlatformTabs } from "@/components/PlatformTabs";
import { UseCasesSection } from "@/components/UseCasesSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { LiquidMetalBg } from "@/components/LiquidMetalBg";
import { InteractiveShowcase } from "@/components/InteractiveShowcase";
import { WhyNowSection } from "@/components/WhyNowSection";
import { GsapAnimations } from "@/components/GsapAnimations";
import { BackToTop } from "@/components/BackToTop";

const WAVEFORM_BARS = [
  17, 17, 18, 26, 19, 18, 20, 33, 49, 63, 73, 65, 52, 40, 30, 29, 32, 34, 37,
  36, 39, 42, 52, 58, 60, 57, 45, 36, 30, 30, 42, 54, 60, 58, 46, 33, 24, 25,
  37, 31, 34, 33, 36, 32, 31, 30, 30, 27, 23, 19, 18, 18, 17, 17, 17, 16, 16,
  16, 17, 17,
];

const CONTEXT_ITEMS = [
  {
    text: "1km split matches last week",
    tag: "Synced",
    done: true,
  },
  {
    text: "HR drift +11 BPM at same pace",
    tag: "Watch",
    done: true,
  },
  {
    text: "Travelled yesterday",
    tag: "Coach Note",
    done: false,
  },
  {
    text: "Legs felt heavy in Round 2",
    tag: "Athlete",
    done: false,
  },
  {
    text: "Sleep data not synced",
    tag: "±12% Band",
    done: false,
  },
];

const PILOT_STAGES = [
  {
    label: "01 · NOW",
    text: "Capture splits, effort, and rest in live HYROX classes with Helm—zero hardware required.",
  },
  {
    label: "02 · NEXT",
    text: "Test fatigue forecasts silently against real sessions and compare against simple baselines.",
  },
  {
    label: "03 · LATER",
    text: "Trial coach-approved adjustments once reliability is proven, alongside the wearable pilot.",
  },
];

const RULER_TICKS = Array.from({ length: 33 }, (_, i) => i);

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen w-full bg-[#FAFAFA] text-[#0E0B0A]">
      <GsapAnimations />
      <Navbar />

      {/* Architectural Side Guide Lines (matching Paper aI4X / aJW1) with subtle monochrome pulses */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 hidden md:flex justify-center px-4 sm:px-6 lg:px-8"
      >
        <div className="relative w-full max-w-[1300px] h-full border-x border-[#A8A8A833]">
          <div className="absolute inset-y-0 -left-2 w-px bg-[#A8A8A833] overflow-hidden">
            <span className="rail-pulse-down block h-16 w-px bg-gradient-to-b from-transparent via-[#0E0B0A66] to-transparent" />
          </div>
          <div className="absolute inset-y-0 -right-2 w-px bg-[#A8A8A833] overflow-hidden">
            <span className="rail-pulse-up block h-16 w-px bg-gradient-to-t from-transparent via-[#0E0B0A66] to-transparent" />
          </div>
        </div>
      </div>

      <main className="relative z-10">
        {/* Hero */}
        <section className="w-full bg-[#FAFAFA] px-4 sm:px-6 lg:px-8 overflow-x-clip">
          <div className="mx-auto flex w-full max-w-[1300px] flex-col pt-16 sm:pt-24 lg:pt-36 gap-12 lg:gap-16">
            <div
              data-animate="hero-copy"
              className="flex flex-col max-w-[836px] gap-6 sm:gap-8 px-1 sm:px-2 lg:px-8 will-change-transform"
            >
              <div className="flex flex-col gap-4">
                <div data-animate="hero">
                  <SectionBadge label="Closed Club Pilot" />
                </div>
                <h1
                  data-animate="hero"
                  className="font-sans font-normal text-[38px] leading-[1.1] sm:text-[48px] lg:text-[56px] lg:leading-[64.4px] tracking-[-0.02em] text-[#0E0B0A] text-balance"
                >
                  Help every individual achieve{" "}
                  <span className="text-[#0E0B0A66]">
                    their highest physical potential
                  </span>
                </h1>
              </div>

              <p
                data-animate="hero"
                className="font-sans font-normal text-base sm:text-lg leading-[25.2px] tracking-[-0.01em] text-[#6B6B66] max-w-2xl text-balance"
              >
                Every body changes from day to day. An athlete can hold last
                week&apos;s pace while working far harder. Today, the watch, the
                coach, and the athlete each hold only a fragment of the truth.
              </p>

              <div data-animate="hero" className="flex flex-wrap items-center gap-3">
                <a
                  href="#pilot"
                  className="group relative inline-flex items-center justify-center p-[2px] rounded-md overflow-hidden shadow-[0_2px_4px_rgba(0,0,0,0.12),0_1px_2px_-1px_rgba(0,0,0,0.08)]"
                >
                  <LiquidMetalBg
                    variant="border"
                    speed={0.95}
                    repetition={3}
                    className="absolute inset-0 size-full"
                  />
                  <span className="relative z-10 inline-flex items-center justify-center gap-2 py-2 px-5 rounded-[4px] bg-[#0E0B0A] group-hover:bg-[#1E1A18] font-mono uppercase text-sm leading-5 text-white transition-colors whitespace-nowrap">
                    <span>Join Pilot</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </a>
                <a
                  href="#platform"
                  className="inline-flex items-center justify-center py-2.5 px-4 rounded-md bg-[#F5F5F5] hover:bg-[#EAEAEA] border border-[#E6E5E5] shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-mono uppercase text-sm leading-5 text-[#0E0B0A] transition-colors whitespace-nowrap"
                >
                  How It Works →
                </a>
              </div>
            </div>

            <div data-animate="hero-stage">
              <InteractiveShowcase
                imageSrc="/images/helm-dashboard.webp"
                imageAlt="Helm for HYROX coaches dashboard preview"
              />
            </div>
          </div>
        </section>

        {/* The Problem */}
        <section
          id="vision"
          className="scroll-mt-20 w-full bg-[#FAFAFA] py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-12">
            <div
              data-animate="fade-up"
              className="mx-auto flex flex-col items-center gap-3 max-w-3xl text-center"
            >
              <SectionBadge label="The Problem" />
              <h2 className="font-sans font-normal text-2xl sm:text-[32px] leading-[1.2] tracking-[-0.025em] text-[#111110]">
                One workout prescribed.
                <br />
                Two very different sessions experienced.
              </h2>
              <p className="font-sans font-normal text-base sm:text-lg leading-[1.45] tracking-[-0.01em] text-[#6B6B66] text-balance">
                Every body changes from day to day. An athlete can hold last
                week&apos;s pace while working far harder. Today, the watch, the
                coach, and the athlete each hold only a fragment of the truth.
              </p>
            </div>

            <div
              data-animate-group
              data-parallax-cards
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {/* Card 1: Rising Heart Rate */}
              <article data-animate="item" className="flex flex-col gap-4">
                <div className="flex h-[320px] sm:h-[350px] flex-col items-center justify-center gap-6 rounded-[28px] sm:rounded-[36px] border border-[#F0F0EC] bg-white px-6 py-8 shadow-[0_8px_44px_-2.5px_rgba(0,0,0,0.03),0_2px_10px_-1.6px_rgba(0,0,0,0.03)]">
                  <div className="flex w-full items-center gap-2.5">
                    <img
                      src="/images/avatar-alex.webp"
                      alt="Alex Kim"
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      className="size-7 rounded-full object-cover shrink-0"
                    />
                    <span className="flex-1 font-sans font-medium text-xs text-[#111110]">
                      Alex Kim
                    </span>
                    <span className="px-2 py-0.5 rounded-sm bg-[#0E0B0A14] font-mono text-[11px] leading-4 tracking-[0.06em] text-[#0E0B0A] uppercase">
                      HR +11 BPM
                    </span>
                  </div>

                  <div
                    data-animate="waveform"
                    className="flex h-16 w-full items-center justify-center gap-[3px]"
                    aria-hidden="true"
                  >
                    {WAVEFORM_BARS.map((height, i) => (
                      <span
                        key={i}
                        className="w-[3px] flex-1 rounded-full bg-[#111110]"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 pl-1">
                  <h3 className="font-sans font-normal text-xl leading-6.5 tracking-[-0.015em] text-[#111110]">
                    The watch sees rising heart rate
                  </h3>
                  <p className="font-sans font-normal text-base leading-[1.45] tracking-[-0.01em] text-[#6B6B66]">
                    Same 1km split as last week, but cardiovascular cost climbs
                    silently without telling the coach why.
                  </p>
                </div>
              </article>

              {/* Card 2: Context */}
              <article data-animate="item" className="flex flex-col gap-4">
                <div className="flex h-[320px] sm:h-[350px] flex-col justify-center gap-3 rounded-[28px] sm:rounded-[36px] border border-[#F0F0EC] bg-white px-6 py-8 shadow-[0_8px_44px_-2.5px_rgba(0,0,0,0.03),0_2px_10px_-1.6px_rgba(0,0,0,0.03)]">
                  <div className="flex w-full items-center justify-between gap-2 pb-1">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B6B66]">
                      Session Context
                    </span>
                    <span className="px-2 py-0.5 rounded-sm bg-[#0E0B0A14] font-mono text-[11px] leading-4 tracking-[0.06em] text-[#0E0B0A] uppercase">
                      3 missing links
                    </span>
                  </div>

                  <div className="flex flex-col">
                    {CONTEXT_ITEMS.map((item) => (
                      <div
                        key={item.text}
                        className="flex items-center gap-2.5 py-2.5 border-t border-[#E8E6E0]"
                      >
                        <span
                          className={`size-3.5 rounded-[3px] shrink-0 inline-flex items-center justify-center ${
                            item.done
                              ? "bg-[#16A34A] text-white"
                              : "border border-[#D6D3CB]"
                          }`}
                        >
                          {item.done && (
                            <Check className="size-2.5" strokeWidth={3} />
                          )}
                        </span>
                        <span className="flex-1 font-sans text-xs leading-4 text-[#5C5C57] truncate">
                          {item.text}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded-sm font-mono text-[11px] leading-3.5 tracking-[0.05em] uppercase whitespace-nowrap ${
                            item.done
                              ? "text-[#111110]"
                              : "bg-[#0E0B0A12] text-[#0E0B0A]"
                          }`}
                        >
                          {item.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 pl-1">
                  <h3 className="font-sans font-normal text-xl leading-6.5 tracking-[-0.015em] text-[#111110]">
                    Coach &amp; athlete hold the context
                  </h3>
                  <p className="font-sans font-normal text-base leading-[1.45] tracking-[-0.01em] text-[#6B6B66]">
                    Travel, soreness, and early leg fatigue explain what raw
                    splits miss—until now, none of it lived in one system.
                  </p>
                </div>
              </article>

              {/* Card 3: Paired Workout */}
              <article data-animate="item" className="flex flex-col gap-4">
                <div className="flex h-[320px] sm:h-[350px] flex-col justify-center gap-6 rounded-[28px] sm:rounded-[36px] border border-[#F0F0EC] bg-white px-6 py-8 shadow-[0_8px_44px_-2.5px_rgba(0,0,0,0.03),0_2px_10px_-1.6px_rgba(0,0,0,0.03)]">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B6B66]">
                        Paired Workout • Rds 1–4
                      </span>
                      <span className="px-2 py-0.5 rounded-sm bg-[#22C55E1F] font-mono text-[11px] leading-4 tracking-[0.06em] text-[#16A34A] uppercase whitespace-nowrap">
                        Flagged
                      </span>
                    </div>
                    <ul className="flex flex-col gap-1 pl-4 list-disc text-xs leading-4 text-[#6B6B66]">
                      <li>Whoever finishes first rests until partner catches up</li>
                      <li>By round 4, rest diverges sharply between pairs</li>
                      <li>Helm flags who got zero rest for coach review</li>
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] tracking-[0.06em] text-[#6B6B66]">
                        Athlete A
                      </span>
                      <span className="px-2 py-0.5 rounded-sm bg-[#22C55E1F] font-mono text-[11px] leading-4 tracking-[0.06em] text-[#16A34A] uppercase">
                        3 Rests
                      </span>
                    </div>
                    <div
                      data-animate="paired-bars"
                      className="flex h-2.5 gap-1"
                      aria-hidden="true"
                    >
                      <div className="grow-[3] rounded-xs bg-[#111110]" />
                      <div className="grow rounded-xs bg-[#E3E2DD]" />
                      <div className="grow-[3] rounded-xs bg-[#111110]" />
                      <div className="grow rounded-xs bg-[#E3E2DD]" />
                      <div className="grow-[3] rounded-xs bg-[#111110]" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] tracking-[0.06em] text-[#6B6B66]">
                        Athlete B
                      </span>
                      <span className="px-2 py-0.5 rounded-sm bg-[#0E0B0A] font-mono text-[11px] leading-4 tracking-[0.06em] text-white uppercase">
                        0 Rests • Continuous
                      </span>
                    </div>
                    <div
                      data-animate="paired-bars"
                      className="flex h-2.5 gap-0.5"
                      aria-hidden="true"
                    >
                      <div className="grow rounded-xs bg-[#0E0B0A]" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 pl-1">
                  <h3 className="font-sans font-normal text-xl leading-6.5 tracking-[-0.015em] text-[#111110]">
                    Aarohan connects the full picture
                  </h3>
                  <p className="font-sans font-normal text-base leading-[1.45] tracking-[-0.01em] text-[#6B6B66]">
                    Asks the question a great coach asks in the moment: did each
                    person get the training intended, and what changes next?
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 03 — How it works */}
        <PlatformTabs />

        {/* 04 — Use Cases Dark Section */}
        <UseCasesSection />

        {/* 05 — Why Now & Scale */}
        <WhyNowSection />

        {/* 06 — How the Pilot Runs */}
        <section className="w-full bg-[#FAFAFA]">
          <div
            data-animate="fade-up"
            className="mx-auto flex w-full max-w-[1300px] flex-col lg:flex-row lg:items-start justify-between gap-6 px-5 sm:px-8 lg:px-12 py-14 sm:py-16"
          >
            <SectionBadge label="How the Pilot Runs" />
            <div className="flex flex-col items-start lg:items-end gap-3">
              <h2 className="font-sans font-normal text-3xl sm:text-[44px] sm:leading-[50.6px] tracking-[-0.02em] text-[#0E0B0A] lg:text-right">
                Now, Next, Later
              </h2>
              <p className="font-sans text-sm leading-5.5 text-[#0E0B0AA8] lg:text-right max-w-md">
                Hardware R&amp;D runs in parallel with consenting clubs. Coaches
                stay in control at every step.
              </p>
            </div>
          </div>

          <div className="w-full border-y border-[#A8A8A833]">
            <div
              data-animate-group
              className="mx-auto grid w-full max-w-[1300px] grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#A8A8A833]"
            >
              {PILOT_STAGES.map((item) => (
                <div
                  key={item.label}
                  data-animate="item"
                  className="flex flex-col justify-between min-h-[220px] sm:h-60 bg-[#FAFAFA]"
                >
                  <div className="flex flex-col gap-3 p-8">
                    <h3 className="font-sans font-medium text-xl leading-7 tracking-[-0.5px] text-[#0E0B0A]">
                      {item.label}
                    </h3>
                    <p className="font-sans text-sm leading-5.5 text-[#0E0B0AA8]">
                      {item.text}
                    </p>
                  </div>
                  <div
                    data-animate="ruler"
                    aria-hidden="true"
                    className="flex h-11 w-full justify-between px-1"
                  >
                    {RULER_TICKS.map((tick) => (
                      <span
                        key={tick}
                        className={`h-full w-px ${
                          tick === 0
                            ? "opacity-0"
                            : tick === 3
                              ? "bg-[#0E0B0A]"
                              : "bg-[#E6E5E5]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07 — FAQ */}
        <FaqSection />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
