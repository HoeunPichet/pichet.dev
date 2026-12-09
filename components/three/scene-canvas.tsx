"use client";

import { useEffect, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import { applyStudio } from "@/lib/rendering/environment";

type Props = {
  children: ReactNode;
  animate: boolean;
  camera: { position: [number, number, number]; fov: number };
  maxDpr: number;
  /** Half-size of the key light's shadow frustum, in world units. */
  shadowSize?: number;
};

/** Soft studio lighting from a locally generated environment (no download). */
function StudioEnvironment() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useEffect(() => applyStudio(gl, scene, { intensity: 0.4 }), [gl, scene]);
  return null;
}

/**
 * A small self-contained canvas for one 3D cartoon scene: filmic tone mapping,
 * studio environment, a warm key, a cool rim light from behind for the toy
 * edge glow, and soft shadows. Loaded lazily by LazyScene; renders
 * continuously only while visible and animated, otherwise on demand.
 */
export default function SceneCanvas({ children, animate, camera, maxDpr, shadowSize = 6 }: Props) {
  return (
    <Canvas
      shadows="soft"
      frameloop={animate ? "always" : "demand"}
      dpr={[1, maxDpr]}
      camera={{ ...camera, near: 0.1, far: 80 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
        stencil: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 0.9,
      }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      aria-hidden
      tabIndex={-1}
    >
      <StudioEnvironment />
      <hemisphereLight args={["#fff4e0", "#5a4f86", 0.5]} />
      <directionalLight
        position={[3, 6, 5]}
        intensity={2.4}
        color="#fff1dc"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-radius={6}
      >
        <orthographicCamera
          attach="shadow-camera"
          args={[-shadowSize, shadowSize, shadowSize, -shadowSize, 0.5, 40]}
        />
      </directionalLight>
      {/* rim light from behind: bright cool edge on every toy */}
      <directionalLight position={[-3, 3, -6]} intensity={2.2} color="#9fd8ff" />
      {children}
    </Canvas>
  );
}
