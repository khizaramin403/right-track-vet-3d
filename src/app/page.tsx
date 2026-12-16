import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Benefits from "@/components/Benefits";
import Areas from "@/components/Areas";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="bg-offwhite py-14 md:py-24">
        <div className="container-x grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl md:order-2">
            <Image src="/images/about-abigail-2.webp" alt="Abigail with a client's dog" fill sizes="(max-width:768px) 100vw, 540px" className="object-cover" />
          </div>
          <div>
            <p className="eyebrow">Welcome</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl md:text-4xl">Getting you and your animals back on track</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/65">
              Knowledgeable, compassionate and mobile veterinary physiotherapy for horses and dogs throughout Yorkshire. Abigail provides individualised care tailored to each animal and their specific needs.
            </p>
            <Link href="/about" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand">Meet Abigail <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
      <Services />
      <Gallery />
      <Benefits />
      <Areas />
      <Contact />
    </>
  );
}
