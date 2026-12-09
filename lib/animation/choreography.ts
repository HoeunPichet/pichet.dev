import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Section choreography. Each chapter has its own motion idea; all scroll-linked
 * motion uses `scrub`, so scrolling back up plays it in reverse.
 *
 * Markup is static and fully visible without JS. These functions only ever run
 * in full-motion mode, inside a gsap.context that is reverted on change.
 */

type Ctx = { isDesktop: boolean };
const q = <T extends Element = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T>(sel));

const ease = "power2.inOut";
/** Slight catch-up on scrubbed tweens: smooths native touch scrolling without lag. */
const SCRUB = 0.5;

function hero(root: HTMLElement, { isDesktop }: Ctx) {
  const l1 = root.querySelector("[data-hero-line='1']");
  const l2 = root.querySelector("[data-hero-line='2']");
  const meta = q(root, "[data-hero-fade]");
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
  });
  // The title separates into two layers and exits past the camera.
  tl.to(
    l1,
    { xPercent: isDesktop ? -18 : -8, yPercent: -30, opacity: 0, letterSpacing: "0.04em" },
    0,
  )
    .to(l2, { xPercent: isDesktop ? 18 : 8, yPercent: 30, opacity: 0, letterSpacing: "0.04em" }, 0)
    .to(meta, { opacity: 0, y: -24, stagger: 0.04 }, 0);
}

function heroIntro(root: HTMLElement) {
  const lines = q(root, ".mask-line > span");
  const fades = q(root, "[data-hero-fade]");
  const tl = gsap.timeline({
    delay: document.documentElement.dataset.intro === "play" ? 1.55 : 0.1,
  });
  tl.from(lines, { yPercent: 110, duration: 1.3, ease: "expo.out", stagger: 0.09 }).from(
    fades,
    { opacity: 0, y: 16, duration: 0.9, ease: "power3.out", stagger: 0.06 },
    "-=0.9",
  );
}

function about(root: HTMLElement) {
  const words = q(root, "[data-word]");
  gsap.fromTo(
    words,
    // Starts at 0.42 so unlit words still meet the 3:1 large-text contrast minimum.
    { opacity: 0.42 },
    {
      opacity: 1,
      ease: "none",
      stagger: 0.04,
      scrollTrigger: { trigger: root, start: "top 65%", end: "bottom 85%", scrub: SCRUB },
    },
  );
  q(root, "[data-depth]").forEach((el) => {
    const depth = Number(el.dataset.depth ?? 1);
    gsap.fromTo(
      el,
      { yPercent: 18 * depth },
      {
        yPercent: -18 * depth,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: SCRUB },
      },
    );
  });
}

function journey(root: HTMLElement, { isDesktop }: Ctx) {
  const path = root.querySelector<SVGPathElement>("[data-journey-path]");
  if (path) {
    const len = path.getTotalLength();
    gsap.fromTo(
      path,
      { strokeDasharray: len, strokeDashoffset: len },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 60%", end: "bottom 70%", scrub: SCRUB },
      },
    );
  }
  q(root, "[data-stage]").forEach((stage, i) => {
    const card = stage.querySelector("[data-stage-body]");
    const num = stage.querySelector("[data-stage-num]");
    // Cards drift in like paper cut-outs settling onto the page.
    gsap.fromTo(
      card,
      { y: 70, rotate: i % 2 ? 3 : -3, scale: 0.94 },
      {
        y: 0,
        rotate: 0,
        scale: 1,
        ease,
        scrollTrigger: { trigger: stage, start: "top 85%", end: "top 45%", scrub: SCRUB },
      },
    );
    gsap.fromTo(
      num,
      { yPercent: isDesktop ? 60 : 20, rotate: -12 },
      {
        yPercent: isDesktop ? -60 : -10,
        rotate: 12,
        ease: "none",
        scrollTrigger: { trigger: stage, start: "top bottom", end: "bottom top", scrub: SCRUB },
      },
    );
  });
}

