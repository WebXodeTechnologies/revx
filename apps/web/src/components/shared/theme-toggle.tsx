"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

interface ThemeToggleProps {
  /** Optional extra classes for custom spacing or sizing */
  className?: string;
}

/**
 * Light/Dark mode toggle button that syncs with the `dark` class on <html>
 * and persists the selected theme inside localStorage.
 */
export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Sync initial state on mount to prevent server/client hydration mismatch
  useEffect(() => {
    const savedTheme = localStorage.getItem("revx-theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const shouldUseDark = savedTheme ? savedTheme === "dark" : prefersDark;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDark(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
    setMounted(true);
  }, []);

  function handleToggle() {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    document.documentElement.classList.toggle("dark", nextIsDark);
    localStorage.setItem("revx-theme", nextIsDark ? "dark" : "light");
  }

  // Render a subtle placeholder until mounted so the icon doesn't flicker
  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className={`h-9 w-9 rounded-xl border border-border bg-surface ${className}`}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-all hover:bg-surface-muted hover:text-foreground ${className}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-amber-400" />
      ) : (
        <Moon className="h-4 w-4 text-indigo-500" />
      )}
    </button>
  );
}
