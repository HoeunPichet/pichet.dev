"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { sceneState } from "@/lib/animation/scene-state";
import { CoreRig, type RigStyle, type RigTheme } from "@/lib/rendering/core-rig";
import { applyStudio } from "@/lib/rendering/environment";

type Props = { count: number; theme: RigTheme; animate: boolean; style: RigStyle };

/** Mounts the framework-free CoreRig and advances it from the shared frame loop. */
export function EngineeringCore({ count, theme, animate, style }: Props) {
  const scene = useThree((s) => s.scene);
  const gl = useThree((s) => s.gl);
  const rig = useMemo(
    () => new CoreRig(count, theme, animate, style),
    [count, theme, animate, style],
  );

  useEffect(() => {
    rig.attach(scene);
    return () => {
      rig.detach(scene);
      rig.dispose();
    };
  }, [rig, scene]);

  // 3D style: filmic tone mapping plus a soft studio environment (generated
  // locally, no download) for gentle reflections and ambient-occlusion-like
  // falloff. 2D style: flat colour, no environment.
  useEffect(() => {
    if (style !== "3d") return;
    return applyStudio(gl, scene, { intensity: 0.4, toneMap: true });
  }, [style, gl, scene]);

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
