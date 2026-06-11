"use client";

import { useState } from "react";

type State = "idle" | "syncing" | "done" | "error";

export default function SyncTodoistButton({
  categoryId,
}: {
  categoryId: string;
}) {
  const [state, setState] = useState<State>("idle");
  const [msg, setMsg] = useState("");

  const sync = async () => {
    setState("syncing");
    setMsg("");
    try {
      const res = await fetch("/api/todoist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ categoryId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sync mislukt");
      setState("done");
      setMsg(`${data.created} taken gesynct`);
    } catch (e) {
      setState("error");
      setMsg(e instanceof Error ? e.message : "Sync mislukt");
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={sync}
        disabled={state === "syncing"}
        className="rounded-lg border border-line bg-item px-3 py-1.5 text-sm text-tprimary transition hover:border-white/20 disabled:opacity-50"
      >
        {state === "syncing" ? "Bezig..." : "Sync met Todoist"}
      </button>
      {msg && (
        <span
          className={`text-xs ${state === "error" ? "text-error" : "text-green"}`}
        >
          {msg}
        </span>
      )}
    </div>
  );
}
