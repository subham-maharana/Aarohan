import { ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SectionBadge } from "@/components/SectionBadge";
import { PlatformTabs } from "@/components/PlatformTabs";
import { UseCasesSection } from "@/components/UseCasesSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { LiquidMetalBg } from "@/components/LiquidMetalBg";
import { InteractiveShowcase } from "@/components/InteractiveShowcase";
import { GsapAnimations } from "@/components/GsapAnimations";

const BRAND_LOGOS = [
  { src: "/images/brand-1.svg", alt: "Partner club 1", widthClass: "w-24 sm:w-28" },
  { src: "/images/brand-2.svg", alt: "Partner club 2", widthClass: "w-22 sm:w-27" },
  { src: "/images/brand-3.svg", alt: "Partner club 3", widthClass: "w-28 sm:w-33.5" },
  { src: "/images/brand-4.svg", alt: "Partner club 4", widthClass: "w-20 sm:w-25.5" },
  { src: "/images/brand-5.svg", alt: "Partner club 5", widthClass: "w-18 sm:w-21.5" },
  { src: "/images/brand-2.svg", alt: "Partner club 6", widthClass: "w-22 sm:w-27" },
];

const METRICS = [
  {
    value: "744K",
    label:
      "HYROX results archived in 2025–26, up from 301,818 the season prior.",
  },
  {
    value: "3 Layers",
    label:
      "Movement & sEMG sensing, individual physiological model, and agentic AI.",
  },
  {
    value: "100%",
    label:
      "Coach-reviewed decisions in V1, with missing data shown as explicit uncertainty.",
  },
  {
    value: "Zero",
    label:
      "Hardware required to start—Helm runs independently alongside the wearable pilot.",
  },
];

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

const HYPOTHESES = [
  {
    label: "OBSERVE",
    text: "Can clubs capture accurate splits, effort, and rest during a busy class with little extra work?",
  },
  {
    label: "PREDICT",
    text: "Can we forecast a missed interval better than the athlete’s last comparable result—comparing timing, motion, and EMG?",
  },
  {
    label: "IMPROVE",
    text: "Does a coach-approved adjustment bring athletes closer to the intended stimulus and improve later performance?",
  },
];

