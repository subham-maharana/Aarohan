import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AarohanLogo } from "@/components/AarohanLogo";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] text-[#0E0B0A] flex flex-col">
      <header className="w-full border-b border-[#A8A8A833] bg-[#FAFAFA]">
        <div className="mx-auto flex w-full max-w-[1300px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="shrink-0">
            <AarohanLogo variant="light" />
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center gap-6">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#6B6B66]">
          Error 404
        </span>
        <h1 className="font-sans font-normal text-3xl sm:text-5xl tracking-[-0.02em] text-[#0E0B0A]">
          Page not found
        </h1>
        <p className="font-sans text-base text-[#5C5C57] max-w-md">
          The page you are looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0E0B0A] hover:bg-[#24201E] font-mono text-xs uppercase tracking-[0.06em] text-white transition-colors"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to Home
        </Link>
      </main>
    </div>
  );
}
