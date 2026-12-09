import * as THREE from "three";

/**
 * Shared "3D cartoon" materials: soft clay-toy shading for fills and a
 * back-face ink hull for outlines. Cached per colour so small scenes share
 * GPU programs and never allocate per frame.
 */
const cache = new Map<string, THREE.Material>();

export function clay(color: string, roughness = 0.5, emissive = 0): THREE.MeshStandardMaterial {
  const key = `clay:${color}:${roughness}:${emissive}`;
  let m = cache.get(key) as THREE.MeshStandardMaterial | undefined;
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness: 0,
      emissive: emissive > 0 ? color : "#000000",
      emissiveIntensity: emissive,
    });
    cache.set(key, m);
  }
  return m;
}

export function ink(color = "#14121f"): THREE.MeshBasicMaterial {
  const key = `ink:${color}`;
  let m = cache.get(key) as THREE.MeshBasicMaterial | undefined;
  if (!m) {
    m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
    cache.set(key, m);
  }
  return m;
}
