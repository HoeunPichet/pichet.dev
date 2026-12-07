"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { sceneState } from "@/lib/animation/scene-state";
import { smoothstep } from "@/lib/animation/easing";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { useTheme } from "@/hooks/use-theme";
import { StaticBackdrop } from "./static-backdrop";

const CinematicCanvas = dynamic(() => import("@/components/three/cinematic-canvas"), { ssr: false });

/**
 * Fixed stage behind the home page. The static backdrop is always rendered
 * first (it is the no-WebGL fallback and the pre-load state); the canvas is
 * lazy-loaded after the page is idle and fades in over it.
 */
export function CinematicStage() {
  const caps = useDeviceCapabilities();
  const [motion] = useMotionPreference();
  const [theme] = useTheme();
  const [ready, setReady] = useState(false);
  const [lost, setLost] = useState(false);

  useEffect(() => {
    if (!caps?.webgl) return;
    // Defer WebGL until the browser is idle so it never blocks first paint.
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 1200 });
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setReady(true), 300);
    return () => window.clearTimeout(t);
  }, [caps?.webgl]);

  const showCanvas = Boolean(caps?.webgl && ready && !lost);
  const stageRef = useRef<HTMLDivElement>(null);

  // Dim the scene behind text-heavy chapters; full strength for the opening.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      const dim = 1 - 0.35 * smoothstep(0.35, 1, sceneState.position);
      el.style.opacity = dim.toFixed(3);
    };
    update();
    gsap.ticker.add(update);
    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <div ref={stageRef} aria-hidden className="pointer-events-none fixed inset-0 z-0 motion-reduced:absolute motion-reduced:inset-x-0 motion-reduced:top-0 motion-reduced:bottom-auto motion-reduced:h-svh" data-testid="stage" data-webgl={showCanvas ? "on" : "off"}>
      {showCanvas ? null : <StaticBackdrop />}
      {showCanvas && caps ? (
        <div className="absolute inset-0 animate-[stage-in_1.6s_var(--ease-out-expo)_both]">
          <CinematicCanvas tier={caps.tier} theme={theme} animate={motion === "full"} onContextLost={() => setLost(true)} />
        </div>
      ) : null}
      <div className="vignette" />
    </div>
  );
}
