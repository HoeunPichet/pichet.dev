import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { setPrefs, trackErrors } from "./helpers";

const chapterIds = [
  "top",
  "about",
  "journey",
  "skills",
  "work",
  "experience",
  "mindset",
  "ai",
  "activity",
  "next",
  "contact",
];

test.describe("home", () => {
  test("renders every chapter with real content and no console errors", async ({ page }) => {
    const errors = trackErrors(page);
    await setPrefs(page, {});
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Hoeun\s*Pichet/i);
    for (const id of chapterIds) await expect(page.locator(`#${id}`)).toHaveCount(1);
    await expect(page.locator("#work")).toContainText("Assory POS");
    await expect(page.locator("#experience")).toContainText("Filtered WAF");
    await expect(page.locator("#experience")).toContainText(/Illustrative diagram/);
    await page.waitForTimeout(1500);
    expect(errors).toEqual([]);
  });

  test("has no placeholder links", async ({ page }) => {
    await setPrefs(page, {});
    await page.goto("/");
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
    for (const h of hrefs) {
      expect(h).not.toBe("#");
      expect(h).not.toMatch(/localhost|example\.com|javascript:/);
    }
    const external = page.locator('a[target="_blank"]');
    const n = await external.count();
    expect(n).toBeGreaterThan(5);
    for (let i = 0; i < n; i++) await expect(external.nth(i)).toHaveAttribute("rel", /noopener/);
  });

  test("navigation anchors reach their chapters and history works", async ({ page, isMobile }) => {
    await setPrefs(page, {});
    await page.goto("/");
    if (isMobile) {
      await page.getByTestId("menu-button").click();
      await page.locator("#mobile-menu").getByRole("link", { name: /Work/ }).click();
    } else {
      await page
        .getByRole("navigation", { name: "Primary" })
        .getByRole("link", { name: "Work" })
        .click();
    }
    await expect(page).toHaveURL(/#work$/);
    await expect
      .poll(
        async () =>
          page.locator("#work").evaluate((el) => Math.abs(el.getBoundingClientRect().top)),
        { timeout: 8000 },
      )
      .toBeLessThan(140);
    await page.goBack();
    await expect(page).not.toHaveURL(/#work$/);
  });

  test("deep link to a chapter lands on it", async ({ page }) => {
    await setPrefs(page, {});
    await page.goto("/#experience");
    await page.waitForTimeout(1500);
    const top = await page.locator("#experience").evaluate((el) => el.getBoundingClientRect().top);
    expect(Math.abs(top)).toBeLessThan(140);
  });

  test("theme toggle switches and persists", async ({ page }) => {
    await setPrefs(page, {});
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByTestId("theme-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });

  test("background world is decorative and never catches input", async ({ page }) => {
    await setPrefs(page, {});
    await page.goto("/");
    const world = page.getByTestId("world");
    await expect(world).toHaveAttribute("aria-hidden", "true");
    await expect(world).toHaveCSS("pointer-events", "none");
    await expect(world.locator(".world-item").first()).toBeAttached();
  });

  test("style toggle switches between 3D and 2D and persists", async ({ page }) => {
    await setPrefs(page, {});
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-style", "3d");
    const toggle = page.getByTestId("style-toggle");
    await expect(toggle).toHaveAccessibleName("3D style: switch to 2D cartoon style");
    await toggle.click();
    await expect(html).toHaveAttribute("data-style", "2d");
    await page.reload();
    await expect(html).toHaveAttribute("data-style", "2d");
    await expect(page.getByTestId("style-toggle")).toHaveAccessibleName(
      "2D style: switch to 3D cartoon style",
    );
  });

  test("motion toggle switches to reduced mode and keeps content visible", async ({ page }) => {
    await setPrefs(page, { motion: "full" });
    await page.goto("/");
    await page.getByTestId("motion-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
    await page.locator("#work").scrollIntoViewIfNeeded();
    for (const name of [
      "Assory POS",
      "Article Management API",
      "Spring Cloud Resilience Lab",
      "Quiz Clash",
    ]) {
      await expect(page.getByRole("heading", { name, level: 3 }))
        .toBeInViewport({ ratio: 0.01 })
        .catch(async () => {
          await page.getByRole("heading", { name, level: 3 }).scrollIntoViewIfNeeded();
          await expect(page.getByRole("heading", { name, level: 3 })).toBeVisible();
        });
    }
  });

  test("scrolling down and back up restores the opening state", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop choreography");
    await setPrefs(page, { motion: "full" });
    await page.goto("/");
    await page.waitForTimeout(1200);
    const line = page.locator("[data-hero-line='1']");
    for (let i = 0; i < 12; i++) await page.mouse.wheel(0, 900);
    await page.waitForTimeout(800);
    for (let i = 0; i < 24; i++) await page.mouse.wheel(0, -1200);
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 8000 }).toBe(0);
    await expect
      .poll(async () => Number(await line.evaluate((el) => getComputedStyle(el).opacity)), {
        timeout: 5000,
      })
      .toBeGreaterThan(0.95);
  });

  test("skills classroom lists every lesson as readable text", async ({ page }) => {
    await setPrefs(page, { motion: "reduced" });
    await page.goto("/#skills");
    const lessons = page.locator("#skills article");
    await expect(lessons).toHaveCount(6);
    await expect(
      page.locator("#skills").getByRole("heading", { level: 3, name: "Backend" }),
    ).toBeVisible();
    await expect(lessons.nth(1)).toContainText("Spring Boot");
    await expect(page.getByRole("tab")).toHaveCount(0);
  });

  test("skills classroom writes lessons on scroll and reverses", async ({ page }) => {
    await setPrefs(page, {});
    await page.goto("/");
    const room = page.locator("[data-classroom]");
    const second = page.locator("#skills article").nth(1);
    const opacity = () => second.evaluate((el) => Number(getComputedStyle(el).opacity));
    // Scroll to the middle of lesson 2.
    await room.evaluate((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const span = (el as HTMLElement).offsetHeight - window.innerHeight;
      window.scrollTo(0, top - window.innerHeight * 0.3 + span * (1.5 / 6));
    });
    await expect.poll(opacity, { timeout: 8000 }).toBeGreaterThan(0.95);
    // And back before the classroom: lesson 2 is hidden again.
    await room.evaluate((el) =>
      window.scrollTo(
        0,
        el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 1.5,
      ),
    );
    await expect.poll(opacity, { timeout: 8000 }).toBeLessThan(0.05);
  });

  test("works without WebGL", async ({ page }) => {
    const errors = trackErrors(page);
    await setPrefs(page, {});
    await page.goto("/?webgl=0");
    await page.waitForTimeout(1500);
    await expect(page.getByTestId("stage")).toHaveAttribute("data-webgl", "off");
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator("#contact")).toContainText("hoeunpichet");
    expect(errors).toEqual([]);
  });

  test("opening sequence is skippable and never blocks", async ({ page }) => {
    await setPrefs(page, { motion: "full", skipIntro: false });
    await page.goto("/");
    await expect(page.getByTestId("opening")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("opening")).toHaveCount(0);
  });

  test("mobile layout has no horizontal overflow", async ({ page }) => {
    await setPrefs(page, {});
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("passes automated accessibility checks (reduced motion, both themes)", async ({ page }) => {
    for (const theme of ["dark", "light"] as const) {
      await setPrefs(page, { motion: "reduced", theme });
      await page.goto("/");
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const serious = results.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical",
      );
      expect(
        serious,
        JSON.stringify(
          serious.map((v) => [v.id, v.nodes.slice(0, 3).map((n) => n.target)]),
          null,
          1,
        ),
      ).toEqual([]);
    }
  });
});

test.describe("case studies and errors", () => {
  for (const slug of [
    "assory-pos",
    "article-management-api",
    "spring-cloud-resilience",
    "quiz-clash",
  ]) {
    test(`project page ${slug} renders`, async ({ page }) => {
      const errors = trackErrors(page);
      await setPrefs(page, {});
      await page.goto(`/projects/${slug}/`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Engineering decisions" })).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp(`/projects/${slug}/$`),
      );
      expect(errors).toEqual([]);
    });
  }

  test("case study a11y", async ({ page }) => {
    await setPrefs(page, { motion: "reduced" });
    await page.goto("/projects/assory-pos/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      results.violations.filter((v) => v.impact === "serious" || v.impact === "critical"),
    ).toEqual([]);
  });

  test("unknown routes show the custom 404", async ({ page }) => {
    const res = await page.goto("/does-not-exist/");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Cut." })).toBeVisible();
  });

  test("SEO files exist with production URLs", async ({ request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Sitemap: https://");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/projects/assory-pos/");
    expect(sitemap).not.toContain("localhost");
  });
});
