import { Link } from "react-router-dom";
import storefrontNight from "../assets/storefront-night.jpg";
import interiorMajlis from "../assets/interior-majlis.jpg";
import interiorCounter from "../assets/interior-counter.jpg";
import interiorLounge from "../assets/interior-lounge.jpg";
import SectionHeading from "../components/SectionHeading";

const highlights = [
  {
    title: "Specialty Coffee",
    titleAr: "قهوة مختصة",
    body: "V-60 pour-overs, Spanish latte, and single-cup Saudi coffee, roasted and brewed to order.",
  },
  {
    title: "Najdi Interiors",
    titleAr: "طراز نجدي",
    body: "Carved palm motifs, hand-woven sadu textiles, and a traditional wooden door frame every corner.",
  },
  {
    title: "Fresh Bakes",
    titleAr: "مخبوزات طازجة",
    body: "San Sebastian cheesecake, croissants, and date cake baked in-house throughout the day.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden">
        <img
          src={storefrontNight}
          alt="Mood Najdi Cafe storefront at night"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="photo-tint absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-40">
          <span className="ornament text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
            Coffee & Bakery
          </span>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-semibold leading-tight text-sand-50 sm:text-6xl">
            Mood Najdi Cafe
          </h1>
          <p className="mt-3 font-arabic text-2xl text-gold-400" dir="rtl">
            مزاج نجدي
          </p>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-sand-100/85">
            A quiet retreat where traditional Najdi hospitality meets
            specialty coffee — fresh cakes, warm drinks, and a space designed
            to slow you down.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/menu"
              className="rounded-full bg-gold-gradient px-7 py-3 text-sm font-semibold uppercase tracking-wide text-najdi-950 shadow-soft transition hover:brightness-105"
            >
              View Menu
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-sand-50/40 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-sand-50 transition hover:border-gold-400 hover:text-gold-400"
            >
              Visit Us
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <SectionHeading
              eyebrow="Our Story"
              titleEn="Rooted in Najdi Tradition"
              titleAr="نستلهم من تراث نجد"
              align="left"
            />
            <p className="mt-6 leading-relaxed text-najdi-800/75">
              Mood Najdi Cafe brings together the warmth of Saudi hospitality
              and the craft of specialty coffee. Every detail of our space —
              from the carved wooden door to the hand-woven sadu benches — is
              a nod to the heritage of the Najd region, reimagined for a
              modern coffee house.
            </p>
            <p className="mt-4 leading-relaxed text-najdi-800/75">
              Whether you're stopping in for a quick Saudi coffee or settling
              in for an afternoon with our V-60 pour-over and a slice of San
              Sebastian cheesecake, our team is here to make you feel at
              home.
            </p>
          </div>
          <div className="order-1 grid grid-cols-2 gap-4 md:order-2">
            <img
              src={interiorMajlis}
              alt="Traditional Najdi-style majlis seating"
              className="col-span-2 h-64 w-full rounded-2xl object-cover shadow-soft"
            />
            <img
              src={interiorCounter}
              alt="Mood Najdi Cafe counter"
              className="h-40 w-full rounded-2xl object-cover shadow-soft"
            />
            <img
              src={interiorLounge}
              alt="Cafe lounge seating"
              className="h-40 w-full rounded-2xl object-cover shadow-soft"
            />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-najdi-950 py-24 text-sand-50">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Why Mood Najdi"
            titleEn="Crafted for Every Mood"
            titleAr="بكل المزاجات"
            dark
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-2xl border border-sand-50/10 bg-najdi-900/60 p-8 transition hover:border-gold-500/40"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-sand-50">{h.title}</h3>
                  <span className="font-arabic text-sm text-gold-400" dir="rtl">
                    {h.titleAr}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-sand-100/70">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-24 text-center">
        <SectionHeading
          eyebrow="Come Say Hello"
          titleEn="We'd Love to Host You"
          titleAr="بانتظار زيارتكم"
        />
        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-najdi-800/70">
          Open daily from morning coffee to late-night conversations. Explore
          our full menu or find your way to our door.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/menu"
            className="rounded-full bg-najdi-950 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-sand-50 transition hover:bg-najdi-800"
          >
            See Full Menu
          </Link>
          <Link
            to="/gallery"
            className="rounded-full border border-najdi-900/20 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-najdi-900 transition hover:border-gold-600 hover:text-gold-700"
          >
            View Gallery
          </Link>
        </div>
      </section>
    </div>
  );
}
