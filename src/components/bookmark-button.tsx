"use client";

import { useEffect, useState } from "react";

type SavedItem = {
  id: string;
  title: string;
  href: string;
  type: "article" | "resource";
};

const storageKey = "soul-sanchari-saved";

function readSaved(): SavedItem[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as SavedItem[]) : [];
  } catch {
    return [];
  }
}

function writeSaved(items: SavedItem[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent("soul-sanchari-saved-updated"));
}

export function BookmarkButton({ item }: { item: SavedItem }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    function sync() {
      setSaved(readSaved().some((savedItem) => savedItem.id === item.id));
    }

    const timer = window.setTimeout(sync, 0);
    window.addEventListener("storage", sync);
    window.addEventListener("soul-sanchari-saved-updated", sync);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", sync);
      window.removeEventListener("soul-sanchari-saved-updated", sync);
    };
  }, [item.id]);

  function toggle() {
    const current = readSaved();
    const exists = current.some((savedItem) => savedItem.id === item.id);
    const next = exists
      ? current.filter((savedItem) => savedItem.id !== item.id)
      : [item, ...current].slice(0, 30);

    writeSaved(next);
    setSaved(!exists);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-ivory px-3 py-2 text-xs font-bold text-forest shadow-sm transition hover:border-rust hover:text-rust"
    >
      <span aria-hidden="true">{saved ? "Saved" : "Save"}</span>
      <span className="sr-only">{saved ? "Remove saved item" : "Save item"}</span>
    </button>
  );
}
