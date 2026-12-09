"use client";

import { useEffect, useState } from "react";
import { detectCapabilities, type DeviceCapabilities } from "@/lib/rendering/capabilities";

/** Null until mounted: the server never guesses device capabilities. */
export function useDeviceCapabilities() {
  const [caps, setCaps] = useState<DeviceCapabilities | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client detection after hydration
    setCaps(detectCapabilities());
  }, []);
  return caps;
}
