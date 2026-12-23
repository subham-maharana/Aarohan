import { SectionBadge } from "./SectionBadge";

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

export function PilotRoadmapSection() {
  return (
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
  );
}
