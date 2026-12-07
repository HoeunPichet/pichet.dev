"use client";

import { useEffect, useRef, useState } from "react";
import { advance, Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import gsap from "gsap";
import type { QualityTier } from "@/lib/rendering/capabilities";
import { instanceCount } from "@/lib/rendering/capabilities";
import { EngineeringCore } from "./engineering-core";

type Props = {
  tier: QualityTier;
  theme: "dark" | "light";
  animate: boolean;
  onContextLost: () => void;
};

const dprFor: Record<QualityTier, [number, number]> = {
  high: [1, 1.75],
  medium: [1, 1.5],
  low: [0.75, 1.25],
};

/**
 * The single persistent WebGL canvas. It never runs its own render loop:
 * frames are advanced from gsap.ticker (the same loop that drives Lenis and
 * ScrollTrigger). In reduced-motion mode it only renders when the scroll
 * position or the theme changes.
 */
export default function CinematicCanvas({ tier, theme, animate, onContextLost }: Props) {
  const [dpr, setDpr] = useState(dprFor[tier][1]);
  const [effects, setEffects] = useState(tier === "high");
  const lastPosition = useRef(0); // frames rendered since the last change (reduced mode)
  const dirty = useRef(true);

  useEffect(() => {
    dirty.current = true;
    lastPosition.current = 0;
  }, [theme, animate, dpr]);

  useEffect(() => {
    const tick = (time: number) => {
      if (!animate) {
        // Static composition: render a couple of frames after a change, then idle.
        if (!dirty.current) return;
        lastPosition.current += 1;
        if (lastPosition.current > 2) dirty.current = false;
      }
      advance(time * 1000);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [animate]);

  const bloom = effects && animate && theme === "dark";

  return (
    <Canvas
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
          setEffects(false);
          setDpr((d) => Math.max(dprFor[tier][0], d - 0.25));
        }}
      />
      <EngineeringCore count={instanceCount[tier]} theme={theme} animate={animate} />
      {bloom ? (
        <EffectComposer multisampling={0} enableNormalPass={false}>
          <Bloom
            mipmapBlur
            intensity={0.75}
            luminanceThreshold={0.62}
            luminanceSmoothing={0.2}
            radius={0.6}
          />
        </EffectComposer>
      ) : (
        <></>
      )}
    </Canvas>
  );
}
