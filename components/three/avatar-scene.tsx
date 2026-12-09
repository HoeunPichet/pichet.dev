"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { sceneState } from "@/lib/animation/scene-state";
import { damp, lerp } from "@/lib/animation/easing";
import { useSceneMotion } from "./lazy-scene";
import { geo, ShadowCatcher, Toy } from "./toy";

const SKIN = "#e8b08a";
const HAIR = "#1f1a2b";
const POLO = "#22222e";
const RED = "#ff4d43";
const WHITE = "#f4f1ea";
const STONE = "#b9b0cc";
const STONE_2 = "#a59bbd";

/**
 * Chibi 3D Pichet, built from primitives: big head, short dark hair swept up,
 * calm eyes, black zip polo with red chest details and white shoulder
 * stripes, white trousers, sitting on a carved temple-stone block. Idles with
 * a slow breath and blink and turns gently toward the pointer.
 */
export function AvatarScene() {
  const animate = useSceneMotion();
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const look = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!root.current || !head.current || !eyes.current) return;
    const t = animate ? state.clock.elapsedTime : 0;
    const dt = Math.min(delta, 1 / 20);
    const tx = animate ? sceneState.pointer.x * 0.35 : 0;
    const ty = animate ? sceneState.pointer.y * 0.18 : 0;
    look.current.x = lerp(look.current.x, tx, damp(3, dt));
    look.current.y = lerp(look.current.y, ty, damp(3, dt));
    root.current.position.y = Math.sin(t * 1.1) * 0.025;
    root.current.rotation.y = -0.28 + look.current.x * 0.4;
    head.current.rotation.set(look.current.y * 0.6, look.current.x * 0.6, Math.sin(t * 0.7) * 0.03);
    // Blink: a quick squash every few seconds; open (1) at rest.
    const cycle = t % 4.6;
    eyes.current.scale.y = cycle > 4.45 ? 0.15 : 1;
  });

  return (
    <group ref={root} position={[0, -0.05, 0]}>
      <ShadowCatcher
        position={[0, -2, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={8}
        opacity={0.35}
      />
      {/* temple-stone seat */}
      <Toy
        geometry={geo.slab}
        color={STONE}
        position={[0, -1.55, -0.1]}
        scale={[2.3, 0.9, 1.4]}
        outline={0.025}
        roughness={0.85}
      />
      <Toy
        geometry={geo.slab}
        color={STONE_2}
        position={[0, -1.05, -0.1]}
        scale={[2.45, 0.14, 1.5]}
        outline={0.03}
        roughness={0.85}
      />

      {[-0.75, -0.25, 0.25, 0.75].map((x) => (
        <Toy
          key={x}
          geometry={geo.slab}
          color={STONE_2}
          position={[x, -1.55, 0.62]}
          scale={[0.08, 0.6, 0.04]}
          outline={0}
          roughness={0.9}
        />
      ))}
      {/* legs: white trousers */}
      <Toy
        geometry={geo.capsule}
        color={WHITE}
        position={[-0.26, -0.82, 0.45]}
        rotation={[Math.PI / 2.2, 0, 0]}
        scale={[0.36, 0.55, 0.36]}
      />
      <Toy
        geometry={geo.capsule}
        color={WHITE}
        position={[0.26, -0.82, 0.45]}
        rotation={[Math.PI / 2.2, 0, 0]}
        scale={[0.36, 0.55, 0.36]}
      />
      <Toy
        geometry={geo.capsule}
        color={WHITE}
        position={[-0.26, -1.35, 0.85]}
        scale={[0.32, 0.5, 0.32]}
      />
      <Toy
        geometry={geo.capsule}
        color={WHITE}
        position={[0.26, -1.35, 0.85]}
        scale={[0.32, 0.5, 0.32]}
      />
      <Toy
        geometry={geo.box}
        color="#2a2a36"
        position={[-0.26, -1.78, 0.95]}
        scale={[0.32, 0.18, 0.46]}
      />
      <Toy
        geometry={geo.box}
        color="#2a2a36"
        position={[0.26, -1.78, 0.95]}
        scale={[0.32, 0.18, 0.46]}
      />

      {/* torso: black zip polo */}
      <group position={[0, -0.25, 0.1]}>
        <Toy geometry={geo.capsule} color={POLO} scale={[1.05, 0.62, 0.72]} roughness={0.6} />
        {/* white shoulder stripes */}
        <Toy
          geometry={geo.box}
          color={WHITE}
          position={[-0.42, 0.42, 0.1]}
          rotation={[0, 0, 0.7]}
          scale={[0.34, 0.08, 0.5]}
          outline={0}
        />
        <Toy
          geometry={geo.box}
          color={WHITE}
          position={[0.42, 0.42, 0.1]}
          rotation={[0, 0, -0.7]}
          scale={[0.34, 0.08, 0.5]}
          outline={0}
        />
        {/* collar */}
        <Toy
          geometry={geo.box}
          color={POLO}
          position={[-0.12, 0.6, 0.18]}
          rotation={[0.5, 0, 0.6]}
          scale={[0.22, 0.06, 0.2]}
          outline={0.1}
        />
        <Toy
          geometry={geo.box}
          color={POLO}
          position={[0.12, 0.6, 0.18]}
          rotation={[0.5, 0, -0.6]}
          scale={[0.22, 0.06, 0.2]}
          outline={0.1}
        />
        {/* zip */}
        <Toy
          geometry={geo.box}
          color="#d5d9e2"
          position={[0, 0.3, 0.37]}
          scale={[0.03, 0.42, 0.03]}
          outline={0}
          roughness={0.25}
        />
        {/* red emblem (right chest) and crown mark (left chest) */}
        <Toy
          geometry={geo.torus}
          color={RED}
          position={[0.27, 0.2, 0.35]}
          rotation={[-0.2, 0.25, 0]}
          scale={0.075}
          outline={0}
          emissive={0.15}
        />
        <Toy
          geometry={geo.sphere}
          color={RED}
          position={[-0.27, 0.2, 0.35]}
          scale={[0.07, 0.05, 0.02]}
          outline={0}
          emissive={0.15}
        />
        {/* red graffiti print across the chest */}
        {[-0.3, -0.12, 0.06, 0.24].map((x, i) => (
          <Toy
            key={x}
            geometry={geo.capsule}
            color={RED}
            position={[x, -0.08 + (i % 2) * 0.05, 0.36]}
            rotation={[0, 0, 1.2 + (i % 2) * 0.6]}
            scale={[0.05, 0.14, 0.03]}
            outline={0}
            emissive={0.15}
          />
        ))}
        {/* arms: short black sleeves, skin forearms resting on the stone */}
        <Toy
          geometry={geo.capsule}
          color={POLO}
          position={[-0.6, 0.15, 0]}
          rotation={[0, 0, -0.35]}
          scale={[0.3, 0.32, 0.3]}
        />
        <Toy
          geometry={geo.capsule}
          color={POLO}
          position={[0.6, 0.15, 0]}
          rotation={[0, 0, 0.35]}
          scale={[0.3, 0.32, 0.3]}
        />
        <Toy
          geometry={geo.capsule}
          color={SKIN}
          position={[-0.72, -0.3, 0.05]}
          rotation={[0, 0, -0.12]}
          scale={[0.2, 0.48, 0.2]}
        />
        <Toy
          geometry={geo.capsule}
          color={SKIN}
          position={[0.72, -0.3, 0.05]}
          rotation={[0, 0, 0.12]}
          scale={[0.2, 0.48, 0.2]}
        />
      </group>

      {/* neck */}
      <Toy
        geometry={geo.cylinder}
        color="#d99c77"
        position={[0, 0.32, 0.1]}
        scale={[0.16, 0.2, 0.16]}
        outline={0}
      />

      {/* head (chibi proportions) */}
      <group ref={head} position={[0, 0.95, 0.12]}>
        <Toy geometry={geo.sphere} color={SKIN} scale={[0.68, 0.72, 0.64]} roughness={0.55} />
        {/* ears */}
        <Toy
          geometry={geo.sphere}
          color={SKIN}
          position={[-0.66, -0.02, -0.02]}
          scale={[0.1, 0.16, 0.08]}
        />
        <Toy
          geometry={geo.sphere}
          color={SKIN}
          position={[0.66, -0.02, -0.02]}
          scale={[0.1, 0.16, 0.08]}
        />
        {/* hair: short sides, volume on top swept up and back */}
        <Toy
          geometry={geo.sphere}
          color={HAIR}
          position={[0, 0.3, -0.06]}
          scale={[0.7, 0.5, 0.64]}
          roughness={0.45}
        />
        <Toy
          geometry={geo.sphere}
          color={HAIR}
          position={[0.04, 0.58, 0.1]}
          rotation={[-0.5, 0, -0.15]}
          scale={[0.5, 0.26, 0.42]}
          roughness={0.45}
        />
        <Toy
          geometry={geo.sphere}
          color={HAIR}
          position={[-0.12, 0.5, 0.3]}
          rotation={[-0.9, 0, 0.2]}
          scale={[0.3, 0.16, 0.26]}
          roughness={0.45}
        />
        <Toy
          geometry={geo.sphere}
          color={HAIR}
          position={[0.2, 0.48, 0.3]}
          rotation={[-0.9, 0, -0.25]}
          scale={[0.28, 0.15, 0.24]}
          roughness={0.45}
        />
        <Toy
          geometry={geo.sphere}
          color={HAIR}
          position={[-0.6, 0.12, -0.05]}
          scale={[0.12, 0.3, 0.42]}
          outline={0}
        />
        <Toy
          geometry={geo.sphere}
          color={HAIR}
          position={[0.6, 0.12, -0.05]}
          scale={[0.12, 0.3, 0.42]}
          outline={0}
        />
        {/* brows */}
        <Toy
          geometry={geo.capsule}
          color={HAIR}
          position={[-0.22, 0.17, 0.58]}
          rotation={[0, 0, Math.PI / 2 - 0.08]}
          scale={[0.06, 0.16, 0.04]}
          outline={0}
        />
        <Toy
          geometry={geo.capsule}
          color={HAIR}
          position={[0.22, 0.17, 0.58]}
          rotation={[0, 0, Math.PI / 2 + 0.08]}
          scale={[0.06, 0.16, 0.04]}
          outline={0}
        />
        {/* eyes: calm, slightly narrow, with a glint */}
        <group ref={eyes} position={[0, 0.02, 0.58]}>
          <Toy
            geometry={geo.sphere}
            color="#17141f"
            position={[-0.22, 0, 0]}
            scale={[0.085, 0.07, 0.04]}
            outline={0}
            roughness={0.2}
          />
          <Toy
            geometry={geo.sphere}
            color="#17141f"
            position={[0.22, 0, 0]}
            scale={[0.085, 0.07, 0.04]}
            outline={0}
            roughness={0.2}
          />
          <Toy
            geometry={geo.sphere}
            color="#ffffff"
            position={[-0.19, 0.025, 0.035]}
            scale={0.022}
            outline={0}
            emissive={0.6}
          />
          <Toy
            geometry={geo.sphere}
            color="#ffffff"
            position={[0.25, 0.025, 0.035]}
            scale={0.022}
            outline={0}
            emissive={0.6}
          />
        </group>
        {/* nose, calm smile, cheeks */}
        <Toy
          geometry={geo.sphere}
          color="#dc9f7c"
          position={[0, -0.1, 0.63]}
          scale={[0.05, 0.06, 0.04]}
          outline={0}
        />
        <Toy
          geometry={geo.arc}
          color="#6b2f2a"
          position={[0, -0.2, 0.62]}
          rotation={[0.2, 0, Math.PI]}
          scale={[0.11, 0.08, 0.1]}
          outline={0}
        />
        <Toy
          geometry={geo.sphere}
          color="#ff9a8f"
          position={[-0.36, -0.12, 0.5]}
          scale={[0.09, 0.05, 0.02]}
          outline={0}
        />
        <Toy
          geometry={geo.sphere}
          color="#ff9a8f"
          position={[0.36, -0.12, 0.5]}
          scale={[0.09, 0.05, 0.02]}
          outline={0}
        />
      </group>
    </group>
  );
}
