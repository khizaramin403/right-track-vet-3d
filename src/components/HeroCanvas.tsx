"use client";
import dynamic from "next/dynamic";

// 3D is loaded client-only and after the HTML paints — never blocks content or SEO.
const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false, loading: () => null });

export default function HeroCanvas() {
  return <HeroScene />;
}
