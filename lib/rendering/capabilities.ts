export type QualityTier = "high" | "medium" | "low";

export type DeviceCapabilities = {
  webgl: boolean;
  tier: QualityTier;
  coarsePointer: boolean;
};

/** Detects WebGL support without keeping a context alive. */
export function detectWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") ??
      canvas.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Coarse tiering from cheap signals. The canvas further adapts at runtime via
 * a performance monitor, so this only picks a sensible starting point.
 */
export function pickTier(input: {
  width: number;
  cores?: number;
  memory?: number;
  coarse: boolean;
}): QualityTier {
  const { width, cores = 4, memory = 4, coarse } = input;
  if (width < 768 || cores <= 4 || memory <= 2) return "low";
  if (coarse || width < 1280 || cores < 8) return "medium";
  return "high";
}

export function detectCapabilities(): DeviceCapabilities {
  if (typeof window === "undefined") return { webgl: false, tier: "low", coarsePointer: false };
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const nav = navigator as Navigator & { deviceMemory?: number };
  // ?webgl=0 forces the fallback, for testing and for visitors who need it.
  const forcedOff = new URLSearchParams(window.location.search).get("webgl") === "0";
  return {
    webgl: !forcedOff && detectWebGL(),
    tier: pickTier({
      width: window.innerWidth,
      cores: nav.hardwareConcurrency,
      memory: nav.deviceMemory,
      coarse,
    }),
    coarsePointer: coarse,
  };
}

export const instanceCount: Record<QualityTier, number> = { high: 420, medium: 260, low: 150 };
