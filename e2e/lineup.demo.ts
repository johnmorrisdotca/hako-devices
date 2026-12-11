// The demo's lineup to scale, the real-scale 3D view and the live screen.
import { expect, test } from "@playwright/test";
import { is3d, URL, watch } from "./demo-support.ts";

test("the lineup is to scale, on one baseline, its lines one width", async ({ page }) => {
  const problems = watch(page);
  await page.goto(`${URL}#lineup`);
  const measured = async () =>
    page.evaluate(async () => {
      const host = document.querySelector('[data-testid="lineup"]') as HTMLElement;
      const devices = [...(host.shadowRoot?.querySelectorAll("hako-device") ?? [])] as HTMLElement[];
      for (let i = 0; i < 100 && devices.some((d) => !d.dataset.widthPx); i++) await new Promise((r) => setTimeout(r, 50));
      return devices.map((d) => {
        const svg = d.shadowRoot?.querySelector("svg");
        const lines = [...(svg?.querySelectorAll("[vector-effect='non-scaling-stroke']") ?? [])];
        const widths = lines.map((line) => Number(line.getAttribute("stroke-width")));
        const frame = d.shadowRoot?.querySelector(".frame") as HTMLElement;
        const rect = frame.getBoundingClientRect();
        return { key: d.getAttribute("key"), w: Number(d.dataset.widthPx), mm: Number(d.dataset.mmPerUnit), bottom: rect.bottom, left: rect.left, right: rect.right, lines: lines.length, maxLine: Math.max(...widths), effect: lines[0] ? getComputedStyle(lines[0]).getPropertyValue("vector-effect") : "" };
      });
    });
  const one = await measured();
  const by = (key: string) => {
    const found = one.find((d) => d.key === key);
    if (!found) throw new Error(key);
    return found;
  };
  // a tiny board is smaller than a full one, smaller than a NAS
  expect(by("pi-zero-bare").w).toBeLessThan(by("pi5").w);
  expect(by("pi5").w).toBeLessThan(by("nas-2bay").w + 50);
  // nine asked for, nine there, each wholly inside the lineup: what does not fit wraps
  const keys = (await page.locator('[data-testid="lineup"]').getAttribute("keys"))?.split(",") ?? [];
  expect(keys.length).toBe(9);
  expect(one.map((d) => d.key)).toEqual(keys);
  const box = await page.locator('[data-testid="lineup"]').boundingBox();
  if (!box) throw new Error("no lineup");
  for (const d of one) {
    expect(d.right, String(d.key)).toBeLessThanOrEqual(box.x + box.width + 1);
    expect(d.left, String(d.key)).toBeGreaterThanOrEqual(box.x - 1);
    expect(d.bottom, String(d.key)).toBeLessThanOrEqual(box.y + box.height + 1);
  }
  // one shared baseline in each row
  const rows = new Map<number, number[]>();
  for (const d of one) {
    const row = [...rows.keys()].find((at) => Math.abs(at - d.bottom) < 120) ?? d.bottom;
    rows.set(row, [...(rows.get(row) ?? []), d.bottom]);
  }
  for (const bottoms of rows.values()) for (const bottom of bottoms) expect(Math.abs(bottom - bottoms[0])).toBeLessThan(1);
  // the ruler's numbers do not run into each other
  const labels = await page.evaluate(() =>
    [...((document.querySelector('[data-testid="lineup"]') as HTMLElement).shadowRoot?.querySelectorAll(".ruler text") ?? [])].map((text) => {
      const r = text.getBoundingClientRect();
      return [r.left, r.right];
    }),
  );
  expect(labels.length).toBeGreaterThan(1);
  for (let i = 1; i < labels.length; i++) expect(labels[i][0]).toBeGreaterThanOrEqual(labels[i - 1][1]);
  // the lines are the style's width on the smallest and the largest
  expect(by("pi-zero-bare").lines).toBeGreaterThan(5);
  expect(by("nas-2bay").lines).toBeGreaterThan(5);
  for (const key of ["pi-zero-bare", "nas-2bay"]) {
    expect(by(key).maxLine).toBeGreaterThanOrEqual(1.6);
    expect(by(key).maxLine).toBeLessThanOrEqual(2.4);
  }
  // and as drawn: a tiny board's outline and a big box's are the same number of pixels on screen
  const drawn = await page.evaluate(() => {
    const host = document.querySelector('[data-testid="lineup"]') as HTMLElement;
    const out: Record<string, { ctm: number; width: number }> = {};
    for (const device of host.shadowRoot?.querySelectorAll("hako-device") ?? []) {
      const line = device.shadowRoot?.querySelector("[vector-effect='non-scaling-stroke'][stroke-width='1.6']") as SVGGraphicsElement | null;
      const key = device.getAttribute("key") ?? "";
      if (line) out[key] = { ctm: line.getScreenCTM()?.a ?? 0, width: Number(line.getAttribute("stroke-width")) };
    }
    return out;
  });
  expect(drawn["pi-zero-bare"].width).toBe(drawn["nas-2bay"].width);
  // the two are drawn at very different scales, so a scaling line would differ by that much
  expect(Math.abs(drawn["nas-2bay"].ctm / drawn["pi-zero-bare"].ctm)).toBeGreaterThan(2);
  expect(by("nas-2bay").effect).toBe("non-scaling-stroke");
  // twice the unit, twice the size
  await page.locator('[data-testid="lineup-unit"]').selectOption("2");
  await page.waitForTimeout(500);
  const two = await measured();
  expect(two.find((d) => d.key === "pi5")?.w).toBeCloseTo(by("pi5").w * 2, 0);
  await expect(page.locator('[data-testid="lineup"]')).toBeVisible();
  expect(problems).toEqual([]);
});

