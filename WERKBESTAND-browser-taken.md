# Werkbestand — Browser taken Eduface app

Houd dit bestand open terwijl je de taken doet. Vink af en plak de waarden meteen
in de velden. Als alles ingevuld is, geef je het aan mij of vul je `.env.local` zelf.

Voortgang: ☐ Taak 1  ☐ Taak 2  ☐ Taak 3  ☐ Taak 4

---

## ✅ Taak 1 — Supabase project + database

**Stappen:**
- ☐ Ga naar https://supabase.com → log in / account maken
- ☐ **New project** → naam `eduface-app`, region **EU (Frankfurt)**
- ☐ Database password genereren en hieronder plakken
- ☐ Wachten tot project klaar is
- ☐ **Settings → API** → Project URL + anon public key hieronder plakken
- ☐ **SQL Editor → New query** → plak de inhoud van `supabase/migration.sql` → **Run**
- ☐ Geen errors? Dan klaar.

**Invullen:**
```
SUPABASE_PROJECT_URL =
SUPABASE_ANON_KEY    =
SUPABASE_DB_PASSWORD =
```
SQL gedraaid zonder errors: ☐ ja

---

## ✅ Taak 2 — Todoist API token

**Stappen:**
- ☐ https://app.todoist.com → **Settings → Integrations → Developer**
- ☐ API token kopiëren en hieronder plakken

**Invullen:**
```
TODOIST_API_KEY =
```

---

## ✅ Taak 3 — GitHub repo (voor de deploy)

**Stappen:**
- ☐ https://github.com/new
- ☐ Naam `eduface-app`, **Private**
- ☐ Géén README/.gitignore/license aanvinken
- ☐ **Create repository**

**Invullen:**
```
GITHUB_REPO_URL =
```

---

## ✅ Taak 4 — Vercel deploy (PAS NA het pushen van de code)

**Stappen:**
- ☐ https://vercel.com → log in met GitHub
- ☐ **Add New → Project** → repo `eduface-app` → **Import**
- ☐ Environment Variables toevoegen (uit Taak 1 en 2):
  - ☐ `NEXT_PUBLIC_SUPABASE_URL` = (Project URL)
  - ☐ `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (anon key)
  - ☐ `TODOIST_API_KEY` = (token)
- ☐ **Deploy**

**Invullen:**
```
VERCEL_LIVE_URL =
```

---

## Wanneer welke taak

| Nu meteen | Na het bouwen |
|---|---|
| Taak 1, 2, 3 (parallel) | Taak 4 |

Taak 1 en 2 leveren de waarden voor `.env.local` → daarmee draait de app lokaal.
Taak 3 en 4 zetten hem live.

---

## Klaar? Volgende stap

Als Taak 1 + 2 ingevuld zijn:
1. Plak de 3 waarden in `.env.local` (of geef ze aan mij).
2. `cd ~/Projects/eduface-app && npm run dev`
3. Open http://localhost:3000 → klik **"Seed data laden"**.
