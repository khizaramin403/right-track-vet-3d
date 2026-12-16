import Image from "next/image";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/lib/content";
import HeroCanvas from "./HeroCanvas";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-24 pb-10 md:pt-32 md:pb-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_80%_30%,rgba(35,144,121,.35),transparent_70%)]" />
      <div className="container-x grid items-center gap-10 md:grid-cols-2 md:gap-12 gap-y-4">
        <div className="text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/10 px-3 py-1 text-xs font-semibold text-mint">
            <ShieldCheck size={14} /> NAVP registered · Fully insured
          </span>
          <h1 className="mt-5 text-[30px] leading-[1.15] font-bold sm:text-4xl md:text-5xl">
            Mobile vet physio for <span className="text-mint">dogs &amp; horses</span> across Yorkshire
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70 md:text-base">
            Evidence-based physiotherapy at your home or yard — getting your animals back on track.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand/90">
              Enquire now <ArrowRight size={16} />
            </a>
            <a href={site.phoneHref} className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-white/20 px-5 text-sm font-semibold text-white transition hover:border-mint hover:text-mint">
              <Phone size={15} /> {site.phone}
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[340px] md:max-w-[480px]">
          <HeroCanvas />
          <div className="absolute inset-[18%] overflow-hidden rounded-full border-4 border-white/10 shadow-2xl">
            <Image src="/images/abigail-horse.webp" alt="Abigail treating a horse" fill priority sizes="(max-width:768px) 70vw, 340px" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
