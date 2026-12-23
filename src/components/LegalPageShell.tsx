import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AarohanLogo } from "@/components/AarohanLogo";

interface LegalSection {
  title: string;
  body: string;
}

interface LegalPageShellProps {
  title: string;
  updatedAt: string;
  sections: LegalSection[];
}

export function LegalPageShell({
  title,
  updatedAt,
  sections,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] text-[#0E0B0A] flex flex-col">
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

      <main className="flex-1 mx-auto w-full max-w-[820px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col gap-4 pb-10 border-b border-[#E6E5E5]">
          <span className="inline-flex w-fit rounded-sm bg-[#0E0B0A10] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#0E0B0A]">
            Demo Content · Draft
          </span>
          <h1 className="font-sans font-normal text-3xl sm:text-[44px] sm:leading-[50.6px] tracking-[-0.02em] text-[#0E0B0A]">
            {title}
          </h1>
          <p className="font-mono text-xs text-[#6B6B66]">{updatedAt}</p>
        </div>

        <div className="flex flex-col divide-y divide-[#E6E5E5] pt-4">
          {sections.map((section) => (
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

      <footer className="w-full border-t border-[#A8A8A833] bg-[#FAFAFA]">
        <div className="mx-auto flex w-full max-w-[1300px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-6">
          <p className="font-sans text-xs text-[#6B6B66]">
            © 2026 Aarohan. All rights reserved.
          </p>
          <div className="flex items-center gap-5 font-mono text-xs uppercase tracking-[0.06em] text-[#5C5C57]">
            <Link href="/privacy" className="hover:text-[#0E0B0A] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#0E0B0A] transition-colors">
              Terms
            </Link>
            <Link href="/" className="hover:text-[#0E0B0A] transition-colors">
              Home
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
