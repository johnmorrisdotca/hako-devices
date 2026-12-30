// The family's view controls on the demo: turning, zoom, the bar, the flat drawing and old addresses.
import { expect, test } from "@playwright/test";
import { is3d, kindRow, tileOf, URL, watch } from "./demo-support.ts";

type Bar = HTMLElement & { pause(): void; set(next: object): void; state: { yaw: number; tilt: number; zoom: number } };

test("the family's view controls turn, tip, zoom and move the device, and another device keeps the view", async ({ page, browserName }, info) => {
  test.skip(!is3d(browserName) || info.project.name !== "chromium-desk");
  const problems = watch(page);
  await page.goto(URL);
  const hero = page.locator("hako-device#hero");
  const bar = page.locator('[data-testid="view-bar"]');
  await expect(hero).toHaveAttribute("data-view", "3d", { timeout: 90_000 });
  await bar.evaluate((node) => (node as Bar).pause());
  await expect(hero).toHaveAttribute("data-driven", "true");
  const canvas = (name: string) => hero.evaluate((node, n) => node.shadowRoot?.querySelector("canvas")?.dataset[n] ?? "", name);
  const azimuth = async () => Number(await canvas("azimuth"));
  const before = await azimuth();
  await bar.evaluate((node) => (node as Bar).set({ yaw: 60, tilt: 10, zoom: 2.5 }));
  // The view writes its angle when it draws a frame, which can be slow on a busy machine or with no graphics card: wait for the turn, not for a time.
  await expect.poll(async () => Math.abs((await azimuth()) - before), { timeout: 15_000 }).toBeGreaterThan(0.5);
  await expect.poll(() => canvas("zoom")).toBe("2.50");
  await bar.evaluate((node) => (node as Bar).set({ panX: 30, panY: -20 }));
  await expect.poll(() => canvas("pan")).not.toBe("0,0");
  // its own hands stand down and the controls' take over: an arrow key turns it by the controls' step, in the controls' state and in the address
  await hero.locator("canvas").focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => bar.evaluate((node) => (node as Bar).state.yaw)).toBeCloseTo(75, 0);
  await expect.poll(() => page.url()).toMatch(/yaw=75/);
  expect(page.url()).toMatch(/zoom=2\.5/);
  await bar.evaluate((node) => (node as Bar).set({ yaw: 60 }));
  // another device keeps the view
  await page.evaluate(() => {
    const node = document.getElementById("hero") as HTMLElement;
    (window as unknown as { __old?: Element | null }).__old = node.shadowRoot?.querySelector("canvas");
    node.setAttribute("key", "pi5");
  });
  await expect
    .poll(() =>
      hero.evaluate((node) => {
        const made = node.shadowRoot?.querySelector("canvas");
        return made !== (window as unknown as { __old?: Element | null }).__old && made?.dataset.ready === "true" && node.dataset.view === "3d";
      }),
    )
    .toBe(true);
  expect(await canvas("zoom")).toBe("2.50");
  expect(await bar.evaluate((node) => (node as Bar).state.yaw)).toBeCloseTo(60, 0);
  // Front puts the turn back; it is behind More
  await bar.locator('[data-b="more"]').click();
  await bar.locator('[data-b="front"]').click();
  await expect.poll(() => bar.evaluate((node) => (node as Bar).state.yaw)).toBeCloseTo(0, 0);
  expect(problems).toEqual([]);
});

// Test machines have no graphics card, so the full light would never be drawn on them: the second half of this says there is one.
test("the 3D view is lit in full on a graphics card, and more lightly without one", async ({ page, browserName }, info) => {
  test.skip(!is3d(browserName) || info.project.name !== "chromium-desk");
  const problems = watch(page);
  const hero = page.locator("hako-device#hero");
  const canvas = (name: string) => hero.evaluate((node, n) => node.shadowRoot?.querySelector("canvas")?.dataset[n] ?? "", name);
  await page.goto(URL);
  await expect(hero).toHaveAttribute("data-view", "3d", { timeout: 90_000 });
  expect(await canvas("light")).toBe("plain");
  await page.addInitScript(() => {
    const real = WebGL2RenderingContext.prototype.getParameter;
    WebGL2RenderingContext.prototype.getParameter = function (name: number) {
      // 0x9246 is where a browser keeps the graphics card's own name
      return name === 0x9246 ? "a graphics card" : real.call(this, name);
    };
  });
  await page.reload();
  await expect(hero).toHaveAttribute("data-view", "3d", { timeout: 90_000 });
  expect(await canvas("light")).toBe("full");
  await expect.poll(() => canvas("frames"), { timeout: 60_000 }).not.toBe("");
  expect(problems).toEqual([]);
});

