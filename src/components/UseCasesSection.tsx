"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionBadge } from "./SectionBadge";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const USE_CASES = [
  {
    id: "recovery",
    label: "Recovery",
    headline: "Long-term vision: support independent movement throughout life.",
    body: "Rehabilitation and healthy ageing require separate evidence and safeguards, and remain outside V1 scope—but the same personal response modeling underpins our long-term ambition.",
    image: "/images/usecase-01-recovery.webp",
    alt: "Athletes wearing leg recovery sleeves stretching outdoors after a session",
  },
  {
    id: "athletes",
    label: "Athletes",
    headline: "See your progress and share the context raw splits miss.",
    body: "Athletes log effort, soreness, fuelling, and travel alongside their session history. Every forecast highlights missing data as explicit uncertainty instead of hiding gaps.",
    image: "/images/usecase-02-athletes.webp",
    alt: "Track athletes sprinting side by side during an indoor race",
  },
  {
    id: "clubs",
    label: "HYROX Clubs",
    headline: "Know who got no rest, and how often—during a busy class.",
    body: "Helm captures splits, effort, and rest with minimal coach work, then highlights paired athletes whose session diverged from the plan. The coach decides whether to change the pairing—independently of the hardware pilot.",
    image: "/images/usecase-03-hyrox.webp",
    alt: "Athletes running along the track during a HYROX event with cheering crowds",
  },
  {
    id: "coaches",
    label: "Head Coaches",
    headline: "One review brief before every block, with you in control.",
    body: "Aarohan flags athletes whose response drifted from baseline, drafts a coach-approved adjustment, and tracks whether the change improved subsequent sessions.",
    image: "/images/usecase-04-coaches.webp",
    alt: "Head coach attentively observing athletes during training",
  },
  {
    id: "pilot",
    label: "Wearable Pilot",
    headline: "Isolate what motion and surface EMG truly add.",
    body: "A smaller consenting group tests the wearable in parallel. We compare timing alone, timing plus motion, and timing plus motion and EMG against simple baselines.",
    image: "/images/usecase-05-pilot.webp",
    alt: "Close-up of a wearable smartwatch tracking a high-intensity interval workout",
  },
];

