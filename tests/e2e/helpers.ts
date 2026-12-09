import type { Page } from "@playwright/test";

/** Collects console errors and page errors, ignoring GPU driver noise from SwiftShader. */
export function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" && !/GL Driver|WebGL|GPU stall/.test(m.text())) errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

export async function setPrefs(
  page: Page,
  prefs: { theme?: "dark" | "light"; motion?: "full" | "reduced"; skipIntro?: boolean },
) {
  await page.addInitScript((p) => {
    if (p.theme) localStorage.setItem("pichet:theme", p.theme);
    if (p.motion) localStorage.setItem("pichet:motion", p.motion);
    if (p.skipIntro !== false) sessionStorage.setItem("pichet:intro", "1");
  }, prefs);
}
