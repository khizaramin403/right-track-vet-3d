import type { Metadata } from "next";
import AboutView from "@/components/AboutView";

export const metadata: Metadata = {
  title: "About Abigail",
  description: "Meet Abigail Barlow (BSc Hons) MNAVP, fully qualified and insured mobile Veterinary Physiotherapist based in Halifax, West Yorkshire.",
};

export default function About() {
  return <AboutView />;
}
