"use client";

import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { ReactNode } from "react";
import type { ThreeElements } from "@react-three/fiber";
import { clay, ink } from "@/lib/rendering/clay";

/** Shared unit geometries for the toy scenes (created once per page). */
export const geo = {
  sphere: new THREE.SphereGeometry(1, 40, 28),
  capsule: new THREE.CapsuleGeometry(0.5, 1, 10, 20),
  box: new RoundedBoxGeometry(1, 1, 1, 5, 0.18),
  slab: new RoundedBoxGeometry(1, 1, 1, 3, 0.06),
  cylinder: new THREE.CylinderGeometry(1, 1, 1, 40),
  torus: new THREE.TorusGeometry(1, 0.22, 16, 48),
  arc: new THREE.TorusGeometry(1, 0.22, 12, 32, Math.PI),
};

type GroupProps = ThreeElements["group"];

/**
 * One toy part: a clay-shaded mesh with a back-face ink outline, the 3D
 * cartoon look used across the site. `outline` is the hull thickness as a
 * fraction of the part's size (0 for none).
 */
export function Toy({
  geometry,
  color,
  outline = 0.06,
  roughness = 0.5,
  emissive = 0,
  children,
  ...group
}: GroupProps & {
  geometry: THREE.BufferGeometry;
  color: string;
  outline?: number;
  roughness?: number;
  emissive?: number;
  children?: ReactNode;
}) {
  return (
    <group {...group}>
      <mesh
        geometry={geometry}
        material={clay(color, roughness, emissive)}
        castShadow
        receiveShadow
      />
      {outline > 0 ? <mesh geometry={geometry} material={ink()} scale={1 + outline} /> : null}
      {children}
    </group>
  );
}

/** Invisible surface that only shows the soft shadows cast onto it. */
export function ShadowCatcher({ opacity = 0.28, ...group }: GroupProps & { opacity?: number }) {
  return (
    <group {...group}>
      <mesh receiveShadow>
        <planeGeometry args={[1, 1]} />
        <shadowMaterial transparent opacity={opacity} />
      </mesh>
    </group>
  );
}
