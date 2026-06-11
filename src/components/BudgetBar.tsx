"use client";

import { calcCatMeta, calcTotalBudget } from "@/lib/calculations";
import type { Category } from "@/lib/types";

export default function BudgetBar({ categories }: { categories: Category[] }) {
  const total = calcTotalBudget(categories);
  const withCost = categories
    .map((c) => ({ c, total: calcCatMeta(c).total }))
    .filter((x) => x.total > 0)
    .sort((a, b) => b.total - a.total);

  return (
    <div className="sticky bottom-0 z-20 border-t border-line bg-card/95 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-3 md:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-tprimary">
            Totaal{" "}
            <span className="text-green">
              €{total.toLocaleString("nl-NL")}
            </span>
            <span className="text-tsub">/mnd</span>
          </span>

          {/* Gestapelde verdeelbalk */}
          <div className="flex h-2 min-w-[120px] flex-1 overflow-hidden rounded-full bg-white/5">
            {withCost.map(({ c, total: t }) => (
              <div
                key={c.id}
                title={`${c.label}: €${t}`}
                style={{
                  width: `${(t / total) * 100}%`,
                  backgroundColor: c.color,
                }}
              />
            ))}
          </div>
        </div>

        {/* Badges per categorie */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {withCost.map(({ c, total: t }) => (
            <span
              key={c.id}
              title={c.label}
              className="rounded-full px-2 py-0.5 text-[11px] font-medium"
              style={{ color: c.color, backgroundColor: `${c.color}1A` }}
            >
              {c.id} · €{t.toLocaleString("nl-NL")}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
