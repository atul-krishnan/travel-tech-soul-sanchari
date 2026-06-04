"use client";

import { useEffect, useSyncExternalStore } from "react";

const storageKey = "soul-sanchari-reading-scale";
const steps = [0.9, 1, 1.15, 1.3];
const defaultScale = 1;
const eventName = "soul-sanchari-reading-scale-changed";

function subscribe(callback: () => void) {
  window.addEventListener(eventName, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(eventName, callback);
    window.removeEventListener("storage", callback);
  };
}

function getScale(): number {
  const saved = Number(window.localStorage.getItem(storageKey));
  return steps.includes(saved) ? saved : defaultScale;
}

function setScale(scale: number) {
  window.localStorage.setItem(storageKey, String(scale));
  window.dispatchEvent(new CustomEvent(eventName));
}

// A small accessibility control that scales the article body text. The chosen
// size is stored in localStorage (read via useSyncExternalStore so it survives
// navigation and stays in sync across tabs) and applied through the
// `--reading-scale` CSS variable defined in globals.css.
export function ReadingControls() {
  const scale = useSyncExternalStore(subscribe, getScale, () => defaultScale);
  const index = steps.indexOf(scale);

  useEffect(() => {
    document.documentElement.style.setProperty("--reading-scale", String(scale));
    return () => {
      // Reset when leaving the article so other pages render at normal size.
      document.documentElement.style.setProperty("--reading-scale", "1");
    };
  }, [scale]);

  function step(delta: number) {
    const nextIndex = Math.min(steps.length - 1, Math.max(0, index + delta));
    setScale(steps[nextIndex]);
  }

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-forest/20 bg-ivory p-1">
      <span className="px-2 text-xs font-bold uppercase text-ink/55">Text size</span>
      <button
        type="button"
        onClick={() => step(-1)}
        disabled={index <= 0}
        aria-label="Decrease text size"
        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-forest transition hover:bg-mist disabled:opacity-40"
      >
        A−
      </button>
      <button
        type="button"
        onClick={() => step(1)}
        disabled={index === steps.length - 1}
        aria-label="Increase text size"
        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-base font-bold text-forest transition hover:bg-mist disabled:opacity-40"
      >
        A+
      </button>
    </div>
  );
}
