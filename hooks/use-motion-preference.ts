"use client";

import { useSyncExternalStore } from "react";
import {
  readMotion,
  subscribeMotion,
  writeMotion,
  type MotionPreference,
} from "@/lib/animation/motion-preference";

export function useMotionPreference(): [MotionPreference, (v: MotionPreference) => void] {
  const value = useSyncExternalStore(subscribeMotion, readMotion, () => "full" as const);
  return [value, writeMotion];
}
