"use client";

import { useData } from "@/hooks/useCategories";
import { calcToolsCost } from "@/lib/calculations";
import type { Category, Tool } from "@/lib/types";
import EditableText from "./EditableText";

function ToolRow({ tool }: { tool: Tool }) {
  const { updateTool, deleteTool } = useData();
  return (
    <div
      className={`group grid grid-cols-[auto_1fr_auto_auto] items-start gap-3 rounded-xl border p-3 transition-colors ${
        tool.selected
          ? "border-green/30 bg-green/[0.04]"
          : "border-line bg-white/[0.01] hover:border-white/10"
      }`}
    >
      <input
        type="checkbox"
        checked={tool.selected}
        onChange={(e) => updateTool(tool.id, { selected: e.target.checked })}
        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-green"
      />

      <div className="min-w-0">
        <EditableText
          value={tool.name}
          onSave={(name) => updateTool(tool.id, { name })}
          placeholder="Tool naam"
          className="text-[13px] font-semibold text-tprimary"
        />
        <EditableText
          multiline
          value={tool.description}
          onSave={(description) => updateTool(tool.id, { description })}
          placeholder="Omschrijving"
          className="text-xs text-tsub"
        />
        <EditableText
          value={tool.note}
          onSave={(note) => updateTool(tool.id, { note })}
          placeholder="+ noot"
          className="text-[11px] text-tdark"
        />
      </div>

      <div className="flex shrink-0 items-center gap-1 text-sm text-tprimary">
        <span className="text-tsub">€</span>
        <input
          type="number"
          value={tool.price}
          min={0}
          onChange={(e) =>
            updateTool(tool.id, { price: Number(e.target.value) || 0 })
          }
          className="w-16 rounded-lg border border-line bg-card px-2 py-1 text-right text-sm outline-none focus:border-white/20"
        />
      </div>

      <button
        onClick={() => deleteTool(tool.id)}
        title="Tool verwijderen"
        className="shrink-0 rounded-md px-1 py-1 text-tdark opacity-0 transition hover:text-error group-hover:opacity-100"
      >
        ✕
      </button>
    </div>
  );
}

export default function ToolsSection({ category }: { category: Category }) {
  const { addTool } = useData();
  const tools = [...category.tools].sort((a, b) => a.position - b.position);
  const cost = calcToolsCost(category);
  const selectedCount = tools.filter((t) => t.selected).length;

  return (
    <div className="rounded-2xl border border-line bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[13px] font-semibold uppercase tracking-wider text-tsub">
          Tools &amp; software
        </h3>
        <span className="rounded-full bg-green/10 px-3 py-1 text-[13px] font-semibold text-green">
          {selectedCount} actief · €{cost.toLocaleString("nl-NL")}/mnd
        </span>
      </div>

      <div className="space-y-2">
        {tools.map((t) => (
          <ToolRow key={t.id} tool={t} />
        ))}
        <button
          onClick={() => addTool(category.id)}
          className="mt-1.5 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[13px] font-medium text-green transition hover:bg-green/10"
        >
          + Tool toevoegen
        </button>
      </div>
    </div>
  );
}
