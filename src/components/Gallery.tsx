import Image from "next/image";
import TiltCard from "./TiltCard";

const photos = ["/images/photo-1.webp", "/images/photo-2.webp", "/images/photo-3.webp", "/images/photo-4.webp"];

export default function Gallery() {
  return (
    <section className="bg-offwhite pb-14 md:pb-24">
      <div className="container-x">
        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 [scrollbar-width:none]">
          {photos.map((src, i) => (
            <TiltCard key={src} className="w-[70%] shrink-0 snap-center md:w-auto">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image src={src} alt={`Right Track Vet Physio session ${i + 1}`} fill sizes="(max-width:768px) 70vw, 270px" className="object-cover" />
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