export function UseCasesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const tabScrollRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollDriven, setScrollDriven] = useState(false);

  const minCenter = 100 / (USE_CASES.length * 2);
  const maxCenter = 100 - minCenter;

  const applyProgressStyles = (p: number, animateScale: boolean) => {
    const pct = minCenter + p * (maxCenter - minCenter);
    if (needleRef.current) {
      needleRef.current.style.left = `${pct}%`;
    }
    const scaleVal = animateScale ? `scale(${1.0 + p * 0.1})` : "";
    for (let i = 0; i < imgRefs.current.length; i++) {
      const img = imgRefs.current[i];
      if (img) img.style.transform = scaleVal;
    }
  };

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const isDesktop = Boolean(ctx.conditions?.desktop);
        const allowMotion = Boolean(ctx.conditions?.motion);
        setScrollDriven(allowMotion);

        if (!allowMotion || !sectionRef.current) {
          triggerRef.current = null;
          return;
        }

        const steps = USE_CASES.length - 1;
        const perStep = isDesktop ? 420 : 320;
        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${steps * perStep}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.2,
          snap: {
            snapTo: 1 / steps,
            directional: true,
            duration: { min: 0.18, max: 0.35 },
            delay: 0.04,
            ease: "power2.inOut",
            inertia: false,
          },
          onUpdate: (self) => {
            const p = Math.max(0, Math.min(1, self.progress));
            applyProgressStyles(p, true);
            const nextIdx = Math.round(p * steps);
            setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        });

        triggerRef.current = st;
        requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => {
          st.kill();
          triggerRef.current = null;
        };
      }
    );

    return () => mm.revert();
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
    const steps = USE_CASES.length - 1;
    const st = triggerRef.current;
    if (!st || !scrollDriven) {
      applyProgressStyles(idx / steps, false);
      return;
    }
    const targetProgress = idx / steps;
    const scrollY = st.start + (st.end - st.start) * targetProgress;
    if (window.__lenis) {
      window.__lenis.scrollTo(scrollY, { duration: 0.75 });
    } else {
      window.scrollTo({ top: scrollY, behavior: "smooth" });
    }
  };

  const active = USE_CASES[activeIndex];
  const initialNeedlePercent = (activeIndex + 0.5) * (100 / USE_CASES.length);

  return (
    <section
      id="helm"
      ref={sectionRef}
      className={`scroll-mt-20 relative w-full bg-[#0E0B0A] text-white ${
        scrollDriven
          ? "flex h-[100svh] flex-col py-4 sm:py-6"
          : "py-16 sm:py-24"
      } px-4 sm:px-6 lg:px-8`}
    >
      <div
        className={`mx-auto flex w-full max-w-[1300px] flex-col items-center gap-3.5 sm:gap-5 lg:gap-7 px-1 sm:px-4 lg:px-8 ${
          scrollDriven ? "flex-1 min-h-0" : ""
        }`}
      >
          <div className="flex flex-col items-center gap-2 sm:gap-3 text-center max-w-2xl shrink-0">
            <SectionBadge label="Use cases" variant="dark" />
            <h2 className="font-sans font-normal text-[26px] leading-[1.12] sm:text-4xl lg:text-[44px] tracking-[-0.02em] text-white">
              Who it&apos;s for, and what they get.
            </h2>
          </div>

          <div
            className={`w-full flex flex-col gap-3 sm:gap-5 lg:gap-6 ${
              scrollDriven ? "flex-1 min-h-0" : ""
            }`}
          >
            <div
              ref={tabScrollRef}
              className="w-full overflow-x-auto pb-0.5 -mx-1 px-1 shrink-0"
            >
              <div className="min-w-[540px]">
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
                        className={`py-1.5 sm:py-2 px-2 text-center font-medium text-sm sm:text-base leading-4 tracking-[-0.02em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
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

                <div className="relative mt-2.5 sm:mt-4 h-5 w-full overflow-hidden">
                  <div className="ruler-ticks absolute inset-x-0 bottom-0 h-3.5" />
                  <div
                    ref={needleRef}
                    className={`absolute top-0 h-5 w-0.5 bg-[#F4F3EF] will-change-[left] ${
                      scrollDriven ? "" : "transition-[left] duration-300 ease-out"
                    }`}
                    style={
                      scrollDriven
                        ? { left: `${minCenter}%` }
                        : { left: `${initialNeedlePercent}%` }
                    }
                  />
                </div>
              </div>
            </div>

            <div className="h-px w-full bg-[#262323] shrink-0" />

            <div
              className={`flex flex-col lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-3.5 sm:gap-6 lg:gap-12 lg:items-stretch ${
                scrollDriven ? "flex-1 min-h-0" : ""
              }`}
            >
              <div
                key={active.id}
                className="flex flex-col lg:justify-between gap-2 sm:gap-4 lg:gap-6 shrink-0 lg:py-2"
              >
                <h3
                  className="animate-tab-in font-sans font-normal text-xl leading-[1.2] sm:text-2xl lg:text-[32px] lg:leading-[40px] tracking-[-0.01em] text-white text-balance"
                  style={{ animationDuration: "0.4s" }}
                >
                  {active.headline}
                </h3>
                <p
                  className="animate-tab-in font-sans text-[13.5px] leading-5 sm:text-base sm:leading-6 tracking-[-0.015em] text-white/80 max-w-xl"
                  style={{ animationDuration: "0.45s", animationDelay: "70ms" }}
                >
                  {active.body}
                </p>
              </div>

              <div
                className={`relative w-full rounded-2xl overflow-hidden bg-[#161312] ${
                  scrollDriven
                    ? "flex-1 min-h-[180px] lg:h-full lg:min-h-[340px]"
                    : "aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                }`}
              >
                {USE_CASES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <img
                      key={item.id}
                      ref={(el) => {
                        imgRefs.current[idx] = el;
                      }}
                      src={item.image}
                      alt={item.alt}
                      width={1200}
                      height={800}
                      loading={idx === 0 ? "eager" : "lazy"}
                      decoding="async"
                      aria-hidden={!isActive}
                      className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ease-out will-change-transform ${
                        isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                      }`}
                    />
                  );
                })}
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
