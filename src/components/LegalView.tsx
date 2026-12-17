"use client";
import LinkButton from "./LinkButton";
import Link from "next/link";
import { Anchor, Button, Card, Col, Row, Typography, Tag } from "antd";
import { ArrowLeftOutlined, CalendarOutlined } from "@ant-design/icons";
import type { LegalBlock } from "@/lib/content";
import PageHero from "./PageHero";

const { Title, Paragraph } = Typography;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function LegalView({ title, intro, updated, sections, other }: {
  title: string; intro: string; updated: string; sections: LegalBlock[]; other: { label: string; href: string };
}) {
  return (
    <>
      <PageHero crumb={title} eyebrow="Legal" title={title} accent={title.split(" ").pop()} text={intro} />
      <section className="bg-offwhite py-20 md:py-28">
        <div className="container-x">
          <Row gutter={[32, 24]}>
            {/* Section index: sticky on desktop */}
            <Col xs={0} lg={7}>
              <Card variant="borderless" className="sticky top-36 !bg-cream" title={<span className="text-[11px] uppercase tracking-[.22em] text-ink/50">On this page</span>}>
                <Anchor affix={false} targetOffset={140} items={sections.map((s) => ({ key: slug(s.h), href: `#${slug(s.h)}`, title: s.h }))} />
              </Card>
            </Col>
            <Col xs={24} lg={17}>
              <Card variant="borderless" className="!bg-white" styles={{ body: { padding: "clamp(24px, 5vw, 64px)" } }}>
                <Tag icon={<CalendarOutlined />} bordered={false} className="!rounded-full !bg-mint/30 !px-3 !py-1 !text-teal">Last updated: {updated}</Tag>
                {sections.map((s) => (
                  <div key={s.h} id={slug(s.h)} className="mt-10 scroll-mt-32 border-t border-ink/5 pt-10 first-of-type:border-0">
                    <h2 className="text-[clamp(22px,2.2vw,28px)]">{s.h}</h2>
                    {s.p?.map((p) => <p key={p.slice(0, 24)} className="mt-4 text-[16px] leading-[1.8] text-ink/65">{p}</p>)}
                    {s.list && (
                      <ul className="mt-3 list-disc space-y-1.5 pl-6 text-[16px] leading-[1.8] text-ink/65 marker:text-brand">
                        {s.list.map((l) => <li key={l}>{l}</li>)}
                      </ul>
                    )}
                    {s.after?.map((p) => <p key={p.slice(0, 24)} className="mt-4 text-[16px] leading-[1.8] text-ink/65">{p}</p>)}
                  </div>
                ))}
                <div className="mt-10 flex flex-wrap gap-3">
                  <LinkButton href="/" icon={<ArrowLeftOutlined />}>Back to Home</LinkButton>
                  <LinkButton href={other.href} type="primary">{other.label}</LinkButton>
                </div>
              </Card>
            </Col>
          </Row>
        </div>
      </section>
    </>
  );
}
