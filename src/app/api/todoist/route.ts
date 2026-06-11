import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { syncCategoryToTodoist } from "@/lib/todoist";
import type { Category, Item, Task } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const token = process.env.TODOIST_API_KEY;
    if (!token) {
      return NextResponse.json(
        { error: "TODOIST_API_KEY ontbreekt in de environment." },
        { status: 400 }
      );
    }

    const { categoryId } = await req.json();
    if (!categoryId) {
      return NextResponse.json(
        { error: "categoryId is verplicht." },
        { status: 400 }
      );
    }

    // Categorie + items + taken ophalen
    const { data: cat, error: catErr } = await supabase
      .from("categories")
      .select("*")
      .eq("id", categoryId)
      .single();
    if (catErr || !cat) {
      return NextResponse.json(
        { error: "Categorie niet gevonden." },
        { status: 404 }
      );
    }

    const { data: items, error: itemErr } = await supabase
      .from("items")
      .select("*")
      .eq("category_id", categoryId)
      .order("position");
    if (itemErr) throw itemErr;

    const itemIds = (items ?? []).map((i) => i.id);
    let tasks: Task[] = [];
    if (itemIds.length > 0) {
      const { data: taskData, error: taskErr } = await supabase
        .from("tasks")
        .select("*")
        .in("item_id", itemIds)
        .order("position");
      if (taskErr) throw taskErr;
      tasks = taskData ?? [];
    }

    const tasksByItem = new Map<string, Task[]>();
    for (const t of tasks) {
      const arr = tasksByItem.get(t.item_id) ?? [];
      arr.push(t);
      tasksByItem.set(t.item_id, arr);
    }

    const category: Category = {
      ...(cat as Omit<Category, "items" | "tools">),
      items: (items ?? []).map((i: Omit<Item, "tasks">) => ({
        ...i,
        tasks: tasksByItem.get(i.id) ?? [],
      })),
      tools: [],
    };

    const result = await syncCategoryToTodoist(token, category);
    return NextResponse.json(result);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Onbekende fout";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
