import { ITEM_STATUS_COLOR } from "@/lib/calculations";
import type { ItemStatus } from "@/lib/types";

/** Rij gekleurde stipjes, één per subcategorie, op de categoriekaart. */
export default function StatusDots({ statuses }: { statuses: ItemStatus[] }) {
  if (statuses.length === 0) {
    return <span className="text-xs text-tdark">geen items</span>;
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {statuses.map((s, i) => (
        <span
          key={i}
          title={s}
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: ITEM_STATUS_COLOR[s] }}
        />
      ))}
    </div>
  );
}
