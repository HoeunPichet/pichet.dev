"use client";

import { Moon, Sun, Pause, Play } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { useVisualStyle } from "@/hooks/use-visual-style";

const iconBtn =
  "bg-surface text-fg inline-flex size-10 items-center justify-center rounded-full border-2 border-(--line-strong) shadow-[2px_2px_0_var(--ink)] transition-transform duration-300 ease-(--ease-pop) hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none";

export function ThemeToggle() {
  const [theme, setTheme] = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className={iconBtn}
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      data-testid="theme-toggle"
    >
      {theme === "dark" ? (
        <Sun className="size-4" aria-hidden />
      ) : (
        <Moon className="size-4" aria-hidden />
      )}
    </button>
  );
}

export function MotionToggle() {
  const [motion, setMotion] = useMotionPreference();
  const reduced = motion === "reduced";
  return (
    <button
      type="button"
      className={iconBtn}
      onClick={() => setMotion(reduced ? "full" : "reduced")}
      aria-pressed={reduced}
      aria-label={reduced ? "Turn cinematic motion on" : "Reduce motion"}
      title={reduced ? "Turn cinematic motion on" : "Reduce motion"}
      data-testid="motion-toggle"
    >
      {reduced ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
    </button>
  );
}

/** Switches between the 3D (toy-like) and 2D (flat) cartoon styles. */
export function StyleToggle() {
  const [style, setStyle] = useVisualStyle();
  const next = style === "3d" ? "2d" : "3d";
  // The visible text ("3D"/"2D") starts the accessible name (WCAG label-in-name).
  const label = `${style.toUpperCase()} style: switch to ${next.toUpperCase()} cartoon style`;
  return (
    <button
      type="button"
      className={`${iconBtn.replace("size-10", "h-10 min-w-10 px-3")} font-display text-sm font-semibold`}
      onClick={() => setStyle(next)}
      aria-label={label}
      title={label}
      data-testid="style-toggle"
    >
      <span aria-hidden>{style === "3d" ? "3D" : "2D"}</span>
    </button>
  );
}
