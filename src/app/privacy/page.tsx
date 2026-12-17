import type { Metadata } from "next";
import LegalView from "@/components/LegalView";
import { privacy } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy Policy", description: privacy.intro };

export default function Privacy() {
  return <LegalView title="Privacy Policy" {...privacy} other={{ label: "Terms & Conditions", href: "/terms" }} />;
}
