/** Visual style: "3d" (toy-like 3D cartoon, default) or "2d" (flat cartoon). */
export type VisualStyle = "2d" | "3d";
export const STYLE_KEY = "pichet:style";

type Listener = () => void;
const listeners = new Set<Listener>();

export function readStyle(): VisualStyle {
  if (typeof document === "undefined") return "3d";
  return document.documentElement.dataset.style === "2d" ? "2d" : "3d";
}

export function writeStyle(value: VisualStyle) {
  document.documentElement.dataset.style = value;
  try {
    localStorage.setItem(STYLE_KEY, value);
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function subscribeStyle(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
