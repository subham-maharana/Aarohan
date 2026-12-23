import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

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
    <LegalPageShell
      title="Terms & Conditions"
      updatedAt="Last updated: December 2026 (Placeholder for pilot preview)"
      sections={SECTIONS}
    />
  );
}
