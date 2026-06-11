"use client";

import { useData } from "@/hooks/useCategories";
import { calcCatMeta, catTaskStats } from "@/lib/calculations";
import type { Category } from "@/lib/types";
import ItemCard from "./ItemCard";
import ToolsSection from "./ToolsSection";
import SyncTodoistButton from "./SyncTodoistButton";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-card px-4 py-3">
      <div className="text-lg font-bold text-tprimary">{value}</div>
      <div className="text-[11px] uppercase tracking-wide text-tdark">
        {label}
      </div>
    </div>
  );
}

export default function CategoryExpanded({
  category,
  onClose,
}: {
  category: Category;
  onClose: () => void;
}) {
  const { updateCategory } = useData();
  const meta = calcCatMeta(category);
  const stats = catTaskStats(category);
  const items = [...category.items].sort((a, b) => a.position - b.position);

  return (
    <div className="mb-8 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent shadow-2xl">
      {/* Gekleurde koprand */}
      <div className="h-1.5" style={{ backgroundColor: category.color }} />

      <div className="p-6">
        {/* Kop */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-bg shadow"
            style={{ backgroundColor: category.color }}
          >
            {category.id}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-bold leading-tight text-tprimary">
              {category.label}
            </h2>
            <p className="text-sm text-tsub">{meta.status}</p>
          </div>

          <SyncTodoistButton categoryId={category.id} />
          <button
            onClick={onClose}
            title="Sluiten"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-line text-tsub transition hover:border-white/20 hover:text-tprimary"
          >
            ✕
          </button>
        </div>

        {/* Statistieken */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Onderdelen" value={String(category.items.length)} />
          <Stat label="Taken" value={String(stats.total)} />
          <Stat label="Actief / klaar" value={`${stats.active} / ${stats.done}`} />
          <Stat
            label="Kosten p/m"
            value={`€${meta.total.toLocaleString("nl-NL")}`}
          />
        </div>

        {/* Budget */}
        <div className="mb-6 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-card px-4 py-3">
          <label className="flex items-center gap-2 text-sm text-tsub">
            Handmatig budget
            <span className="text-tdark">€</span>
            <input
              type="number"
              min={0}
              value={category.budget}
              onChange={(e) =>
                updateCategory(category.id, {
                  budget: Number(e.target.value) || 0,
                })
              }
              className="w-24 rounded-lg border border-line bg-item px-2 py-1 text-right text-tprimary outline-none focus:border-white/20"
            />
          </label>
          <span className="text-sm text-tsub">
            Tools{" "}
            <span className="text-tprimary">
              €{meta.toolsCost.toLocaleString("nl-NL")}
            </span>
          </span>
          <span className="ml-auto text-sm text-tsub">
            Totaal{" "}
            <span className="font-semibold text-green">
              €{meta.total.toLocaleString("nl-NL")}/mnd
            </span>
          </span>
        </div>

        {/* Onderdelen */}
        <div className="mb-6 space-y-4">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
          {items.length === 0 && (
            <p className="text-sm text-tdark">Nog geen onderdelen.</p>
          )}
        </div>

        {/* Tools */}
        <ToolsSection category={category} />
      </div>
    </div>
  );
}
