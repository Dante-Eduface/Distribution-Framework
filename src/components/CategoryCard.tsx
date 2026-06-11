"use client";

import { ITEM_STATUS_COLOR, OWNER_META, calcCatMeta } from "@/lib/calculations";
import type { Category } from "@/lib/types";
import StatusDots from "./StatusDots";

export default function CategoryCard({
  category,
  onClick,
}: {
  category: Category;
  onClick: () => void;
}) {
  const meta = calcCatMeta(category);

  return (
    <button
      onClick={onClick}
      className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-5 text-left transition hover:border-white/15 hover:bg-white/[0.02]"
    >
      <div className="flex items-start gap-3">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-bg"
          style={{ backgroundColor: category.color }}
        >
          {category.id}
        </span>
        <h2 className="mt-0.5 text-base font-semibold leading-tight text-tprimary">
          {category.label}
        </h2>
      </div>

      <StatusDots statuses={meta.itemStatuses} />

      <div className="mt-auto flex items-center justify-between pt-2">
        <span
          className="rounded-full px-2 py-0.5 text-xs font-medium"
          style={{
            color: ITEM_STATUS_COLOR[meta.status],
            backgroundColor: `${ITEM_STATUS_COLOR[meta.status]}1A`,
          }}
        >
          {meta.status}
        </span>

        <div className="flex items-center gap-2">
          {meta.owner && (
            <span
              className="text-xs font-medium"
              style={{ color: OWNER_META[meta.owner].color }}
            >
              {OWNER_META[meta.owner].label}
            </span>
          )}
          <span className="text-sm font-semibold text-tprimary">
            €{meta.total}/mnd
          </span>
        </div>
      </div>
    </button>
  );
}
