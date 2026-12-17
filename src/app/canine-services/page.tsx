import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { canine } from "@/lib/content";

export const metadata: Metadata = canine.meta;

export default function Page() {
  return <ServicePage data={canine} />;
}
