import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { AarohanLogo } from "@/components/AarohanLogo";

export const metadata: Metadata = {
  title: "Privacy Policy — Aarohan (Demo)",
  description: "Draft privacy policy for the Aarohan closed club pilot website.",
};

const SECTIONS = [
  {
    title: "1. Demo Notice",
    body: "This is a placeholder privacy policy prepared for the early-stage Aarohan website preview. Final legal text will be published prior to public onboarding.",
  },
  {
    title: "2. Information We Collect",
    body: "During the closed club pilot, Aarohan may collect contact details voluntarily shared by coaches and clubs, along with consented session splits, effort ratings, soreness notes, and rest intervals captured in Helm.",
  },
  {
    title: "3. Wearable Pilot & Optional Signals",
    body: "Participation in the surface EMG and IMU wearable pilot is strictly opt-in and separate from the core Helm club workflow. Additional signals such as sleep or heart rate are only used with explicit athlete permission.",
  },
  {
    title: "4. How We Use Data",
    body: "Pilot data is used solely to deliver session feedback to participating athletes and coaches, test forecast reliability against simple baselines, and surface missing data clearly as uncertainty.",
  },
  {
    title: "5. Data Retention & Deletion",
    body: "Clubs and athletes may request export or deletion of pilot records at any time by contacting our team during onboarding or via the demo contact address below.",
  },
  {
    title: "6. Contact",
    body: "For questions regarding this draft policy, reach out to hello@aarohan.si (demo contact — replace before launch).",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] text-[#0E0B0A]">
      <header className="w-full border-b border-[#A8A8A833] bg-[#FAFAFA]">
        <div className="mx-auto flex w-full max-w-[1300px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="shrink-0">
            <AarohanLogo variant="light" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-[#0E0B0A] hover:text-[#6B6B66] transition-colors"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[820px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col gap-4 pb-10 border-b border-[#E6E5E5]">
          <span className="inline-flex w-fit rounded-sm bg-[#0E0B0A10] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#0E0B0A]">
            Demo Content · Draft
          </span>
          <h1 className="font-sans font-normal text-3xl sm:text-[44px] sm:leading-[50.6px] tracking-[-0.02em] text-[#0E0B0A]">
            Privacy Policy
          </h1>
          <p className="font-mono text-xs text-[#6B6B66]">
            Last updated: December 2026 (Placeholder for pilot preview)
          </p>
        </div>

        <div className="flex flex-col divide-y divide-[#E6E5E5] pt-4">
          {SECTIONS.map((section) => (
            <section key={section.title} className="py-7 flex flex-col gap-2.5">
              <h2 className="font-sans font-medium text-lg text-[#0E0B0A]">
                {section.title}
              </h2>
              <p className="font-sans text-sm sm:text-base leading-6 text-[#5C5C57]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
