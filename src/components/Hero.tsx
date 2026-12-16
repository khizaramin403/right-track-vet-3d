import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/lib/content";
import HeroCanvas from "./HeroCanvas";
import HeroSlides from "./HeroSlides";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink pb-12 pt-28 md:min-h-[92vh] md:items-center md:pb-20">
      {/* Real photography, crossfading */}
      <HeroSlides />

      {/* Brand overlay: strong at the bottom on mobile (text sits there), on the left on desktop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/20 md:bg-gradient-to-r md:from-ink md:via-ink/70 md:to-ink/10" />

      {/* Subtle 3D layer — desktop only, keeps phones fast and the photo clear */}
      <div className="pointer-events-none absolute inset-y-0 -right-[8%] -z-10 hidden w-[42%] opacity-60 lg:block">
        <HeroCanvas />
      </div>

      <div className="container-x">
        <div className="max-w-xl text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-ink/40 px-3 py-1 text-xs font-semibold text-mint backdrop-blur">
            <ShieldCheck size={14} /> NAVP registered · Fully insured
          </span>
          <h1 className="mt-4 text-[30px] font-bold leading-[1.15] sm:text-4xl md:text-[52px]">
            Mobile vet physio for <span className="text-mint">dogs &amp; horses</span> across Yorkshire
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75 md:text-base">
            Evidence-based physiotherapy at your home or yard — getting your animals back on track.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand/90">
              Enquire now <ArrowRight size={16} />
            </a>
            <a href={site.phoneHref} className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-white/25 bg-ink/30 px-5 text-sm font-semibold text-white backdrop-blur transition hover:border-mint hover:text-mint">
              <Phone size={15} /> {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
