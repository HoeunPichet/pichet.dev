export type Theme = "dark" | "light";
export const THEME_KEY = "pichet:theme";

type Listener = () => void;
const listeners = new Set<Listener>();

export function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function writeTheme(value: Theme) {
  document.documentElement.dataset.theme = value;
  const meta = document.querySelector('meta[name="theme-color"]');
  meta?.setAttribute("content", value === "light" ? "#FFF6E6" : "#0E1020");
  try {
    localStorage.setItem(THEME_KEY, value);
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function subscribeTheme(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
