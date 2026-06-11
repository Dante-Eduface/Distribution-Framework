import type {
  Category,
  Item,
  ItemStatus,
  Owner,
  Task,
  TaskStatus,
} from "./types";

// --- Status metadata -------------------------------------------------------

export const STATUS_ORDER: TaskStatus[] = [
  "eenmalig",
  "wekelijks",
  "maandelijks",
  "open",
  "overleggen",
  "klaar",
];

export const STATUS_META: Record<
  TaskStatus,
  { label: string; color: string; dark?: boolean }
> = {
  eenmalig: { label: "Eenmalig", color: "#F5A623" },
  wekelijks: { label: "Wekelijks", color: "#4A9EE0" },
  maandelijks: { label: "Maandelijks", color: "#9B59B6" },
  open: { label: "Open", color: "#8B95A1" },
  overleggen: { label: "Overleggen", color: "#E67E22" },
  klaar: { label: "Klaar", color: "#4A5060", dark: true },
};

// Welke statussen tellen als "actief" werk
const ACTIVE_STATUSES: TaskStatus[] = ["eenmalig", "wekelijks", "maandelijks"];

// --- Owner metadata --------------------------------------------------------

export const OWNERS: Exclude<Owner, null>[] = ["jeroen", "dante", "samen"];

export const OWNER_META: Record<
  Exclude<Owner, null>,
  { label: string; color: string }
> = {
  jeroen: { label: "Jeroen", color: "#4A9EE0" },
  dante: { label: "Dante", color: "#E67E22" },
  samen: { label: "Samen", color: "#3DBB6B" },
};

// --- Item status -----------------------------------------------------------

export const ITEM_STATUS_COLOR: Record<ItemStatus, string> = {
  Actief: "#3DBB6B",
  "In ontwikkeling": "#E67E22",
  "Nog niet gestart": "#555E6E",
};

/** Sorteert taken volgens de vaste statusvolgorde, daarna op position. */
export function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    const sa = STATUS_ORDER.indexOf(a.status);
    const sb = STATUS_ORDER.indexOf(b.status);
    if (sa !== sb) return sa - sb;
    return a.position - b.position;
  });
}

/** Berekent de status van een subcategorie op basis van zijn taken. */
export function calcItemStatus(item: Item): ItemStatus {
  const tasks = item.tasks ?? [];
  if (tasks.some((t) => ACTIVE_STATUSES.includes(t.status))) return "Actief";
  if (tasks.some((t) => t.status === "overleggen")) return "In ontwikkeling";
  return "Nog niet gestart";
}

// --- Categorie afgeleide data ---------------------------------------------

export interface CategoryMeta {
  status: ItemStatus;
  owner: Owner;
  itemStatuses: ItemStatus[];
  toolsCost: number;
  total: number; // handmatig budget + geselecteerde tools
}

/** Som van geselecteerde tools binnen een categorie. */
export function calcToolsCost(category: Category): number {
  return (category.tools ?? [])
    .filter((t) => t.selected)
    .reduce((sum, t) => sum + (Number(t.price) || 0), 0);
}

/** Berekent status, eigenaar, stipjes en kosten voor een categorie. */
export function calcCatMeta(category: Category): CategoryMeta {
  const items = category.items ?? [];
  const itemStatuses = items.map(calcItemStatus);

  let status: ItemStatus = "Nog niet gestart";
  if (itemStatuses.includes("Actief")) status = "Actief";
  else if (itemStatuses.includes("In ontwikkeling")) status = "In ontwikkeling";

  // Meest voorkomende eigenaar over alle taken (null genegeerd)
  const counts: Record<string, number> = {};
  for (const item of items) {
    for (const task of item.tasks ?? []) {
      if (task.owner) counts[task.owner] = (counts[task.owner] ?? 0) + 1;
    }
  }
  let owner: Owner = null;
  let max = 0;
  for (const [key, count] of Object.entries(counts)) {
    if (count > max) {
      max = count;
      owner = key as Owner;
    }
  }

  const toolsCost = calcToolsCost(category);
  const total = (Number(category.budget) || 0) + toolsCost;

  return { status, owner, itemStatuses, toolsCost, total };
}

/** Totale maandkosten over alle categorieën. */
export function calcTotalBudget(categories: Category[]): number {
  return categories.reduce((sum, c) => sum + calcCatMeta(c).total, 0);
}

/** Eerste letter (hoofdletter) van een eigenaar, voor avatar-bubbels. */
export function ownerInitial(owner: Exclude<Owner, null>): string {
  return OWNER_META[owner].label.charAt(0).toUpperCase();
}

export interface TaskStats {
  total: number;
  done: number;
  active: number; // eenmalig/wekelijks/maandelijks
  byStatus: Record<TaskStatus, number>;
}

/** Telt taken van een categorie, totaal en per status. */
export function catTaskStats(category: Category): TaskStats {
  const byStatus = {
    eenmalig: 0,
    wekelijks: 0,
    maandelijks: 0,
    open: 0,
    overleggen: 0,
    klaar: 0,
  } as Record<TaskStatus, number>;

  for (const item of category.items ?? []) {
    for (const task of item.tasks ?? []) {
      byStatus[task.status]++;
    }
  }

  const total = Object.values(byStatus).reduce((a, b) => a + b, 0);
  const active = byStatus.eenmalig + byStatus.wekelijks + byStatus.maandelijks;
  return { total, done: byStatus.klaar, active, byStatus };
}

/** Unieke eigenaars die voorkomen in de taken van een categorie. */
export function catOwners(category: Category): Exclude<Owner, null>[] {
  const set = new Set<Exclude<Owner, null>>();
  for (const item of category.items ?? []) {
    for (const task of item.tasks ?? []) {
      if (task.owner) set.add(task.owner);
    }
  }
  return OWNERS.filter((o) => set.has(o));
}
