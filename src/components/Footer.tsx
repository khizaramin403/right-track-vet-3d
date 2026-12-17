"use client";
import Image from "next/image";
import Link from "next/link";
import { Button, Col, Divider, Row } from "antd";
import { InstagramOutlined, FacebookFilled, WhatsAppOutlined, ArrowRightOutlined, ArrowUpOutlined } from "@ant-design/icons";
import { footerNav, home, site } from "@/lib/content";
import LinkButton from "./LinkButton";

const label = "mb-5 text-[11px] font-medium uppercase tracking-[.22em] text-white/40";
const link = "text-[15px] !text-white/70 transition-colors hover:!text-mint";

export default function Footer() {
  return (
    <footer className="bg-ink-soft relative overflow-hidden text-white">
      <div className="container-x pt-20 md:pt-28">
        {/* Closing call to action */}
        <Row gutter={[32, 32]} align="bottom">
          <Col xs={24} lg={15}>
            <p className="eyebrow !text-mint">Book a session</p>
            <h2 className="mt-5 text-[clamp(34px,5vw,64px)] text-white">
              Getting you and your animals <span className="accent !text-mint">back on track.</span>
            </h2>
          </Col>
          <Col xs={24} lg={9} className="lg:text-right">
            <p className="text-[15px] leading-relaxed text-white/60 lg:ml-auto lg:max-w-sm">{site.footerText}</p>
            <div className="mt-6 flex flex-wrap gap-3 lg:justify-end">
              <LinkButton href="/contact" size="large" className="!border-0 !bg-mint !text-ink hover:!bg-white">
                Enquire now <ArrowRightOutlined />
              </LinkButton>
              <Button size="large" ghost href={site.phoneHref} className="!border-white/20 hover:!border-mint">{site.phone}</Button>
            </div>
          </Col>
        </Row>

        <Divider className="!my-14 !border-white/10 md:!my-20" />

        <Row gutter={[32, 40]}>
          <Col xs={24} md={8}>
            <Image src="/images/logo.png" alt={site.name} width={190} height={66} className="h-14 w-auto opacity-90" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/50">{home.intro.text.split(". ")[0]}.</p>
          </Col>
          <Col xs={12} md={5}>
            <p className={label}>Explore</p>
            <nav className="flex flex-col gap-3" aria-label="Footer">
              {footerNav.map((n) => <Link key={n.label} href={n.href} className={link}>{n.label}</Link>)}
            </nav>
          </Col>
          <Col xs={12} md={5}>
            <p className={label}>Services</p>
            <nav className="flex flex-col gap-3" aria-label="Services">
              <Link href="/canine-services" className={link}>Canine Services</Link>
              <Link href="/equine-services" className={link}>Equine Services</Link>
              <a href={site.referralForm} target="_blank" className={link}>Vet Referral Form</a>
            </nav>
          </Col>
          <Col xs={24} md={6}>
            <p className={label}>Contact</p>
            <div className="flex flex-col gap-3">
              <a href={site.phoneHref} className={link}>{site.phone}</a>
              <a href={`mailto:${site.email}`} className={`${link} break-all`}>{site.email}</a>
              <span className="text-[15px] text-white/50">{site.base}</span>
            </div>
            <div className="mt-6 flex gap-2">
              {[
                { href: site.whatsapp, label: "WhatsApp", icon: <WhatsAppOutlined /> },
                { href: site.facebook, label: "Facebook", icon: <FacebookFilled /> },
                { href: site.instagram, label: "Instagram", icon: <InstagramOutlined /> },
              ].map((s) => (
                <Button key={s.label} shape="circle" ghost size="large" href={s.href} target="_blank" rel="noopener" aria-label={s.label} icon={s.icon}
                  className="!border-white/15 !text-white/80 hover:!border-mint hover:!text-mint" />
              ))}
            </div>
          </Col>
        </Row>
      </div>

      {/* Giant outlined wordmark */}
      <div className="mt-16 overflow-hidden md:mt-24" aria-hidden>
        <p className="wordmark text-center">Right Track</p>
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-[13px] text-white/45 sm:flex-row">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="!text-white/45 hover:!text-mint">Privacy Policy</Link>
          <Link href="/terms" className="!text-white/45 hover:!text-mint">Terms &amp; Conditions</Link>
          <Button type="text" shape="circle" aria-label="Back to top" icon={<ArrowUpOutlined />} className="!text-white/60 hover:!text-mint"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
        </div>
      </div>
    </footer>
  );
}
