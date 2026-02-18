"use client";

import {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
} from "react";
import { translations, Locale } from "@/lib/translations";

interface AppContextProps {
  theme: "light" | "dark";
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: keyof (typeof translations)["en"]) => string;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [locale, setLocaleState] = useState<Locale>("en");

  // initialize theme and locale from localStorage or system
  useEffect(() => {
    // theme
    const stored = localStorage.getItem("theme") as "light" | "dark" | null;
    if (stored) {
      setTheme(stored);
      document.documentElement.classList.toggle("dark", stored === "dark");
    } else {
      // try match system preference
      const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(prefers ? "dark" : "light");
      document.documentElement.classList.toggle("dark", prefers);
    }

    // locale
    const storedLoc = localStorage.getItem("locale") as Locale | null;
    if (storedLoc) {
      setLocaleState(storedLoc);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("locale", locale);
    document.documentElement.lang = locale === "pt" ? "pt" : "en";
  }, [locale]);

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }

  function setLocale(l: Locale) {
    setLocaleState(l);
  }

  function t(key: keyof (typeof translations)["en"]) {
    return translations[locale][key] || key;
  }

  return (
    <AppContext.Provider value={{ theme, toggleTheme, locale, setLocale, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
