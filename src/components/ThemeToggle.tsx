"use client";

import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="
        rounded-xl px-3 py-2 text-sm font-medium
        bg-white hover:bg-gray-50
        dark:bg-gray-900 dark:hover:bg-gray-800
        transition-all shadow-md hover:shadow-lg dark:shadow-none
      "
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
