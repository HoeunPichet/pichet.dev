"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { sceneState } from "@/lib/animation/scene-state";
import { smoothstep } from "@/lib/animation/easing";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { useTheme } from "@/hooks/use-theme";
import { useVisualStyle } from "@/hooks/use-visual-style";
import { StaticBackdrop } from "./static-backdrop";

const CinematicCanvas = dynamic(() => import("@/components/three/cinematic-canvas"), {
  ssr: false,
});

/**
 * Fixed stage behind the home page. The static backdrop is always rendered
 * first (it is the no-WebGL fallback and the pre-load state); the canvas is
 * lazy-loaded after the page is idle and fades in over it.
 */
export function CinematicStage() {
  const caps = useDeviceCapabilities();
  const [motion] = useMotionPreference();
  const [theme] = useTheme();
  const [style] = useVisualStyle();
  const [ready, setReady] = useState(false);
  const [lost, setLost] = useState(false);

  useEffect(() => {
    if (!caps?.webgl) return;
    let cancelled = false;
    const start = () => {
      if (!cancelled) setReady(true);
    };
    // Low-tier devices (phones, low memory) load WebGL only once the visitor
    // interacts, so the 3D bundle never competes with first paint or input.
    if (caps.tier === "low") {
      const events = ["pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;
      const onFirst = () => {
        events.forEach((e) => window.removeEventListener(e, onFirst));
        start();
      };
      events.forEach((e) => window.addEventListener(e, onFirst, { passive: true, once: true }));
      return () => {
        cancelled = true;
        events.forEach((e) => window.removeEventListener(e, onFirst));
      };
    }
    // Otherwise defer until the browser is idle so it never blocks first paint.
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(start, { timeout: 1500 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }
    const t = window.setTimeout(start, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [caps?.webgl, caps?.tier]);

  const showCanvas = Boolean(caps?.webgl && ready && !lost);
  const stageRef = useRef<HTMLDivElement>(null);

  // Dim the scene behind text-heavy chapters so copy stays clean; full
  // strength for the opening, and lifted again for the "next chapter" horizon.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      const p = sceneState.position;
      const horizon = smoothstep(8.5, 9.1, p) * (1 - smoothstep(9.7, 10.2, p));
      const dim = 1 - 0.64 * smoothstep(0.35, 1, p) + 0.34 * horizon;
      el.style.opacity = dim.toFixed(3);
    };
    update();
    gsap.ticker.add(update);
    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <div
      ref={stageRef}
      aria-hidden
      className="motion-reduced:absolute motion-reduced:inset-x-0 motion-reduced:top-0 motion-reduced:bottom-auto motion-reduced:h-svh pointer-events-none fixed inset-0 z-0"
      data-testid="stage"
      data-webgl={showCanvas ? "on" : "off"}
    >
      {showCanvas ? null : <StaticBackdrop />}
      {showCanvas && caps ? (
        <div className="absolute inset-0 animate-[stage-in_1.6s_var(--ease-out-expo)_both]">
          <CinematicCanvas
            tier={caps.tier}
            theme={theme}
            style={style}
            animate={motion === "full"}
            onContextLost={() => setLost(true)}
          />
        </div>
      ) : null}
      <div className="vignette" />
    </div>
  );
}
