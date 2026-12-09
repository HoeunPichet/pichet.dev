import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { SceneState } from "@/lib/animation/scene-state";
import { clamp, damp, lerp } from "@/lib/animation/easing";
import {
  chapterFormations,
  clusterCenter,
  getFormation,
  HERO_RADIUS,
  prng,
  transitionWeight,
  WORKFLOW_NODES,
  workflowNode,
} from "./formations";
import { sampleCamera } from "./camera-path";

const smoothstep = (t: number) => t * t * (3 - 2 * t);

export type RigTheme = "dark" | "light";

const SKILLS_CHAPTER = 3;
const AI_CHAPTER = 7;
/**
 * Cartoon palette. Most modules are "body" colour; the rest are flat accent
 * colours, assigned once per module.
 */
const palettes = {
  dark: {
    body: "#323a7a",
    accents: ["#5cc8ff", "#ffd166", "#ff7a7a", "#4ade9b", "#b69cff"],
    ink: "#05060f",
    fog: "#0e1020",
    sky: "#3b4a9a",
    ground: "#0e1020",
    hemi: 1.1,
    key: 1.6,
  },
  light: {
    body: "#fffaf0",
    accents: ["#5cc8ff", "#ffc23d", "#ff6b5e", "#2fcf8a", "#a58bff"],
    ink: "#1c1a33",
    fog: "#fff6e6",
    sky: "#ffffff",
    ground: "#ffe2b8",
    hemi: 1.25,
    key: 1.4,
  },
} as const;
const ACCENT_SHARE = 0.42;
const OUTLINE = 1.09; // inverted-hull outline thickness (relative scale)

