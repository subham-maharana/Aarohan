import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SectionBadge } from "@/components/SectionBadge";
import { ProblemSection } from "@/components/ProblemSection";
import { PlatformTabs } from "@/components/PlatformTabs";
import { UseCasesSection } from "@/components/UseCasesSection";
import { WhyNowSection } from "@/components/WhyNowSection";
import { PilotRoadmapSection } from "@/components/PilotRoadmapSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { LiquidMetalBg } from "@/components/LiquidMetalBg";
import { InteractiveShowcase } from "@/components/InteractiveShowcase";
import { GsapAnimations } from "@/components/GsapAnimations";
import { BackToTop } from "@/components/BackToTop";

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen w-full bg-[#FAFAFA] text-[#0E0B0A]">
      <GsapAnimations />
      <Navbar />

      {/* Architectural Side Guide Lines with subtle monochrome pulses */}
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
                  <SectionBadge label="AI Health" />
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

        <ProblemSection />
        <PlatformTabs />
        <UseCasesSection />
        <WhyNowSection />
        <PilotRoadmapSection />
        <FaqSection />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
