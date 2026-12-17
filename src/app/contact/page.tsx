import type { Metadata } from "next";
import ContactView from "@/components/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a session or ask Abigail anything about your animal's needs — mobile vet physio across Yorkshire.",
};

export default function Contact() {
  return <ContactView />;
}
