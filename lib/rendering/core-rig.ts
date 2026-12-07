import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { SceneState } from "@/lib/animation/scene-state";
import { clamp, damp, lerp } from "@/lib/animation/easing";
import {
  chapterFormations,
  clusterCenter,
  getFormation,
  transitionWeight,
  WORKFLOW_NODES,
  workflowNode,
} from "./formations";
import { sampleCamera } from "./camera-path";

export type RigTheme = "dark" | "light";

const SKILLS_CHAPTER = 3;
const AI_CHAPTER = 7;
const LIT_EVERY = 11; // every 11th module carries light

const palettes = {
  dark: {
    base: "#1b1f26",
    lit: "#38bdf8",
    fog: "#060607",
    ambient: 0.22,
    metal: 0.65,
    rough: 0.32,
  },
  light: {
    base: "#e3ded5",
    lit: "#0369a1",
    fog: "#f4f1ec",
    ambient: 0.85,
    metal: 0.15,
    rough: 0.55,
  },
} as const;

/**
 * The engineering core, as plain Three.js (no React): one InstancedMesh of
 * modules plus a lit subset that re-forms per chapter. `update` derives
 * everything from `sceneState.position`, so the scene is a pure function of
 * scroll and plays backwards too. React only mounts `group` and calls update.
 */
export class CoreRig {
  readonly group = new THREE.Group();
  private readonly count: number;
  private readonly litCount: number;
  private readonly animate: boolean;
  private readonly theme: RigTheme;
  private readonly geometry = new RoundedBoxGeometry(1, 1, 1, 2, 0.12);
  private readonly baseMaterial: THREE.MeshStandardMaterial;
  private readonly litMaterial: THREE.MeshBasicMaterial;
  private readonly base: THREE.InstancedMesh;
  private readonly lit: THREE.InstancedMesh;
  private readonly core: THREE.Mesh;
  private readonly flowLine: THREE.Line;
  private readonly flowMaterial: THREE.LineBasicMaterial;
  private readonly keyLight = new THREE.DirectionalLight("#ffffff", 2.2);
  private readonly rimLight: THREE.PointLight;
  private readonly formations;
  private readonly delay: Float32Array;
  private readonly spin: Float32Array;
  private readonly dummy = new THREE.Object3D();
  private readonly target = new THREE.Vector3();
  private readonly colorA = new THREE.Color();
  private readonly colorB = new THREE.Color();
  private readonly smooth = { position: 0, intro: 0, fx: 0, fy: 0, fz: 0, px: 0, py: 0 };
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
    this.litCount = Math.ceil(count / LIT_EVERY);
    this.baseMaterial = new THREE.MeshStandardMaterial({
      color: c.base,
      metalness: c.metal,
      roughness: c.rough,
    });
    this.litMaterial = new THREE.MeshBasicMaterial({ color: c.lit, toneMapped: false });
    this.base = new THREE.InstancedMesh(this.geometry, this.baseMaterial, count);
    this.lit = new THREE.InstancedMesh(this.geometry, this.litMaterial, this.litCount);
    this.base.frustumCulled = false;
    this.lit.frustumCulled = false;
    this.core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 3), this.litMaterial);
    const pts = Array.from(
      { length: WORKFLOW_NODES },
      (_, i) => new THREE.Vector3(...workflowNode(i)),
    );
    this.flowMaterial = new THREE.LineBasicMaterial({
      color: c.lit,
      transparent: true,
      opacity: 0,
      toneMapped: false,
    });
    this.flowLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(pts).getPoints(120)),
      this.flowMaterial,
    );
    this.rimLight = new THREE.PointLight(c.lit, 0, 30, 1.6);
    this.fog = new THREE.Fog(c.fog, 9, 46);
    this.group.add(
      new THREE.AmbientLight("#ffffff", c.ambient),
      this.keyLight,
      this.rimLight,
      this.base,
      this.lit,
      this.core,
      this.flowLine,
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
    const energy = Math.min(1.5, Math.abs(state.velocity) * 0.25);
    const { dummy, delay, spin } = this;

    let bi = 0;
    let li = 0;
    for (let k = 0; k < this.count; k++) {
      // Staggered blend: modules leave and arrive at slightly different times.
      const d = delay[k]!;
      const wk = clamp(w * 1.35 - d * 0.35);
      const k3 = k * 3;
      let x = lerp(A.positions[k3]!, B.positions[k3]!, wk);
      let y = lerp(A.positions[k3 + 1]!, B.positions[k3 + 1]!, wk);
      let z = lerp(A.positions[k3 + 2]!, B.positions[k3 + 2]!, wk);
      let sc = lerp(A.scales[k]!, B.scales[k]!, wk);
      // Opening: modules assemble from a wide scatter.
      if (intro < 1) {
        const spread = (1 - intro) * (6 + d * 10);
        x += Math.sin(k * 1.3) * spread;
        y += Math.cos(k * 0.7) * spread * 0.6;
        z += Math.sin(k * 2.1) * spread - (1 - intro) * 4;
        sc *= intro;
      }
      // Mid-transition modules lift off their formation: depth during the cut.
      const flight = Math.sin(wk * Math.PI);
      y += flight * Math.sin(k) * 0.6;
      z += flight * Math.cos(k * 0.5) * 0.8;
      if (animate) y += Math.sin(time * 0.6 + k) * 0.03;

      dummy.position.set(x, y, z);
      const turn = time * 0.25 + flight * 2 + energy;
      dummy.rotation.set(spin[k3]! * turn, spin[k3 + 1]! * turn, spin[k3 + 2]! * flight * 3);
      const isLit = k % LIT_EVERY === 0 && li < this.litCount;
      dummy.scale.setScalar(Math.max(0.0001, sc * (isLit ? 0.38 : 1)));
      dummy.updateMatrix();
      if (isLit) this.lit.setMatrixAt(li++, dummy.matrix);
      else this.base.setMatrixAt(bi++, dummy.matrix);
    }
    this.base.count = bi;
    this.lit.count = li;
    this.base.instanceMatrix.needsUpdate = true;
    this.lit.instanceMatrix.needsUpdate = true;

    // The heart of the core glows only in the opening formation.
    const glow = (1 - clamp(p / 0.9)) * intro;
    this.core.scale.setScalar(0.25 + glow * 0.3 + (animate ? Math.sin(time * 1.4) * 0.03 : 0));
    this.core.visible = glow > 0.01;

    // Workflow connections appear only in the Human + AI chapter.
    const flowPresence = clamp(1 - Math.abs(p - (AI_CHAPTER + 0.35)) * 1.6);
    this.flowMaterial.opacity = flowPresence * 0.8;
    this.flowLine.visible = flowPresence > 0.01;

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

    const [cx, cy, cz] = cam.position;
    const [tx, ty, tz] = cam.target;
    camera.position.set(
      tx + (cx - tx) * pull + s.fx + s.px * 0.35,
      ty + (cy - ty) * pull + s.fy - s.py * 0.22,
      tz + (cz - tz) * pull + s.fz,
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
    this.rimLight.intensity = lerp(cam.keyFrom.rim, cam.keyTo.rim, cam.t) * 18;
    this.rimLight.position.set(camera.position.x - 4, camera.position.y + 2, camera.position.z - 8);
  }

  dispose() {
    this.geometry.dispose();
    this.baseMaterial.dispose();
    this.litMaterial.dispose();
    this.core.geometry.dispose();
    this.flowLine.geometry.dispose();
    this.flowMaterial.dispose();
    this.base.dispose();
    this.lit.dispose();
  }
}
