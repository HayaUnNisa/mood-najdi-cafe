import { useState, type FormEvent } from "react";
import SectionHeading from "../components/SectionHeading";
import interiorSeating from "../assets/interior-seating.jpg";

const hours = [
  { day: "Saturday – Wednesday", time: "6:00 AM – 1:00 AM" },
  { day: "Thursday – Friday", time: "6:00 AM – 2:00 AM" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="relative flex h-[40vh] min-h-[280px] items-end overflow-hidden">
        <img
          src={interiorSeating}
          alt="Seating area at Mood Najdi Cafe"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="photo-tint absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-12 pt-32">
          <span className="ornament text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
            Get in Touch
          </span>
          <h1 className="mt-3 font-display text-4xl font-semibold text-sand-50 sm:text-5xl">
            Visit Mood Najdi
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-14 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Details" titleEn="Location & Hours" titleAr="الموقع وساعات العمل" align="left" />

            <div className="mt-8 space-y-6 text-najdi-800/80">
              <div>
                <h3 className="font-display text-lg font-semibold text-najdi-900">Address</h3>
                <p className="mt-1 text-sm leading-relaxed">
                  Mood Najdi Cafe, Riyadh, Saudi Arabia
                </p>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-najdi-900">Hours</h3>
                <ul className="mt-1 space-y-1 text-sm">
                  {hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-6 border-b border-najdi-900/10 py-1.5">
                      <span>{h.day}</span>
                      <span className="font-medium text-najdi-900">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-najdi-900">Contact</h3>
                <p className="mt-1 text-sm">
                  <a href="tel:+966000000000" className="hover:text-gold-700">+966 00 000 0000</a>
                </p>
                <p className="text-sm">
                  <a href="mailto:hello@moodnajdicafe.sa" className="hover:text-gold-700">
                    hello@moodnajdicafe.sa
                  </a>
                </p>
              </div>

              <div className="flex gap-4 pt-2 text-sm font-medium uppercase tracking-wide text-najdi-900">
                <a href="#" className="hover:text-gold-700">Instagram</a>
                <a href="#" className="hover:text-gold-700">Snapchat</a>
                <a href="#" className="hover:text-gold-700">X</a>
              </div>
            </div>

            <div className="mt-10 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-najdi-900/10 bg-najdi-100">
              <iframe
                title="Mood Najdi Cafe location map"
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Riyadh%2C%20Saudi%20Arabia&output=embed"
              />
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Say Hello" titleEn="Send Us a Message" titleAr="أرسل لنا رسالة" align="left" />

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-gold-500/30 bg-gold-400/10 p-8 text-center">
                <p className="font-display text-xl font-semibold text-najdi-900">Thank you!</p>
                <p className="mt-2 text-sm text-najdi-800/70">
                  Your message has been received. We'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wide text-najdi-800/60">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    type="text"
                    className="mt-1.5 w-full rounded-lg border border-najdi-900/15 bg-white px-4 py-3 text-sm outline-none ring-gold-500/40 transition focus:ring-2"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wide text-najdi-800/60">
                    Email
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    className="mt-1.5 w-full rounded-lg border border-najdi-900/15 bg-white px-4 py-3 text-sm outline-none ring-gold-500/40 transition focus:ring-2"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wide text-najdi-800/60">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    className="mt-1.5 w-full rounded-lg border border-najdi-900/15 bg-white px-4 py-3 text-sm outline-none ring-gold-500/40 transition focus:ring-2"
                    placeholder="How can we help?"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-najdi-950 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-sand-50 transition hover:bg-najdi-800"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
