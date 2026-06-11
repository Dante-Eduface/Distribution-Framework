"use client";

import { useData } from "@/hooks/useCategories";
import {
  ITEM_STATUS_COLOR,
  OWNERS,
  calcItemStatus,
  sortTasks,
} from "@/lib/calculations";
import type { Item, Owner } from "@/lib/types";
import EditableText from "./EditableText";
import TaskRow from "./TaskRow";
import OwnerAvatar from "./OwnerAvatar";

function itemOwners(item: Item): Exclude<Owner, null>[] {
  const set = new Set<Exclude<Owner, null>>();
  for (const t of item.tasks) if (t.owner) set.add(t.owner);
  return OWNERS.filter((o) => set.has(o));
}

export default function ItemCard({ item }: { item: Item }) {
  const { updateItem, addTask } = useData();
  const status = calcItemStatus(item);
  const owners = itemOwners(item);
  const sorted = sortTasks(item.tasks);

  return (
    <div className="rounded-2xl border border-line bg-card p-5">
      {/* Kop */}
      <div className="mb-3 flex flex-wrap items-start gap-2">
        <div className="min-w-0 flex-1">
          <EditableText
            value={item.name}
            onSave={(name) => updateItem(item.id, { name })}
            placeholder="Naam onderdeel"
            className="text-[15px] font-semibold text-tprimary"
          />
          <EditableText
            multiline
            value={item.description}
            onSave={(description) => updateItem(item.id, { description })}
            placeholder="Korte omschrijving"
            className="mt-0.5 text-xs text-tsub"
          />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {owners.length > 0 && (
            <div className="flex -space-x-1">
              {owners.map((o) => (
                <OwnerAvatar key={o} owner={o} size={20} />
              ))}
            </div>
          )}
          <span
            className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
            style={{
              color: ITEM_STATUS_COLOR[status],
              backgroundColor: `${ITEM_STATUS_COLOR[status]}1A`,
            }}
          >
            {status}
          </span>
        </div>
      </div>

      {/* Huidige aanpak */}
      <div className="mb-4 rounded-xl border border-line bg-item p-3">
        <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-tdark">
          Huidige aanpak
        </div>
        <EditableText
          multiline
          value={item.current_approach}
          onSave={(current_approach) =>
            updateItem(item.id, { current_approach })
          }
          placeholder="Hoe pakken we dit nu aan?"
          className="text-[13px] text-tsub"
        />
      </div>

      {/* Taken */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-tdark">
            Taken
          </div>
          <span className="text-[11px] text-tdark">{sorted.length}</span>
        </div>
        {sorted.map((t) => (
          <TaskRow key={t.id} task={t} />
        ))}
        <button
          onClick={() => addTask(item.id)}
          className="mt-1.5 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[13px] font-medium text-green transition hover:bg-green/10"
        >
          + Taak toevoegen
        </button>
      </div>
    </div>
  );
}
