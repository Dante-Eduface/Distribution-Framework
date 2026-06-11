"use client";

import { useData } from "@/hooks/useCategories";
import { OWNER_META, OWNERS, STATUS_META, STATUS_ORDER } from "@/lib/calculations";
import type { Owner, Task, TaskStatus } from "@/lib/types";
import EditableText from "./EditableText";

export default function TaskRow({ task }: { task: Task }) {
  const { updateTask, deleteTask } = useData();
  const meta = STATUS_META[task.status];
  const done = task.status === "klaar";

  return (
    <div
      className={`group flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-colors ${
        done
          ? "border-transparent bg-white/[0.015] opacity-55"
          : "border-line bg-item hover:border-white/12"
      }`}
    >
      {/* Status-accent links */}
      <span
        className="h-7 w-1 shrink-0 rounded-full"
        style={{ backgroundColor: meta.color }}
      />

      {/* Tekst */}
      <div className="min-w-0 flex-1">
        <EditableText
          multiline
          value={task.text}
          onSave={(text) => updateTask(task.id, { text })}
          placeholder="Taakomschrijving"
          className={`text-[13px] leading-snug ${
            done ? "text-tsub line-through" : "text-tprimary"
          }`}
        />
      </div>

      {/* Status pill (select) */}
      <div
        className="relative shrink-0 rounded-full"
        style={{ backgroundColor: `${meta.color}1A` }}
      >
        <select
          value={task.status}
          onChange={(e) =>
            updateTask(task.id, { status: e.target.value as TaskStatus })
          }
          className="cursor-pointer appearance-none rounded-full bg-transparent py-1 pl-2.5 pr-6 text-[11px] font-semibold outline-none"
          style={{ color: meta.color }}
        >
          {STATUS_ORDER.map((s) => (
            <option key={s} value={s} className="bg-card text-tprimary">
              {STATUS_META[s].label}
            </option>
          ))}
        </select>
        <span
          className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[8px]"
          style={{ color: meta.color }}
        >
          ▼
        </span>
      </div>

      {/* Eigenaar (select) */}
      <select
        value={task.owner ?? ""}
        onChange={(e) =>
          updateTask(task.id, { owner: (e.target.value || null) as Owner })
        }
        className="shrink-0 cursor-pointer rounded-lg border border-line bg-card px-2 py-1 text-[11px] font-medium outline-none focus:border-white/20"
        style={{ color: task.owner ? OWNER_META[task.owner].color : "#8B95A1" }}
      >
        <option value="" className="bg-card text-tsub">
          Geen
        </option>
        {OWNERS.map((o) => (
          <option key={o} value={o} className="bg-card text-tprimary">
            {OWNER_META[o].label}
          </option>
        ))}
      </select>

      {/* Verwijderen */}
      <button
        onClick={() => deleteTask(task.id)}
        title="Taak verwijderen"
        className="shrink-0 rounded-md px-1 text-tdark opacity-0 transition hover:text-error group-hover:opacity-100"
      >
        ✕
      </button>
    </div>
  );
}
