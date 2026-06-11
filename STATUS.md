# Status — Eduface Distribution Framework app

_Laatste update: 2026-06-11_

## Wat het is
Interne marketing/projectmanagement tool. Next.js 16 + React 19 + Tailwind v4 +
Supabase (realtime) + Todoist sync. Gebouwd volgens `CLAUDE.md` in deze map.

## Klaar ✅
- Volledige app gebouwd (grid, uitklapbare categorieën, taken/tools beheer,
  budgetbalk, realtime, "Opgeslagen ✓", deelknop, Todoist sync).
- Build + lint schoon.
- Supabase project `hcuzrfdsfsyoxfizljdz` aangemaakt, tabellen aangemaakt
  (`supabase/migration.sql` gedraaid), RLS + realtime aan.
- `.env.local` ingevuld (Supabase URL + publishable key + Todoist token).
- Seed geladen: 13 categorieën, 49 items, 36 taken, 48 tools.
- Draait lokaal op http://localhost:3000.
- Git: lokaal gecommit, remote `origin` gekoppeld aan
  https://github.com/Dante-Eduface/Distribution-Framework.git

## Nog te doen ⏳
1. **Push naar GitHub** — lukte niet: geen git-credentials + geen echte VS Code
   (Dante draait de "Claude AE" app, geen GitHub-push-knop). Oplossing: Dante
   levert een GitHub Personal Access Token (scope `repo`), dan pusht Claude met
   `git push -u origin main`.
2. **Vercel deploy** — na de push. Project import → Framework = Next.js →
   env vars toevoegen (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY,
   TODOIST_API_KEY) → Deploy. Naam moet uniek zijn, bijv.
   `eduface-distribution-framework` (oude naam was bezet).

## App opnieuw starten
```
cd ~/Projects/eduface-app && npm run dev
```
Open http://localhost:3000

## Handige bestanden
- `werkbestand.html` — browser taken (Supabase/Todoist/GitHub/Vercel), ingevuld
- `werkbestand-deploy.html` — push + Vercel stappen
- `supabase/migration.sql` — database schema (al gedraaid)
- `seed-data.json` — seed data (al geladen)
