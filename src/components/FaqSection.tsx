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
      className="scroll-mt-20 w-full bg-[#FAFAFA] py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-[1300px] flex-col lg:flex-row justify-between gap-12 lg:gap-20 px-1 sm:px-4 lg:px-8">
        <div data-animate="fade-up" className="lg:max-w-[348px] pt-2">
          <h2 className="font-sans font-normal text-3xl sm:text-[40px] sm:leading-[46px] tracking-[-0.02em] text-[#0E0B0A]">
            Have questions?
            <br />
            Find answers.
          </h2>
        </div>

        <div data-animate-group className="flex-1 max-w-[748px] divide-y divide-[#E8E6E0]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} data-animate="item" className="py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-inter font-medium text-base sm:text-lg leading-[26px] tracking-[-0.025em] text-[#0E0B0A] group-hover:text-[#0E0B0AB3] transition-colors">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative size-6 shrink-0 flex items-center justify-center"
                  >
                    <span className="h-[2px] w-4 rounded-full bg-[#0E0B0A]" />
                    <span
                      className={`absolute h-4 w-[2px] rounded-full bg-[#0E0B0A] transition-transform duration-200 ${
                        isOpen ? "scale-y-0" : "scale-y-100"
                      }`}
                    />
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-4 pr-6 font-inter text-sm sm:text-base leading-6 tracking-[-0.02em] text-[#0E0B0AA8]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
