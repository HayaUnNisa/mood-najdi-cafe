import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-najdi-950/95 shadow-soft backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/60 text-gold-400">
            <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none">
              <path d="M20 40c0-8 5-13 12-13s12 5 12 13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M18 40h28v4a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6v-4z" fill="currentColor" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold tracking-wide text-sand-50">
              Mood Najdi
            </span>
            <span className="block font-arabic text-xs text-gold-400" dir="rtl">
              مزاج نجدي
            </span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `font-sans text-sm uppercase tracking-[0.15em] transition-colors ${
                  isActive ? "text-gold-400" : "text-sand-100/85 hover:text-gold-400"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-0.5 w-6 bg-sand-50 transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-sand-50 transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-sand-50 transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 bg-najdi-950/98 px-5 pb-5 md:hidden">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 font-sans text-sm uppercase tracking-[0.15em] ${
                  isActive ? "bg-najdi-800 text-gold-400" : "text-sand-100/85"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
