"use client";
import dynamic from "next/dynamic";

// WebGL scene loads client-only, after the HTML paints — never blocks content or SEO.
const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false, loading: () => null });

export default function Scene3D({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute ${className}`} aria-hidden>
      <HeroScene />
    </div>
  );
}
