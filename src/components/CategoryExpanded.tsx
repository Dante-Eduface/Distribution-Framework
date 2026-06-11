"use client";

import { useData } from "@/hooks/useCategories";
import { calcCatMeta } from "@/lib/calculations";
import type { Category } from "@/lib/types";
import ItemCard from "./ItemCard";
import ToolsSection from "./ToolsSection";
import SyncTodoistButton from "./SyncTodoistButton";

export default function CategoryExpanded({
  category,
  onClose,
}: {
  category: Category;
  onClose: () => void;
}) {
  const { updateCategory } = useData();
  const meta = calcCatMeta(category);
  const items = [...category.items].sort((a, b) => a.position - b.position);

  return (
    <div className="mb-8 rounded-2xl border border-line bg-bg/40 p-5 ring-1 ring-white/5">
      {/* Kop */}
      <div className="mb-5 flex flex-wrap items-center gap-3 border-b border-line pb-4">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-base font-bold text-bg"
          style={{ backgroundColor: category.color }}
        >
          {category.id}
        </span>
        <h2 className="text-xl font-bold text-tprimary">{category.label}</h2>

        <div className="ml-auto flex items-center gap-4">
          <SyncTodoistButton categoryId={category.id} />
          <button
            onClick={onClose}
            title="Sluiten"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-tsub transition hover:border-white/20 hover:text-tprimary"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Budget */}
      <div className="mb-5 flex flex-wrap items-center gap-4 rounded-xl border border-line bg-card p-4">
        <label className="flex items-center gap-2 text-sm text-tsub">
          Handmatig budget
          <span className="text-tdark">€</span>
          <input
            type="number"
            min={0}
            value={category.budget}
            onChange={(e) =>
              updateCategory(category.id, { budget: Number(e.target.value) || 0 })
            }
            className="w-24 rounded border border-line bg-item px-2 py-1 text-right text-tprimary outline-none focus:border-white/20"
          />
        </label>
        <span className="text-sm text-tsub">
          Tools: <span className="text-tprimary">€{meta.toolsCost}</span>
        </span>
        <span className="ml-auto text-sm text-tsub">
          Totaal:{" "}
          <span className="font-semibold text-green">€{meta.total}/mnd</span>
        </span>
      </div>

      {/* Subcategorieën */}
      <div className="mb-5 space-y-4">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
        {items.length === 0 && (
          <p className="text-sm text-tdark">Nog geen subcategorieën.</p>
        )}
      </div>

      {/* Tools */}
      <ToolsSection category={category} />
    </div>
  );
}
