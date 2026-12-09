/**
 * Shared scene-progress model.
 *
 * A plain mutable object read by the WebGL loop every frame (no React renders),
 * plus a tiny subscription for the few UI pieces that need the active chapter.
 *
 * `position` is a continuous chapter coordinate: 3.25 means a quarter of the way
 * through chapter 3. Scrolling up lowers it, so every derived value reverses.
 */
export type SceneState = {
  position: number;
  /** Overall page progress 0..1, for the progress indicator. */
  progress: number;
  /** Scroll velocity in px/frame (smoothed), used for subtle energy. */
  velocity: number;
  /** Selected skill cluster, or -1. Moves the camera in the Skills chapter. */
  focus: number;
  /** Horizontal progress 0..1 of the Work track (desktop only). */
  workTrack: number;
  /** Continuous lesson position in the Skills classroom (2.5 = halfway through lesson 3). */
  lesson: number;
  /** Normalised pointer -1..1. */
  pointer: { x: number; y: number };
};

export const sceneState: SceneState = {
  position: 0,
  progress: 0,
  velocity: 0,
  focus: -1,
  workTrack: 0,
  lesson: 0,
  pointer: { x: 0, y: 0 },
};

type Listener = () => void;
const listeners = new Set<Listener>();
let activeChapter = 0;

export const activeChapterStore = {
  get: () => activeChapter,
  set(index: number) {
    if (index === activeChapter) return;
    activeChapter = index;
    listeners.forEach((l) => l());
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export function resetSceneState() {
  sceneState.position = 0;
  sceneState.progress = 0;
  sceneState.velocity = 0;
  sceneState.focus = -1;
  sceneState.workTrack = 0;
  sceneState.lesson = 0;
  activeChapterStore.set(0);
}
