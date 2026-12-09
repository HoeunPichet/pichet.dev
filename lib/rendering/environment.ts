import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Soft studio lighting for the 3D style: a PMREM-filtered room environment
 * generated locally (no network), plus optional filmic tone mapping.
 * Returns a cleanup that restores the previous state.
 */
export function applyStudio(
  gl: THREE.WebGLRenderer,
  scene: THREE.Scene,
  { intensity = 0.6, toneMap = false }: { intensity?: number; toneMap?: boolean } = {},
) {
  const pmrem = new THREE.PMREMGenerator(gl);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const prevTone = gl.toneMapping;
  const prevExposure = gl.toneMappingExposure;
  scene.environment = env;
  scene.environmentIntensity = intensity;
  if (toneMap) {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.0;
  }
  return () => {
    if (scene.environment === env) scene.environment = null;
    gl.toneMapping = prevTone;
    gl.toneMappingExposure = prevExposure;
    env.dispose();
    pmrem.dispose();
  };
}
