"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button, Drawer } from "antd";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    // passive listener + state only flips when threshold crosses → no re-render per scroll tick
    const onScroll = () => setSolid((prev) => (prev !== window.scrollY > 24 ? !prev : prev));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-ink/85 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <Link href="/" aria-label={site.name} className="flex items-center">
          <Image src="/images/logo.png" alt={site.name} width={200} height={64} priority className="h-11 w-auto brightness-0 invert md:h-12" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm font-semibold text-white/80 transition hover:text-mint">
              {n.label}
            </Link>
          ))}
          <Button type="primary" href={site.phoneHref} icon={<Phone size={15} />} size="middle">
            Call Abigail
          </Button>
        </nav>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg text-white md:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
      </div>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="right"
        width={280}
        closeIcon={<X size={20} color="#fff" />}
        styles={{ header: { borderBottom: "1px solid rgba(255,255,255,.08)" }, body: { padding: 20 } }}
        title={<Image src="/images/logo.png" alt={site.name} width={160} height={52} className="h-10 w-auto brightness-0 invert" />}
      >
        <nav className="flex flex-col gap-1" aria-label="Mobile">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-[15px] font-semibold text-white/85 hover:bg-white/5 hover:text-mint"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-2">
          <Button type="primary" block href={site.phoneHref} icon={<Phone size={15} />}>
            {site.phone}
          </Button>
          <Button block ghost href={site.whatsapp} target="_blank">
            WhatsApp
          </Button>
        </div>
      </Drawer>
    </header>
  );
}
