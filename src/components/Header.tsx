"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button, Drawer, Menu, Tooltip } from "antd";
import { PhoneOutlined, MailOutlined, WhatsAppOutlined, FacebookFilled, InstagramOutlined, CloseOutlined, ArrowRightOutlined } from "@ant-design/icons";
import { nav, site } from "@/lib/content";
import LinkButton from "./LinkButton";

/** Floating frosted-glass navbar. Desktop: Ant Design Menu as pills. Small screens: side Drawer. */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled((p) => (p !== window.scrollY > 16 ? !p : p));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const active = nav.find((n) => n.href !== "/" && pathname.startsWith(n.href))?.href ?? (pathname === "/" ? "/" : "");
  const items = nav.map((n) => ({ key: n.href, label: <Link href={n.href}>{n.label}</Link> }));

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <div
        className={`pointer-events-auto mx-auto flex max-w-[1240px] items-center justify-between gap-4 rounded-full border border-white/60 bg-white/85 py-2 pr-2 pl-5 backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 md:pl-7 ${
          scrolled ? "shadow-[0_18px_50px_-20px_rgba(11,22,19,.25)]" : "shadow-[0_8px_30px_-18px_rgba(11,22,19,.18)]"
        }`}
      >
        <Link href="/" aria-label={site.name} className="flex shrink-0 items-center">
          <Image src="/images/logo.png" alt={site.name} width={150} height={53} priority className="h-9 w-auto brightness-0 opacity-85 md:h-10" />
        </Link>

        <Menu mode="horizontal" selectedKeys={[active]} items={items} disabledOverflow className="nav-pill !hidden !bg-transparent lg:!flex" />

        <div className="flex items-center gap-1.5">
          <Tooltip title={site.phone}>
            <Button shape="circle" size="large" type="text" href={site.phoneHref} aria-label={`Call ${site.phone}`} icon={<PhoneOutlined />} className="!hidden sm:!inline-flex" />
          </Tooltip>
          <LinkButton href="/contact" type="primary" size="large" className="!hidden sm:!inline-flex">
            Book a session <ArrowRightOutlined />
          </LinkButton>
          <Button
            shape="circle"
            size="large"
            type="primary"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="lg:!hidden"
            icon={<span className="flex flex-col items-end gap-[5px]"><span className="block h-px w-5 bg-white" /><span className="block h-px w-3.5 bg-white" /></span>}
          />
        </div>
      </div>

      {/* Small screens: side drawer */}
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="right"
        width="min(92vw, 420px)"
        closeIcon={null}
        styles={{ header: { display: "none" }, body: { padding: 0, display: "flex", flexDirection: "column" } }}
      >
        <div className="flex items-center justify-between px-6 pt-6">
          <Image src="/images/logo.png" alt={site.name} width={130} height={46} className="h-9 w-auto brightness-0 opacity-85" />
          <Button shape="circle" size="large" aria-label="Close menu" icon={<CloseOutlined />} onClick={() => setOpen(false)} />
        </div>

        <p className="eyebrow mt-10 px-6">Menu</p>
        <Menu
          mode="inline"
          selectedKeys={[active]}
          className="drawer-menu mt-3 px-3"
          onClick={() => setOpen(false)}
          items={nav.map((n, i) => ({
            key: n.href,
            label: (
              <Link href={n.href} className="flex items-baseline gap-4">
                <span className="w-6 text-xs tabular-nums opacity-50">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-2xl">{n.label}</span>
              </Link>
            ),
          }))}
        />

        <div className="mt-auto border-t border-ink/5 px-6 py-6">
          <p className="eyebrow">Get in touch</p>
          <div className="mt-4 flex flex-col gap-2">
            <Button size="large" type="primary" block href={site.phoneHref} icon={<PhoneOutlined />}>{site.phone}</Button>
            <Button size="large" block href={site.whatsapp} target="_blank" icon={<WhatsAppOutlined />}>Message on WhatsApp</Button>
            <Button size="large" block href={`mailto:${site.email}`} icon={<MailOutlined />}>Email Abigail</Button>
          </div>
          <div className="mt-5 flex gap-2">
            <Button shape="circle" href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram" icon={<InstagramOutlined />} />
            <Button shape="circle" href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook" icon={<FacebookFilled />} />
          </div>
        </div>
      </Drawer>
    </header>
  );
}
