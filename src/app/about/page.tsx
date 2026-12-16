import type { Metadata } from "next";
import Image from "next/image";
import { about } from "@/lib/content";
import Icon from "@/components/Icon";
import Contact from "@/components/Contact";

export const metadata: Metadata = { title: "About Abigail", description: "Meet Abigail Barlow BSc (Hons) MNAVP, mobile veterinary physiotherapist based in Halifax, West Yorkshire." };

export default function About() {
  return (
    <>
      <section className="bg-ink pt-24 pb-12 text-white md:pt-32 md:pb-20">
        <div className="container-x grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <div>
            <p className="eyebrow !text-mint">Meet your physiotherapist</p>
            <h1 className="mt-3 text-3xl font-bold md:text-5xl">{about.name}</h1>
            <p className="mt-2 text-sm font-semibold text-mint">{about.creds}</p>
            <p className="mt-4 max-w-md text-[15px] text-white/70">{about.intro}</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {about.images.map((src, i) => (
              <div key={src} className={`relative overflow-hidden rounded-2xl ${i === 1 ? "aspect-[3/4] translate-y-6" : "aspect-[3/4]"}`}>
                <Image src={src} alt={`${about.name} at work`} fill priority={i === 0} sizes="(max-width:768px) 33vw, 180px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-offwhite py-14 md:py-24">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {about.points.map((p) => (
            <div key={p.title} className="rounded-2xl border border-ink/5 bg-white p-5 shadow-sm md:p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand"><Icon name={p.icon} size={20} /></span>
              <h2 className="mt-4 font-sans text-base font-bold">{p.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{p.text}</p>
            </div>
          ))}
        </div>
      </section>
      <Contact />
    </>
  );
}
