"use client";

import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="
        rounded-xl border px-3 py-2 text-sm font-medium
        bg-white hover:bg-gray-50
        dark:bg-gray-900 dark:hover:bg-gray-800
        dark:border-gray-700
      "
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