function skills(root: HTMLElement) {
  gsap.fromTo(
    q(root, "[data-skill-head] .mask-line > span"),
    { yPercent: 105 },
    {
      yPercent: 0,
      stagger: 0.1,
      ease,
      scrollTrigger: { trigger: root, start: "top 80%", end: "top 35%", scrub: SCRUB },
    },
  );
  gsap.fromTo(
    q(root, "[data-domain-tab]"),
    { x: -30, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      stagger: 0.06,
      ease,
      scrollTrigger: { trigger: root, start: "top 60%", end: "top 20%", scrub: SCRUB },
    },
  );
}

function work(root: HTMLElement, { isDesktop }: Ctx) {
  const track = root.querySelector<HTMLElement>("[data-work-track]");
  const pin = root.querySelector<HTMLElement>("[data-work-pin]");
  if (isDesktop && track && pin) {
    // Horizontal travel through the projects while the stage is pinned (CSS sticky).
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const setHeight = () => {
      root.style.height = `${distance() + window.innerHeight * 1.15}px`;
    };
    setHeight();
    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.4,
        invalidateOnRefresh: true,
        onRefreshInit: setHeight,
      },
    });
    q(track, "[data-poster-art]").forEach((art) => {
      gsap.fromTo(
        art,
        { xPercent: -8, scale: 1.12 },
        {
          xPercent: 8,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: SCRUB },
        },
      );
    });
    return () => {
      root.style.height = "";
    };
  }
  q(root, "[data-project]").forEach((card) => {
    gsap.fromTo(
      card,
      { scale: 0.94, y: 40 },
      {
        scale: 1,
        y: 0,
        ease,
        scrollTrigger: { trigger: card, start: "top 95%", end: "top 55%", scrub: SCRUB },
      },
    );
  });
  return undefined;
}

function experience(root: HTMLElement) {
  const layers = q(root, "[data-layer]");
  gsap.fromTo(
    layers,
    { y: 60, opacity: 0, scale: 0.96 },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      stagger: 0.12,
      ease,
      scrollTrigger: {
        trigger: root.querySelector("[data-diagram]") ?? root,
        start: "top 85%",
        end: "center 55%",
        scrub: SCRUB,
      },
    },
  );
  const links = q<SVGPathElement>(root, "[data-link]");
  links.forEach((l) => {
    const len = l.getTotalLength();
    gsap.fromTo(
      l,
      { strokeDasharray: len, strokeDashoffset: len },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root.querySelector("[data-diagram]") ?? root,
          start: "top 75%",
          end: "center 50%",
          scrub: SCRUB,
        },
      },
    );
  });
  gsap.fromTo(
    q(root, "[data-area]"),
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.08,
      ease,
      scrollTrigger: {
        trigger: root.querySelector("[data-areas]") ?? root,
        start: "top 85%",
        end: "top 40%",
        scrub: SCRUB,
      },
    },
  );
}

function mindset(root: HTMLElement) {
  q(root, "[data-principle]").forEach((row, i) => {
    const title = row.querySelector("[data-principle-title]");
    const body = row.querySelector("[data-principle-body]");
    gsap.fromTo(
      title,
      { clipPath: "inset(0 100% 0 0)", x: i % 2 ? 40 : -40 },
      {
        clipPath: "inset(0 0% 0 0)",
        x: 0,
        ease,
        scrollTrigger: { trigger: row, start: "top 88%", end: "top 50%", scrub: SCRUB },
      },
    );
    gsap.fromTo(
      body,
      { opacity: 0 },
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: { trigger: row, start: "top 70%", end: "top 45%", scrub: SCRUB },
      },
    );
  });
}

function ai(root: HTMLElement) {
  const line = root.querySelector<SVGLineElement | SVGPathElement>("[data-flow-line]");
  const stages = q(root, "[data-flow-stage]");
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root.querySelector("[data-flow]") ?? root,
      start: "top 75%",
      end: "bottom 60%",
      scrub: SCRUB,
    },
  });
  if (line)
    tl.fromTo(
      line,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", duration: 1, transformOrigin: "left center" },
      0,
    );
  stages.forEach((s, i) => {
    tl.fromTo(
      s,
      { opacity: 0.18 },
      { opacity: 1, duration: 0.12, ease: "none" },
      (i / stages.length) * 0.92,
    );
  });
}

