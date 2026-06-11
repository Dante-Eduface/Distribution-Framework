"use client";

import { useData } from "@/hooks/useCategories";
import {
  ITEM_STATUS_COLOR,
  OWNER_META,
  calcItemStatus,
  sortTasks,
} from "@/lib/calculations";
import type { Item, Owner } from "@/lib/types";
import EditableText from "./EditableText";
import TaskRow from "./TaskRow";

function itemOwner(item: Item): Owner {
  const counts: Record<string, number> = {};
  for (const t of item.tasks) {
    if (t.owner) counts[t.owner] = (counts[t.owner] ?? 0) + 1;
  }
  let owner: Owner = null;
  let max = 0;
  for (const [k, v] of Object.entries(counts)) {
    if (v > max) {
      max = v;
      owner = k as Owner;
    }
  }
  return owner;
}

export default function ItemCard({ item }: { item: Item }) {
  const { updateItem, addTask } = useData();
  const status = calcItemStatus(item);
  const owner = itemOwner(item);
  const sorted = sortTasks(item.tasks);

  return (
    <div className="rounded-xl border border-line bg-card p-4">
      {/* Kop: naam + status badge + eigenaar chip */}
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <div className="min-w-0 flex-1">
          <EditableText
            value={item.name}
            onSave={(name) => updateItem(item.id, { name })}
            placeholder="Naam subcategorie"
            className="text-base font-semibold text-tprimary"
          />
        </div>

        <span
          className="shrink-0 rounded-full px-2 py-0.5 text-xs font-medium"
          style={{
            color: ITEM_STATUS_COLOR[status],
            backgroundColor: `${ITEM_STATUS_COLOR[status]}1A`,
          }}
        >
          {status}
        </span>

        {owner && (
          <span
            className="shrink-0 rounded-full px-2 py-0.5 text-xs font-medium"
            style={{
              color: OWNER_META[owner].color,
              backgroundColor: `${OWNER_META[owner].color}1A`,
            }}
          >
            {OWNER_META[owner].label}
          </span>
        )}
      </div>

      {/* Omschrijving */}
      <EditableText
        multiline
        value={item.description}
        onSave={(description) => updateItem(item.id, { description })}
        placeholder="Korte omschrijving"
        className="mb-3 text-sm text-tsub"
      />

      {/* Huidige aanpak */}
      <div className="mb-3 rounded-lg border border-line bg-item p-3">
        <div className="mb-1 text-xs font-medium uppercase tracking-wide text-tdark">
          Huidige aanpak
        </div>
        <EditableText
          multiline
          value={item.current_approach}
          onSave={(current_approach) =>
            updateItem(item.id, { current_approach })
          }
          placeholder="Hoe pakken we dit nu aan?"
          className="text-sm text-tsub"
        />
      </div>

      {/* Taken */}
      <div className="space-y-1.5">
        <div className="text-xs font-medium uppercase tracking-wide text-tdark">
          Taken
        </div>
        {sorted.map((t) => (
          <TaskRow key={t.id} task={t} />
        ))}
        <button
          onClick={() => addTask(item.id)}
          className="mt-1 text-sm text-green hover:text-green/80"
        >
          + Taak toevoegen
        </button>
      </div>
    </div>
  );
}
