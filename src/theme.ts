import { useEffect, useState } from "react";

/**
 * Light or night mode. index.html sets data-theme on <html> before React loads, so there's no flash;
 * this hook keeps it in step afterwards. A visitor's own choice is saved; otherwise we follow the system setting.
 */
export type Theme = "light" | "dark";

const KEY = "theme";
/** Browser chrome color for each theme: the page background. Keep in sync with --bg in index.css and the script in index.html. */
const themeColor: Record<Theme, string> = { light: "#f8f6fc", dark: "#160b2c" };
const darkQuery = "(prefers-color-scheme: dark)";

function savedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

const systemTheme = (): Theme => (window.matchMedia(darkQuery).matches ? "dark" : "light");

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor[theme]);
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => savedTheme() ?? systemTheme());

  useEffect(() => applyTheme(theme), [theme]);

  // Follow the system setting while the visitor hasn't picked one.
  useEffect(() => {
    const query = window.matchMedia(darkQuery);
    const follow = () => { if (!savedTheme()) setTheme(query.matches ? "dark" : "light"); };
    query.addEventListener("change", follow);
    return () => query.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(KEY, next); } catch { /* private mode: the choice just won't persist */ }
    // Fade background, text and border colors for this one change, then get out of the way.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const root = document.documentElement;
      root.classList.add("theme-changing");
      window.setTimeout(() => root.classList.remove("theme-changing"), 300);
    }
    setTheme(next);
  };

  return { theme, toggle };
}
