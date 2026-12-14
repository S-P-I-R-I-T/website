"use client";

import type { MouseEvent } from "react";
import { MoonIcon, SunIcon } from "@/components/icons";

type Theme = "light" | "dark";

/**
 * Switches between the dark and light themes and remembers the choice (localStorage "theme",
 * read back before paint by the script in app/layout.tsx). Where the browser supports view
 * transitions, the new theme spreads out from the button as a circle.
 *
 * The icon needs no React state: CSS shows the sun in dark mode and the moon in light mode.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "light" ? "dark" : "light";

    const apply = () => {
      root.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#ffffff" : "#000000");
      try {
        localStorage.setItem("theme", next);
      } catch {
        // storage unavailable (private mode): the switch still works for this visit
      }
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
      apply();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
    document.startViewTransition(apply);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className={`relative grid size-10 shrink-0 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white ${className}`}
    >
      <SunIcon width={16} height={16} className="light:hidden" />
      <MoonIcon width={16} height={16} className="hidden light:block" />
    </button>
  );
}
