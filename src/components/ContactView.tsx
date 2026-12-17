"use client";
import { Avatar, Card, Col, List, Row } from "antd";
import { WhatsAppOutlined, PhoneOutlined, MailOutlined, EnvironmentOutlined } from "@ant-design/icons";
import { contact, site } from "@/lib/content";
import PageHero from "./PageHero";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import EnquiryForm from "./EnquiryForm";

const channels = [
  { icon: <WhatsAppOutlined />, label: "WhatsApp", value: "Message on WhatsApp", href: site.whatsapp },
  { icon: <PhoneOutlined />, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: <MailOutlined />, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: <EnvironmentOutlined />, label: "Area", value: "Based in West Yorkshire", extra: "Travel charges may apply" },
];

export default function ContactView() {
  return (
    <>
      <PageHero crumb="Contact" eyebrow="Contact" title={contact.title} accent="Touch" text={contact.text} />
      <section className="bg-offwhite py-24 md:py-32">
        <div className="container-x">
          <Row gutter={[{ xs: 24, md: 48 }, 32]}>
            <Col xs={24} lg={10}>
              <Reveal className="stage-3d h-full">
                <TiltCard className="h-full" max={6}>
                  <Card className="bg-ink-soft h-full !border-0 shadow-[0_40px_80px_-40px_rgba(11,22,19,.6)]" styles={{ body: { padding: "clamp(28px, 4vw, 44px)" } }}>
                    <h2 className="text-[clamp(24px,2.4vw,30px)] text-white">{contact.leadTitle.replace("discuss your animal's needs.", "")}<span className="accent !text-mint">discuss your animal&apos;s needs.</span></h2>
                    <p className="mt-4 leading-relaxed text-white/60">{contact.lead}</p>
                    <List
                      className="mt-8"
                      split={false}
                      dataSource={channels}
                      renderItem={(c) => (
                        <List.Item className="!border-white/10 !px-0 !py-4">
                          <List.Item.Meta
                            avatar={<Avatar size={48} icon={c.icon} className="!border !border-mint/30 !bg-transparent !text-mint" />}
                            title={<span className="text-[11px] font-medium uppercase tracking-[.22em] text-white/40">{c.label}</span>}
                            description={
                              c.href ? (
                                <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="break-all text-[16px] !text-white hover:!text-mint">{c.value}</a>
                              ) : (
                                <span className="text-[16px] text-white">{c.value}<br /><span className="text-sm text-white/50">{c.extra}</span></span>
                              )
                            }
                          />
                        </List.Item>
                      )}
                    />
                  </Card>
                </TiltCard>
              </Reveal>
            </Col>
            <Col xs={24} lg={14}>
              <Reveal delay={120}>
                <Card variant="borderless" className="!bg-white shadow-[0_40px_80px_-50px_rgba(11,22,19,.4)]" styles={{ body: { padding: "clamp(24px, 4vw, 48px)" } }}>
                  <p className="eyebrow">Enquiry</p>
                  <h2 className="mt-4 mb-8 text-[clamp(26px,2.6vw,34px)]">Send a <span className="accent">Message</span></h2>
                  <EnquiryForm variant="contact" />
                </Card>
              </Reveal>
            </Col>
          </Row>
        </div>
      </section>
    </>
  );
}
