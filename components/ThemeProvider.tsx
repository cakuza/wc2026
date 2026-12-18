"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  Theme,
  DEFAULT_THEME,
  getStoredTheme,
  setStoredTheme,
  resolveInitialTheme,
  applyThemeToDOM,
} from "@/lib/theme";

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  isTransitioning: boolean;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof document !== "undefined") {
      const rootTheme = document.documentElement.getAttribute("data-theme") as Theme;
      if (rootTheme === "light" || rootTheme === "dark") {
        return rootTheme;
      }
    }
    return resolveInitialTheme();
  });

  // Synchronize state and DOM synchronously so tall pages never render split ViewTransition textures
  const updateTheme = useCallback((newTheme: Theme, isExplicitUserAction = false) => {
    if (isExplicitUserAction) {
      setStoredTheme(newTheme);
    }
    applyThemeToDOM(newTheme);
    setThemeState(newTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    updateTheme(nextTheme, true);
  }, [theme, updateTheme]);

  const setTheme = useCallback((newTheme: Theme) => {
    updateTheme(newTheme, true);
  }, [updateTheme]);

  // Sync explicit theme preference across tabs; default to Dark when unset
  useEffect(() => {
    // Ensure DOM attributes match resolved initial theme upon hydration
    applyThemeToDOM(theme);

    function handleStorageChange(e: StorageEvent) {
      if (e.key === "wcmd-theme") {
        const stored = getStoredTheme();
        const targetTheme = stored ?? DEFAULT_THEME;
        applyThemeToDOM(targetTheme);
        setThemeState(targetTheme);
      }
    }

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme, isTransitioning: false }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
