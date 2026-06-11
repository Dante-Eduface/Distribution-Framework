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
import { IconChecklist, IconGrid, IconWallet } from "./icons";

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
  const selectedTools = category.tools.filter((t) => t.selected).length;
  const preview = category.items
    .map((i) => i.name)
    .slice(0, 3)
    .join(" · ");

  return (
    <button
      onClick={onClick}
      className={`group relative flex flex-col gap-4 overflow-hidden rounded-2xl border bg-card p-6 text-left shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 ${
        active
          ? "border-white/25 ring-1 ring-white/10"
          : "border-white/[0.07] hover:border-white/15"
      }`}
    >
      {/* Zachte gloed in de categoriekleur, sterker bij hover */}
      <span
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
        style={{ backgroundColor: category.color }}
      />

      {/* Tag-pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-semibold"
          style={{
            color: category.color,
            backgroundColor: `${category.color}1f`,
          }}
        >
          <span
            className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-bg"
            style={{ backgroundColor: category.color }}
          >
            {category.id}
          </span>
          Categorie
        </span>
        <span
          className="rounded-full px-3 py-1.5 text-[12.5px] font-semibold"
          style={{
            color: ITEM_STATUS_COLOR[meta.status],
            backgroundColor: `${ITEM_STATUS_COLOR[meta.status]}1f`,
          }}
        >
          {meta.status}
        </span>
      </div>

      {/* Titel + preview */}
      <div>
        <h2 className="text-[21px] font-bold leading-snug text-tprimary">
          {category.label}
        </h2>
        {preview && (
          <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-tsub">
            {preview}
          </p>
        )}
      </div>

      {/* Statusverdeling */}
      <StatusBar category={category} />

      {/* Kosten-chip */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-item px-3 py-1.5 text-[13.5px] font-medium text-tprimary">
          <IconWallet className="text-tsub" size={16} />€
          {meta.total.toLocaleString("nl-NL")}
          <span className="text-tdark">/mnd</span>
        </span>
      </div>

      {/* Scheidingslijn */}
      <div className="border-t border-line" />

      {/* Voet: avatars + meta-tellers */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {owners.length > 0 ? (
            <div className="flex -space-x-2">
              {owners.map((o) => (
                <OwnerAvatar key={o} owner={o} size={30} ring />
              ))}
            </div>
          ) : (
            <span className="text-[12px] text-tdark">Geen eigenaar</span>
          )}
        </div>

        <div className="flex items-center gap-4 text-[13.5px] text-tsub">
          <span className="inline-flex items-center gap-1.5" title="Taken">
            <IconChecklist className="text-tdark" size={16} />
            {stats.total}
          </span>
          <span
            className="inline-flex items-center gap-1.5"
            title="Actieve tools"
          >
            <IconGrid className="text-tdark" size={16} />
            {selectedTools}
          </span>
        </div>
      </div>
    </button>
  );
}
