"use client";

import { useState } from "react";
import { DataProvider, useData } from "@/hooks/useCategories";
import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";
import CategoryExpanded from "@/components/CategoryExpanded";
import BudgetBar from "@/components/BudgetBar";

function SeedPrompt() {
  const { refetch } = useData();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const seed = async () => {
    setBusy(true);
    setErr("");
    try {
      const res = await fetch("/api/seed", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Seed mislukt");
      await refetch();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Seed mislukt");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto mt-20 max-w-md rounded-2xl border border-line bg-card p-8 text-center">
      <h2 className="mb-2 text-lg font-semibold text-tprimary">
        Nog geen data
      </h2>
      <p className="mb-5 text-sm text-tsub">
        De database is leeg. Laad de seed data om de 13 categorieën te vullen.
      </p>
      <button
        onClick={seed}
        disabled={busy}
        className="rounded-lg bg-green px-4 py-2 text-sm font-medium text-bg transition hover:bg-green/90 disabled:opacity-50"
      >
        {busy ? "Bezig..." : "Seed data laden"}
      </button>
      {err && <p className="mt-3 text-xs text-error">{err}</p>}
    </div>
  );
}

function Dashboard() {
  const { categories, loading, error } = useData();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = categories.find((c) => c.id === selectedId) ?? null;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-6">
        {error && (
          <div className="mb-6 rounded-xl border border-error/40 bg-error/10 p-4 text-sm text-error">
            Fout bij laden: {error}
          </div>
        )}

        {loading ? (
          <p className="mt-20 text-center text-tsub">Laden...</p>
        ) : categories.length === 0 ? (
          <SeedPrompt />
        ) : (
          <>
            {selected && (
              <CategoryExpanded
                category={selected}
                onClose={() => setSelectedId(null)}
              />
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {categories.map((c) => (
                <CategoryCard
                  key={c.id}
                  category={c}
                  active={c.id === selectedId}
                  onClick={() =>
                    setSelectedId((prev) => (prev === c.id ? null : c.id))
                  }
                />
              ))}
            </div>
          </>
        )}
      </main>

      {!loading && categories.length > 0 && (
        <BudgetBar categories={categories} />
      )}
    </div>
  );
}

export default function Home() {
  return (
    <DataProvider>
      <Dashboard />
    </DataProvider>
  );
}
