"use client";

import dynamic from "next/dynamic";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { useVisualStyle } from "@/hooks/use-visual-style";
import { cn } from "@/lib/utilities/cn";

const SceneCanvas = dynamic(() => import("./scene-canvas"), { ssr: false });

/** Whether the scene should animate (full motion and on screen). */
export const SceneMotion = createContext(false);
export const useSceneMotion = () => useContext(SceneMotion);

type Props = {
  /** Shown before the 3D loads, without WebGL, and to screen readers' layout. */
  fallback: ReactNode;
  /** The R3F scene (meshes only; lights come from the canvas). */
  children: ReactNode;
  camera?: { position: [number, number, number]; fov: number };
  shadowSize?: number;
  /** Must make the box positioned (relative/absolute): the canvas fills it. */
  className?: string;
};

/**
 * Lazy 3D island. The canvas mounts only when the box nears the viewport and
 * unmounts when it is far away, so at most a couple of small WebGL contexts
 * exist at once. DPR is capped lower on phones. The fallback (an SVG drawing)
 * stays underneath and is what reduced-motion, no-WebGL and no-JS visitors see
 * until the canvas has painted.
 */
export function LazyScene({
  fallback,
  children,
  camera = { position: [0, 0, 6], fov: 35 },
  shadowSize,
  className,
}: Props) {
  const caps = useDeviceCapabilities();
  const [motion] = useMotionPreference();
  const [style] = useVisualStyle();
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || !caps?.webgl) return;
    const nearObs = new IntersectionObserver(([e]) => setNear(Boolean(e?.isIntersecting)), {
      rootMargin: "60% 0px",
    });
    const visObs = new IntersectionObserver(([e]) => setVisible(Boolean(e?.isIntersecting)));
    nearObs.observe(el);
    visObs.observe(el);
    return () => {
      nearObs.disconnect();
      visObs.disconnect();
    };
  }, [caps?.webgl]);

  const animate = motion === "full" && visible;
  // The 2D style always shows the flat drawings. Phones and weak devices do
  // too: each extra WebGL canvas costs a context, shader compiles and GPU
  // time on top of the main stage, which made scrolling stutter there.
  const show = style === "3d" && Boolean(caps?.webgl) && caps?.tier !== "low" && near;
  const maxDpr = caps?.tier === "high" ? 1.75 : caps?.tier === "medium" ? 1.5 : 1.25;

  return (
    <div ref={box} className={className} data-scene={show ? "3d" : "2d"}>
      <div className={cn("transition-opacity duration-700", show && "opacity-0")}>{fallback}</div>
      {show ? (
        <div className="absolute inset-0">
          <SceneMotion.Provider value={animate}>
            <SceneCanvas animate={animate} camera={camera} maxDpr={maxDpr} shadowSize={shadowSize}>
              <SceneMotion.Provider value={animate}>{children}</SceneMotion.Provider>
            </SceneCanvas>
          </SceneMotion.Provider>
        </div>
      ) : null}
    </div>
  );
}
