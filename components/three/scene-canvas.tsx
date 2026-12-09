"use client";

import type { ReactNode } from "react";
import { Canvas } from "@react-three/fiber";

type Props = {
  children: ReactNode;
  animate: boolean;
  camera: { position: [number, number, number]; fov: number };
  maxDpr: number;
};

/**
 * A small self-contained canvas for one 3D cartoon scene. Loaded lazily by
 * LazyScene; renders continuously only while visible and animated, otherwise
 * on demand (a single still frame for reduced motion).
 */
export default function SceneCanvas({ children, animate, camera, maxDpr }: Props) {
  return (
    <Canvas
      flat
      frameloop={animate ? "always" : "demand"}
      dpr={[1, maxDpr]}
      camera={{ ...camera, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power", stencil: false }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      aria-hidden
      tabIndex={-1}
    >
      <hemisphereLight args={["#ffffff", "#8a7fb0", 1.35]} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#9fd4ff" />
      {children}
    </Canvas>
  );
}
