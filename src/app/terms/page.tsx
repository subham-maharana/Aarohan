import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { AarohanLogo } from "@/components/AarohanLogo";

export const metadata: Metadata = {
  title: "Terms & Conditions — Aarohan (Demo)",
  description: "Draft terms and conditions for the Aarohan closed club pilot website.",
};

const SECTIONS = [
  {
    title: "1. Demo Notice",
    body: "These terms and conditions are placeholder demo copy for the Aarohan preview website. Final pilot agreements and legal terms will be supplied before commercial release.",
  },
  {
    title: "2. Scope of the Closed Pilot",
    body: "Helm is provided to early partner HYROX clubs as a pre-release pilot tool for capturing splits, effort, rest, and coach-reviewed training notes. Features may evolve based on pilot feedback.",
  },
  {
    title: "3. Not Medical or Clinical Advice",
    body: "Aarohan does not provide medical diagnosis, injury prediction, rehabilitation protocols, or clinical guidance. All training decisions remain the responsibility of the coach and athlete.",
  },
  {
    title: "4. Coach & Athlete Control",
    body: "In the current release, Aarohan does not issue autonomous programming changes. Suggested adjustments are drafted strictly for human review and approval.",
  },
  {
    title: "5. Intellectual Property",
    body: "All branding, interface previews, text, and visual assets presented on this preview site belong to Aarohan unless otherwise stated.",
  },
  {
    title: "6. Contact",
    body: "For inquiries about pilot terms, please email hello@aarohan.si (demo contact — replace before launch).",
  },
];

export default function TermsPage() {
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
            Terms &amp; Conditions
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
