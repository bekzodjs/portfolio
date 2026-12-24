"use client";

import { Moon, Sun } from "lucide-react";
import { THEME_COLOR, THEME_KEY, type Theme } from "@/lib/theme";

function toggleTheme() {
  const root = document.documentElement;
  const next: Theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[next]);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Storage is blocked: the choice lasts until the page is closed.
  }
}

const ICON =
  "grid size-6 place-items-center rounded-full transition-colors duration-300 min-[400px]:size-7";

/** Pill with a moon and a sun; the current theme's icon sits in a filled circle.
    CSS picks the active one, so the server needs no theme. */
export function ThemeToggle({ label, className = "" }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className={`inline-flex shrink-0 cursor-pointer items-center gap-0.5 rounded-full border border-bone p-0.5 text-bone ${className}`}
    >
      <span className={`${ICON} bg-bone text-ink light:bg-transparent light:text-bone`}>
        <Moon size={15} aria-hidden="true" />
      </span>
      <span className={`${ICON} light:bg-bone light:text-ink`}>
        <Sun size={15} aria-hidden="true" />
      </span>
    </button>
  );
}
