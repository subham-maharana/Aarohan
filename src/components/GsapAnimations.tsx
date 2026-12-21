"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GsapAnimations() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // 1. Minimal staggered hero entrance
        const heroItems = gsap.utils.toArray<HTMLElement>("[data-animate='hero']");
        if (heroItems.length) {
          gsap.from(heroItems, {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }

        // 2. Gentle scroll-scrubbed depth on the hero showcase stage
        const heroStage = document.querySelector<HTMLElement>(
          "[data-animate='hero-stage']"
        );
        if (heroStage) {
          gsap.to(heroStage, {
            yPercent: -3.5,
            ease: "none",
            scrollTrigger: {
              trigger: heroStage,
              start: "top 80%",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        }

        // 3. Minimal staggered reveal for grouped cards / rows
        const groups = gsap.utils.toArray<HTMLElement>("[data-animate-group]");
        groups.forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>(
            "[data-animate='item']"
          );
          if (!items.length) return;

          gsap.from(items, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 85%",
              once: true,
            },
          });
        });

        // 4. Individual section headings / standalone reveals
        const singles = gsap.utils.toArray<HTMLElement>("[data-animate='fade-up']");
        singles.forEach((el) => {
          gsap.from(el, {
            y: 18,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });
      });

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return null;
}
