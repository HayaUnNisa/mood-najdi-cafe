import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <span className="font-arabic text-3xl text-gold-600" dir="rtl">
        عفواً
      </span>
      <h1 className="mt-3 font-display text-4xl font-semibold text-najdi-900">Page Not Found</h1>
      <p className="mt-3 max-w-sm text-sm text-najdi-800/70">
        The page you're looking for has wandered off. Let's get you back
        somewhere cozy.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-full bg-najdi-950 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-sand-50 transition hover:bg-najdi-800"
      >
        Back Home
      </Link>
    </div>
  );
}
