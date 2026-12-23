import Link from "next/link";
import { AarohanLogo, AAROHAN_WORDMARK_PATHS } from "./AarohanLogo";
import { LiquidMetalBg } from "./LiquidMetalBg";

const FOOTER_COLUMNS = [
  {
    heading: "Platform",
    links: [
      { label: "Vision", href: "#vision" },
      { label: "Movement & Muscle", href: "#platform" },
      { label: "Individual Model", href: "#platform" },
      { label: "Agentic AI", href: "#platform" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Helm App", href: "#helm" },
      { label: "Why Now", href: "#evidence" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Join Club Pilot", href: "#pilot" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      id="pilot"
      className="scroll-mt-20 w-full bg-[#0E0B0A] text-[#F4F3EF] overflow-hidden"
    >
      {/* Pilot CTA Band */}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto w-full max-w-[1300px] overflow-hidden bg-[#161312] px-6 sm:px-8 py-20 sm:py-28 lg:py-32">
          <LiquidMetalBg
            variant="dark"
            speed={0.45}
            repetition={2}
            angle={68}
            className="absolute inset-0 size-full opacity-55"
          />
          <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-10 lg:gap-12">
            <h2 className="max-w-[500px] font-sans font-normal text-3xl sm:text-[44px] sm:leading-[50.6px] tracking-[-0.02em] text-white text-balance">
              Ready to bring individual attention to every session?
            </h2>
            <div className="flex flex-col justify-center gap-7 max-w-[470px]">
              <p className="font-sans text-base leading-6 tracking-[-0.02em] text-white/80">
                Start with Helm in your HYROX club—capture splits, effort, and
                rest with zero hardware required, alongside the wearable pilot.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="mailto:hello@aarohan.si?subject=Club%20Pilot%20Inquiry"
                  className="group relative inline-flex items-center justify-center p-[2px] rounded-md overflow-hidden shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
                >
                  <LiquidMetalBg
                    variant="border"
                    speed={0.85}
                    repetition={3}
                    className="absolute inset-0 size-full"
                  />
                  <span className="relative z-10 inline-flex items-center justify-center px-5 py-2 rounded-[4px] bg-[#F5F5F5] group-hover:bg-white font-mono uppercase text-sm leading-5 text-[#0E0B0A] transition-colors whitespace-nowrap">
                    Join Club Pilot
                  </span>
                </a>
                <a
                  href="#platform"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#0E0B0A] hover:bg-[#1A1614] border border-[#262323] font-mono uppercase text-sm leading-5 text-white transition-colors whitespace-nowrap"
                >
                  How It Works →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Links Row */}
      <div className="w-full border-t border-[#A8A8A833] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1300px] flex-col lg:flex-row justify-between gap-12 px-2 sm:px-4 lg:px-8 pt-14 sm:pt-18 pb-12 sm:pb-16">
          <div className="flex flex-col gap-4 max-w-[320px]">
            <Link href="/" className="w-fit">
              <AarohanLogo variant="dark" size="sm" />
            </Link>
            <p className="font-sans font-normal text-sm leading-[22px] text-white/65">
              Connecting what a coach intended, what an athlete did, and how
              their body responded—without hiding uncertainty.
            </p>
            <a
              href="mailto:hello@aarohan.si"
              className="font-mono text-xs text-white/75 hover:text-white transition-colors w-fit pt-1"
            >
              hello@aarohan.si
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-16">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="flex flex-col gap-3">
                <span className="font-mono uppercase text-xs leading-5 tracking-[0.06em] text-white/55">
                  {col.heading}
                </span>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <Link
                          href={link.href}
                          className="font-sans text-[15px] leading-6 tracking-[-0.02em] text-white/65 hover:text-white transition-colors"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="font-sans text-[15px] leading-6 tracking-[-0.02em] text-white/65 hover:text-white transition-colors"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Crisp Architectural Vector Wordmark with scroll-driven fade & lift */}
      <div className="w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-0 overflow-hidden">
        <div
          data-animate="footer-mark"
          className="relative mx-auto w-full max-w-[1300px] px-2 sm:px-4 lg:px-8 will-change-transform"
        >
          <svg
            viewBox="0 0 1800 240"
            fill="none"
            aria-hidden="true"
            className="w-full h-auto block select-none"
          >
            <defs>
              <linearGradient
                id="footerWordmarkFade"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#F4F3EF" stopOpacity="0.22" />
                <stop offset="72%" stopColor="#F4F3EF" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#F4F3EF" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <g fill="url(#footerWordmarkFade)">
              {AAROHAN_WORDMARK_PATHS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </svg>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="w-full border-t border-[#A8A8A833] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1300px] flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-2 sm:px-4 lg:px-8 py-6">
          <p className="font-sans text-sm leading-[22px] text-white/65">
            © 2026 Aarohan. All rights reserved.
          </p>
          <p className="font-mono text-xs leading-[22px] tracking-[0.06em] text-white/45 uppercase">
            Achieve Your Highest Potential
          </p>
        </div>
      </div>
    </footer>
  );
}
