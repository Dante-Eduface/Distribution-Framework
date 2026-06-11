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
    <div className="sticky bottom-0 z-20 border-t border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 md:px-6">
        <span className="text-sm font-semibold text-tprimary">
          Totaal budget:{" "}
          <span className="text-green">€{total.toLocaleString("nl-NL")}/mnd</span>
        </span>

        <div className="flex flex-1 flex-wrap items-center gap-1.5">
          {withCost.map(({ c, total }) => (
            <span
              key={c.id}
              title={c.label}
              className="rounded-full px-2 py-0.5 text-xs font-medium"
              style={{ color: c.color, backgroundColor: `${c.color}1A` }}
            >
              {c.id} €{total}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
