"use client";
import Image from "next/image";
import { Alert, Button, Card, Col, List, Row } from "antd";
import { DownloadOutlined, MailOutlined, WhatsAppOutlined, PhoneOutlined } from "@ant-design/icons";
import type { ServicePageData } from "@/lib/content";
import { site } from "@/lib/content";
import PageHero from "./PageHero";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import Icon, { iconFor } from "./Icon";
import EnquiryForm from "./EnquiryForm";

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Last two words of a heading get the italic accent. */
const tail = (s: string) => s.split(" ").slice(-2).join(" ");

export default function ServicePage({ data }: { data: ServicePageData }) {
  const animal = data.animal === "dog" ? "Dog" : "Horse";

  return (
    <>
      <PageHero
        crumb={data.hero.title.replace(" Services", "")}
        eyebrow={`${animal === "Dog" ? "Canine" : "Equine"} services`}
        title={data.hero.title}
        accent="Physiotherapy"
        text={data.hero.text}
        images={[{ src: data.hero.image, alt: `${animal} physiotherapy session` }, data.intro.images[0]]}
        primary={{ label: "Book a Session", href: "#book" }}
      />

      {/* Intro */}
      <section className="bg-offwhite py-24 md:py-36">
        <div className="container-x">
          <Row gutter={[{ xs: 24, md: 80 }, 56]} align="middle">
            <Col xs={24} lg={13}>
              <Reveal>
                <p className="eyebrow">Overview</p>
                <h2 className="h-section mt-5">{data.intro.title.replace(tail(data.intro.title), "")}<span className="accent">{tail(data.intro.title)}</span></h2>
                {data.intro.paragraphs.map((p) => <p key={p.slice(0, 20)} className="lead mt-6">{p}</p>)}
              </Reveal>
            </Col>
            <Col xs={24} lg={11}>
              <Reveal className="stage-3d">
                <div className="grid grid-cols-2 gap-4">
                  {data.intro.images.map((img, i) => (
                    <TiltCard key={img.src} base={i ? "rotateY(-8deg) translateY(48px)" : "rotateY(8deg)"} max={10}>
                      <div className={`shine relative aspect-[3/4] overflow-hidden shadow-[0_40px_80px_-40px_rgba(6,85,94,.6)] ${i ? "rounded-[28px]" : "arch"}`}>
                        <Image src={img.src} alt={img.alt} fill sizes="(max-width:1024px) 45vw, 260px" className="object-cover" />
                      </div>
                    </TiltCard>
                  ))}
                </div>
              </Reveal>
            </Col>
          </Row>
        </div>
      </section>

      {/* Services offered */}
      <section className="bg-cream py-24 md:py-36">
        <div className="container-x">
          <SectionHeading eyebrow="What we treat" title="Services offered:" accent="offered:" text={data.servicesIntro} center />
          <Row gutter={[20, 20]}>
            {data.services.map((s, i) => (
              <Col xs={24} sm={12} lg={8} key={s.title}>
                <Reveal delay={(i % 3) * 110} className="stage-3d h-full">
                  <TiltCard className="h-full" max={8}>
                    <Card hoverable variant="borderless" className="h-full !bg-white" styles={{ body: { padding: 32 } }}>
                      <div className="flex items-center justify-between">
                        <span className="grid h-14 w-14 place-items-center rounded-full bg-mint/30 text-teal" style={{ transform: "translateZ(24px)" }}>
                          <Icon name={iconFor(s.title)} size={22} strokeWidth={1.4} />
                        </span>
                        <span className="font-serif text-3xl text-ink/10">{num(i)}</span>
                      </div>
                      <h3 className="mt-8 text-[22px]">{s.title}</h3>
                      <p className="mt-3 leading-relaxed text-ink/60">{s.text}</p>
                    </Card>
                  </TiltCard>
                </Reveal>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Techniques + conditions */}
      <section className="bg-offwhite py-24 md:py-36">
        <div className="container-x">
          <Row gutter={[{ xs: 24, md: 64 }, 56]}>
            {[
              { title: "Techniques Used:", items: data.techniques, alert: <Alert type="success" showIcon message="Working with you" description={data.workingWithYou} className="!border-0 !bg-mint/25" /> },
              { title: "Conditions Supported:", items: data.conditions, alert: <Alert type="warning" showIcon message="Please note" description={data.note} className="!border-0 !bg-amber-50" /> },
            ].map((col, c) => (
              <Col xs={24} lg={12} key={col.title}>
                <Reveal delay={c * 120}>
                  <h2 className="text-[clamp(26px,3vw,36px)]"><span className="accent">{col.title.split(" ")[0]}</span> {col.title.split(" ").slice(1).join(" ")}</h2>
                  <List
                    className="mt-8"
                    dataSource={col.items}
                    split
                    renderItem={(t, i) => (
                      <List.Item className="!border-ink/10 !px-0 !py-3.5">
                        <span className="flex items-baseline gap-5 text-[16px] text-ink/80">
                          <span className="w-6 text-xs tabular-nums text-brand">{num(i)}</span>{t}
                        </span>
                      </List.Item>
                    )}
                  />
                  <div className="mt-8">{col.alert}</div>
                </Reveal>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Technologies */}
      <section className="bg-ink-soft py-24 text-white md:py-36">
        <div className="container-x">
          <SectionHeading eyebrow="Technology" title="Evidence-Based Treatments & Latest Technologies" accent="Latest Technologies" text={data.techIntro} center dark />
          <Row gutter={[20, 20]} justify="center">
            {data.technologies.map((t, i) => (
              <Col xs={24} sm={12} lg={data.technologies.length > 4 ? 8 : 6} key={t.title}>
                <Reveal delay={(i % 3) * 110} className="stage-3d h-full">
                  <TiltCard className="h-full" max={12}>
                    <Card className="h-full !border-white/10 !bg-white/[.04] backdrop-blur" styles={{ body: { padding: 32 } }}>
                      <span className="grid h-14 w-14 place-items-center rounded-full border border-mint/30 text-mint" style={{ transform: "translateZ(30px)" }}>
                        <Icon name={iconFor(t.title)} size={22} strokeWidth={1.4} />
                      </span>
                      <h3 className="mt-8 text-[22px] text-white">{t.title}</h3>
                      <p className="mt-3 leading-relaxed text-white/60">{t.text}</p>
                    </Card>
                  </TiltCard>
                </Reveal>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* What to expect */}
      <section className="bg-offwhite py-24 md:py-36">
        <div className="container-x">
          <Row gutter={[{ xs: 24, md: 80 }, 56]} align="middle">
            <Col xs={24} lg={10}>
              <Reveal className="stage-3d mx-auto max-w-[440px]">
                <TiltCard base="rotateY(8deg)">
                  <div className="shine arch relative aspect-[4/5] overflow-hidden shadow-[0_50px_100px_-45px_rgba(6,85,94,.6)]">
                    <Image src={data.expect.image.src} alt={data.expect.image.alt} fill sizes="(max-width:1024px) 90vw, 440px" className="object-cover" />
                  </div>
                </TiltCard>
              </Reveal>
            </Col>
            <Col xs={24} lg={14}>
              <Reveal>
                <p className="eyebrow">Your first session</p>
                <h2 className="h-section mt-5">What to <span className="accent">Expect</span></h2>
                {data.expect.paragraphs.map((p) => <p key={p.slice(0, 20)} className="lead mt-6">{p}</p>)}
              </Reveal>
            </Col>
          </Row>
        </div>
      </section>

      {/* Referral */}
      <section className="bg-offwhite pb-24 md:pb-36">
        <div className="container-x">
          <Reveal>
            <Card variant="borderless" className="overflow-hidden !bg-gradient-to-br !from-mint/40 !via-cream !to-offwhite" styles={{ body: { padding: "clamp(32px, 6vw, 80px)" } }}>
              <Row gutter={[{ xs: 20, md: 48 }, 32]} align="middle">
                <Col xs={24} lg={15}>
                  <p className="eyebrow">Before you book</p>
                  <h2 className="h-section mt-5">Vet <span className="accent">Referral Form</span></h2>
                  <p className="lead mt-6">{data.referral}</p>
                  <p className="lead mt-4">Not sure how to get started? Get in touch and Abigail will guide you through the process.</p>
                </Col>
                <Col xs={24} lg={9}>
                  <div className="flex flex-col gap-3">
                    <Button type="primary" size="large" block href={site.referralForm} target="_blank" icon={<DownloadOutlined />}>Download Referral Form</Button>
                    <Button size="large" block href={`mailto:${site.email}`} icon={<MailOutlined />} className="!bg-white/70">Email Abigail Instead</Button>
                  </div>
                </Col>
              </Row>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="bg-cream py-24 md:py-36">
        <div className="container-x">
          <Row gutter={[{ xs: 24, md: 64 }, 40]}>
            <Col xs={24} lg={9}>
              <Reveal>
                <p className="eyebrow">Book</p>
                <h2 className="h-section mt-5">{data.booking.title.replace(tail(data.booking.title), "")}<span className="accent">{tail(data.booking.title)}</span></h2>
                <p className="lead mt-6">{data.booking.text}</p>
                <div className="mt-8 flex flex-col gap-3 border-t border-ink/10 pt-8 text-[15px]">
                  <a href={site.phoneHref} className="flex items-center gap-3 !text-ink hover:!text-brand"><PhoneOutlined />{site.phone}</a>
                  <a href={site.whatsapp} target="_blank" className="flex items-center gap-3 !text-ink hover:!text-brand"><WhatsAppOutlined />Message on WhatsApp</a>
                  <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all !text-ink hover:!text-brand"><MailOutlined />{site.email}</a>
                </div>
              </Reveal>
            </Col>
            <Col xs={24} lg={15}>
              <Reveal delay={120}>
                <Card variant="borderless" className="!bg-white shadow-[0_40px_80px_-50px_rgba(11,22,19,.4)]" styles={{ body: { padding: "clamp(24px, 4vw, 48px)" } }}>
                  <EnquiryForm variant="booking" animal={animal} />
                </Card>
              </Reveal>
            </Col>
          </Row>
        </div>
      </section>
    </>
  );
}
