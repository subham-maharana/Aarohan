import { SectionBadge } from "./SectionBadge";

const STEPS = [
  {
    code: "01 · MOVEMENT & MUSCLE",
    title: "See fatigue before pace drops.",
    description:
      "Computer vision tracks cadence and range of motion. Our proposed wearable pairs surface EMG with an IMU beyond the camera's view.",
    image: "/images/platform-01-sensing.webp",
    alt: "Biomechanical leg motion and muscle signal sensing illustration",
  },
  {
    code: "02 · INDIVIDUAL MODEL",
    title: "Learn how each body responds.",
    description:
      "Combines training history, sleep, and cardiovascular signals with athlete feedback on effort, soreness, fuelling, and travel.",
    image: "/images/platform-02-model.webp",
    alt: "Glass human torso with glowing heart and orbiting AI signal spheres",
  },
  {
    code: "03 · AGENTIC COACHING AI",
    title: "Coach-reviewed decisions.",
    description:
      "Flags unexpected shifts, asks the athlete for context, suggests an adjustment for coach approval, and checks the outcome next session.",
    image: "/images/platform-03-coaching.webp",
    alt: "Glass running athlete silhouette with illuminated joint sensors in motion",
  },
];

export function PlatformTabs() {
  return (
    <section
      id="platform"
      className="scroll-mt-20 w-full bg-white pb-20 sm:pb-28 border-t border-[#A8A8A833]"
    >
      <div className="mx-auto flex w-full max-w-[1300px] flex-col lg:flex-row lg:items-end justify-between gap-6 px-5 sm:px-8 pt-20 sm:pt-24 pb-12 sm:pb-16">
        <div data-animate="fade-up" className="flex flex-col gap-4 max-w-[689px]">
          <SectionBadge label="How it works" />
          <h2 className="font-sans font-normal text-3xl sm:text-[44px] sm:leading-[50.6px] tracking-[-0.02em] text-[#0E0B0A]">
            One loop to observe, predict, and improve.
          </h2>
        </div>
        <p
          data-animate="fade-up"
          className="font-sans font-normal text-base sm:text-lg leading-[1.45] tracking-[-0.01em] text-[#6B6B66] lg:text-right max-w-[380px] text-pretty"
        >
          Missing data stays visible as explicit uncertainty—never hidden behind
          false precision.
        </p>
      </div>

      <div className="w-full border-y border-[#A8A8A833]">
        <div
          data-animate-group
          className="mx-auto grid w-full max-w-[1300px] grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#A8A8A833]"
        >
          {STEPS.map((step) => (
            <article
              key={step.code}
              data-animate="item"
              className="flex flex-col gap-6 sm:gap-8 p-6 sm:p-8 bg-white"
            >
              <div className="flex flex-col gap-3">
                <span className="font-sans font-medium text-sm leading-5.5 text-[#0E0B0A]">
                  {step.code}
                </span>
                <div className="group aspect-[1.34444/1] w-full overflow-hidden bg-[#000000] p-6 sm:p-8 flex items-center justify-center">
                  <img
                    data-animate="platform-media"
                    src={step.image}
                    alt={step.alt}
                    width={800}
                    height={595}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-contain will-change-transform transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="font-sans font-medium text-lg leading-6.5 tracking-[-0.025em] text-[#0E0B0A]">
                  {step.title}
                </h3>
                <p className="font-sans text-sm leading-5.5 text-[#0E0B0AA8]">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
