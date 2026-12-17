"use client";
import Image from "next/image";
import Link from "next/link";
import { Button, Card, Col, Row } from "antd";
import { ArrowRightOutlined, ArrowUpOutlined, PhoneOutlined, InstagramOutlined, FacebookFilled } from "@ant-design/icons";
import { areas, home, site } from "@/lib/content";
import Icon from "../Icon";
import Reveal from "../Reveal";
import TiltCard from "../TiltCard";
import SectionHeading from "../SectionHeading";
import LinkButton from "../LinkButton";

export function Intro() {
  const { intro } = home;
  return (
    <section className="bg-offwhite py-24 md:py-36">
      <div className="container-x">
        <Row gutter={[{ xs: 24, md: 80 }, 56]} align="middle">
          <Col xs={24} md={11}>
            <Reveal className="stage-3d relative mx-auto max-w-[440px]">
              <TiltCard base="rotateY(8deg)" max={8}>
                <div className="shine arch relative aspect-[4/5] overflow-hidden shadow-[0_50px_100px_-45px_rgba(6,85,94,.6)]">
                  <Image src={intro.image} alt="Abigail with a horse" fill sizes="(max-width:768px) 90vw, 440px" className="object-cover" />
                </div>
                <div className="absolute -right-4 -bottom-6 h-32 w-32 overflow-hidden rounded-full border-[6px] border-offwhite shadow-xl md:-right-10 md:h-40 md:w-40" style={{ transform: "translateZ(70px)" }}>
                  <Image src="/images/about-abigail-2.webp" alt="Abigail with a dog" fill sizes="160px" className="object-cover" />
                </div>
              </TiltCard>
            </Reveal>
          </Col>
          <Col xs={24} md={13}>
            <Reveal>
              <p className="eyebrow">Welcome</p>
              <h2 className="h-section mt-5">Getting you and your animals <span className="accent">back on track!</span></h2>
              <p className="lead mt-6">{intro.text}</p>
              <div className="mt-10">
                <LinkButton href="/about" type="primary" size="large">About Abigail <ArrowRightOutlined /></LinkButton>
              </div>
            </Reveal>
          </Col>
        </Row>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-cream py-24 md:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="Our services" title="Canine & Equine Services" accent="Services" center />
        <Row gutter={[32, 48]}>
          {home.services.map((s, i) => (
            <Col xs={24} md={12} key={s.href}>
              <Reveal delay={i * 140} className="stage-3d h-full">
                <TiltCard className="h-full" max={6}>
                  <Link href={s.href} className="group block h-full">
                    <Card
                      hoverable
                      variant="borderless"
                      className="h-full !bg-white"
                      styles={{ body: { padding: "32px 32px 36px" } }}
                      cover={
                        <div className="shine relative m-3 aspect-[4/3] overflow-hidden rounded-[22px]">
                          <Image src={s.image} alt={s.title} fill sizes="(max-width:768px) 100vw, 580px" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                          <span className="absolute top-4 left-4 rounded-full bg-white/85 px-3 py-1 text-xs tracking-widest text-ink backdrop-blur">0{i + 1}</span>
                        </div>
                      }
                    >
                      <div className="flex items-start justify-between gap-6">
                        <h3 className="text-[28px] text-ink">{s.title}</h3>
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/10 text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                          <ArrowUpOutlined className="rotate-45" />
                        </span>
                      </div>
                      <p className="lead mt-4 !text-[16px]">{s.text}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm text-brand">Learn more <ArrowRightOutlined /></span>
                    </Card>
                  </Link>
                </TiltCard>
              </Reveal>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
}

export function Benefits() {
  return (
    <section className="bg-offwhite py-24 md:py-36">
      <div className="container-x">
        <Row gutter={[{ xs: 20, md: 48 }, 48]}>
          <Col xs={24} lg={8}>
            <div className="lg:sticky lg:top-36">
              <SectionHeading eyebrow="Why Right Track" title={home.benefitsTitle} accent="Mobile Veterinary Physiotherapy" />
            </div>
          </Col>
          <Col xs={24} lg={16}>
            <Row gutter={[20, 20]}>
              {home.benefits.map((b, i) => (
                <Col xs={24} sm={12} key={b.title}>
                  <Reveal delay={(i % 2) * 120} className="stage-3d h-full">
                    <TiltCard className="h-full" max={8}>
                      <Card hoverable className="h-full !bg-white" styles={{ body: { padding: 32 } }}>
                        <div className="flex items-center justify-between">
                          <span className="grid h-14 w-14 place-items-center rounded-full bg-mint/30 text-teal" style={{ transform: "translateZ(30px)" }}>
                            <Icon name={b.icon} size={24} strokeWidth={1.4} />
                          </span>
                          <span className="font-serif text-4xl text-ink/10">0{i + 1}</span>
                        </div>
                        <h3 className="mt-8 text-[22px]">{b.title}</h3>
                        <p className="mt-3 leading-relaxed text-ink/60">{b.text}</p>
                      </Card>
                    </TiltCard>
                  </Reveal>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </div>
    </section>
  );
}

export function Areas() {
  const a = home.areas;
  return (
    <section id="areas" className="bg-ink-soft relative overflow-hidden py-24 text-white md:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="Fully mobile" title={a.title} accent="Covered" text={a.text} dark />
        <Row gutter={[20, 20]}>
          {areas.map((r, i) => (
            <Col xs={24} sm={12} lg={6} key={r.region}>
              <Reveal delay={i * 100} className="stage-3d h-full">
                <TiltCard className="h-full" max={10}>
                  <Card className="h-full !border-white/10 !bg-white/[.04] backdrop-blur" styles={{ body: { padding: 28 } }}>
                    <span className="font-serif text-sm text-mint">0{i + 1}</span>
                    <h3 className="mt-6 text-2xl text-white">{r.region}</h3>
                    <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                      {r.towns.map((t) => <li key={t} className="text-[15px] text-white/65">{t}</li>)}
                    </ul>
                  </Card>
                </TiltCard>
              </Reveal>
            </Col>
          ))}
        </Row>
        <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 md:flex-row md:items-center">
          <p className="max-w-2xl text-[17px] leading-relaxed text-white/65">{a.note}</p>
          <Button size="large" href={site.phoneHref} icon={<PhoneOutlined />} className="!shrink-0 !border-0 !bg-mint !text-ink hover:!bg-white">Call to Check Your Area</Button>
        </Reveal>
      </div>
    </section>
  );
}

export function Social() {
  const s = home.social;
  return (
    <section className="bg-offwhite py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <Card variant="borderless" className="overflow-hidden !bg-gradient-to-br !from-mint/40 !via-cream !to-offwhite" styles={{ body: { padding: "clamp(40px, 7vw, 96px) 24px" } }}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Follow along</p>
              <h2 className="h-section mt-5">Stay <span className="accent">Up to Date</span></h2>
              <p className="lead mt-5">{s.text}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Button size="large" type="primary" href={site.instagram} target="_blank" icon={<InstagramOutlined />}>Follow on Instagram</Button>
                <Button size="large" href={site.facebook} target="_blank" icon={<FacebookFilled />} className="!bg-white/70">Follow on Facebook</Button>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
