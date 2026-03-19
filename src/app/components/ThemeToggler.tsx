"use client";
import React from "react";
import { useTheme, useToggleTheme } from "../stores/themeStore";

const ThemeToggler = () => {
  const toggleTheme = useToggleTheme();
  const theme = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="text-blue-900 dark:text-blue-200 hover:cursor-pointer hover:text-blue-500 transition"
    >
      Сменить тему {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
};

export default ThemeToggler;
