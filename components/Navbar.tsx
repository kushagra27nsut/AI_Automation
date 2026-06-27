"use client";

import Button from "@/components/ui/Button";
import { useTheme } from "@/lib/useTheme";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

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
          <Button variant="secondary" size="sm" className="hidden sm:inline-flex">
            Login
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </Button>

          <Button variant="primary" size="sm">
            Get Started
          </Button>
        </div>
      </nav>
    </header>
  );
}
