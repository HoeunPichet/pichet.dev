"use client";

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type * as THREE from "three";
import { sceneState } from "@/lib/animation/scene-state";
import { CoreRig, type RigTheme } from "@/lib/rendering/core-rig";

type Props = { count: number; theme: RigTheme; animate: boolean };

/** Mounts the framework-free CoreRig and advances it from the shared frame loop. */
export function EngineeringCore({ count, theme, animate }: Props) {
  const scene = useThree((s) => s.scene);
  const rig = useMemo(() => new CoreRig(count, theme, animate), [count, theme, animate]);

  useEffect(() => {
    rig.attach(scene);
    return () => {
      rig.detach(scene);
      rig.dispose();
    };
  }, [rig, scene]);

  useFrame((state, delta) => {
    rig.update(
      sceneState,
      state.camera as THREE.PerspectiveCamera,
      state.size.width / Math.max(1, state.size.height),
      state.clock.elapsedTime,
      delta,
    );
  });

  return <primitive object={rig.group} />;
}
