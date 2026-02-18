"use client";

import { Sun, Moon } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useApp();
  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-xl glass-card hover:scale-105 transition-transform"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-gray-400" />
      ) : (
        <Moon className="w-5 h-5 text-gray-400" />
      )}
    </button>
  );
}
