import { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import interiorLounge from "../assets/interior-lounge.jpg";
import interiorMajlis from "../assets/interior-majlis.jpg";
import interiorSeating from "../assets/interior-seating.jpg";
import interiorCounter from "../assets/interior-counter.jpg";
import interiorCounterWide from "../assets/interior-counter-wide.jpg";
import storefrontNight from "../assets/storefront-night.jpg";

const photos = [
  { src: storefrontNight, alt: "Mood Najdi Cafe storefront at night", span: "md:col-span-2" },
  { src: interiorMajlis, alt: "Traditional Najdi majlis seating with sadu textiles", span: "" },
  { src: interiorLounge, alt: "Cafe lounge seating area", span: "" },
  { src: interiorCounter, alt: "Wooden counter with Mood Najdi Cafe signage", span: "" },
  { src: interiorCounterWide, alt: "Wide view of the counter and pastry display", span: "md:col-span-2" },
  { src: interiorSeating, alt: "Round tables and seating near the counter", span: "" },
];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div>
      <section className="bg-najdi-950 pb-16 pt-36 text-center text-sand-50">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading eyebrow="Take a Look Inside" titleEn="Gallery" titleAr="معرض الصور" dark />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid auto-rows-[260px] grid-cols-1 gap-4 sm:grid-cols-2">
          {photos.map((p, i) => (
            <button
              key={p.src}
              onClick={() => setSelected(i)}
              className={`group relative overflow-hidden rounded-2xl shadow-soft ${p.span}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-najdi-950/0 transition group-hover:bg-najdi-950/20" />
            </button>
          ))}
        </div>
      </section>

      {selected !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-najdi-950/90 p-6"
          onClick={() => setSelected(null)}
        >
          <img
            src={photos[selected].src}
            alt={photos[selected].alt}
            className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-soft"
          />
          <button
            className="absolute right-6 top-6 text-3xl leading-none text-sand-50/80 hover:text-gold-400"
            onClick={() => setSelected(null)}
            aria-label="Close"
          >
            &times;
          </button>
        </div>
      )}
    </div>
  );
}
