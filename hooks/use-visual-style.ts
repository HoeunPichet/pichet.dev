"use client";

import { useSyncExternalStore } from "react";
import {
  readStyle,
  subscribeStyle,
  writeStyle,
  type VisualStyle,
} from "@/lib/animation/style-preference";

export function useVisualStyle(): [VisualStyle, (v: VisualStyle) => void] {
  const value = useSyncExternalStore(subscribeStyle, readStyle, () => "3d" as const);
  return [value, writeStyle];
}
