"use client";
import { useEffect, useState } from "react";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("serenity-theme");
    const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored ? stored === "dark" : prefers;
    setDark(isDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("serenity-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-dvh">
      <div className="fixed top-3 right-3 z-50">
        <button
          className="btn-ghost text-sm"
          aria-label="Basculer le thème"
          onClick={() => setDark((d) => !d)}
        >
          {dark ? "🌙 Sombre" : "☀️ Clair"}
        </button>
      </div>
      {children}
    </div>
  );
}








