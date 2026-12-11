// The demo's own tests: a real browser, real taps. `pnpm test:demo` builds the site and runs them.
// The server is scripts/dev.ts on port 8026, at the site's real address /hako-devices/: this package's block of ports is 8025 to 8049, and tests use 8026 and up.
import { SOFTWARE_GL_ARGS } from "@johnmorrisdotca/kazoku-ui/testing";
import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.TEST_PORT ?? 8026);
const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
const gl = { launchOptions: { args: [...SOFTWARE_GL_ARGS] } };

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.demo.ts",
  fullyParallel: true,
  forbidOnly: true,
  // A hosted runner has two cores and draws 3D in software: one test at a time, with room for it.
  workers: process.env.CI ? 1 : 3,
  timeout: process.env.CI ? 240_000 : 90_000,
  reporter: "list",
  use: { baseURL: `http://127.0.0.1:${port}`, reducedMotion: "reduce", locale: "en-US" },
  webServer: { command: "node scripts/dev.ts", env: { PORT: String(port) }, url: `http://127.0.0.1:${port}/hako-devices/`, reuseExistingServer: false },
  projects: [
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 }, ...gl } },
    { name: "chromium-phone", use: { ...devices["Desktop Chrome"], ...phone, ...gl } },
    // WebKit on a desktop viewport with touch: `isMobile` is Chromium's to honour.
    { name: "webkit-phone", use: { ...devices["Desktop Safari"], viewport: phone.viewport, hasTouch: true } },
  ],
});
