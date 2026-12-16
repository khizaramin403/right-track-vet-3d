"use client";
import Image from "next/image";
import Link from "next/link";
import { InstagramOutlined, FacebookFilled } from "@ant-design/icons";
import { nav, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-ink py-10 text-white/60">
      <div className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Image src="/images/logo.png" alt={site.name} width={180} height={58} className="h-12 w-auto brightness-0 invert opacity-90" />
          <p className="mt-3 text-sm">Mobile veterinary physiotherapy · {site.base}</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Footer">
          {nav.map((n) => <Link key={n.href} href={n.href} className="hover:text-mint">{n.label}</Link>)}
        </nav>
        <div className="flex gap-2">
          <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 hover:border-mint hover:text-mint"><InstagramOutlined style={{ fontSize: 18 }} /></a>
          <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 hover:border-mint hover:text-mint"><FacebookFilled style={{ fontSize: 18 }} /></a>
        </div>
      </div>
      <p className="container-x mt-8 border-t border-white/10 pt-6 text-xs">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}
