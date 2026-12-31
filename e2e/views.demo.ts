// The demo's options, the walk that takes every device to its 3D view, and the drawing that stays with no WebGL.
import { expect, test } from "@playwright/test";
import { DEVICES } from "../src/catalogue.ts";
import { COVERED } from "../src/index.ts";
import { is3d, URL, watch } from "./demo-support.ts";

test("the options change the device and the code to copy", async ({ page }) => {
  const problems = watch(page);
  await page.goto(`${URL}device/pi5/`);
  const hero = page.locator("hako-device#hero");
  const code = page.locator('#embed-panel [part="code"]');
  await page.locator('[data-testid="option-look-drawing"]').click();
  await expect(hero).toHaveAttribute("mode", "drawing");
  await expect(code).toContainText('mode="drawing"');
  await page.locator('[data-testid="option-ground-off"]').click();
  await expect(hero).toHaveAttribute("no-ground", "");
  await expect(code).toContainText("no-ground");
  await page.locator('[data-testid="style-thick"]').click();
  await expect(hero).toHaveAttribute("drawing-style", "thick");
  await expect(code).toContainText('drawing-style="thick"');
  // a covered machine's drawing is its mesh's
  await page.goto(`${URL}device/${COVERED[0].key}/`);
  await page.locator("#device-tab-code").click();
  await page.locator('#embed-panel button[data-kind="svg"]').click();
  await expect(code).toContainText("<svg");
  await expect(code).not.toContainText("Coming soon");
  expect(problems).toEqual([]);
});

// The walk is split into parts so that no one test grows with the catalogue: each part takes every SHARDS-th device and has the whole timeout to itself.
const SHARDS = 12;
for (let part = 0; part < SHARDS; part++) {
  test(`every device reaches its 3D view, part ${part + 1} of ${SHARDS}`, async ({ page, browserName }, info) => {
    test.skip(!is3d(browserName) || info.project.name !== "chromium-desk", "one browser is enough for this long walk");
    test.setTimeout(process.env.CI ? 900_000 : 600_000);
    const problems = watch(page);
    await page.goto(URL);
    const hero = page.locator("hako-device#hero");
    await hero.scrollIntoViewIfNeeded();
    for (const { key } of DEVICES.filter((_, index) => index % SHARDS === part)) {
      await page.evaluate((k) => document.getElementById("hero")?.setAttribute("key", k), key);
      await expect(hero, key).toHaveAttribute("data-view", "3d", { timeout: 30_000 });
      const frames = await page.evaluate(async () => {
        const node = document.getElementById("hero") as HTMLElement;
        const canvas = node.shadowRoot?.querySelector("canvas");
        for (let i = 0; i < 60 && !canvas?.dataset.frames; i++) await new Promise((r) => setTimeout(r, 50));
        return Number(canvas?.dataset.frames ?? 0);
      });
      expect(frames, key).toBeGreaterThan(0);
    }
    expect(problems).toEqual([]);
  });
}

test("the drawing stays when there is no WebGL", async ({ page }) => {
  const problems = watch(page);
  await page.addInitScript(() => {
    const real = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, kind: string, ...rest: unknown[]) {
      if (/webgl/.test(kind)) return null;
      return (real as (...a: unknown[]) => unknown).call(this, kind, ...rest);
    } as typeof real;
  });
  await page.goto(URL);
  const hero = page.locator("hako-device#hero");
  await expect(hero).toHaveAttribute("data-view", "fallback");
  await expect(hero).toHaveAttribute("data-why", "no-webgl");
  expect(await page.evaluate(() => document.getElementById("hero")?.shadowRoot?.querySelector("canvas") ?? null)).toBeNull();
  // A drawing whose keys move is inline; any other is a picture.
  await expect.poll(() => hero.locator("[part=drawing]").evaluate((node) => (node instanceof HTMLImageElement ? node.naturalWidth : node.querySelectorAll("svg path").length))).toBeGreaterThan(0);
  expect(problems).toEqual([]);
});

test("Save-Data keeps the drawing too", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "connection", { value: { saveData: true } }));
  await page.goto(URL);
  await expect(page.locator("hako-device#hero")).toHaveAttribute("data-why", "reduced-data");
});