test("the bar shows one true zoom number, and More holds tilt, Front and moving it", async ({ page }) => {
  const problems = watch(page);
  await page.goto(URL);
  const bar = page.locator('[data-testid="view-bar"]');
  const number = bar.locator('[data-b="level"]');
  const zoom = () => bar.evaluate((node) => (node as Bar).state.zoom);
  await expect(number).toHaveText("1×");
  // no preset that reads like a second number
  await expect(bar.locator('[data-b="two"]')).toHaveCount(0);
  await expect(bar.locator('[data-b="in"]')).toBeVisible();
  // the number follows the buttons, the page's own call and the address
  await bar.locator('[data-b="in"]').click();
  await expect.poll(zoom).toBeGreaterThan(1);
  await expect(number).toHaveText(`${Math.round((await zoom()) * 10) / 10}×`);
  await bar.evaluate((node) => (node as Bar).set({ zoom: 2.5 }));
  await expect(number).toHaveText("2.5×");
  await expect.poll(() => page.url()).toMatch(/zoom=2\.5/);
  await page.reload();
  await expect(number).toHaveText("2.5×");
  // pressing it goes back to the whole device
  await number.click();
  await expect(number).toHaveText("1×");
  // the rest is one press away, and the angle is there without it
  const angle = bar.locator("#yaw");
  const tilt = bar.locator("#tilt");
  const front = bar.locator('[data-b="front"]');
  await expect(angle).toBeVisible();
  await expect(tilt).toBeHidden();
  await expect(front).toBeHidden();
  await bar.locator('[data-b="more"]').click();
  await bar.locator('[data-b="axis-tilt"]').click();
  // the one slider now stands for tilt, which turns less than the angle does
  await expect(angle).toHaveAttribute("max", "30");
  await expect(front).toBeVisible();
  // the buttons that move it come once there is room to move it
  await bar.evaluate((node) => (node as Bar).set({ zoom: 2 }));
  await expect(bar.locator('[data-b="left"]')).toBeVisible();
  await bar.locator('[data-b="axis-angle"]').click();
  await bar.locator('[data-b="more"]').click();
  await expect(angle).toHaveAttribute("max", "180");
  await expect(tilt).toBeHidden();
  expect(problems).toEqual([]);
});

test("the flat drawing, with no WebGL, still zooms and moves", async ({ page }) => {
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
  const bar = page.locator('[data-testid="view-bar"]');
  await expect(hero).toHaveAttribute("data-why", "no-webgl");
  await expect(bar).toHaveAttribute("flat", "");
  await bar.evaluate((node) => (node as Bar).set({ zoom: 3 }));
  const drawing = () => hero.evaluate((node) => ({ zoom: node.shadowRoot?.querySelector<HTMLElement>(".drawing")?.dataset.zoom, transform: node.shadowRoot?.querySelector<HTMLElement>(".drawing")?.style.transform }));
  await expect.poll(drawing).toMatchObject({ zoom: "3.00", transform: expect.stringContaining("scale(3)") });
  expect(problems).toEqual([]);
});

test("a device opened by its old address still opens, and the view in the address is read beside it", async ({ page, browserName }, info) => {
  test.skip(!is3d(browserName) || info.project.name !== "chromium-desk");
  test.setTimeout(240_000);
  // the bar turns by itself unless motion is reduced, and a slow run would read it already turned from the address's angle
  await page.emulateMedia({ reducedMotion: "reduce" });
  const problems = watch(page);
  const hero = page.locator("hako-device#hero");
  for (const [address, attribute, value] of [
    ["#pi4", "key", "pi4"],
    ["#part:armor", "part", "armor"],
    ["?yaw=30&tilt=8&zoom=2#pi4", "key", "pi4"],
  ] as const) {
    await page.goto(`${URL}${address}`, { waitUntil: "domcontentloaded" });
    await expect(hero).toHaveAttribute(attribute, value, { timeout: 60_000 });
    await expect(page.locator('[data-testid="view-bar"]')).toBeVisible();
    await expect(hero).toHaveAttribute("data-driven", "true");
  }
  // the bar opened at what the address said, and another machine keeps it
  const bar = page.locator('[data-testid="view-bar"]');
  await expect.poll(() => bar.evaluate((node) => (node as Bar).state.yaw), { timeout: 30_000 }).toBeCloseTo(30, 0);
  expect(await bar.evaluate((node) => (node as Bar).state.zoom)).toBeCloseTo(2, 1);
  await page.locator("#device-tab-choose").click();
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, "start").click();
  await tileOf(page, "pi5").click();
  await expect(hero).toHaveAttribute("key", "pi5");
  expect(page.url()).toMatch(/\?.*yaw=30/);
  expect(problems).toEqual([]);
});
