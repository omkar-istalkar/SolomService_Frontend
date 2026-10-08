import React, { createContext, useContext, useEffect, useState } from "react";

export const THEMES = [
  { id: "gold", name: "Minimal Premium (Gold)", color: "#f5c542", bg: "#0c0d12" },
  { id: "indigo", name: "Cyber Indigo (Violet)", color: "#6366f1", bg: "#090d16" },
  { id: "emerald", name: "Emerald Matrix (Green)", color: "#10b981", bg: "#06120e" },
  { id: "rose", name: "Sunset Crimson (Rose)", color: "#f43f5e", bg: "#12090d" }
];

const ThemeContext = createContext({
  theme: "gold",
  setTheme: () => {},
  themes: THEMES
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    return localStorage.getItem("app_theme") || "gold";
  });

  const setTheme = (newTheme) => {
    setThemeState(newTheme);
    localStorage.setItem("app_theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
