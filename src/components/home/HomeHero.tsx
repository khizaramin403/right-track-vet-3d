"use client";
import Image from "next/image";
import { Button, Carousel } from "antd";
import { ArrowRightOutlined, DownloadOutlined, ArrowDownOutlined } from "@ant-design/icons";
import { home, site } from "@/lib/content";
import LinkButton from "../LinkButton";
import Scene3D from "../Scene3D";
import TiltCard from "../TiltCard";
import CircleBadge from "../CircleBadge";

const trust = ["NAVP Member", "Fully insured", "Dogs & Horses", "Yorkshire-wide"];

export default function HomeHero() {
  const { hero } = home;
  return (
    <section className="bg-airy relative isolate overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <Scene3D className="-z-10 inset-x-0 top-[35%] bottom-0 opacity-25 lg:inset-y-0 lg:top-0 lg:left-auto lg:right-[-6%] lg:w-[62%] lg:opacity-90" />

      <div className="container-x grid grid-cols-1 items-center gap-14 pt-32 pb-20 md:pt-40 lg:min-h-[100svh] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10 lg:pb-24">
        <div>
          <p className="eyebrow">Mobile veterinary physiotherapy</p>
          <h1 className="h-display mt-6 text-ink">
            Friendly and Reliable <span className="accent">Mobile Vet Physio</span> Services based in West Yorkshire
          </h1>
          <p className="lead mt-6 max-w-xl">{hero.text}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <LinkButton href="/contact" type="primary" size="large">Enquire Now <ArrowRightOutlined /></LinkButton>
            <Button size="large" href={site.referralForm} target="_blank" icon={<DownloadOutlined />} className="!bg-white/60">Download Referral Form</Button>
            <Button size="large" type="text" href="#services" icon={<ArrowDownOutlined />}>Explore Services</Button>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-ink/10 pt-6 text-sm text-ink/55">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand" />{t}</li>
            ))}
          </ul>
        </div>

        {/* Real photos in a floating 3D arch */}
        <div className="stage-3d relative mx-auto w-full max-w-[420px]">
          <TiltCard base="rotateY(-10deg) rotateX(4deg)" max={10}>
            <div className="absolute -inset-6 -z-10 arch bg-gradient-to-b from-mint/50 to-transparent blur-2xl" style={{ transform: "translateZ(-80px)" }} />
            <div className="shine arch overflow-hidden border-[6px] border-white shadow-[0_60px_120px_-40px_rgba(6,85,94,.55)]">
              <Carousel autoplay autoplaySpeed={4500} effect="fade" className="hero-carousel" dots>
                {hero.slides.map((s, i) => (
                  <div key={s.src}>
                    <div className="relative aspect-[3/4]">
                      <Image src={s.src} alt={s.alt} fill priority={i === 0} sizes="(max-width:1024px) 90vw, 420px" className="object-cover" />
                    </div>
                  </div>
                ))}
              </Carousel>
            </div>

            <div className="absolute -left-6 bottom-16 rounded-2xl border border-white/70 bg-white/80 px-5 py-4 shadow-[0_20px_50px_-20px_rgba(11,22,19,.35)] backdrop-blur-md md:-left-16" style={{ transform: "translateZ(90px)" }}>
              <p className="font-serif text-lg leading-none">Dogs <span className="accent">&amp;</span> Horses</p>
              <p className="mt-1.5 text-xs text-ink/55">Evidence-based physiotherapy</p>
            </div>
            <div className="absolute -right-4 top-10 md:-right-12" style={{ transform: "translateZ(70px)" }}>
              <CircleBadge />
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
