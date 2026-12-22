"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What does Aarohan actually do?",
    a: "Aarohan connects what a coach intended, what an athlete did, and how their body responded. In HYROX clubs, Helm captures splits, effort, and rest with minimal coach work, highlights athletes whose session diverged from the plan, and surfaces context so coaches decide what changes next.",
  },
  {
    q: "Do clubs need the wearable hardware to start?",
    a: "No. Helm runs independently of the hardware pilot. Clubs can capture splits, effort, rest, and paired-workout divergence right away using the software workflow alone, while a smaller consenting group tests the wearable in parallel.",
  },
  {
    q: "How does Aarohan handle missing sleep or wearable data?",
    a: "Missing data remains visible as explicit uncertainty rather than being hidden behind a single point estimate. When sleep or wearable syncs are absent, confidence bands widen automatically.",
  },
  {
    q: "Does the AI change programming automatically?",
    a: "No. In V1, Aarohan flags unexpected shifts, asks the athlete for context, and suggests an adjustment for coach review. Coaches stay in control of every decision.",
  },
  {
    q: "What does the surface EMG + IMU wearable pilot test?",
    a: "The proposed wearable combines surface EMG (measuring electrical activity near a muscle) with an IMU (measuring motion) to test whether muscle-activity changes at a similar output help predict a drop in performance—comparing timing alone, timing plus motion, and timing plus motion and EMG.",
  },
  {
    q: "What is out of scope for the first release?",
    a: "The first release excludes autonomous programming, injury prediction, and clinical guidance. Rehabilitation and healthy ageing require separate evidence and safeguards.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 relative z-20 w-full bg-[#FAFAFA] py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-[1300px] flex-col lg:flex-row justify-between gap-12 lg:gap-20 px-1 sm:px-4 lg:px-8">
        <div data-animate="fade-up" className="lg:max-w-[348px] pt-2">
          <h2 className="font-sans font-normal text-3xl sm:text-[40px] sm:leading-[46px] tracking-[-0.02em] text-[#0E0B0A]">
            Have questions?
            <br />
            Find answers.
          </h2>
        </div>

        <div
          data-animate-group
          className="flex-1 max-w-[748px] divide-y divide-[#E8E6E0]"
        >
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.q} data-animate="item" className="py-5 sm:py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0B0A] rounded-md py-1"
                >
                  <span className="font-sans font-medium text-base sm:text-lg leading-[26px] tracking-[-0.025em] text-[#0E0B0A] group-hover:text-[#0E0B0AB3] transition-colors">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`relative size-8 shrink-0 rounded-full flex items-center justify-center transition-colors duration-200 ${
                      isOpen
                        ? "bg-[#0E0B0A] text-white"
                        : "bg-[#0E0B0A0A] text-[#0E0B0A] group-hover:bg-[#0E0B0A14]"
                    }`}
                  >
                    <span className="h-[1.8px] w-3.5 rounded-full bg-current transition-transform duration-300" />
                    <span
                      className={`absolute h-3.5 w-[1.8px] rounded-full bg-current transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-90 scale-0" : "rotate-0 scale-100"
                      }`}
                    />
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 pr-10 font-sans text-sm sm:text-base leading-6 tracking-[-0.02em] text-[#0E0B0AA8]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
