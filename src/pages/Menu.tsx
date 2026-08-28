import { useState } from "react";
import { menu } from "../data/menu";
import SectionHeading from "../components/SectionHeading";
import MenuItemCard from "../components/MenuItemCard";
import menuBoard from "../assets/menu-board.jpg";

export default function Menu() {
  const [active, setActive] = useState(menu[0].id);
  const activeCategory = menu.find((c) => c.id === active) ?? menu[0];

  return (
    <div>
      <section className="relative flex h-[46vh] min-h-[320px] items-end overflow-hidden">
        <img src={menuBoard} alt="Mood Najdi Cafe menu board" className="absolute inset-0 h-full w-full object-cover" />
        <div className="photo-tint absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-32">
          <span className="ornament text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
            Menu
          </span>
          <h1 className="mt-3 font-display text-4xl font-semibold text-sand-50 sm:text-5xl">
            Our Menu
          </h1>
          <p className="mt-2 font-arabic text-lg text-gold-400" dir="rtl">
            قائمة الطعام والمشروبات
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16">
        <SectionHeading
          eyebrow="Prices in Saudi Riyal"
          titleEn="Coffee, Cakes & More"
          titleAr="قهوة وكيك والمزيد"
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {menu.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium uppercase tracking-wide transition ${
                active === c.id
                  ? "bg-najdi-950 text-sand-50 shadow-soft"
                  : "bg-najdi-900/5 text-najdi-800/70 hover:bg-najdi-900/10"
              }`}
            >
              {c.titleEn}
            </button>
          ))}
        </div>

        <div className="mt-12">
          <div className="mb-6 flex items-baseline justify-between border-b border-gold-600/30 pb-3">
            <h2 className="font-display text-2xl font-semibold text-najdi-900">
              {activeCategory.titleEn}
            </h2>
            <span className="font-arabic text-base text-gold-700" dir="rtl">
              {activeCategory.titleAr}
            </span>
          </div>
          <div className="grid gap-x-10 sm:grid-cols-2">
            {activeCategory.items.map((item) => (
              <MenuItemCard key={item.nameEn} item={item} />
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-xs uppercase tracking-wide text-najdi-800/40">
          Prices may vary. Kindly inform our staff of any allergies.
        </p>
      </section>
    </div>
  );
}