/** 3-step toon ramp: hard light/mid/shadow bands, no gradients. */
function toonRamp() {
  const data = new Uint8Array([90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/** Overshoot-then-settle: arrivals land with a small cartoon bounce. */
function backOut(t: number) {
  const c1 = 1.25;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

/**
 * The engineering core, as plain Three.js (no React): toon-shaded instanced
 * modules with inverted-hull ink outlines that re-form per chapter. `update` derives
 * everything from `sceneState.position`, so the scene is a pure function of
 * scroll and plays backwards too. React only mounts `group` and calls update.
 */
export class CoreRig {
  readonly group = new THREE.Group();
  private readonly count: number;
  private readonly animate: boolean;
  private readonly theme: RigTheme;
  private readonly geometry = new RoundedBoxGeometry(1, 1, 1, 3, 0.24);
  private readonly ramp = toonRamp();
  private readonly bodyMaterial: THREE.MeshToonMaterial;
  private readonly inkMaterial: THREE.MeshBasicMaterial;
  private readonly sunMaterial: THREE.MeshToonMaterial;
  private readonly base: THREE.InstancedMesh;
  private readonly outline: THREE.InstancedMesh;
  private readonly core: THREE.Mesh;
  private readonly coreOutline: THREE.Mesh;
  private readonly flowTube: THREE.Mesh;
  private readonly flowOutline: THREE.Mesh;
  private readonly keyLight = new THREE.DirectionalLight("#ffffff", 1.6);
  private readonly hemi: THREE.HemisphereLight;
  private readonly rimLight: THREE.PointLight;
  private readonly formations;
  private readonly delay: Float32Array;
  private readonly spin: Float32Array;
  private readonly dummy = new THREE.Object3D();
  private readonly target = new THREE.Vector3();
  private readonly colorA = new THREE.Color();
  private readonly colorB = new THREE.Color();
  private readonly smooth = {
    position: 0,
    intro: 0,
    energy: 0,
    fx: 0,
    fy: 0,
    fz: 0,
    px: 0,
    py: 0,
  };
  private fog: THREE.Fog;
  private primed = false;
  /** The opening assembly plays once per page view, not on every rebuild (theme switch). */
  private static introPlayed = false;

  constructor(count: number, theme: RigTheme, animate: boolean) {
    this.count = count;
    this.theme = theme;
    this.animate = animate;
    this.smooth.intro = animate && !CoreRig.introPlayed ? 0 : 1;
    const c = palettes[theme];
    this.bodyMaterial = new THREE.MeshToonMaterial({ color: "#ffffff", gradientMap: this.ramp });
    this.inkMaterial = new THREE.MeshBasicMaterial({ color: c.ink, side: THREE.BackSide });
    this.sunMaterial = new THREE.MeshToonMaterial({
      color: c.accents[1],
      gradientMap: this.ramp,
      emissive: c.accents[1],
      emissiveIntensity: 0.25,
    });
    this.base = new THREE.InstancedMesh(this.geometry, this.bodyMaterial, count);
    this.outline = new THREE.InstancedMesh(this.geometry, this.inkMaterial, count);
    this.base.frustumCulled = false;
    this.outline.frustumCulled = false;
    // Flat cartoon colours, assigned once per module.
    const pick = prng(0xc0ffee);
    const col = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const r = pick();
      col.set(
        r < ACCENT_SHARE ? c.accents[Math.floor((r / ACCENT_SHARE) * c.accents.length)]! : c.body,
      );
      this.base.setColorAt(i, col);
    }
    if (this.base.instanceColor) this.base.instanceColor.needsUpdate = true;

    const coreGeo = new THREE.IcosahedronGeometry(0.6, 4);
    this.core = new THREE.Mesh(coreGeo, this.sunMaterial);
    this.coreOutline = new THREE.Mesh(coreGeo, this.inkMaterial);
    this.coreOutline.scale.setScalar(1.08);
    this.core.add(this.coreOutline);

    const pts = Array.from(
      { length: WORKFLOW_NODES },
      (_, i) => new THREE.Vector3(...workflowNode(i)),
    );
    const curve = new THREE.CatmullRomCurve3(pts);
    const tubeGeo = new THREE.TubeGeometry(curve, 160, 0.026, 10, false);
    this.flowTube = new THREE.Mesh(tubeGeo, this.sunMaterial);
    this.flowOutline = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 160, 0.044, 10, false),
      this.inkMaterial,
    );
    this.flowTube.add(this.flowOutline);

    this.hemi = new THREE.HemisphereLight(c.sky, c.ground, c.hemi);
    this.keyLight.intensity = c.key;
    this.rimLight = new THREE.PointLight(c.accents[0], 0, 30, 1.6);
    this.fog = new THREE.Fog(c.fog, 10, 48);
    this.group.add(
      this.hemi,
      this.keyLight,
      this.rimLight,
      this.outline,
      this.base,
      this.core,
      this.flowTube,
    );

    this.formations = chapterFormations.map((f) => getFormation(f, count));
    this.delay = new Float32Array(count);
    this.spin = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      this.delay[i] = ((i * 2654435761) % 1000) / 1000;
      this.spin[i * 3] = Math.sin(i * 12.9898) * 0.6;
      this.spin[i * 3 + 1] = Math.cos(i * 78.233) * 0.6;
      this.spin[i * 3 + 2] = Math.sin(i * 3.7) * 0.3;
    }
  }

  attach(scene: THREE.Scene) {
    scene.fog = this.fog;
  }

  detach(scene: THREE.Scene) {
    if (scene.fog === this.fog) scene.fog = null;
  }

  update(
    state: SceneState,
    camera: THREE.PerspectiveCamera,
    aspect: number,
    elapsed: number,
    delta: number,
  ) {
    const dt = Math.min(delta, 1 / 20);
    const s = this.smooth;
    const animate = this.animate;
    const time = animate ? elapsed : 0;

    // Damped follow of the scroll position: silky, but still exactly reversible.
    // Reduced motion: the scene holds its opening composition and does not follow scroll.
    if (!this.primed) {
      s.position = state.position; // a rebuilt rig starts where the page is, not at the top
      this.primed = true;
    }
    s.position = animate ? lerp(s.position, state.position, damp(7, dt)) : 0;
    if (animate && s.intro < 1) {
      s.intro = Math.min(1, s.intro + dt / 2.4);
      if (s.intro >= 1) CoreRig.introPlayed = true;
    }
    const intro = 1 - Math.pow(1 - s.intro, 3);

    const last = this.formations.length - 1;
    const p = clamp(s.position, 0, last);
    const i = Math.min(last, Math.floor(p));
    const w = i === last ? 0 : transitionWeight(p - i);
    const A = this.formations[i]!;
    const B = this.formations[Math.min(last, i + 1)]!;
    // Scroll energy is eased in and out. Feeding the raw per-event velocity
    // straight into scale and rotation made every module jitter while scrolling.
    const energyTarget = animate ? Math.min(0.6, Math.abs(state.velocity) * 0.1) : 0;
    s.energy = lerp(s.energy, energyTarget, damp(3, dt));
    const energy = s.energy;
    // The opening shell turns slowly as one object instead of every module
    // spinning on its own axis (which made the ink outlines crawl).
    const heroWeight = 1 - smoothstep(clamp(p / 0.7));
    const heroAngle = time * 0.09 * heroWeight;
    const cosA = Math.cos(heroAngle);
    const sinA = Math.sin(heroAngle);
    const { dummy, delay, spin } = this;

    const outline = this.outline;
    const base = this.base;
    for (let k = 0; k < this.count; k++) {
      // Staggered blend: modules leave and arrive at slightly different times,
      // and land with a small overshoot (cartoon settle).
      const d = delay[k]!;
      const raw = clamp(w * 1.35 - d * 0.35);
      const wk = raw <= 0 ? 0 : raw >= 1 ? 1 : backOut(raw);
      const k3 = k * 3;
      let x = lerp(A.positions[k3]!, B.positions[k3]!, wk);
      let y = lerp(A.positions[k3 + 1]!, B.positions[k3 + 1]!, wk);
      let z = lerp(A.positions[k3 + 2]!, B.positions[k3 + 2]!, wk);
      let sc = lerp(A.scales[k]!, B.scales[k]!, clamp(wk));
      if (heroWeight > 0) {
        const rx = x * cosA - z * sinA;
        z = x * sinA + z * cosA;
        x = rx;
      }
      // Opening: modules pop in from a wide scatter.
      if (intro < 1) {
        const spread = (1 - intro) * (6 + d * 10);
        x += Math.sin(k * 1.3) * spread;
        y += Math.cos(k * 0.7) * spread * 0.6;
        z += Math.sin(k * 2.1) * spread - (1 - intro) * 4;
        const local = clamp(intro * 1.6 - d * 0.6);
        sc *= local <= 0 ? 0 : backOut(local);
      }
      // Mid-flight: lift off the formation path and stretch along the motion.
      const flight = Math.sin(clamp(raw) * Math.PI);
      y += flight * Math.sin(k) * 0.6;
      z += flight * Math.cos(k * 0.5) * 0.8;
      if (animate) y += Math.sin(time * 0.6 + k) * 0.03 * (1 - heroWeight);

      const stretch = 1 + flight * 0.38 + energy * 0.1;
      const squash = 1 / Math.sqrt(stretch);
      dummy.position.set(x, y, z);
      // A fixed resting tilt per module, plus extra turn only while in flight.
      const turn = 1 + time * 0.05 * (1 - heroWeight) + flight * 1.6 + energy * 0.4;
      dummy.rotation.set(
        spin[k3]! * turn,
        spin[k3 + 1]! * turn + heroAngle,
        spin[k3 + 2]! * (1 + flight * 2),
      );
      const s0 = Math.max(0.0001, sc);
      dummy.scale.set(s0 * squash, s0 * stretch, s0 * squash);
      dummy.updateMatrix();
      base.setMatrixAt(k, dummy.matrix);
      dummy.scale.multiplyScalar(OUTLINE);
      dummy.updateMatrix();
      outline.setMatrixAt(k, dummy.matrix);
    }
    base.instanceMatrix.needsUpdate = true;
    outline.instanceMatrix.needsUpdate = true;

    // The heart of the core glows only in the opening formation.
    const glow = (1 - clamp(p / 0.9)) * intro;
    // A slow, uniform breath (the old non-uniform pulse read as a wobble).
    const pulse = animate ? Math.sin(time * 0.8) * 0.015 : 0;
    this.core.scale.setScalar(0.3 + glow * 0.22 + pulse);
    this.core.visible = glow > 0.01;

    // Workflow connections appear only in the Human + AI chapter.
    const flowPresence = clamp(1 - Math.abs(p - (AI_CHAPTER + 0.35)) * 1.6);
    this.flowTube.scale.setScalar(Math.max(0.0001, flowPresence));
    this.flowTube.visible = flowPresence > 0.01;

    // Camera: keyframed path + skill focus + pointer parallax.
    const cam = sampleCamera(p);
    const pull = aspect < 1 ? 1 + (1 - aspect) * 0.9 : 1; // back off on portrait screens
    let fx = 0;
    let fy = 0;
    let fz = 0;
    const inSkills = clamp(1 - Math.abs(p - (SKILLS_CHAPTER + 0.4)) * 1.8);
    if (state.focus >= 0 && inSkills > 0) {
      const c = clusterCenter(state.focus);
      fx = c[0] * inSkills * 0.55;
      fy = c[1] * inSkills * 0.55;
      fz = c[2] * inSkills * 0.55;
    }
    const f = animate ? damp(3, dt) : 1;
    s.fx = lerp(s.fx, fx, f);
    s.fy = lerp(s.fy, fy, f);
    s.fz = lerp(s.fz, fz, f);
    const pf = animate ? damp(2.5, dt) : 1;
    s.px = lerp(s.px, animate ? state.pointer.x : 0, pf);
    s.py = lerp(s.py, animate ? state.pointer.y : 0, pf);

    // Opening shot: the core sits in the open space beside the title rather
    // than behind it. Landscape: middle of the right half. Portrait: a smaller
    // core tucked into the top-right corner. Fades out as the camera dollies in.
    const portrait = aspect < 1.15;
    const back = portrait ? 1 + 0.5 * heroWeight : 1;
    const halfH = 9.5 * pull * back * Math.tan((cam.fov * Math.PI) / 360);
    const halfW = halfH * aspect;
    const sideX = (portrait ? halfW - HERO_RADIUS * 0.7 : halfW * 0.36) * heroWeight;
    const sideY = (portrait ? halfH * 0.5 : 0) * heroWeight;
    const [cx, cy, cz] = cam.position;
    const [tx0, ty0, tz] = cam.target;
    const tx = tx0 - sideX;
    const ty = ty0 - sideY;
    camera.position.set(
      tx + (cx - tx0) * pull * back + s.fx + s.px * 0.25,
      ty + (cy - ty0) * pull * back + s.fy - s.py * 0.15,
      tz + (cz - tz) * pull * back + s.fz,
    );
    this.target.set(tx + s.fx * 1.4, ty + s.fy * 1.4, tz + s.fz * 1.4);
    camera.lookAt(this.target);
    if (Math.abs(camera.fov - cam.fov) > 0.01) {
      camera.fov = cam.fov;
      camera.updateProjectionMatrix();
    }

    // Directional light transitions between chapter moods.
    const a = cam.keyFrom.light;
    const b = cam.keyTo.light;
    this.keyLight.position.set(
      lerp(a.position[0], b.position[0], cam.t),
      lerp(a.position[1], b.position[1], cam.t),
      lerp(a.position[2], b.position[2], cam.t),
    );
    this.keyLight.intensity =
      lerp(a.intensity, b.intensity, cam.t) * (this.theme === "light" ? 0.9 : 1);
    this.keyLight.color.copy(this.colorA.set(a.color)).lerp(this.colorB.set(b.color), cam.t);
    this.rimLight.intensity = lerp(cam.keyFrom.rim, cam.keyTo.rim, cam.t) * 6;
    this.rimLight.position.set(camera.position.x - 4, camera.position.y + 2, camera.position.z - 8);
  }

  dispose() {
    this.geometry.dispose();
    this.ramp.dispose();
    this.bodyMaterial.dispose();
    this.inkMaterial.dispose();
    this.sunMaterial.dispose();
    this.core.geometry.dispose();
    this.flowTube.geometry.dispose();
    this.flowOutline.geometry.dispose();
    this.base.dispose();
    this.outline.dispose();
  }
}
