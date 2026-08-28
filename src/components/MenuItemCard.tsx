import type { MenuItem } from "../data/menu";

export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-najdi-900/10 py-4">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <h3 className="font-display text-lg font-semibold text-najdi-900">{item.nameEn}</h3>
          <span className="font-arabic text-sm text-najdi-800/60" dir="rtl">
            {item.nameAr}
          </span>
        </div>
        <p className="mt-1 text-xs uppercase tracking-wide text-najdi-800/40">{item.kcal} kcal</p>
      </div>
      <div className="whitespace-nowrap font-display text-lg font-semibold text-gold-700">
        {item.price} <span className="text-xs font-sans font-normal text-najdi-800/50">SR</span>
      </div>
    </div>
  );
}
