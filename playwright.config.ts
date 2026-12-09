import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;

/**
 * E2E against the real static export (`pnpm build` first).
 * WebGL runs through SwiftShader in CI/headless, so visual checks of the
 * canvas are coarse; content checks never depend on WebGL.
 */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  retries: 0,
  reporter: [["list"]],
  timeout: 45_000,
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "off",
    launchOptions: {
      args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
    },
  },
  webServer: {
    command: `node scripts/serve-static.mjs out ${PORT}`,
    port: PORT,
    reuseExistingServer: true,
  },
  projects: [
    {
      name: "desktop-chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] } },
    // Firefox and WebKit need their browsers installed (`pnpm exec playwright install firefox webkit`).
    ...(process.env.PW_ALL_BROWSERS
      ? [
          {
            name: "desktop-firefox",
            use: {
              ...devices["Desktop Firefox"],
              viewport: { width: 1440, height: 900 },
              launchOptions: {},
            },
          },
          {
            name: "desktop-webkit",
            use: {
              ...devices["Desktop Safari"],
              viewport: { width: 1440, height: 900 },
              launchOptions: {},
            },
          },
        ]
      : []),
  ],
});
