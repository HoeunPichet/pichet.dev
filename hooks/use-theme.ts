"use client";

import { useSyncExternalStore } from "react";
import { readTheme, subscribeTheme, writeTheme, type Theme } from "@/lib/animation/theme";

export function useTheme(): [Theme, (v: Theme) => void] {
  const value = useSyncExternalStore(subscribeTheme, readTheme, () => "dark" as const);
  return [value, writeTheme];
}
