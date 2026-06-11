"use client";

import {
  ITEM_STATUS_COLOR,
  STATUS_META,
  STATUS_ORDER,
  calcCatMeta,
  catOwners,
  catTaskStats,
} from "@/lib/calculations";
import type { Category } from "@/lib/types";
import OwnerAvatar from "./OwnerAvatar";

/** Slanke gesegmenteerde balk met de verdeling van taakstatussen. */
function StatusBar({ category }: { category: Category }) {
  const { byStatus, total } = catTaskStats(category);
  if (total === 0) {
    return <div className="h-1.5 w-full rounded-full bg-white/5" />;
  }
  return (
    <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-white/5">
      {STATUS_ORDER.map((s) =>
        byStatus[s] > 0 ? (
          <div
            key={s}
            title={`${STATUS_META[s].label}: ${byStatus[s]}`}
            style={{
              width: `${(byStatus[s] / total) * 100}%`,
              backgroundColor: STATUS_META[s].color,
            }}
          />
        ) : null
      )}
    </div>
  );
}

export default function CategoryCard({
  category,
  active,
  onClick,
}: {
  category: Category;
  active: boolean;
  onClick: () => void;
}) {
  const meta = calcCatMeta(category);
  const stats = catTaskStats(category);
  const owners = catOwners(category);

  return (
    <button
      onClick={onClick}
      className={`group relative flex flex-col gap-4 overflow-hidden rounded-2xl border bg-card p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.03] ${
        active
          ? "border-white/20 ring-1 ring-white/10"
          : "border-line hover:border-white/15"
      }`}
    >
      {/* Accentstreep bovenaan in de categoriekleur */}
      <span
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: category.color }}
      />

      {/* Kop */}
      <div className="flex items-start gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base font-bold text-bg shadow-sm"
          style={{ backgroundColor: category.color }}
        >
          {category.id}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[15px] font-semibold leading-tight text-tprimary">
            {category.label}
          </h2>
          <p className="mt-0.5 text-xs text-tsub">
            {category.items.length} onderdelen · {stats.total} taken
          </p>
        </div>
      </div>

      {/* Statusverdeling */}
      <div className="flex flex-col gap-2">
        <StatusBar category={category} />
        <div className="flex items-center gap-1.5">
          {meta.itemStatuses.map((s, i) => (
            <span
              key={i}
              title={s}
              className="h-2 w-2 rounded-full ring-1 ring-black/20"
              style={{ backgroundColor: ITEM_STATUS_COLOR[s] }}
            />
          ))}
        </div>
      </div>

      {/* Voet */}
      <div className="mt-auto flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <span
            className="rounded-full px-2 py-0.5 text-[11px] font-medium"
            style={{
              color: ITEM_STATUS_COLOR[meta.status],
              backgroundColor: `${ITEM_STATUS_COLOR[meta.status]}1A`,
            }}
          >
            {meta.status}
          </span>
          <div className="flex -space-x-1">
            {owners.map((o) => (
              <OwnerAvatar key={o} owner={o} size={20} />
            ))}
          </div>
        </div>

        <div className="text-right">
          <div className="text-sm font-semibold text-tprimary">
            €{meta.total.toLocaleString("nl-NL")}
          </div>
          <div className="text-[10px] uppercase tracking-wide text-tdark">
            per maand
          </div>
        </div>
      </div>
    </button>
  );
}
