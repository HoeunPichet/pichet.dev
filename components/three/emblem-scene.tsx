"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { clay, ink } from "@/lib/rendering/clay";
import { useSceneMotion } from "./lazy-scene";
import { geo, ShadowCatcher, Toy } from "./toy";

function shieldShape() {
  const s = new THREE.Shape();
  s.moveTo(-1, 1);
  s.quadraticCurveTo(0, 1.24, 1, 1);
  s.lineTo(1, -1);
  s.quadraticCurveTo(0.5, -0.8, 0, -1);
  s.quadraticCurveTo(-0.5, -0.8, -1, -1);
  s.closePath();
  return s;
}

/** Upper (red) half of a taegeuk: big arc over the top, then the S back. */
function taegeukRed(r: number) {
  const s = new THREE.Shape();
  s.moveTo(-r, 0);
  s.absarc(0, 0, r, Math.PI, 0, true);
  s.absarc(r / 2, 0, r / 2, 0, Math.PI, true);
  s.absarc(-r / 2, 0, r / 2, 0, Math.PI, false);
  return s;
}

/**
 * The Korea Software HRD Center emblem as a 3D toy badge: an extruded blue
 * banner shield with a white ring and a red and blue taegeuk. Simplified
 * (no ring lettering). Sways slowly; still for reduced motion.
 */
export function EmblemScene() {
  const animate = useSceneMotion();
  const root = useRef<THREE.Group>(null);
  const { shield, red } = useMemo(
    () => ({
      shield: new THREE.ExtrudeGeometry(shieldShape(), {
        depth: 0.28,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.07,
        bevelSegments: 5,
        curveSegments: 24,
      }).center(),
      red: new THREE.ExtrudeGeometry(taegeukRed(0.42), {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.015,
        bevelSegments: 3,
        curveSegments: 32,
      }),
    }),
    [],
  );

  useFrame((state) => {
    if (!root.current) return;
    const t = animate ? state.clock.elapsedTime : 0;
    root.current.rotation.y = -0.25 + Math.sin(t * 0.6) * 0.28;
    root.current.rotation.x = 0.06 + Math.sin(t * 0.45) * 0.05;
    root.current.position.y = Math.sin(t * 0.9) * 0.04;
  });

  return (
    <>
      <ShadowCatcher position={[0, 0, -0.9]} scale={6} opacity={0.3} />
      <group ref={root} rotation={[0, 0, -0.05]}>
        <mesh geometry={shield} material={clay("#3a6fd1", 0.4)} castShadow receiveShadow />
        <mesh geometry={shield} material={ink()} scale={1.05} />
        {/* ring and disc */}
        <Toy
          geometry={geo.cylinder}
          color="#fdfbf3"
          position={[0, -0.02, 0.24]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.72, 0.08, 0.72]}
          outline={0.03}
          roughness={0.35}
        />
        <Toy
          geometry={geo.cylinder}
          color="#cfe6ff"
          position={[0, -0.02, 0.29]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.58, 0.04, 0.58]}
          outline={0}
        />
        {/* taegeuk */}
        <group position={[0, -0.02, 0.31]} rotation={[0, 0, 1.08]}>
          <Toy
            geometry={geo.cylinder}
            color="#2f5fc4"
            rotation={[Math.PI / 2, 0, 0]}
            scale={[0.42, 0.06, 0.42]}
            position={[0, 0, 0.03]}
            outline={0.04}
          />
          <mesh geometry={red} material={clay("#ff4d43", 0.35, 0.1)} position={[0, 0, 0.03]} />
        </group>
      </group>
    </>
  );
}
