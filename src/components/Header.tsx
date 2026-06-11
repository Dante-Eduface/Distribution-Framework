"use client";

import { useEffect, useRef, useState } from "react";
import { useData } from "@/hooks/useCategories";
import {
  OWNERS,
  OWNER_META,
  STATUS_META,
  STATUS_ORDER,
  calcTotalBudget,
} from "@/lib/calculations";
import ShareButton from "./ShareButton";

function HeaderStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-end leading-none">
      <span className="text-sm font-bold text-tprimary">{value}</span>
      <span className="text-[10px] uppercase tracking-wide text-tdark">
        {label}
      </span>
    </div>
  );
}

export default function Header() {
  const { live, savedCount, categories } = useData();
  const [showSaved, setShowSaved] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setShowSaved(true);
    const t = setTimeout(() => setShowSaved(false), 1500);
    return () => clearTimeout(t);
  }, [savedCount]);

  const totalTasks = categories.reduce(
    (sum, c) => sum + c.items.reduce((s, i) => s + i.tasks.length, 0),
    0
  );
  const totalBudget = calcTotalBudget(categories);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Bovenste rij */}
        <div className="flex items-center gap-3 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green text-bg font-bold">
              E
            </span>
            <div className="leading-tight">
              <h1 className="text-[15px] font-bold text-tprimary">
                Distribution Framework
              </h1>
              <p className="hidden text-[11px] text-tsub sm:block">
                Eduface marketing &amp; groei
              </p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-4 sm:gap-5">
            <div className="hidden items-center gap-5 sm:flex">
              <HeaderStat value={String(categories.length)} label="categorieën" />
              <HeaderStat value={String(totalTasks)} label="taken" />
              <HeaderStat
                value={`€${totalBudget.toLocaleString("nl-NL")}`}
                label="per maand"
              />
            </div>

            <span
              className={`hidden text-xs text-green transition-opacity sm:inline ${
                showSaved ? "opacity-100" : "opacity-0"
              }`}
            >
              Opgeslagen ✓
            </span>

            <span className="flex items-center gap-1.5 text-xs text-tsub">
              <span
                className={`h-2 w-2 rounded-full ${
                  live ? "animate-pulse bg-green" : "bg-tdark"
                }`}
              />
              {live ? "Live" : "Offline"}
            </span>

            <ShareButton />
          </div>
        </div>

        {/* Legenda */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line/60 py-2 text-[11px] text-tsub">
          <span className="text-tdark">Status:</span>
          {STATUS_ORDER.map((s) => (
            <span key={s} className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: STATUS_META[s].color }}
              />
              {STATUS_META[s].label}
            </span>
          ))}
          <span className="ml-2 text-tdark">Wie:</span>
          {OWNERS.map((o) => (
            <span key={o} className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: OWNER_META[o].color }}
              />
              {OWNER_META[o].label}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
