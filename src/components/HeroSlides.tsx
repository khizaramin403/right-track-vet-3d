"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Slide = { src: string; alt: string; pos: string };

// Real session photos. Landscape shots for wide screens, portrait shots for phones,
// so each one fills the hero without heavy cropping. `pos` keeps the subject in frame.
const desktop: Slide[] = [
  { src: "/images/photo-1.webp", alt: "Abigail treating a horse in its stable", pos: "50% 35%" },
  { src: "/images/abigail-horse.webp", alt: "Abigail with a horse at the stable door", pos: "50% 40%" },
  { src: "/images/equine-service.webp", alt: "Equine physiotherapy session in a field", pos: "50% 40%" },
];
const mobile: Slide[] = [
  { src: "/images/photo-2.webp", alt: "Abigail with a happy golden retriever", pos: "50% 30%" },
  { src: "/images/photo-3.webp", alt: "Abigail assessing a horse's leg", pos: "50% 40%" },
  { src: "/images/photo-4.webp", alt: "Canine balance exercise on a wobble cushion", pos: "50% 40%" },
];

function Slides({ set, sizes, className }: { set: Slide[]; sizes: string; className: string }) {
  const [i, setI] = useState(0);
  const [loaded, setLoaded] = useState(1); // only the first image loads up front

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLoaded(2); // preload the next slide once the page is interactive
    const id = setInterval(() => {
      if (document.hidden) return; // don't churn in background tabs
      setI((n) => {
        const next = (n + 1) % set.length;
        setLoaded((l) => Math.max(l, Math.min(next + 2, set.length)));
        return next;
      });
    }, 5500);
    return () => clearInterval(id);
  }, [set.length]);

  return (
    <div className={className}>
      {set.slice(0, loaded).map((s, idx) => (
        <Image
          key={s.src}
          src={s.src}
          alt={s.alt}
          fill
          priority={idx === 0}
          sizes={sizes}
          style={{ objectPosition: s.pos }}
          className={`object-cover transition-[opacity,transform] duration-[1600ms] ease-out ${
            idx === i ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export default function HeroSlides() {
  return (
    <div className="absolute inset-0 -z-20" aria-hidden>
      {/* display:none sets aren't fetched, so each device only downloads its own photos */}
      <Slides set={mobile} sizes="100vw" className="absolute inset-0 md:hidden" />
      <Slides set={desktop} sizes="100vw" className="absolute inset-0 hidden md:block" />
    </div>
  );
}
