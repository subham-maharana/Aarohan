"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GsapAnimations() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        isDesktop: "(min-width: 768px)",
      },
      (matchCtx) => {
        const conditions = matchCtx.conditions ?? {};
        if (!conditions.motion) return;
        const isDesktop = Boolean(conditions.isDesktop);

        const ctx = gsap.context(() => {
          // 1. Expressive staggered hero entrance (initial mount)
          const heroItems = gsap.utils.toArray<HTMLElement>(
            "[data-animate='hero']"
          );
          if (heroItems.length) {
            gsap.from(heroItems, {
              y: 28,
              opacity: 0,
              duration: 0.72,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform,opacity",
            });
          }

          // 2. Hero copy clear upward glide & fade on scroll down / return on scroll up
          const heroCopy = document.querySelector<HTMLElement>(
            "[data-animate='hero-copy']"
          );
          if (heroCopy) {
            gsap.to(heroCopy, {
              y: -86,
              opacity: 0.14,
              ease: "none",
              scrollTrigger: {
                trigger: heroCopy,
                start: "top 16%",
                end: "bottom top",
                scrub: 0.45,
              },
            });
          }

          // 3. Sculptural 3D perspective unfold on the hero Helm showcase stage
          const heroStage = document.querySelector<HTMLElement>(
            "[data-animate='hero-stage']"
          );
          if (heroStage) {
            gsap.fromTo(
              heroStage,
              {
                yPercent: 7,
                scale: 0.91,
                rotateX: isDesktop ? 9 : 4,
                transformPerspective: 1200,
                transformOrigin: "center top",
              },
              {
                yPercent: -6,
                scale: 1.01,
                rotateX: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: heroStage,
                  start: "top 95%",
                  end: "center 30%",
                  scrub: 0.5,
                },
              }
            );
          }

          // 4. Expressive bidirectional staggered reveal for grouped cards / rows
          const groups = gsap.utils.toArray<HTMLElement>("[data-animate-group]");
          groups.forEach((group) => {
            const items = group.querySelectorAll<HTMLElement>(
              "[data-animate='item']"
            );
            if (!items.length) return;

            gsap.fromTo(
              items,
              { y: 46, opacity: 0, scale: 0.94 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.68,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: group,
                  start: "top 88%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          });

          // 5. Noticeable layered column parallax on Problem cards (desktop only)
          if (isDesktop) {
            const parallaxGrids = gsap.utils.toArray<HTMLElement>(
              "[data-parallax-cards]"
            );
            parallaxGrids.forEach((grid) => {
              const cols = Array.from(grid.children) as HTMLElement[];
              const offsets = [30, -10, -48];
              cols.forEach((col, i) => {
                const targetY = offsets[i] ?? 0;
                gsap.fromTo(
                  col,
                  { y: -targetY * 0.55 },
                  {
                    y: targetY,
                    ease: "none",
                    scrollTrigger: {
                      trigger: grid,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: 0.55,
                    },
                  }
                );
              });
            });
          }

          // 6. Crisp bidirectional section headings / standalone reveals
          const singles = gsap.utils.toArray<HTMLElement>(
            "[data-animate='fade-up']"
          );
          singles.forEach((el) => {
            gsap.fromTo(
              el,
              { y: 36, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          });

          // 7. Problem Card 1: Heart-rate waveform dramatic sweep with scroll (down & up)
          const waveform = document.querySelector<HTMLElement>(
            "[data-animate='waveform']"
          );
          if (waveform) {
            const bars = waveform.querySelectorAll<HTMLElement>("span");
            gsap.fromTo(
              bars,
              { scaleY: 0.08, opacity: 0.15 },
              {
                scaleY: 1,
                opacity: 1,
                stagger: { each: 0.022, from: "start" },
                ease: "power2.out",
                scrollTrigger: {
                  trigger: waveform,
                  start: "top 92%",
                  end: "top 46%",
                  scrub: 0.45,
                },
              }
            );
          }

          // 8. Problem Card 3: Paired workout bars draw/rewind with scroll
          const pairedBars = gsap.utils.toArray<HTMLElement>(
            "[data-animate='paired-bars']"
          );
          pairedBars.forEach((row) => {
            const segments = row.querySelectorAll<HTMLElement>("div");
            gsap.fromTo(
              segments,
              { scaleX: 0, transformOrigin: "left center" },
              {
                scaleX: 1,
                stagger: 0.16,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: row,
                  start: "top 92%",
                  end: "top 54%",
                  scrub: 0.45,
                },
              }
            );
          });

          // 9. PlatformTabs: Dark icon visuals scale, glide & fade unmistakably with scroll
          const platformMedia = gsap.utils.toArray<HTMLElement>(
            "[data-animate='platform-media']"
          );
          platformMedia.forEach((img, i) => {
            gsap.fromTo(
              img,
              { scale: 0.84, yPercent: 9, opacity: 0.3 },
              {
                scale: 1.04,
                yPercent: -6,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: img,
                  start: `top ${94 - i * 3}%`,
                  end: "bottom 12%",
                  scrub: 0.5,
                },
              }
            );
          });

          // 10. Why Now: Metric count-ups scrub forward down / backward up
          const counters = gsap.utils.toArray<HTMLElement>("[data-count-to]");
          counters.forEach((el) => {
            const target = Number(el.dataset.countTo ?? 0);
            const suffix = el.dataset.countSuffix ?? "";
            if (!Number.isFinite(target) || target <= 0) return;

            const state = { val: 0 };
            gsap.to(state, {
              val: target,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                end: "top 58%",
                scrub: 0.4,
              },
              onUpdate: () => {
                el.textContent = `${Math.round(state.val)}${suffix}`;
              },
            });
          });

          // 11. Why Now: Growth curve draw + area fade scrub both ways
          const growthLine = document.querySelector<SVGPathElement>(
            "[data-animate='growth-line']"
          );
          if (growthLine && typeof growthLine.getTotalLength === "function") {
            const length = growthLine.getTotalLength();
            gsap.fromTo(
              growthLine,
              { strokeDasharray: length, strokeDashoffset: length },
              {
                strokeDashoffset: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: growthLine,
                  start: "top 92%",
                  end: "top 40%",
                  scrub: 0.5,
                },
              }
            );
          }

          const growthArea = document.querySelector<SVGPathElement>(
            "[data-animate='growth-area']"
          );
          if (growthArea) {
            gsap.fromTo(
              growthArea,
              { opacity: 0 },
              {
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: growthArea,
                  start: "top 86%",
                  end: "top 40%",
                  scrub: 0.5,
                },
              }
            );
          }

          // 12. Why Now: Stacked 3-layer bars & Coach Gate bar scrub both ways
          const layerBars = gsap.utils.toArray<HTMLElement>(
            "[data-animate='layer-bars']"
          );
          layerBars.forEach((group) => {
            const bars = group.querySelectorAll<HTMLElement>("span");
            gsap.fromTo(
              bars,
              { scaleX: 0, transformOrigin: "right center" },
              {
                scaleX: 1,
                stagger: 0.18,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: group,
                  start: "top 92%",
                  end: "top 55%",
                  scrub: 0.45,
                },
              }
            );
          });

          const coachBar = document.querySelector<HTMLElement>(
            "[data-animate='coach-bar']"
          );
          if (coachBar) {
            gsap.fromTo(
              coachBar,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: coachBar,
                  start: "top 92%",
                  end: "top 55%",
                  scrub: 0.45,
                },
              }
            );
          }

          // 13. Now/Next/Later ruler-tick dramatic wave cascade
          const rulers = gsap.utils.toArray<HTMLElement>("[data-animate='ruler']");
          rulers.forEach((ruler) => {
            const ticks = ruler.querySelectorAll<HTMLElement>("span");
            gsap.fromTo(
              ticks,
              { scaleY: 0.05, transformOrigin: "bottom center" },
              {
                scaleY: 1,
                stagger: { each: 0.03, from: "start" },
                ease: "power2.out",
                scrollTrigger: {
                  trigger: ruler,
                  start: "top 96%",
                  end: "top 60%",
                  scrub: 0.4,
                },
              }
            );
          });

          // 14. Footer architectural vector wordmark dramatic rise & scale
          const footerMark = document.querySelector<HTMLElement>(
            "[data-animate='footer-mark']"
          );
          if (footerMark) {
            gsap.fromTo(
              footerMark,
              { y: 74, scale: 0.94, opacity: 0.12 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: footerMark,
                  start: "top bottom",
                  end: "bottom bottom",
                  scrub: 0.5,
                },
              }
            );
          }
        });

        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener("load", onLoad);

        return () => {
          window.removeEventListener("load", onLoad);
          ctx.revert();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return null;
}
