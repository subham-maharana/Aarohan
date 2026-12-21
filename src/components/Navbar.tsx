"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AarohanLogo } from "./AarohanLogo";
import { LiquidMetalBg } from "./LiquidMetalBg";

const NAV_LINKS = [
  { label: "Vision", href: "#vision" },
  { label: "Platform", href: "#platform" },
  { label: "Helm App", href: "#helm" },
  { label: "Evidence", href: "#evidence" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#A8A8A833]">
      <div className="mx-auto flex w-full max-w-[1300px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
        <a
          href="#top"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E0B0A] rounded-sm"
          onClick={() => setMenuOpen(false)}
        >
          <AarohanLogo variant="light" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 lg:gap-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-md font-mono uppercase text-sm leading-5 text-[#0E0B0A] hover:bg-[#0E0B0A0D] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center justify-end shrink-0">
          <a href="#pilot" className="group inline-block">
            <div className="relative flex items-center justify-center p-[2px] rounded-md overflow-hidden shadow-[0_2px_4px_rgba(0,0,0,0.12),0_1px_2px_-1px_rgba(0,0,0,0.08)]">
              <LiquidMetalBg
                variant="border"
                speed={0.9}
                repetition={3}
                className="absolute inset-0 size-full"
              />
              <span className="relative z-10 inline-flex items-center justify-center px-5 py-2 rounded-[4px] bg-[#0E0B0A] group-hover:bg-[#1E1A18] transition-colors font-mono uppercase text-sm leading-5 text-[#FAFAFA] whitespace-nowrap">
                Join Club Pilot
              </span>
            </div>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="md:hidden inline-flex items-center justify-center size-10 rounded-md text-[#0E0B0A] hover:bg-[#0E0B0A0D] transition-colors"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#A8A8A833] bg-[#FAFAFA]">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex flex-col gap-1 px-4 py-4 max-w-[1300px]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 rounded-md font-mono uppercase text-sm leading-5 text-[#0E0B0A] hover:bg-[#0E0B0A0D] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#pilot"
              onClick={() => setMenuOpen(false)}
              className="mt-2 relative flex items-center justify-center p-[2px] rounded-md overflow-hidden"
            >
              <LiquidMetalBg
                variant="border"
                speed={0.9}
                repetition={3}
                className="absolute inset-0 size-full"
              />
              <span className="relative z-10 w-full inline-flex items-center justify-center px-5 py-2.5 rounded-[4px] bg-[#0E0B0A] hover:bg-[#1E1A18] transition-colors font-mono uppercase text-sm leading-5 text-white">
                Join Club Pilot
              </span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
