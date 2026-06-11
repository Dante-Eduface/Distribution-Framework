"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

const TABLES = ["categories", "items", "tasks", "tools"] as const;

/**
 * Abonneert op alle wijzigingen in de vier tabellen en roept onChange aan.
 * Geeft een `live` boolean terug die aangeeft of de verbinding actief is.
 */
export function useRealtime(onChange: () => void): boolean {
  const [live, setLive] = useState(false);
  // Houd de laatste callback vast zonder de subscription te resetten
  const cbRef = useRef(onChange);
  useEffect(() => {
    cbRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    const channel = supabase.channel("eduface-framework");

    for (const table of TABLES) {
      channel.on(
        "postgres_changes",
        { event: "*", schema: "public", table },
        () => cbRef.current()
      );
    }

    channel.subscribe((status) => {
      setLive(status === "SUBSCRIBED");
    });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return live;
}