const RULER_TICKS = Array.from({ length: 33 }, (_, i) => i);

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen w-full bg-[#FAFAFA] text-[#0E0B0A]">
      <GsapAnimations />
      <Navbar />

      {/* Architectural Side Guide Lines (matching Paper aI4X / aJW1) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 hidden md:flex justify-center px-4 sm:px-6 lg:px-8"
      >
        <div className="relative w-full max-w-[1300px] h-full border-x border-[#A8A8A833]">
          <div className="absolute inset-y-0 -left-2 w-px bg-[#A8A8A833]" />
          <div className="absolute inset-y-0 -right-2 w-px bg-[#A8A8A833]" />
        </div>
      </div>

      <main className="relative z-10">
        {/* Hero */}
        <section className="w-full bg-[#FAFAFA] px-4 sm:px-6 lg:px-8 overflow-x-clip">
          <div className="mx-auto flex w-full max-w-[1300px] flex-col pt-16 sm:pt-24 lg:pt-36 gap-12 lg:gap-16">
            <div className="flex flex-col max-w-[836px] gap-6 sm:gap-8 px-1 sm:px-2 lg:px-8">
              <div className="flex flex-col gap-4">
                <div data-animate="hero">
                  <SectionBadge label="AI for Health" />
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
                className="font-sans font-light text-base sm:text-lg leading-[25.2px] tracking-[-0.01em] text-[#6B6B66] max-w-2xl text-balance"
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
                  href="#evidence"
                  className="inline-flex items-center justify-center py-2.5 px-4 rounded-md bg-[#F5F5F5] hover:bg-[#EAEAEA] border border-[#E6E5E5] shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-mono uppercase text-sm leading-5 text-[#0E0B0A] transition-colors whitespace-nowrap"
                >
                  Read Evidence →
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

        {/* Partner / Brand Strip (01-01) */}
        <section className="w-full bg-[#FAFAFA] border-y border-[#A8A8A833] py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
          <div
            data-animate-group
            className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-6 sm:gap-8"
          >
            {BRAND_LOGOS.map((logo, idx) => (
              <img
                key={`${logo.src}-${idx}`}
                data-animate="item"
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                decoding="async"
                className={`${logo.widthClass} h-7 object-contain opacity-80`}
              />
            ))}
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
              <p className="font-sans font-light text-base sm:text-lg leading-[1.45] tracking-[-0.01em] text-[#6B6B66] text-balance">
                Every body changes from day to day. An athlete can hold last
                week&apos;s pace while working far harder. Today, the watch, the
                coach, and the athlete each hold only a fragment of the truth.
              </p>
            </div>

            <div data-animate-group className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1: Rising Heart Rate */}
              <article data-animate="item" className="flex flex-col gap-4">
                <div className="flex h-[320px] sm:h-[350px] flex-col items-center justify-center gap-6 rounded-[28px] sm:rounded-[36px] border border-[#F0F0EC] bg-white px-6 py-8 shadow-[0_8px_44px_-2.5px_rgba(0,0,0,0.03),0_2px_10px_-1.6px_rgba(0,0,0,0.03)]">
                  <div className="flex w-full items-center gap-2.5">
                    <img
                      src="/images/avatar-alex.webp"
                      alt="Alex Kim"
                      loading="lazy"
                      decoding="async"
                      className="size-7 rounded-full object-cover shrink-0"
                    />
                    <span className="flex-1 font-sans font-medium text-xs text-[#111110]">
                      Alex Kim
                    </span>
                    <span className="px-2 py-0.5 rounded-sm bg-[#0E0B0A14] font-mono text-[9px] leading-4 tracking-[0.06em] text-[#0E0B0A] uppercase">
                      HR +11 BPM
                    </span>
                  </div>

                  <div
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
                  <p className="font-sans font-light text-base leading-[1.45] tracking-[-0.01em] text-[#6B6B66]">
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
                    <span className="px-2 py-0.5 rounded-sm bg-[#0E0B0A14] font-mono text-[9px] leading-4 tracking-[0.06em] text-[#0E0B0A] uppercase">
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
                        <span className="flex-1 font-sans text-[11.5px] leading-4 text-[#5C5C57] truncate">
                          {item.text}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded-sm font-mono text-[9px] leading-3.5 tracking-[0.05em] uppercase whitespace-nowrap ${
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
                  <p className="font-sans font-light text-base leading-[1.45] tracking-[-0.01em] text-[#6B6B66]">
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
                      <span className="px-2 py-0.5 rounded-sm bg-[#22C55E1F] font-mono text-[9px] leading-4 tracking-[0.06em] text-[#16A34A] uppercase whitespace-nowrap">
                        Flagged
                      </span>
                    </div>
                    <ul className="flex flex-col gap-1 pl-4 list-disc text-[11.5px] leading-4 text-[#6B6B66]">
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
                      <span className="px-2 py-0.5 rounded-sm bg-[#22C55E1F] font-mono text-[9px] leading-4 tracking-[0.06em] text-[#16A34A] uppercase">
                        3 Rests
                      </span>
                    </div>
                    <div className="flex h-2.5 gap-1" aria-hidden="true">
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
                      <span className="px-2 py-0.5 rounded-sm bg-[#0E0B0A] font-mono text-[9px] leading-4 tracking-[0.06em] text-white uppercase">
                        0 Rests • Continuous
                      </span>
                    </div>
                    <div className="flex h-2.5 gap-0.5" aria-hidden="true">
                      <div className="grow rounded-xs bg-[#0E0B0A]" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 pl-1">
                  <h3 className="font-sans font-normal text-xl leading-6.5 tracking-[-0.015em] text-[#111110]">
                    Aarohan connects the full picture
                  </h3>
                  <p className="font-sans font-light text-base leading-[1.45] tracking-[-0.01em] text-[#6B6B66]">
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
        <section
          id="evidence"
          className="scroll-mt-20 w-full bg-[#F5F5F5] border-y border-[#A8A8A833] py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto flex w-full max-w-[1300px] flex-col gap-12 lg:gap-16 px-1 sm:px-4 lg:px-8">
            <div data-animate="fade-up" className="flex flex-col gap-4 max-w-[624px]">
              <SectionBadge label="Why Now" />
              <h2 className="font-sans font-normal text-3xl sm:text-[44px] sm:leading-[50.6px] tracking-[-0.02em] text-[#0E0B0A]">
                A repeatable global format meets falling sensing and AI costs.
              </h2>
            </div>

            <div
              data-animate-group
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-[#E5E5E0] p-3"
            >
              {METRICS.map((metric) => (
                <div
                  key={metric.value}
                  data-animate="item"
                  className="flex flex-col justify-between gap-6 p-6 bg-white"
                >
                  <div className="font-display font-normal text-3xl sm:text-4xl lg:text-5xl leading-tight lg:leading-[58px] tracking-[-0.04em] text-[#111110]">
                    {metric.value}
                  </div>
                  <p className="font-sans text-sm leading-5 text-[#5C5C57]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 — Hypotheses & V1 Scope */}
        <section className="w-full bg-[#FAFAFA]">
          <div
            data-animate="fade-up"
            className="mx-auto flex w-full max-w-[1300px] flex-col lg:flex-row lg:items-start justify-between gap-6 px-5 sm:px-8 lg:px-12 py-14 sm:py-16"
          >
            <SectionBadge label="Key Hypotheses & V1 Scope" />
            <div className="flex flex-col items-start lg:items-end gap-3">
              <h2 className="font-sans font-normal text-3xl sm:text-[44px] sm:leading-[50.6px] tracking-[-0.02em] text-[#0E0B0A] lg:text-right">
                Always improving
              </h2>
              <p className="font-inter text-sm leading-5.5 text-[#0E0B0AA8] lg:text-right">
                Out of scope in V1: autonomous programming, injury prediction,
                and clinical guidance.
              </p>
            </div>
          </div>

          <div className="w-full border-y border-[#A8A8A833]">
            <div
              data-animate-group
              className="mx-auto grid w-full max-w-[1300px] grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#A8A8A833]"
            >
              {HYPOTHESES.map((item) => (
                <div
                  key={item.label}
                  data-animate="item"
                  className="flex flex-col justify-between min-h-[220px] sm:h-60 bg-[#FAFAFA]"
                >
                  <div className="flex flex-col gap-3 p-8">
                    <h3 className="font-inter font-medium text-xl leading-7 tracking-[-0.5px] text-[#0E0B0A]">
                      {item.label}
                    </h3>
                    <p className="font-inter text-sm leading-5.5 text-[#0E0B0AA8]">
                      {item.text}
                    </p>
                  </div>
                  <div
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
    </div>
  );
}
