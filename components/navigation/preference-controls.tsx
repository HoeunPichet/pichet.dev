"use client";

import { Moon, Sun, Pause, Play } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { useMotionPreference } from "@/hooks/use-motion-preference";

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
