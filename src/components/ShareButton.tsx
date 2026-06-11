"use client";

import { useState } from "react";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Stille fallback: niets doen als clipboard geweigerd wordt
    }
  };

  return (
    <button
      onClick={copy}
      className="rounded-lg border border-line bg-item px-3 py-1.5 text-sm text-tprimary transition hover:border-white/20"
    >
      {copied ? "Gekopieerd ✓" : "Kopieer link"}
    </button>
  );
}
