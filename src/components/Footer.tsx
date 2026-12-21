import { AarohanLogo } from "./AarohanLogo";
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
      {
        label: "Evidence Index",
        href: "https://github.com/aiaarohan0-arch/aarohan-strategy/blob/main/evidence/README.md",
        external: true,
      },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Join Club Pilot", href: "#pilot" },
      { label: "Privacy Policy", href: "#pilot" },
      { label: "Terms & Conditions", href: "#pilot" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      id="pilot"
      className="scroll-mt-20 w-full bg-[#0E0B0A] text-[#F4F3EF]"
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
              <p className="font-inter text-base leading-6 tracking-[-0.02em] text-white/80">
                Start with Helm in your HYROX club—capture splits, effort, and
                rest with zero hardware required, alongside the wearable pilot.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#top"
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
                  href="https://github.com/aiaarohan0-arch/aarohan-strategy/blob/main/evidence/README.md"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#0E0B0A] hover:bg-[#1A1614] border border-[#262323] font-mono uppercase text-sm leading-5 text-white transition-colors whitespace-nowrap"
                >
                  Read Evidence →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Links Row */}
      <div className="w-full border-t border-[#A8A8A833] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1300px] flex-col lg:flex-row justify-between gap-12 px-2 sm:px-4 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col gap-4 max-w-[320px]">
            <a href="#top" className="w-fit">
              <AarohanLogo variant="dark" size="sm" />
            </a>
            <p className="font-inter font-medium text-sm leading-[22px] text-white/70">
              Connecting what a coach intended, what an athlete did, and how
              their body responded—without hiding uncertainty.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-16">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="flex flex-col gap-3">
                <span className="font-mono uppercase text-sm leading-5 text-white/70">
                  {col.heading}
                </span>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer" : undefined}
                        className="font-inter text-[15px] leading-6 tracking-[-0.02em] text-white/50 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="w-full border-t border-[#A8A8A833] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1300px] flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-2 sm:px-4 lg:px-8 py-6">
          <p className="font-inter text-sm leading-[22px] text-white/70">
            © 2026 Aarohan. All rights reserved.
          </p>
          <p className="font-mono text-xs leading-[22px] tracking-[0.06em] text-white/50 uppercase">
            Achieve Your Highest Potential
          </p>
        </div>
      </div>
    </footer>
  );
}
