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

/** Sun in the dark theme, moon in the light one. CSS picks the icon, so the server needs no theme. */
export function ThemeToggle({ label, className = "" }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className={`inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ash transition-colors duration-300 hover:text-bone ${className}`}
    >
      <Sun size={18} aria-hidden="true" className="light:hidden" />
      <Moon size={18} aria-hidden="true" className="hidden light:block" />
    </button>
  );
}
