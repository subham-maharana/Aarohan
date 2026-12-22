"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionBadge } from "./SectionBadge";

gsap.registerPlugin(ScrollTrigger);

const USE_CASES = [
  {
    id: "recovery",
    label: "Recovery",
    step: "01",
    headline: "Long-term vision: support independent movement throughout life.",
    body: "Rehabilitation and healthy ageing require separate evidence and safeguards, and remain outside V1 scope—but the same personal response modeling underpins our long-term ambition.",
  },
  {
    id: "athletes",
    label: "Athletes",
    step: "02",
    headline: "See your progress and share the context raw splits miss.",
    body: "Athletes log effort, soreness, fuelling, and travel alongside their session history. Every forecast highlights missing data as explicit uncertainty instead of hiding gaps.",
  },
  {
    id: "clubs",
    label: "HYROX Clubs",
    step: "03",
    headline: "Know who got no rest, and how often—during a busy class.",
    body: "Helm captures splits, effort, and rest with minimal coach work, then highlights paired athletes whose session diverged from the plan. The coach decides whether to change the pairing—independently of the hardware pilot.",
  },
  {
    id: "coaches",
    label: "Head Coaches",
    step: "04",
    headline: "One review brief before every block, with you in control.",
    body: "Aarohan flags athletes whose response drifted from baseline, drafts a coach-approved adjustment, and tracks whether the change improved subsequent sessions.",
  },
  {
    id: "pilot",
    label: "Wearable Pilot",
    step: "05",
    headline: "Isolate what motion and surface EMG truly add.",
    body: "A smaller consenting group tests the wearable in parallel. We compare timing alone, timing plus motion, and timing plus motion and EMG against simple baselines.",
  },
];

export function UseCasesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const tabScrollRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    if (mq.matches || !sectionRef.current) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = Math.max(0, Math.min(1, self.progress));
        setProgress(p);
        const nextIdx = Math.min(
          USE_CASES.length - 1,
          Math.floor(p * USE_CASES.length)
        );
        setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
      },
    });

    triggerRef.current = st;

    return () => {
      st.kill();
      triggerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const scroller = tabScrollRef.current;
    if (!scroller) return;
    const btn = scroller.querySelector<HTMLButtonElement>(
      `[data-tab-index="${activeIndex}"]`
    );
    if (!btn) return;
    const targetLeft =
      btn.offsetLeft - scroller.clientWidth / 2 + btn.clientWidth / 2;
    scroller.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, [activeIndex]);

  const handleTabClick = (idx: number) => {
    setActiveIndex(idx);
    const st = triggerRef.current;
    if (!st || reducedMotion) {
      setProgress((idx + 0.5) / USE_CASES.length);
      return;
    }
    const targetProgress = (idx + 0.5) / USE_CASES.length;
    const scrollY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: scrollY, behavior: "smooth" });
  };

  const active = USE_CASES[activeIndex];
  const minCenter = 100 / (USE_CASES.length * 2);
  const maxCenter = 100 - minCenter;
  const indicatorPercent = reducedMotion
    ? (activeIndex + 0.5) * (100 / USE_CASES.length)
    : minCenter + progress * (maxCenter - minCenter);

  return (
    <section
      id="helm"
      ref={sectionRef}
      className={`scroll-mt-20 relative w-full bg-[#0E0B0A] text-white ${
        reducedMotion ? "py-20 sm:py-28" : "h-[340vh] md:h-[380vh]"
      }`}
    >
      <div
        className={`${
          reducedMotion
            ? ""
            : "sticky top-0 flex min-h-screen w-full items-center py-20 sm:py-24"
        } px-4 sm:px-6 lg:px-8`}
      >
        <div className="mx-auto flex w-full max-w-[1300px] flex-col items-center gap-8 sm:gap-12 lg:gap-14 px-1 sm:px-4 lg:px-8">
          <div className="flex flex-col items-center gap-4 text-center max-w-2xl">
            <SectionBadge label="Use cases" variant="dark" />
            <h2 className="font-sans font-normal text-3xl sm:text-[44px] sm:leading-[1.15] tracking-[-0.02em] text-white">
              Who it&apos;s for, and what they get.
            </h2>
          </div>

          <div className="w-full flex flex-col gap-5 sm:gap-6">
            <div
              ref={tabScrollRef}
              className="w-full overflow-x-auto pb-2 -mx-1 px-1"
            >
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
                        data-tab-index={idx}
                        aria-selected={isActive}
                        onClick={() => handleTabClick(idx)}
                        className={`py-2 px-2 text-center font-medium text-sm sm:text-base leading-4 tracking-[-0.02em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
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
                    className="absolute top-0 h-5 w-0.5 bg-[#F4F3EF] will-change-[left]"
                    style={{ left: `${indicatorPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="h-px w-full bg-[#262323]" />

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-14 items-stretch">
              <div
                key={active.id}
                className="animate-tab-in flex flex-col justify-between gap-6 lg:py-1"
              >
                <div className="flex flex-col gap-4">
                  <span className="font-mono text-xs tracking-[0.08em] text-white/45">
                    {active.step} / 0{USE_CASES.length} — {active.label.toUpperCase()}
                  </span>
                  <h3 className="font-sans font-normal text-2xl sm:text-[32px] sm:leading-[40px] tracking-[-0.01em] text-white text-balance">
                    {active.headline}
                  </h3>
                </div>
                <p className="font-sans text-base leading-6 tracking-[-0.015em] text-white/80 max-w-xl">
                  {active.body}
                </p>
              </div>

              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[420px] rounded-2xl overflow-hidden">
                <img
                  src="/images/helm-class.avif"
                  alt="Athletes training together during a HYROX club session"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-700 ease-out"
                  style={{
                    transform: `scale(${1.0 + progress * 0.12})`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
