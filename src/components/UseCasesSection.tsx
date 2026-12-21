"use client";

import { useState } from "react";
import { SectionBadge } from "./SectionBadge";

const USE_CASES = [
  {
    id: "recovery",
    label: "Recovery",
    headline: "Long-term vision: support independent movement throughout life.",
    body: "Rehabilitation and healthy ageing require separate evidence and safeguards, and remain outside V1 scope—but the same personal response modeling underpins our long-term ambition.",
  },
  {
    id: "athletes",
    label: "Athletes",
    headline: "See your progress and share the context raw splits miss.",
    body: "Athletes log effort, soreness, fuelling, and travel alongside their session history. Every forecast highlights missing data as explicit uncertainty instead of hiding gaps.",
  },
  {
    id: "clubs",
    label: "HYROX Clubs",
    headline: "Know who got no rest, and how often—during a busy class.",
    body: "Helm captures splits, effort, and rest with minimal coach work, then highlights paired athletes whose session diverged from the plan. The coach decides whether to change the pairing—independently of the hardware pilot.",
  },
  {
    id: "coaches",
    label: "Head Coaches",
    headline: "One review brief before every block, with you in control.",
    body: "Aarohan flags athletes whose response drifted from baseline, drafts a coach-approved adjustment, and tracks whether the change improved subsequent sessions.",
  },
  {
    id: "pilot",
    label: "Wearable Pilot",
    headline: "Isolate what motion and surface EMG truly add.",
    body: "A smaller consenting group tests the wearable in parallel. We compare timing alone, timing plus motion, and timing plus motion and EMG against simple baselines.",
  },
];

export function UseCasesSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const active = USE_CASES[activeIndex];
  const indicatorPercent = (activeIndex + 0.5) * (100 / USE_CASES.length);

  return (
    <section
      id="helm"
      className="scroll-mt-20 w-full bg-[#0E0B0A] text-white py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="mx-auto flex w-full max-w-[1300px] flex-col items-center gap-12 lg:gap-16">
        <div className="flex flex-col items-center gap-4 text-center max-w-2xl">
          <SectionBadge label="Use cases" variant="dark" />
          <h2 className="font-sans font-normal text-3xl sm:text-[44px] sm:leading-[1.15] tracking-[-0.02em] text-white">
            Who it&apos;s for, and what they get.
          </h2>
        </div>

        <div className="w-full flex flex-col gap-6">
          <div className="w-full overflow-x-auto pb-2 -mx-1 px-1">
            <div className="min-w-[600px]">
              <div
                role="tablist"
                aria-label="Audience use cases"
                className="grid grid-cols-5 items-center"
              >
                {USE_CASES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`py-2 px-2 text-center font-medium text-sm sm:text-base leading-4 tracking-[-0.02em] whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? "text-white"
                          : "text-white/40 hover:text-white/75"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative mt-4 h-5 w-full overflow-hidden">
                <div className="ruler-ticks absolute inset-x-0 bottom-0 h-3.5" />
                <div
                  className="absolute top-0 h-5 w-0.5 bg-[#F4F3EF] transition-[left] duration-300 ease-out"
                  style={{ left: `${indicatorPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-[#262323]" />

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-14 items-stretch pt-2">
            <div className="flex flex-col justify-between gap-6">
              <h3 className="font-sans font-normal text-2xl sm:text-[32px] sm:leading-[40px] tracking-[-0.01em] text-white text-balance">
                {active.headline}
              </h3>
              <p className="font-sans text-base leading-6 tracking-[-0.015em] text-white/80 max-w-xl">
                {active.body}
              </p>
            </div>

            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[460px] rounded-2xl overflow-hidden">
              <img
                src="/images/helm-class.avif"
                alt="Athletes training together during a HYROX club session"
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
