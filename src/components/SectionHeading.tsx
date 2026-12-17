"use client";
import Reveal from "./Reveal";
import { Accent } from "./PageHero";

export default function SectionHeading({ eyebrow, title, accent, text, center, dark }: {
  eyebrow?: string; title: string; accent?: string; text?: string; center?: boolean; dark?: boolean;
}) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {eyebrow && <p className={`eyebrow ${dark ? "!text-mint" : ""}`}>{eyebrow}</p>}
      <h2 className={`h-section mt-5 ${dark ? "text-white [&_.accent]:!text-mint" : "text-ink"}`}><Accent text={title} accent={accent} /></h2>
      {text && <p className={`lead mt-5 ${center ? "mx-auto max-w-2xl" : ""} ${dark ? "!text-white/60" : ""}`}>{text}</p>}
    </Reveal>
  );
}
