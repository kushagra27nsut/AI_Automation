"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const VALID_THEMES: ReadonlySet<string> = new Set<string>(["light", "dark"]);

function isValidTheme(value: unknown): value is Theme {
  return typeof value === "string" && VALID_THEMES.has(value);
}

function getStoredTheme(): Theme {
  if (typeof window === "undefined") {
    return "dark";
  }
  try {
    const stored = window.localStorage.getItem("theme");
    if (isValidTheme(stored)) {
      return stored;
    }
  } catch (error) {
    console.error("[Navbar] Failed to read theme from localStorage:", error);
  }
  return "dark";
}

function persistTheme(theme: Theme): void {
  try {
    window.localStorage.setItem("theme", theme);
  } catch (error) {
    console.error("[Navbar] Failed to save theme to localStorage:", error);
  }
}

export default function Navbar() {
  const [theme, setTheme] = useState<Theme>(getStoredTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    persistTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--surface-border)] bg-[var(--surface)] text-[var(--foreground)] backdrop-blur-xl transition-colors duration-200">
      <nav className="flex w-full items-center justify-between px-6 py-4" aria-label="Primary navigation">
        <a href="#hero" className="flex items-center gap-3 font-semibold text-lg animate-fade-up">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent)] text-sm font-bold text-[var(--ocean)] shadow-[0_14px_30px_rgba(255,201,1,0.35)]">
            AA
          </span>
          <span>AI Armory</span>
        </a>

        <ul className="hidden md:flex gap-6 text-sm text-[var(--muted)]">
          <li>
            <a href="#features" className="hover:text-[var(--foreground)]">Features</a>
          </li>
          <li>
            <a href="#pricing" className="hover:text-[var(--foreground)]">Pricing</a>
          </li>
          <li>
            <a href="#demo" className="hover:text-[var(--foreground)]">Demo</a>
          </li>
        </ul>

        <div className="flex items-center gap-3">
          <button className="hidden sm:inline-flex px-4 py-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface-strong)] text-sm font-medium transition hover:-translate-y-0.5 hover:shadow-lg">
            Login
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="px-3 py-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface-strong)] text-sm font-medium transition hover:-translate-y-0.5 hover:shadow-lg"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>

          <button className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--ocean)] text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(255,201,1,0.35)]">
            Get Started
          </button>
        </div>
      </nav>
    </header>
  );
}