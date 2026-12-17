"use client";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb, Button } from "antd";
import { ArrowLeftOutlined, ArrowRightOutlined } from "@ant-design/icons";
import LinkButton from "./LinkButton";
import Scene3D from "./Scene3D";
import TiltCard from "./TiltCard";
import CircleBadge from "./CircleBadge";

type Img = { src: string; alt: string };

/** Puts the `accent` words of a title in italic brand green. */
export function Accent({ text, accent }: { text: string; accent?: string }) {
  if (!accent || !text.includes(accent)) return <>{text}</>;
  const [a, b] = text.split(accent);
  return <>{a}<span className="accent">{accent}</span>{b}</>;
}

/** Shared light hero for inner pages: airy background, live 3D scene, and a 3D arch photo stack. */
export default function PageHero({ eyebrow, title, accent, text, crumb, images, primary, children }: {
  eyebrow?: string;
  title: string;
  accent?: string;
  text: string;
  crumb: string;
  images?: Img[];
  primary?: { label: string; href: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-airy relative isolate overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <Scene3D className={`-z-10 ${images ? "inset-y-0 right-[-10%] w-full opacity-30 lg:left-[-12%] lg:right-auto lg:w-[55%] lg:opacity-40" : "inset-y-0 right-[-10%] w-full opacity-50 md:w-[60%] md:opacity-80"}`} />

      <div className={`container-x grid grid-cols-1 items-center gap-14 pt-32 pb-16 md:pt-40 md:pb-24 ${images ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" : ""}`}>
        <div className="max-w-3xl">
          <Breadcrumb
            className="!mb-8 !text-[13px]"
            items={[{ title: <Link href="/">Home</Link> }, { title: crumb }]}
          />
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="h-display mt-5 text-ink"><Accent text={title} accent={accent} /></h1>
          <p className="lead mt-6 max-w-xl">{text}</p>
          {children}
          <div className="mt-10 flex flex-wrap gap-3">
            {primary && (
              <Button type="primary" size="large" href={primary.href}>{primary.label} <ArrowRightOutlined /></Button>
            )}
            <LinkButton href="/" size="large" icon={<ArrowLeftOutlined />} className="!bg-white/60">Back to Home</LinkButton>
          </div>
        </div>

        {images && (
          <div className="stage-3d relative mx-auto w-full max-w-[400px]">
            <TiltCard base="rotateY(-10deg) rotateX(4deg)" max={10}>
              <div className="absolute -inset-6 -z-10 arch bg-gradient-to-b from-mint/50 to-transparent blur-2xl" aria-hidden />
              <div className="shine arch relative aspect-[3/4] overflow-hidden border-[6px] border-white shadow-[0_60px_120px_-40px_rgba(6,85,94,.55)]">
                <Image src={images[0].src} alt={images[0].alt} fill priority sizes="(max-width:1024px) 90vw, 400px" className="object-cover" />
              </div>
              {images[1] && (
                <div className="absolute -bottom-8 -left-6 h-36 w-36 overflow-hidden rounded-full border-[6px] border-white shadow-2xl md:-left-16 md:h-44 md:w-44" style={{ transform: "translateZ(80px)" }}>
                  <Image src={images[1].src} alt={images[1].alt} fill priority sizes="180px" className="object-cover" />
                </div>
              )}
              <div className="absolute -right-4 top-8 md:-right-12" style={{ transform: "translateZ(60px)" }}>
                <CircleBadge />
              </div>
            </TiltCard>
          </div>
        )}
      </div>
    </section>
  );
}
