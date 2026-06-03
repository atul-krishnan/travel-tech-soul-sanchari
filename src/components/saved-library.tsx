"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type SavedItem = {
  id: string;
  title: string;
  href: string;
  type: "article" | "resource";
};

const storageKey = "soul-sanchari-saved";

function getItems() {
  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as SavedItem[]) : [];
  } catch {
    return [];
  }
}

export function SavedLibrary() {
  const [items, setItems] = useState<SavedItem[]>([]);

  useEffect(() => {
    function sync() {
      setItems(getItems());
    }

    const timer = window.setTimeout(sync, 0);
    window.addEventListener("storage", sync);
    window.addEventListener("soul-sanchari-saved-updated", sync);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", sync);
      window.removeEventListener("soul-sanchari-saved-updated", sync);
    };
  }, []);

  return (
    <div className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
      <p className="text-xs font-bold uppercase text-rust">Saved for later</p>
      <h2 className="mt-2 font-serif text-3xl text-ink">Your browser-saved travel shelf</h2>
      {items.length ? (
        <div className="mt-5 grid gap-3">
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="rounded-lg bg-mist/70 px-4 py-3 text-sm font-semibold text-forest transition hover:bg-clay"
            >
              {item.title}
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-4 text-sm leading-7 text-ink/65">
          Save articles and checklists while planning. V1 stores them locally in this browser,
          without requiring login.
        </p>
      )}
    </div>
  );
}
