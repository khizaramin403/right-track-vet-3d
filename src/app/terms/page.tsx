import type { Metadata } from "next";
import LegalView from "@/components/LegalView";
import { terms } from "@/lib/content";

export const metadata: Metadata = { title: "Terms & Conditions", description: terms.intro };

export default function Terms() {
  return <LegalView title="Terms & Conditions" {...terms} other={{ label: "Privacy Policy", href: "/privacy" }} />;
}
