"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import type { Group } from "three";

const C = { primary: "#239079", mint: "#94DBC8", teal: "#06555E" };

/** Concentric "tracks" — a nod to the brand name — slowly orbiting. Mutated via refs, never React state. */
function Tracks({ lite }: { lite: boolean }) {
  const group = useRef<Group>(null);
  useFrame((state, dt) => {
    if (!group.current) return;
    group.current.rotation.z += dt * 0.08;
    // gentle pointer parallax, damped
    const { x, y } = state.pointer;
    group.current.rotation.x += (y * 0.25 + 1.1 - group.current.rotation.x) * 0.04;
    group.current.rotation.y += (x * 0.25 - group.current.rotation.y) * 0.04;
  });

  const rings = useMemo(
    () => [
      { r: 2.4, t: 0.035, c: C.mint },
      { r: 1.85, t: 0.05, c: C.primary },
      { r: 1.3, t: 0.035, c: C.mint },
    ],
    []
  );

  return (
    <group ref={group} rotation={[1.1, 0, 0]}>
      {rings.map((ring, i) => (
        <mesh key={i}>
          <torusGeometry args={[ring.r, ring.t, 16, lite ? 96 : 160]} />
          <meshStandardMaterial color={ring.c} metalness={0.4} roughness={0.25} emissive={ring.c} emissiveIntensity={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function Orbs({ lite }: { lite: boolean }) {
  const items = useMemo(
    () =>
      [
        { p: [1.9, 1.1, 0.4], s: 0.42, c: C.primary },
        { p: [-2.0, -0.9, 0.6], s: 0.32, c: C.mint },
        { p: [0.9, -1.6, 1.0], s: 0.22, c: C.teal },
        { p: [-1.2, 1.5, -0.4], s: 0.18, c: C.mint },
      ].slice(0, lite ? 2 : 4),
    [lite]
  );
  return (
    <>
      {items.map((o, i) => (
        <Float key={i} speed={1.2 + i * 0.3} rotationIntensity={0.4} floatIntensity={0.9}>
          <mesh position={o.p as [number, number, number]}>
            <sphereGeometry args={[o.s, lite ? 24 : 48, lite ? 24 : 48]} />
            <meshPhysicalMaterial color={o.c} roughness={0.15} metalness={0.1} clearcoat={1} />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [lite, setLite] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setLite(window.matchMedia("(max-width: 767px)").matches);
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    // Stop the render loop entirely when the hero is scrolled out of view.
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        frameloop={!visible ? "never" : reduced ? "demand" : "always"}
        dpr={[1, lite ? 1.5 : 2]}
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        gl={{ antialias: !lite, alpha: true, powerPreference: "high-performance" }}
      >
        <PerformanceMonitor onDecline={() => setLite(true)} />
        <AdaptiveDpr pixelated={false} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 4, 5]} intensity={1.6} />
        <hemisphereLight args={["#94DBC8", "#0B1613", 0.9]} />
        <pointLight position={[-4, -2, 3]} intensity={18} color="#94DBC8" />
        <Tracks lite={lite} />
        <Orbs lite={lite} />
      </Canvas>
    </div>
  );
}
