"use client";
import { useLayoutEffect } from "react";
import { useSetTheme, useTheme } from "../stores/themeStore";

export interface IThemeProviderProps {
  children: React.ReactNode;
}

export default function ThemeProvider({ children }: IThemeProviderProps) {
  const theme = useTheme();
  const setTheme = useSetTheme();

  useLayoutEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");

    const stored = localStorage.getItem("theme-storage");
    if (!stored) {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
      setTheme(systemTheme);
    }

    root.classList.add(theme);
  }, []);

  useLayoutEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
  }, [theme]);

  return <>{children}</>;
}
