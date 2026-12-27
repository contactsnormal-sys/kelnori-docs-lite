"use client";

import React, { useEffect } from "react";
import { Search } from "lucide-react";

export function CommandSearchTrigger({ onOpen }: { onOpen: () => void }) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpen();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpen]);

  return (
    <button
      type="button"
      onClick={onOpen}
      className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs border"
      style={{ borderColor: "var(--border)", color: "var(--fg-muted)", background: "var(--bg-elevated)" }}
    >
      <Search className="h-3.5 w-3.5" />
      <span>Search docs...</span>
      <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded border" style={{ borderColor: "var(--border)" }}>
        ⌘K
      </kbd>
    </button>
  );
}
