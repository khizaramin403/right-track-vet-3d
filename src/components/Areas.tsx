"use client";
import { Collapse } from "antd";
import { MapPin, Phone } from "lucide-react";
import { areas, site } from "@/lib/content";
import Section from "./Section";

export default function Areas() {
  return (
    <Section id="areas" eyebrow="Areas covered" title="Across all of Yorkshire" intro={`Based in ${site.base} and fully mobile. Travel charges may apply for some areas.`} tone="cream">
      {/* Mobile: compact accordion (Ant Design) */}
      <div className="md:hidden">
        <Collapse
          accordion
          defaultActiveKey={["0"]}
          expandIconPosition="end"
          className="overflow-hidden rounded-2xl bg-white"
          items={areas.map((a, i) => ({
            key: String(i),
            label: <span className="flex items-center gap-2 font-bold"><MapPin size={16} className="text-brand" />{a.region}</span>,
            children: <Towns towns={a.towns} />,
          }))}
        />
      </div>

      {/* Desktop: grid */}
      <div className="hidden gap-5 md:grid md:grid-cols-4">
        {areas.map((a) => (
          <div key={a.region} className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 font-sans text-base font-bold"><MapPin size={17} className="text-brand" />{a.region}</h3>
            <div className="mt-4"><Towns towns={a.towns} /></div>
          </div>
        ))}
      </div>

      <p className="mt-6 flex flex-wrap items-center gap-x-2 text-sm text-ink/65">
        Not sure we cover you?
        <a href={site.phoneHref} className="inline-flex items-center gap-1 font-bold text-brand"><Phone size={14} />Call to check your area</a>
      </p>
    </Section>
  );
}

function Towns({ towns }: { towns: readonly string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {towns.map((t) => <span key={t} className="rounded-full bg-mint/25 px-3 py-1 text-xs font-semibold text-teal">{t}</span>)}
    </div>
  );
}
