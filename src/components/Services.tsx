import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { services } from "@/lib/content";
import Section from "./Section";
import TiltCard from "./TiltCard";

export default function Services() {
  return (
    <Section id="services" eyebrow="Services" title="Specialist care for dogs and horses" intro="Tailored rehabilitation and maintenance — all delivered at your home or yard.">
      <div className="grid gap-5 md:grid-cols-2 md:gap-8">
        {services.map((s) => (
          <TiltCard key={s.key}>
            <article className="h-full overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-sm">
              <div className="relative aspect-[16/10]">
                <Image src={s.image} alt={s.title} fill sizes="(max-width:768px) 100vw, 560px" className="object-cover" />
              </div>
              <div className="p-5 md:p-7">
                <h3 className="text-xl font-bold md:text-2xl">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{s.text}</p>
                <ul className="mt-4 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm font-semibold">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-mint/40 text-brand"><Check size={13} /></span>{p}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:gap-2.5 transition-all">
                  Book a session <ArrowRight size={15} />
                </a>
              </div>
            </article>
          </TiltCard>
        ))}
      </div>
    </Section>
  );
}
