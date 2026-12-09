/**
 * Motion preference: "full" (cinematic) or "reduced".
 * Initial value comes from localStorage, else from prefers-reduced-motion.
 * The value is mirrored on <html data-motion> by an inline script before paint,
 * so CSS and layout match on first render.
 */
export type MotionPreference = "full" | "reduced";
export const MOTION_KEY = "pichet:motion";

type Listener = () => void;
const listeners = new Set<Listener>();

export function readMotion(): MotionPreference {
  if (typeof document === "undefined") return "full";
  return document.documentElement.dataset.motion === "reduced" ? "reduced" : "full";
}

export function writeMotion(value: MotionPreference) {
  document.documentElement.dataset.motion = value;
  try {
    localStorage.setItem(MOTION_KEY, value);
  } catch {
    /* storage unavailable: preference lasts for this page view */
  }
  listeners.forEach((l) => l());
}

export function subscribeMotion(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
