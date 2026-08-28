interface SectionHeadingProps {
  eyebrow?: string;
  titleEn: string;
  titleAr?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export default function SectionHeading({
  eyebrow,
  titleEn,
  titleAr,
  align = "center",
  dark = false,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";
  const base = dark ? "text-sand-50" : "text-najdi-900";
  const sub = dark ? "text-sand-100/70" : "text-najdi-800/60";

  return (
    <div className={`flex flex-col ${alignment}`}>
      {eyebrow && (
        <span className={`ornament mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-600 ${dark ? "text-gold-400" : ""}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`font-display text-3xl font-semibold sm:text-4xl ${base}`}>{titleEn}</h2>
      {titleAr && (
        <span className={`mt-2 font-arabic text-lg ${sub}`} dir="rtl">
          {titleAr}
        </span>
      )}
    </div>
  );
}
