import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-najdi-950 text-sand-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="font-display text-2xl font-semibold text-sand-50">Mood Najdi Cafe</div>
          <div className="mt-1 font-arabic text-lg text-gold-400" dir="rtl">
            مقهى مزاج نجدي
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-sand-100/70">
            Specialty coffee and warm Najdi hospitality — a quiet corner
            inspired by traditional Saudi design, built for slow mornings
            and long conversations.
          </p>
        </div>

        <div>
          <div className="ornament text-xs uppercase tracking-[0.2em] text-gold-400">Explore</div>
          <ul className="mt-4 space-y-2 text-sm text-sand-100/80">
            <li><Link className="hover:text-gold-400" to="/">Home</Link></li>
            <li><Link className="hover:text-gold-400" to="/menu">Menu</Link></li>
            <li><Link className="hover:text-gold-400" to="/gallery">Gallery</Link></li>
            <li><Link className="hover:text-gold-400" to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <div className="ornament text-xs uppercase tracking-[0.2em] text-gold-400">Visit Us</div>
          <ul className="mt-4 space-y-2 text-sm text-sand-100/80">
            <li>Daily · 6:00 AM – 1:00 AM</li>
            <li>Riyadh, Saudi Arabia</li>
            <li>
              <a className="hover:text-gold-400" href="tel:+966000000000">
                +966 00 000 0000
              </a>
            </li>
            <li className="flex gap-4 pt-2">
              <a href="#" aria-label="Instagram" className="hover:text-gold-400">Instagram</a>
              <a href="#" aria-label="Snapchat" className="hover:text-gold-400">Snapchat</a>
              <a href="#" aria-label="X" className="hover:text-gold-400">X</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-sand-50/10 py-5 text-center text-xs text-sand-100/50">
        © {new Date().getFullYear()} Mood Najdi Cafe. All rights reserved.
      </div>
    </footer>
  );
}
