import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** True als beide env vars gezet zijn. UI gebruikt dit voor een nette melding. */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Placeholders zodat createClient niet crasht tijdens de build als de keys nog
// niet ingevuld zijn. Bij echt gebruik moeten de env vars wel gezet zijn.
export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-anon-key",
  { realtime: { params: { eventsPerSecond: 10 } } }
);
