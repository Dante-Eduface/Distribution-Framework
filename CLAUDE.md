# Eduface Distribution Framework — App

## Wat je bouwt
Een interne marketing strategie en projectmanagement tool voor Eduface (EdTech startup, hoger onderwijs).
De app vervangt een bestaand HTML bestand en voegt real-time samenwerking, taakbeheer en integraties toe.

De gebruikers zijn: Jeroen (CEO/founder), Dante (sales & outreach). Soms externe specialisten die tijdelijk toegang krijgen via een deellink.

---

## Tech stack
- **Framework**: Next.js (App Router) met TypeScript
- **Database + real-time + auth**: Supabase
- **Styling**: Tailwind CSS (dark theme) — v4, theming via `@theme` in `globals.css`
- **Deployment**: Vercel
- **Integraties**: Todoist API (taken synchroniseren)

---

## Design systeem

Donker thema.

```
Achtergrond:      #0B0F1A
Card achtergrond: #141927
Item achtergrond: #0F1320
Border subtiel:   rgba(255,255,255,0.06)
Text primair:     #E8EDF5
Text subtiel:     #8B95A1
Text donker:      #555E6E
Accent groen:     #3DBB6B   (primair, Eduface huisstijl)
Accent blauw:     #4A9EE0
Accent geel:      #F5A623
Accent paars:     #9B59B6
Accent oranje:    #E67E22
Fout:             #E85D75
```

Font: Inter (system-ui als fallback)

---

## Datamodel en status systeem

### Taak statussen (volgorde van weergave, boven naar beneden)
| Status | Kleur | Betekenis |
|---|---|---|
| eenmalig | #F5A623 geel | Eenmalige actie, bovenaan tonen |
| wekelijks | #4A9EE0 blauw | Wekelijks terugkerende taak |
| maandelijks | #9B59B6 paars | Maandelijks terugkerende taak |
| open | #8B95A1 grijs | Nog niet opgepakt |
| overleggen | #E67E22 oranje | Moet besproken worden |
| klaar | #4A5060 donker | Afgerond, onderaan, donker |

### Eigenaars
- `jeroen` → blauw
- `dante` → oranje
- `samen` → groen
- `null` → geen eigenaar

### Automatische status berekening
- **Item status** = berekend uit taken. Actieve taken (eenmalig/wekelijks/maandelijks) → "Actief". Overleggen-taken → "In ontwikkeling". Geen taken of alleen open/klaar → "Nog niet gestart".
- **Categorie status** = uit item statussen. Rij gekleurde stipjes (één per item) op de kaart.
- **Categorie eigenaar** = meest voorkomende eigenaar in alle taken van de categorie.

### Taak sortering (automatisch)
eenmalig → wekelijks → maandelijks → open → overleggen → klaar

---

## Features
1. **Categorie grid** — 13 kaarten responsive (3-4 kolommen desktop, 1 mobiel). Per kaart: letter ID, naam, statusdots per subcategorie, budget/toolkosten totaal, status label.
2. **Categorie uitklappen** — klik → expanded view boven het grid, sluitknop rechtsboven.
3. **Subcategorie weergave** — naam (bewerkbaar), status badge, eigenaar chip, "Huidige aanpak" textarea, taken.
4. **Taken** — bullet lijst, per taak: tekst (bewerkbaar), status dropdown, eigenaar dropdown, verwijderknop, auto-gesorteerd. Klaar onderaan/donker. "+ Taak toevoegen".
5. **Tools sectie** — per tool: naam, omschrijving, prijs, noot, checkbox. Totaal geselecteerd. "+ Tool toevoegen".
6. **Budget balk** — onderaan: handmatig budget + geselecteerde tools = totaal/maand. Breakdown per categorie.

### Real-time
Supabase real-time subscriptions. Wijzigingen direct zichtbaar zonder refresh. Subtiele "Live" indicator in header.

### Bewerkbaarheid
Direct bewerkbare velden, opslaan via debounce 800ms. Subtiele "Opgeslagen ✓" indicator.

### Delen
"Kopieer link" knop. URL bevat geen sessiegegevens, iedereen ziet dezelfde live data.

### Todoist integratie
Knop "Sync met Todoist" per categorie. Stuurt taken met eigenaar naar Todoist:
- `eenmalig` → task zonder herhaling
- `wekelijks` → `every week`
- `maandelijks` → `every month`
- `dante` → project "Dante - Eduface", `jeroen` → "Jeroen - Eduface", `samen` → "Eduface - Samen"
REST API v2, key via `TODOIST_API_KEY`.

---

## Seed data
`seed-data.json` (in projectroot) wordt geladen via `/api/seed` endpoint (eenmalig aanroepen).

## Environment variables
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
TODOIST_API_KEY=
```

## Database schema
Zie `supabase/migration.sql`.

---

## Wat je NIET bouwt (nog niet)
- Auth/login
- Notificaties/email alerts
- Google Calendar integratie
- Mobiele app
