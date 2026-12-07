"use client";

import { useSyncExternalStore } from "react";
import { activeChapterStore } from "@/lib/animation/scene-state";

/** Active chapter index. Updates only when the chapter changes, not per frame. */
export function useActiveChapter() {
  return useSyncExternalStore(activeChapterStore.subscribe, activeChapterStore.get, () => 0);
}
