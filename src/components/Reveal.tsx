"use client";
import { useEffect, useRef } from "react";

/**
 * Content rises into place with a 3D tilt when scrolled into view.
 * One shared observer + one scroll check for everything; no React re-renders.
 * Anything already scrolled past (e.g. after an anchor jump) is shown immediately.
 */
const pending = new Set<Element>();
let io: IntersectionObserver | null = null;

function show(el: Element) {
  el.classList.add("is-in");
  pending.delete(el);
  io?.unobserve(el);
}

function sweep() {
  const h = window.innerHeight;
  pending.forEach((el) => { if (el.getBoundingClientRect().top < h) show(el); });
}

function init() {
  if (io) return io;
  io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && show(e.target)), {
    rootMargin: "0px 0px -6% 0px",
    threshold: 0.06,
  });
  let raf = 0;
  window.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sweep); }, { passive: true });
  return io;
}

export default function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = init();
    pending.add(el);
    o.observe(el);
    return () => { pending.delete(el); o.unobserve(el); };
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
