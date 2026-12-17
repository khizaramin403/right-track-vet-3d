"use client";
import { useRef } from "react";

/** 3D tilt that follows the mouse; writes transforms in rAF — zero React re-renders. Touch devices keep `base`. */
export default function TiltCard({ children, className = "", max = 8, base = "" }: {
  children: React.ReactNode; className?: string; max?: number; base?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      if (ref.current) ref.current.style.transform = `perspective(1000px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(0)`;
    });
  };
  const leave = () => {
    cancelAnimationFrame(raf.current);
    if (ref.current) ref.current.style.transform = base;
  };

  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} style={{ transform: base || undefined, transformStyle: "preserve-3d" }}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}>
      {children}
    </div>
  );
}
