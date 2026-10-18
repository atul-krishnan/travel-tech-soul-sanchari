// Saved stories live only in this browser. Every access is guarded: storage
// can be unavailable (private mode, blocked site data).
export interface SavedItem {
  slug: string;
  title: string;
  url: string;
}
const KEY = "ss:saved";

export function readSaved(): SavedItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    const list = raw ? (JSON.parse(raw) as SavedItem[]) : [];
    return Array.isArray(list) ? list.filter((i) => i && typeof i.slug === "string") : [];
  } catch {
    return [];
  }
}

function write(list: SavedItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable: saving is a convenience, fail quietly */
  }
}

export const isSaved = (slug: string) => readSaved().some((i) => i.slug === slug);

export function toggleSaved(item: SavedItem): boolean {
  const list = readSaved();
  const on = !list.some((i) => i.slug === item.slug);
  write(on ? [item, ...list] : list.filter((i) => i.slug !== item.slug));
  return on;
}

export const removeSaved = (slug: string) => write(readSaved().filter((i) => i.slug !== slug));
