import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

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
    <LegalPageShell
      title="Privacy Policy"
      updatedAt="Last updated: December 2026 (Placeholder for pilot preview)"
      sections={SECTIONS}
    />
  );
}