test("a real-scale 3D view takes the mesh's millimetres", async ({ page, browserName }, info) => {
  test.skip(!is3d(browserName) || info.project.name !== "chromium-desk");
  await page.goto(URL);
  await page.evaluate(() => {
    const d = document.createElement("hako-device");
    d.id = "real3d";
    d.setAttribute("key", "pi5");
    d.setAttribute("scale", "real");
    d.setAttribute("unit", "2px/mm");
    document.body.prepend(d);
  });
  const d = page.locator("#real3d");
  await expect(d).toHaveAttribute("data-view", "3d", { timeout: 30_000 });
  const sizes = await page.evaluate(() => {
    const host = document.getElementById("real3d") as HTMLElement;
    const canvas = host.shadowRoot?.querySelector("canvas") as HTMLCanvasElement;
    return { canvas: canvas.getBoundingClientRect().width, mm: Number(host.dataset.mmPerUnit) };
  });
  // the canvas is the whole picture, 320 units, at 2 pixels a millimetre
  expect(sizes.canvas).toBeCloseTo(320 * sizes.mm * 2, 0);
});

test("a live screen takes words and a canvas", async ({ page, browserName }, info) => {
  test.skip(!is3d(browserName) || info.project.name !== "chromium-desk");
  const problems = watch(page);
  await page.goto(`${URL}#screen`);
  const device = page.locator('[data-testid="screen-device"]');
  await device.scrollIntoViewIfNeeded();
  await expect(device).toHaveAttribute("data-view", "3d", { timeout: 30_000 });
  await page.waitForTimeout(400);
  const words = await device.screenshot();
  await page.locator('[data-testid="screen-title-input"]').fill("Something else entirely");
  await page.waitForTimeout(400);
  const changed = await device.screenshot();
  expect(Buffer.compare(words, changed)).not.toBe(0);
  await page.locator('[data-testid="screen-canvas"]').click();
  await page.waitForTimeout(400);
  const painted = await device.screenshot();
  expect(Buffer.compare(changed, painted)).not.toBe(0);
  expect(problems).toEqual([]);
});
