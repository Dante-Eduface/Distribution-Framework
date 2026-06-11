// Domeintypes voor de Eduface Distribution Framework

export type TaskStatus =
  | "eenmalig"
  | "wekelijks"
  | "maandelijks"
  | "open"
  | "overleggen"
  | "klaar";

export type Owner = "jeroen" | "dante" | "samen" | null;

export type ItemStatus = "Actief" | "In ontwikkeling" | "Nog niet gestart";

export interface Task {
  id: string;
  item_id: string;
  text: string;
  status: TaskStatus;
  owner: Owner;
  position: number;
  created_at?: string;
  updated_at?: string;
}

export interface Item {
  id: string;
  category_id: string;
  name: string;
  description: string;
  current_approach: string;
  position: number;
  created_at?: string;
  updated_at?: string;
  tasks: Task[];
}

export interface Tool {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  note: string;
  selected: boolean;
  position: number;
}

export interface Category {
  id: string; // 'A' t/m 'M'
  label: string;
  color: string;
  position: number;
  budget: number;
  created_at?: string;
  updated_at?: string;
  items: Item[];
  tools: Tool[];
}
