"use client";

import { useApp } from "@/context/AppContext";

export default function LanguageToggle() {
  const { locale, setLocale } = useApp();
  const next = locale === "en" ? "pt" : "en";
  return (
    <button
      onClick={() => setLocale(next)}
      className="p-2.5 rounded-xl glass-card hover:scale-105 transition-transform"
    >
      {next.toUpperCase()}
    </button>
  );
}
