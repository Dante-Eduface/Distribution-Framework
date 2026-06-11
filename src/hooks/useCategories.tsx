"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { useRealtime } from "./useRealtime";
import type { Category, Item, Task, Tool } from "@/lib/types";

interface DataContextValue {
  categories: Category[];
  loading: boolean;
  live: boolean;
  error: string | null;
  savedCount: number;
  refetch: () => Promise<void>;
  updateCategory: (id: string, patch: Partial<Category>) => Promise<void>;
  updateItem: (id: string, patch: Partial<Item>) => Promise<void>;
  updateTask: (id: string, patch: Partial<Task>) => Promise<void>;
  addTask: (itemId: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  updateTool: (id: string, patch: Partial<Tool>) => Promise<void>;
  addTool: (categoryId: string) => Promise<void>;
  deleteTool: (id: string) => Promise<void>;
}

const DataContext = createContext<DataContextValue | null>(null);

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData moet binnen <DataProvider> gebruikt worden");
  return ctx;
}

// Bouwt de geneste structuur uit de losse tabellen
function assemble(
  categories: Omit<Category, "items" | "tools">[],
  items: Omit<Item, "tasks">[],
  tasks: Task[],
  tools: Tool[]
): Category[] {
  const tasksByItem = new Map<string, Task[]>();
  for (const t of tasks) {
    const arr = tasksByItem.get(t.item_id) ?? [];
    arr.push(t);
    tasksByItem.set(t.item_id, arr);
  }

  const itemsByCat = new Map<string, Item[]>();
  for (const i of items) {
    const full: Item = { ...i, tasks: tasksByItem.get(i.id) ?? [] };
    const arr = itemsByCat.get(i.category_id) ?? [];
    arr.push(full);
    itemsByCat.set(i.category_id, arr);
  }

  const toolsByCat = new Map<string, Tool[]>();
  for (const t of tools) {
    const arr = toolsByCat.get(t.category_id) ?? [];
    arr.push(t);
    toolsByCat.set(t.category_id, arr);
  }

  return categories.map((c) => ({
    ...c,
    items: itemsByCat.get(c.id) ?? [],
    tools: toolsByCat.get(c.id) ?? [],
  }));
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savedCount, setSavedCount] = useState(0);
  const bumpSaved = useCallback(() => setSavedCount((c) => c + 1), []);

  const refetch = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setError(
        "Supabase keys ontbreken. Vul NEXT_PUBLIC_SUPABASE_URL en NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local en herstart de dev server."
      );
      setLoading(false);
      return;
    }

    const [cats, items, tasks, tools] = await Promise.all([
      supabase.from("categories").select("*").order("position"),
      supabase.from("items").select("*").order("position"),
      supabase.from("tasks").select("*").order("position"),
      supabase.from("tools").select("*").order("position"),
    ]);

    const firstErr =
      cats.error || items.error || tasks.error || tools.error || null;
    if (firstErr) {
      setError(firstErr.message);
      setLoading(false);
      return;
    }

    setError(null);
    setCategories(
      assemble(cats.data ?? [], items.data ?? [], tasks.data ?? [], tools.data ?? [])
    );
    setLoading(false);
  }, []);

  // Eerste load (async data fetch, geen synchrone setState-cascade)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refetch();
  }, [refetch]);

  // Realtime: bij wijziging opnieuw ophalen (gedebounced tegen bursts)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const live = useRealtime(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => refetch(), 250);
  });

  // --- Optimistische lokale updaters --------------------------------------

  const patchCategoryLocal = useCallback(
    (id: string, patch: Partial<Category>) => {
      setCategories((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
      );
    },
    []
  );

  const patchItemLocal = useCallback((id: string, patch: Partial<Item>) => {
    setCategories((prev) =>
      prev.map((c) => ({
        ...c,
        items: c.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
      }))
    );
  }, []);

  const patchTaskLocal = useCallback((id: string, patch: Partial<Task>) => {
    setCategories((prev) =>
      prev.map((c) => ({
        ...c,
        items: c.items.map((i) => ({
          ...i,
          tasks: i.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        })),
      }))
    );
  }, []);

  const patchToolLocal = useCallback((id: string, patch: Partial<Tool>) => {
    setCategories((prev) =>
      prev.map((c) => ({
        ...c,
        tools: c.tools.map((t) => (t.id === id ? { ...t, ...patch } : t)),
      }))
    );
  }, []);

  // --- Mutators (optimistisch + DB write) ---------------------------------

  const updateCategory = useCallback(
    async (id: string, patch: Partial<Category>) => {
      patchCategoryLocal(id, patch);
      await supabase.from("categories").update(patch).eq("id", id);
      bumpSaved();
    },
    [patchCategoryLocal, bumpSaved]
  );

  const updateItem = useCallback(
    async (id: string, patch: Partial<Item>) => {
      patchItemLocal(id, patch);
      const { tasks, ...dbPatch } = patch as Partial<Item> & { tasks?: unknown };
      void tasks;
      await supabase.from("items").update(dbPatch).eq("id", id);
      bumpSaved();
    },
    [patchItemLocal, bumpSaved]
  );

  const updateTask = useCallback(
    async (id: string, patch: Partial<Task>) => {
      patchTaskLocal(id, patch);
      await supabase.from("tasks").update(patch).eq("id", id);
      bumpSaved();
    },
    [patchTaskLocal, bumpSaved]
  );

  const updateTool = useCallback(
    async (id: string, patch: Partial<Tool>) => {
      patchToolLocal(id, patch);
      await supabase.from("tools").update(patch).eq("id", id);
      bumpSaved();
    },
    [patchToolLocal, bumpSaved]
  );

  const addTask = useCallback(
    async (itemId: string) => {
      // Bepaal volgende position uit huidige state
      let nextPos = 0;
      for (const c of categories) {
        const item = c.items.find((i) => i.id === itemId);
        if (item) {
          nextPos = item.tasks.reduce((m, t) => Math.max(m, t.position + 1), 0);
          break;
        }
      }
      await supabase.from("tasks").insert({
        item_id: itemId,
        text: "Nieuwe taak",
        status: "open",
        owner: null,
        position: nextPos,
      });
      await refetch();
    },
    [categories, refetch]
  );

  const deleteTask = useCallback(
    async (id: string) => {
      // Optimistisch verwijderen
      setCategories((prev) =>
        prev.map((c) => ({
          ...c,
          items: c.items.map((i) => ({
            ...i,
            tasks: i.tasks.filter((t) => t.id !== id),
          })),
        }))
      );
      await supabase.from("tasks").delete().eq("id", id);
    },
    []
  );

  const addTool = useCallback(
    async (categoryId: string) => {
      let nextPos = 0;
      const cat = categories.find((c) => c.id === categoryId);
      if (cat)
        nextPos = cat.tools.reduce((m, t) => Math.max(m, t.position + 1), 0);
      await supabase.from("tools").insert({
        category_id: categoryId,
        name: "Nieuwe tool",
        description: "",
        price: 0,
        note: "",
        selected: false,
        position: nextPos,
      });
      await refetch();
    },
    [categories, refetch]
  );

  const deleteTool = useCallback(
    async (id: string) => {
      setCategories((prev) =>
        prev.map((c) => ({
          ...c,
          tools: c.tools.filter((t) => t.id !== id),
        }))
      );
      await supabase.from("tools").delete().eq("id", id);
    },
    []
  );

  const value: DataContextValue = {
    categories,
    loading,
    live,
    error,
    savedCount,
    refetch,
    updateCategory,
    updateItem,
    updateTask,
    addTask,
    deleteTask,
    updateTool,
    addTool,
    deleteTool,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
