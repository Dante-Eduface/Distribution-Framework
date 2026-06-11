# Taken voor de browser — Eduface app setup

Geef elke taak los aan Claude in de browser. Elke taak is zelfstandig en zegt
precies wat je terug moet krijgen. Stuur de gevraagde gegevens daarna naar Dante.

---

## TAAK 0 — Node.js installeren (terminal, prerequisite)

**Doel:** Node 18+ op de Mac zodat de app gebouwd kan worden.

**Stappen (kies één):**
- Makkelijkst: ga naar https://nodejs.org → download de **LTS** versie (.pkg) →
  dubbelklik → installer doorlopen.
- Of via Homebrew (als je dat installeert): `brew install node`.

**Terug rapporteren:** open Terminal, run `node --version` en `npm --version`,
stuur de output. Moet v18 of hoger zijn.

---

## TAAK 1 — Supabase project + database aanmaken

**Doel:** Een Supabase project met de juiste tabellen voor de Eduface app.

**Stappen:**
1. Ga naar https://supabase.com → log in of maak een gratis account.
2. **New project.**
   - Naam: `eduface-app`
   - Region: **EU (Frankfurt)** (dichtbij NL, AVG-vriendelijk)
   - Database password: genereer een sterk wachtwoord en **sla het op**.
3. Wacht tot het project klaar is (1-2 min).
4. Ga naar **Settings → API**. Kopieer:
   - **Project URL** (ziet eruit als `https://xxxxx.supabase.co`)
   - **anon public key** (lange `eyJ...` string)
5. Ga naar **SQL Editor → New query**. Plak het volledige SQL-schema uit
   `CLAUDE.md` (het blok onder "Database schema (Supabase)"). Klik **Run**.
   Het moet zonder errors draaien (maakt tabellen categories, items, tasks, tools).

**Terug rapporteren:**
- Project URL
- anon public key
- Database password
- Bevestiging dat het SQL-schema zonder errors is gedraaid

---

## TAAK 2 — Todoist API token ophalen

**Doel:** API key zodat de app taken naar Todoist kan syncen.

**Stappen:**
1. Ga naar https://app.todoist.com → **Settings** → **Integrations** → tab
   **Developer**.
2. Kopieer de **API token**.

**Terug rapporteren:** de API token.

---

## TAAK 3 — GitHub repo aanmaken (nodig voor Vercel deploy)

**Doel:** Lege repo om de code naartoe te pushen.

**Stappen:**
1. Ga naar https://github.com/new
2. Repository name: `eduface-app`
3. Zet op **Private**.
4. **Geen** README, .gitignore of license aanvinken (laat leeg).
5. **Create repository.**

**Terug rapporteren:** de repo-URL (`https://github.com/<jouw-naam>/eduface-app`).

---

## TAAK 4 — Vercel deploy (PAS NA het bouwen van de app)

**Doel:** App live zetten.

**Stappen:**
1. Ga naar https://vercel.com → log in (koppel je GitHub).
2. **Add New → Project** → selecteer de `eduface-app` repo → **Import**.
3. Bij **Environment Variables** voeg toe:
   - `NEXT_PUBLIC_SUPABASE_URL` = (Project URL uit Taak 1)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (anon key uit Taak 1)
   - `TODOIST_API_KEY` = (token uit Taak 2)
4. Klik **Deploy**.

**Terug rapporteren:** de live URL (`https://eduface-app-xxx.vercel.app`).

---

## Volgorde
Taak 1, 2, 3 kun je nu al doen (parallel). Taak 0 (Node) is nodig voordat ik de
app bouw. Taak 4 (Vercel) komt pas als de app gebouwd en gepusht is.
