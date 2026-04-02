"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle-btn"
      title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      aria-label="Toggle theme"
    >
      <span className={`theme-icon ${theme === "light" ? "visible" : ""}`}>
        <Moon size={18} />
      </span>
      <span className={`theme-icon ${theme === "dark" ? "visible" : ""}`}>
        <Sun size={18} />
      </span>
    </button>
  );
}
