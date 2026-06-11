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
      className={`group flex items-start gap-2 rounded-lg border border-line px-2.5 py-2 ${
        done ? "bg-white/[0.01] opacity-60" : "bg-item"
      }`}
    >
      {/* Status-stip */}
      <span
        className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
        style={{ backgroundColor: meta.color }}
      />

      {/* Tekst */}
      <div className="min-w-0 flex-1">
        <EditableText
          multiline
          value={task.text}
          onSave={(text) => updateTask(task.id, { text })}
          placeholder="Taakomschrijving"
          className={`text-sm leading-snug ${done ? "text-tsub line-through" : "text-tprimary"}`}
        />
      </div>

      {/* Status dropdown */}
      <select
        value={task.status}
        onChange={(e) =>
          updateTask(task.id, { status: e.target.value as TaskStatus })
        }
        className="shrink-0 cursor-pointer rounded-md border border-line bg-card px-1.5 py-1 text-xs text-tsub outline-none focus:border-white/20"
        style={{ color: meta.color }}
      >
        {STATUS_ORDER.map((s) => (
          <option key={s} value={s} className="bg-card text-tprimary">
            {STATUS_META[s].label}
          </option>
        ))}
      </select>

      {/* Eigenaar dropdown */}
      <select
        value={task.owner ?? ""}
        onChange={(e) =>
          updateTask(task.id, {
            owner: (e.target.value || null) as Owner,
          })
        }
        className="shrink-0 cursor-pointer rounded-md border border-line bg-card px-1.5 py-1 text-xs outline-none focus:border-white/20"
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
        className="shrink-0 rounded-md px-1.5 py-1 text-xs text-tdark opacity-0 transition hover:text-error group-hover:opacity-100"
      >
        ✕
      </button>
    </div>
  );
}
