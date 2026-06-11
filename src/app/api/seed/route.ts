import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { supabase } from "@/lib/supabase";

export const runtime = "nodejs";

interface SeedTask {
  text: string;
  status: string;
  owner: string | null;
  position: number;
}
interface SeedItem {
  name: string;
  description: string;
  current_approach: string;
  position: number;
  tasks: SeedTask[];
}
interface SeedTool {
  name: string;
  description: string;
  price: number;
  note: string;
  selected: boolean;
  position: number;
}
interface SeedCategory {
  id: string;
  label: string;
  color: string;
  position: number;
  budget: number;
  items: SeedItem[];
  tools: SeedTool[];
}

export async function POST() {
  try {
    // Idempotent: niet opnieuw seeden als er al data is
    const { count, error: countErr } = await supabase
      .from("categories")
      .select("id", { count: "exact", head: true });
    if (countErr) throw countErr;
    if (count && count > 0) {
      return NextResponse.json({
        message: "Database bevat al data, seed overgeslagen.",
        inserted: 0,
      });
    }

    const file = path.join(process.cwd(), "seed-data.json");
    const seed = JSON.parse(await fs.readFile(file, "utf8")) as {
      categories: SeedCategory[];
    };

    // 1. Categorieën
    const catRows = seed.categories.map((c) => ({
      id: c.id,
      label: c.label,
      color: c.color,
      position: c.position,
      budget: c.budget,
    }));
    const { error: catErr } = await supabase.from("categories").insert(catRows);
    if (catErr) throw catErr;

    let itemCount = 0;
    let taskCount = 0;
    let toolCount = 0;

    // 2. Items + taken per categorie
    for (const c of seed.categories) {
      if (c.items.length > 0) {
        const itemRows = c.items.map((i) => ({
          category_id: c.id,
          name: i.name,
          description: i.description,
          current_approach: i.current_approach,
          position: i.position,
        }));
        const { data: inserted, error: itemErr } = await supabase
          .from("items")
          .insert(itemRows)
          .select();
        if (itemErr) throw itemErr;
        itemCount += inserted?.length ?? 0;

        for (const i of c.items) {
          if (i.tasks.length === 0) continue;
          const match = inserted?.find(
            (x) => x.position === i.position && x.name === i.name
          );
          if (!match) continue;
          const taskRows = i.tasks.map((t) => ({
            item_id: match.id,
            text: t.text,
            status: t.status,
            owner: t.owner,
            position: t.position,
          }));
          const { error: taskErr } = await supabase
            .from("tasks")
            .insert(taskRows);
          if (taskErr) throw taskErr;
          taskCount += taskRows.length;
        }
      }

      // 3. Tools per categorie
      if (c.tools.length > 0) {
        const toolRows = c.tools.map((t) => ({
          category_id: c.id,
          name: t.name,
          description: t.description,
          price: t.price,
          note: t.note,
          selected: t.selected,
          position: t.position,
        }));
        const { error: toolErr } = await supabase.from("tools").insert(toolRows);
        if (toolErr) throw toolErr;
        toolCount += toolRows.length;
      }
    }

    return NextResponse.json({
      message: "Seed geladen",
      categories: catRows.length,
      items: itemCount,
      tasks: taskCount,
      tools: toolCount,
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Onbekende fout";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
