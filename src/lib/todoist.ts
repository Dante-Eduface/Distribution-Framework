// Todoist REST API v2 helper (server-side only — gebruikt TODOIST_API_KEY)
import type { Category, Owner, TaskStatus } from "./types";

const API = "https://api.todoist.com/rest/v2";

// Eigenaar -> Todoist projectnaam
const PROJECT_BY_OWNER: Record<Exclude<Owner, null>, string> = {
  dante: "Dante - Eduface",
  jeroen: "Jeroen - Eduface",
  samen: "Eduface - Samen",
};

// Status -> herhaling (due string). null = niet syncen.
const DUE_BY_STATUS: Partial<Record<TaskStatus, string | null>> = {
  eenmalig: null, // taak zonder herhaling
  wekelijks: "every week",
  maandelijks: "every month",
};

interface TodoistProject {
  id: string;
  name: string;
}

async function todoist(
  token: string,
  path: string,
  init?: RequestInit
): Promise<Response> {
  return fetch(`${API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
}

async function getOrCreateProject(
  token: string,
  name: string,
  cache: Map<string, string>
): Promise<string> {
  if (cache.has(name)) return cache.get(name)!;

  const res = await todoist(token, "/projects");
  if (!res.ok) throw new Error(`Todoist projecten ophalen mislukt (${res.status})`);
  const projects: TodoistProject[] = await res.json();

  let project = projects.find((p) => p.name === name);
  if (!project) {
    const create = await todoist(token, "/projects", {
      method: "POST",
      body: JSON.stringify({ name }),
    });
    if (!create.ok)
      throw new Error(`Todoist project aanmaken mislukt (${create.status})`);
    project = await create.json();
  }

  cache.set(name, project!.id);
  return project!.id;
}

export interface SyncResult {
  created: number;
  skipped: number;
}

/**
 * Synct alle taken met een eigenaar en een herhalende/eenmalige status van een
 * categorie naar Todoist. Open/overleggen/klaar worden overgeslagen.
 */
export async function syncCategoryToTodoist(
  token: string,
  category: Category
): Promise<SyncResult> {
  const projectCache = new Map<string, string>();
  let created = 0;
  let skipped = 0;

  for (const item of category.items ?? []) {
    for (const task of item.tasks ?? []) {
      const owner = task.owner;
      const dueDefined = Object.prototype.hasOwnProperty.call(
        DUE_BY_STATUS,
        task.status
      );

      if (!owner || !dueDefined) {
        skipped++;
        continue;
      }

      const projectId = await getOrCreateProject(
        token,
        PROJECT_BY_OWNER[owner],
        projectCache
      );

      const due = DUE_BY_STATUS[task.status];
      const body: Record<string, unknown> = {
        content: `[${category.label} / ${item.name}] ${task.text}`,
        project_id: projectId,
      };
      if (due) body.due_string = due;

      const res = await todoist(token, "/tasks", {
        method: "POST",
        body: JSON.stringify(body),
      });
      if (res.ok) created++;
      else skipped++;
    }
  }

  return { created, skipped };
}
