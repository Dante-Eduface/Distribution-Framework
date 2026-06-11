// Bouwt seed-data.json opnieuw op uit het originele HTML-bestand met de volledige
// lange taakteksten en "huidige aanpak", en behoudt de status/eigenaar per taak
// (op volgorde) uit de huidige seed-data.json.
//
// Gebruik: node scripts/rebuild-seed.js [pad-naar-html]

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");

// 1. Vind het bron-HTML bestand
function findSource() {
  const argv = process.argv[2];
  if (argv && fs.existsSync(argv)) return argv;
  const candidates = [];
  const dirs = [ROOT, path.join(process.env.HOME || "", "Downloads"), path.join(process.env.HOME || "", "Desktop")];
  for (const d of dirs) {
    let files = [];
    try { files = fs.readdirSync(d); } catch { continue; }
    for (const f of files) {
      if (!f.toLowerCase().endsWith(".html")) continue;
      const p = path.join(d, f);
      try {
        const c = fs.readFileSync(p, "utf8");
        if (c.includes("const CATEGORIES")) candidates.push({ p, mtime: fs.statSync(p).mtimeMs });
      } catch {}
    }
  }
  if (!candidates.length) return null;
  candidates.sort((a, b) => b.mtime - a.mtime);
  return candidates[0].p;
}

const src = findSource();
if (!src) {
  console.error("GEEN bron-HTML gevonden (met 'const CATEGORIES'). Zet het bestand in de projectmap, Downloads of Desktop.");
  process.exit(1);
}
console.log("Bron:", src);

let html = fs.readFileSync(src, "utf8");

// 2. Mojibake herstellen indien nodig (UTF-8 gelezen als Latin-1)
if (html.includes("Ã©") || html.includes("â¬") || html.includes("Ã«")) {
  html = Buffer.from(html, "latin1").toString("utf8");
  console.log("Tekst-encoding hersteld (mojibake -> UTF-8).");
}

// 3. Blokken extraheren
function slice(start, endMarker) {
  const i = html.indexOf(start);
  if (i < 0) throw new Error("Niet gevonden: " + start);
  const j = html.indexOf(endMarker, i);
  if (j < 0) throw new Error("Eind niet gevonden voor: " + start);
  let body = html.slice(i + start.length, j).trim();
  if (body.endsWith(";")) body = body.slice(0, -1);
  return body;
}

const catText = slice("const CATEGORIES=", "const SAVED_TOOLS");
const overridesText = slice("const ITEM_NAME_OVERRIDES =", "function deepCopy");

const CATEGORIES = new Function("return (" + catText + ")")();
const ITEM_NAME_OVERRIDES = new Function("return (" + overridesText + ")")();

// 4. Huidige seed laden voor status/eigenaar
const seedPath = path.join(ROOT, "seed-data.json");
const seed = JSON.parse(fs.readFileSync(seedPath, "utf8"));
const seedById = {};
for (const c of seed.categories) seedById[c.id] = c;

// 5. Opnieuw opbouwen
let taskTotal = 0;
let mergedOwner = 0;
let mismatches = 0;

const categories = CATEGORIES.map((cat, ci) => {
  const seedCat = seedById[cat.id] || {};
  const overrides = ITEM_NAME_OVERRIDES[cat.id] || {};

  const items = cat.items.map((item, ii) => {
    const seedItem = (seedCat.items || [])[ii] || { tasks: [] };
    const seedTasks = seedItem.tasks || [];
    const next = (item.strategy && item.strategy.next) || [];

    if (next.length !== seedTasks.length) mismatches++;

    const tasks = next.map((text, ti) => {
      const st = seedTasks[ti];
      if (st && st.owner) mergedOwner++;
      taskTotal++;
      return {
        text: String(text),
        status: (st && st.status) || "open",
        owner: st && st.owner !== undefined ? st.owner : null,
        position: ti,
      };
    });

    return {
      name: overrides[ii] !== undefined ? overrides[ii] : item.name,
      description: item.desc || "",
      current_approach: (item.strategy && item.strategy.current) || "",
      position: ii,
      tasks,
    };
  });

  return {
    id: cat.id,
    label: cat.label,
    color: cat.color,
    position: ci,
    budget: 0,
    items,
    tools: seedCat.tools || [],
  };
});

const out = {
  description: "Eduface Distribution Framework - volledige seed data v3.0 (originele lange teksten)",
  version: "3.0",
  categories,
};

fs.writeFileSync(seedPath, JSON.stringify(out, null, 2) + "\n", "utf8");

console.log("Klaar. Categorieen:", categories.length, "| taken:", taskTotal,
  "| taken met eigenaar behouden:", mergedOwner, "| items met afwijkend taakaantal:", mismatches);