function activity(root: HTMLElement) {
  const big = root.querySelector("[data-drift]");
  if (big)
    gsap.fromTo(
      big,
      { xPercent: 6 },
      {
        xPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: SCRUB },
      },
    );
  q(root, "[data-repo]").forEach((row, i) => {
    gsap.fromTo(
      row,
      { x: i % 2 ? 60 : -60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        ease,
        scrollTrigger: { trigger: row, start: "top 95%", end: "top 70%", scrub: SCRUB },
      },
    );
  });
}

function next(root: HTMLElement) {
  const steps = q(root, "[data-horizon-step]");
  gsap.fromTo(
    steps,
    { scale: 0.55, opacity: 0, z: -400 },
    {
      scale: 1,
      opacity: 1,
      z: 0,
      stagger: 0.25,
      ease: "power1.out",
      scrollTrigger: { trigger: root, start: "top 70%", end: "center 45%", scrub: SCRUB },
    },
  );
  const plane = root.querySelector("[data-horizon-plane]");
  if (plane)
    gsap.fromTo(
      plane,
      { backgroundPositionY: "0px" },
      {
        backgroundPositionY: "480px",
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: SCRUB },
      },
    );
}

function contact(root: HTMLElement) {
  gsap.fromTo(
    q(root, "[data-contact-head] .mask-line > span"),
    { yPercent: 105 },
    {
      yPercent: 0,
      stagger: 0.12,
      ease,
      scrollTrigger: { trigger: root, start: "top 75%", end: "top 30%", scrub: SCRUB },
    },
  );
  const mark = root.querySelector("[data-closing-mark]");
  if (mark)
    gsap.fromTo(
      mark,
      { letterSpacing: "0.9em", opacity: 0 },
      {
        letterSpacing: "0.32em",
        opacity: 1,
        ease: "power1.out",
        scrollTrigger: { trigger: mark, start: "top bottom", end: "bottom 85%", scrub: SCRUB },
      },
    );
}

function caseStudy(root: HTMLElement) {
  gsap.from(q(root, ".mask-line > span"), {
    yPercent: 110,
    duration: 1.2,
    ease: "expo.out",
    stagger: 0.08,
    delay: 0.1,
  });
  const art = root.querySelector("[data-poster-art]");
  if (art)
    gsap.fromTo(
      art,
      { yPercent: 0, scale: 1.08 },
      {
        yPercent: 12,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: art, start: "top top", end: "bottom top", scrub: SCRUB },
      },
    );
  q(root, "[data-cs-block]").forEach((b) => {
    gsap.fromTo(
      b,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        ease,
        scrollTrigger: { trigger: b, start: "top 92%", end: "top 65%", scrub: SCRUB },
      },
    );
  });
}

const registry: Record<string, (root: HTMLElement, ctx: Ctx) => void | (() => void)> = {
  top: hero,
  about,
  journey,
  skills,
  work,
  experience,
  mindset,
  ai,
  activity,
  next,
  contact,
  "case-study": caseStudy,
};

/** The opening reveal runs immediately; it is above the fold. */
export function buildHeroIntro() {
  const heroEl = document.querySelector<HTMLElement>("[data-choreo='top']");
  if (heroEl) heroIntro(heroEl);
}

/** Builds all section timelines. Returns a cleanup for non-GSAP side effects. */
export function buildChoreography(isDesktop: boolean): () => void {
  const cleanups: (() => void)[] = [];
  document.querySelectorAll<HTMLElement>("[data-choreo]").forEach((el) => {
    const fn = registry[el.dataset.choreo ?? ""];
    const c = fn?.(el, { isDesktop });
    if (typeof c === "function") cleanups.push(c);
  });
  ScrollTrigger.refresh();
  return () => cleanups.forEach((c) => c());
}
