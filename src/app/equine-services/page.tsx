import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { equine } from "@/lib/content";

export const metadata: Metadata = equine.meta;

export default function Page() {
  return <ServicePage data={equine} />;
}
