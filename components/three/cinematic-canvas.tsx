"use client";

import { useEffect, useRef, useState } from "react";
import { advance, Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import gsap from "gsap";
import type { QualityTier } from "@/lib/rendering/capabilities";
import { instanceCount } from "@/lib/rendering/capabilities";
import { EngineeringCore } from "./engineering-core";

type Props = {
  tier: QualityTier;
  theme: "dark" | "light";
  style: "2d" | "3d";
  animate: boolean;
  onContextLost: () => void;
};

const dprFor: Record<QualityTier, [number, number]> = {
  high: [1, 1.75],
  medium: [1, 1.5],
  low: [0.75, 1],
};

/**
 * The single persistent WebGL canvas. It never runs its own render loop:
 * frames are advanced from gsap.ticker (the same loop that drives Lenis and
 * ScrollTrigger). In reduced-motion mode it only renders when the scroll
 * position or the theme changes.
 */
export default function CinematicCanvas({ tier, theme, style, animate, onContextLost }: Props) {
  const [dpr, setDpr] = useState(dprFor[tier][1]);
  const lastPosition = useRef(0); // frames rendered since the last change (reduced mode)
  const dirty = useRef(true);

  useEffect(() => {
    dirty.current = true;
    lastPosition.current = 0;
  }, [theme, style, animate, dpr]);

  useEffect(() => {
    // Phones and weak devices draw the background scene at half rate, which
    // halves its GPU cost; scrolling and the page itself stay at full rate.
    const stride = tier === "low" ? 2 : 1;
    let n = 0;
    const tick = (time: number) => {
      if (stride > 1 && n++ % stride !== 0) return;
      if (!animate) {
        // Static composition: render a couple of frames after a change, then idle.
        if (!dirty.current) return;
        lastPosition.current += 1;
        if (lastPosition.current > 2) dirty.current = false;
      }
      // gsap.ticker time is in seconds. With frameloop="never", R3F stores
      // this value as clock.elapsedTime (seconds) and derives delta from it,
      // so it must NOT be converted to milliseconds: that ran every idle
      // animation 1000x too fast and showed up as a constant tremble.
      advance(time);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [animate, tier]);

  return (
    <Canvas
      flat
      frameloop="never"
      dpr={[dprFor[tier][0], dpr]}
      camera={{ position: [0, 0.2, 9.5], fov: 35, near: 0.1, far: 120 }}
      gl={{
        antialias: tier !== "low",
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.domElement.addEventListener(
          "webglcontextlost",
          (e) => {
            e.preventDefault();
            onContextLost();
          },
          { once: true },
        );
      }}
      aria-hidden
      tabIndex={-1}
    >
      <PerformanceMonitor
        onDecline={() => {
          setDpr((d) => Math.max(dprFor[tier][0], d - 0.25));
        }}
      />
      <EngineeringCore count={instanceCount[tier]} theme={theme} style={style} animate={animate} />
    </Canvas>
  );
}
