import { benefits } from "@/lib/content";
import Section from "./Section";
import Icon from "./Icon";

export default function Benefits() {
  return (
    <Section eyebrow="Why Right Track" title="Physio that comes to you" tone="dark">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
        {benefits.map((b) => (
          <div key={b.title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-5 lg:flex-col">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/20 text-mint"><Icon name={b.icon} size={21} /></span>
            <div>
              <h3 className="font-sans text-base font-bold">{b.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/60">{b.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
