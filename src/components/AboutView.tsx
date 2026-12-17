"use client";
import { Button, Card, Col, Image, Row } from "antd";
import { PhoneOutlined, WhatsAppOutlined, MailOutlined } from "@ant-design/icons";
import { about, site } from "@/lib/content";
import PageHero from "./PageHero";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function AboutView() {
  return (
    <>
      <PageHero crumb="About Abigail" eyebrow={about.eyebrow} title={about.name} accent="Abigail Barlow" text={about.intro} images={[...about.images]} primary={{ label: "Book a Session", href: "/contact" }} />

      {/* Photo gallery: Ant Design Image gives a tap-to-zoom preview */}
      <section className="bg-offwhite pt-24 md:pt-32">
        <div className="container-x">
          <Image.PreviewGroup>
            <Row gutter={[16, 16]} align="middle">
              {about.images.map((img, i) => (
                <Col xs={12} md={6} key={img.src}>
                  <Reveal delay={i * 100} className="stage-3d">
                    <TiltCard max={12} base={i % 2 ? "translateY(40px)" : ""}>
                      <div className={`shine overflow-hidden shadow-[0_40px_80px_-45px_rgba(6,85,94,.7)] ${i % 2 ? "rounded-[28px]" : "arch"}`}>
                        <Image src={img.src} alt={img.alt} className="aspect-[3/4] !h-full !w-full object-cover" rootClassName="!block" />
                      </div>
                    </TiltCard>
                  </Reveal>
                </Col>
              ))}
            </Row>
          </Image.PreviewGroup>
        </div>
      </section>

      <section className="bg-offwhite py-24 md:py-36">
        <div className="container-x">
          <SectionHeading eyebrow="Background" title="Experience, qualifications & care" accent="& care" />
          <Row gutter={[20, 20]}>
            {about.points.map((p, i) => (
              <Col xs={24} md={12} lg={8} key={p.title}>
                <Reveal delay={(i % 3) * 110} className="stage-3d h-full">
                  <TiltCard className="h-full" max={8}>
                    <Card hoverable className="h-full !bg-white" styles={{ body: { padding: 32 } }}>
                      <div className="flex items-center justify-between">
                        <span className="grid h-14 w-14 place-items-center rounded-full bg-mint/30 text-teal" style={{ transform: "translateZ(24px)" }}>
                          <Icon name={p.icon} size={22} strokeWidth={1.4} />
                        </span>
                        <span className="font-serif text-3xl text-ink/10">0{i + 1}</span>
                      </div>
                      <h2 className="mt-8 text-[22px]">{p.title}</h2>
                      <p className="mt-3 leading-relaxed text-ink/60">{p.text}</p>
                    </Card>
                  </TiltCard>
                </Reveal>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Say hello</p>
              <h2 className="h-section mt-5">Get in touch with <span className="accent">Abigail</span></h2>
              <p className="lead mt-5">{about.cta.text}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Button type="primary" size="large" href={site.phoneHref} icon={<PhoneOutlined />}>{site.phone}</Button>
                <Button size="large" href={site.whatsapp} target="_blank" icon={<WhatsAppOutlined />} className="!bg-white/70">WhatsApp</Button>
                <Button size="large" href={`mailto:${site.email}`} icon={<MailOutlined />} className="!h-auto !min-h-[52px] !max-w-full !whitespace-normal !bg-white/70">{site.email}</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
