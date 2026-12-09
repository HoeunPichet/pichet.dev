"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { sceneState } from "@/lib/animation/scene-state";
import { clamp, damp, lerp } from "@/lib/animation/easing";
import { useSceneMotion } from "./lazy-scene";
import { geo, ShadowCatcher, Toy } from "./toy";

const REM = 16;
const SKY = "#8fd8ff";
const SUN = "#ffd166";
const CORAL = "#ff9a8f";
const MINT = "#7be7b4";
const LILAC = "#c9b6ff";
const WOOD = "#c98e5a";
const WOOD_DARK = "#8a5a3b";
const students = [MINT, CORAL, LILAC, SUN];

/** 0 → 1 → 0 bump of `x` inside [a, b]. */
const bump = (x: number, a: number, b: number) => {
  const t = clamp((x - a) / (b - a));
  return Math.sin(t * Math.PI);
};

/**
 * The 3D classroom around the (DOM) chalkboard: a robot teacher with a
 * pointer on the left and four students at their desks in front. Everything
 * is placed in CSS pixels of the stage, so it lines up with the board at any
 * size, and all motion derives from the scroll-driven lesson position, so it
 * plays backwards on scroll-up. Idle motion stops for reduced motion.
 */
export function ClassroomScene() {
  const animate = useSceneMotion();
  const { size, viewport } = useThree();
  const teacher = useRef<THREE.Group>(null);
  const arm = useRef<THREE.Group>(null);
  const deskRow = useRef<THREE.Group>(null);
  const heads = useRef<(THREE.Group | null)[]>([]);
  const hands = useRef<(THREE.Group | null)[]>([]);
  const lesson = useRef(sceneState.lesson);

  // px (from the stage's top-left) → world units at z = 0.
  const k = viewport.width / Math.max(1, size.width);
  const X = (px: number) => (px - size.width / 2) * k;
  const Y = (px: number) => (size.height / 2 - px) * k;

  const teacherH = 14 * REM;
  const deskLeft = 11 * REM;
  const deskMid = deskLeft + (size.width - deskLeft) / 2;
  const deskGap = Math.min(15 * REM, (size.width - deskLeft) / 4);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 20);
    const t = animate ? state.clock.elapsedTime : 0;
    lesson.current = lerp(lesson.current, sceneState.lesson, damp(6, dt));
    const L = lesson.current;
    const i = Math.floor(L);
    const frac = L - i;

    if (teacher.current && arm.current) {
      // Hop at the start of each lesson, lean in while writing, rest while erasing.
      const hop = bump(frac, 0, 0.14);
      teacher.current.position.y = Y(size.height - 6.5 * REM) + hop * 0.6 * REM * k * 4;
      teacher.current.rotation.y = 0.55 + Math.sin(t * 0.8) * 0.04;
      teacher.current.rotation.z = -bump(frac, 0.1, 0.75) * 0.06;
      const pointing = bump(frac, 0.04, 0.8);
      arm.current.rotation.z = lerp(-0.9, 0.55 + (i % 2) * 0.25, pointing) + Math.sin(t * 2) * 0.02;
    }
    if (deskRow.current) deskRow.current.position.x = (i - 2.5) * -4 * k;
    students.forEach((_, s) => {
      const head = heads.current[s];
      const hand = hands.current[s];
      if (head) {
        head.rotation.z = Math.sin(t * 0.9 + s * 1.7) * 0.06;
        head.position.y = 8.2 * REM * k + Math.sin(t * 1.3 + s) * 0.08 * REM * k;
      }
      if (hand) {
        // One student raises a hand per lesson.
        const up = s === i % students.length ? bump(frac, 0.3, 0.72) : 0;
        hand.rotation.z = lerp(0.2, Math.PI - 0.35, up) * (s % 2 ? -1 : 1);
      }
    });
  });

  const u = k * REM; // one rem in world units

  return (
    <group>
      {/* floor and the wall the board hangs on: they only receive shadows */}
      <ShadowCatcher
        position={[0, Y(size.height) + 0.2 * u, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[viewport.width * 1.2, 12 * u, 1]}
        opacity={0.3}
      />
      <ShadowCatcher
        position={[0, 0, -2.5 * u]}
        scale={[viewport.width, viewport.height, 1]}
        opacity={0.22}
      />
      {/* Robot teacher, standing left of the board */}
      <group ref={teacher} position={[X(6 * REM), Y(size.height - 6.5 * REM), 0]}>
        <group scale={teacherH / 14 / REM}>
          {/* legs */}
          <Toy
            geometry={geo.capsule}
            color={LILAC}
            position={[-1.2 * u, 1.3 * u, 0]}
            scale={[1.1 * u, 1.6 * u, 1.1 * u]}
          />
          <Toy
            geometry={geo.capsule}
            color={LILAC}
            position={[1.2 * u, 1.3 * u, 0]}
            scale={[1.1 * u, 1.6 * u, 1.1 * u]}
          />
          {/* body with screen panel */}
          <Toy
            geometry={geo.box}
            color={SKY}
            position={[0, 5 * u, 0]}
            scale={[5.8 * u, 5 * u, 3.6 * u]}
          />
          <Toy
            geometry={geo.box}
            color="#fdfbf3"
            position={[0, 5.2 * u, 1.8 * u]}
            scale={[2.6 * u, 1.6 * u, 0.3 * u]}
            outline={0.04}
          />
          <Toy
            geometry={geo.sphere}
            color={CORAL}
            position={[-0.6 * u, 5.2 * u, 2 * u]}
            scale={0.32 * u}
            outline={0}
            emissive={0.3}
          />
          <Toy
            geometry={geo.sphere}
            color={MINT}
            position={[0.6 * u, 5.2 * u, 2 * u]}
            scale={0.32 * u}
            outline={0}
            emissive={0.3}
          />
          {/* head */}
          <group position={[0, 10 * u, 0]}>
            <Toy geometry={geo.box} color={SUN} scale={[7 * u, 5.4 * u, 4.6 * u]} />
            <Toy
              geometry={geo.sphere}
              color="#fdfbf3"
              position={[-1.4 * u, 0.2 * u, 2.3 * u]}
              scale={[0.95 * u, 0.95 * u, 0.4 * u]}
              outline={0.08}
            />
            <Toy
              geometry={geo.sphere}
              color="#fdfbf3"
              position={[1.4 * u, 0.2 * u, 2.3 * u]}
              scale={[0.95 * u, 0.95 * u, 0.4 * u]}
              outline={0.08}
            />
            <Toy
              geometry={geo.sphere}
              color="#1c1a33"
              position={[-1.25 * u, 0.1 * u, 2.62 * u]}
              scale={[0.42 * u, 0.42 * u, 0.2 * u]}
              outline={0}
              roughness={0.2}
            />
            <Toy
              geometry={geo.sphere}
              color="#1c1a33"
              position={[1.55 * u, 0.1 * u, 2.62 * u]}
              scale={[0.42 * u, 0.42 * u, 0.2 * u]}
              outline={0}
              roughness={0.2}
            />
            <Toy
              geometry={geo.arc}
              color="#1c1a33"
              position={[0, -1.3 * u, 2.35 * u]}
              rotation={[0, 0, Math.PI]}
              scale={[0.8 * u, 0.6 * u, 0.4 * u]}
              outline={0}
            />
            {/* antenna */}
            <Toy
              geometry={geo.cylinder}
              color="#1c1a33"
              position={[0, 3.4 * u, 0]}
              scale={[0.12 * u, 1.4 * u, 0.12 * u]}
              outline={0}
            />
            <Toy
              geometry={geo.sphere}
              color={CORAL}
              position={[0, 4.3 * u, 0]}
              scale={0.6 * u}
              emissive={0.25}
            />
          </group>
          {/* pointing arm with stick, pivoting at the shoulder */}
          <group ref={arm} position={[3.1 * u, 6.6 * u, 0.4 * u]}>
            <Toy
              geometry={geo.capsule}
              color={SKY}
              position={[1.6 * u, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              scale={[1 * u, 2.4 * u, 1 * u]}
            />
            <Toy
              geometry={geo.cylinder}
              color={WOOD_DARK}
              position={[5.4 * u, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              scale={[0.18 * u, 5.6 * u, 0.18 * u]}
              outline={0.25}
            />
            <Toy
              geometry={geo.sphere}
              color="#fdfbf3"
              position={[8.2 * u, 0, 0]}
              scale={0.35 * u}
              outline={0.15}
            />
          </group>
        </group>
      </group>

      {/* Students at desks, seen from behind, facing the board */}
      <group ref={deskRow} position={[0, Y(size.height), 2 * u]}>
        {students.map((c, s) => {
          const x = X(deskMid + (s - 1.5) * deskGap);
          return (
            <group key={c} position={[x, 0, 0]}>
              {/* desk */}
              <Toy
                geometry={geo.slab}
                color={WOOD}
                position={[0, 4.4 * u, 0]}
                scale={[9 * u, 0.9 * u, 3.2 * u]}
              />
              <Toy
                geometry={geo.cylinder}
                color={WOOD_DARK}
                position={[-3.6 * u, 2 * u, 0]}
                scale={[0.35 * u, 4 * u, 0.35 * u]}
                outline={0}
              />
              <Toy
                geometry={geo.cylinder}
                color={WOOD_DARK}
                position={[3.6 * u, 2 * u, 0]}
                scale={[0.35 * u, 4 * u, 0.35 * u]}
                outline={0}
              />
              {/* student: body, head with hair tuft, one arm that can rise */}
              <Toy
                geometry={geo.capsule}
                color={c}
                position={[0, 5.6 * u, -0.6 * u]}
                scale={[3.6 * u, 2.2 * u, 2.6 * u]}
              />
              <group
                ref={(el) => {
                  heads.current[s] = el;
                }}
                position={[0, 8.2 * u, -0.6 * u]}
              >
                <Toy geometry={geo.sphere} color={c} scale={[2 * u, 1.9 * u, 1.8 * u]} />
                <Toy
                  geometry={geo.capsule}
                  color={c}
                  position={[0.3 * u, 2 * u, 0]}
                  rotation={[0, 0, -0.5]}
                  scale={[0.5 * u, 0.7 * u, 0.5 * u]}
                />
              </group>
              <group
                ref={(el) => {
                  hands.current[s] = el;
                }}
                position={[(s % 2 ? -1.8 : 1.8) * u, 6.4 * u, -0.4 * u]}
              >
                <Toy
                  geometry={geo.capsule}
                  color={c}
                  position={[0, -1.4 * u, 0]}
                  scale={[0.8 * u, 1.6 * u, 0.8 * u]}
                />
              </group>
            </group>
          );
        })}
      </group>
    </group>
  );
}
