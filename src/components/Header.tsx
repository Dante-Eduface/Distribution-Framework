"use client";

import { useEffect, useRef, useState } from "react";
import { useData } from "@/hooks/useCategories";
import ShareButton from "./ShareButton";

export default function Header() {
  const { live, savedCount } = useData();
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

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 md:px-6">
        <h1 className="text-lg font-bold text-tprimary">
          Eduface Distribution Framework
        </h1>

        <div className="ml-auto flex items-center gap-3">
          <span
            className={`flex items-center gap-1.5 text-xs transition-opacity ${
              showSaved ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="text-green">Opgeslagen ✓</span>
          </span>

          <span className="flex items-center gap-1.5 text-xs text-tsub">
            <span
              className={`h-2 w-2 rounded-full ${
                live ? "bg-green" : "bg-tdark"
              }`}
            />
            {live ? "Live" : "Offline"}
          </span>

          <ShareButton />
        </div>
      </div>
    </header>
  );
}
