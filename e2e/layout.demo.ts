import { expect, test } from "@playwright/test";
import { sideways, URL } from "./demo-support.ts";

for (const width of [1600, 1280, 1024, 768, 390]) {
  test(`the header and all six pages share a column at ${width}px`, async ({ page }, info) => {
    test.skip(info.project.name !== "chromium-desk");
    await page.setViewportSize({ width, height: 900 });
    await page.goto(URL);
    await page.evaluate(async () => { await document.fonts.ready; });
    const bounds = (selector: string) => page.locator(selector).evaluate((node) => {
      const { left, right, width, top, bottom, height } = node.getBoundingClientRect();
      return { left, right, width, top, bottom, height };
    });
    const header = await bounds("main header");
    if (width === 1600) {
      expect(header.width).toBe(1504);
      expect(header.left).toBe(48);
      expect((await bounds("main")).width).toBe(1600);
    }
    const site = await bounds(".fam-site");
    expect(site.left).toBe(header.left);
    expect(site.right).toBe(header.right);
    for (const name of ["browse", "builder", "lineup", "screen", "more", "use"]) {
      await page.locator(`#tab-${name}`).click();
      await expect(page.locator(`#${name}`)).toBeVisible();
      for (const selector of [".fam-site > .fam-tabs", `#${name}`]) {
        const panel = await bounds(selector);
        expect(panel.left, name).toBe(header.left);
        expect(panel.right, name).toBe(header.right);
      }
      expect(await sideways(page), name).toEqual({ layout: 0, page: 0 });
    }
    await page.locator("#tab-browse").click();
    const drawing = await bounds(".hero");
    const side = await bounds(".side");
    if (width === 1280) {
      expect(drawing.width).toBeCloseTo(header.width * .43, 1);
      expect(side.width).toBeCloseTo(header.width * .57 - width * .021, 1);
      expect(drawing.bottom).toBeLessThanOrEqual(900);
      expect(side.bottom).toBeLessThanOrEqual(900);
    }
    if (width >= 1024) expect(drawing.right).toBeLessThan(side.left);
    else expect(drawing.bottom).toBeLessThan(side.top);
    const bar = page.getByTestId("view-bar");
    await expect(bar.locator('[data-b="more"]')).toBeVisible();
    // the family's view controls take three rows: the turn, its axis and the zoom; at a phone's width each is a finger high
    expect((await bounds("#view-bar")).height).toBeLessThanOrEqual(width === 390 ? 160 : 140);
    const cards = page.getByTestId("tile");
    await expect(cards.nth(3)).toBeVisible();
    const tops = await cards.evaluateAll((nodes) => nodes.slice(0, 4).map((card) => card.getBoundingClientRect().top));
    const columns = width === 390 ? 2 : 3;
    expect(tops.slice(0, columns)).toEqual(Array(columns).fill(tops[0]));
    expect(tops[columns]).toBeGreaterThan(tops[0]);
    if (width === 390) {
      for (const tab of ["choose", "look", "facts", "code"]) {
        await page.locator(`#device-tab-${tab}`).click();
        const heights = await page.locator("#gallery :is(button, input, a):visible").evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().height));
        expect(Math.min(...heights), tab).toBeGreaterThanOrEqual(44);
        expect(await sideways(page), tab).toEqual({ layout: 0, page: 0 });
      }
    }
  });
}

test("the device tabs move focus and show one panel without changing the address", async ({ page }) => {
  await page.goto(`${URL}device/pi4/`);
  const tabs = page.locator("#device-tabs");
  const selected = (name: string) => page.locator(`#device-tab-${name}`);
  await expect(selected("look")).toHaveAttribute("aria-selected", "true");
  await expect(page.getByTestId("device-options")).toBeVisible();
  await selected("look").focus();
  for (const [key, name] of [["ArrowRight", "facts"], ["End", "code"], ["ArrowRight", "choose"], ["ArrowLeft", "code"], ["Home", "choose"]]) {
    await page.keyboard.press(key);
    await expect(selected(name)).toBeFocused();
    await expect(selected(name)).toHaveAttribute("aria-selected", "true");
    await expect(tabs.locator('[tabindex="0"]')).toHaveCount(1);
    // only the device's own panels: the code tab holds an embed panel with tabs and a panel of its own
    await expect(page.locator(".side > [role=tabpanel]:visible")).toHaveCount(1);
    await expect(page.locator(`#device-page-${name}`)).toBeVisible();
    await expect(page).toHaveURL(/\/device\/pi4\/(?:\?|$)/);
  }
  await expect(page.getByTestId("gallery-search")).toBeVisible();
  await page.goto(`${URL}part/armor/`);
  await expect(page.getByTestId("device-facts")).toBeVisible();
  await expect(page.getByTestId("hero-device")).toHaveAttribute("part", "armor");
});

test("a saved parts list opens with the drawing and still feeds the builder", async ({ page }) => {
  await page.goto(`${URL}?parts=pi4`);
  await expect(page.getByTestId("hero-device")).toBeVisible();
  await expect(page.getByTestId("device-options")).toBeVisible();
  await page.locator("#tab-builder").click();
  await expect(page.getByTestId("builder-code")).toContainText('"board":"pi4"');
  await page.reload();
  await expect(page.getByTestId("builder-code")).toContainText('"board":"pi4"');
});

test("searching a long filter row keeps the gallery search separate", async ({ page }) => {
  await page.goto(URL);
  await page.getByTestId("gallery-filters").click();
  const maker = page.locator('[data-testid="gallery-facet"][data-facet="maker"]');
  const search = maker.locator(".step-search");
  const all = maker.getByRole("button", { name: /^All \d+$/ });
  await expect(maker.getByTestId("facet-chip")).toHaveCount(page.viewportSize()?.width === 390 ? 3 : 8);
  await all.click();
  expect(await maker.getByTestId("facet-chip").count()).toBeGreaterThan(12);
  await search.fill("Apple");
  const chips = maker.locator('[data-testid="facet-chip"]:visible');
  await expect(chips.filter({ hasText: "Apple" }).first()).toBeVisible();
  await expect(chips.filter({ hasNotText: /Apple/i })).toHaveCount(0);
  await expect(page.getByTestId("gallery-search")).toHaveValue("");
  await search.fill("");
  await expect(chips.nth(1)).toBeVisible();
});

test("the bar wraps on a phone and both year limits stay together", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(URL);
  for (const id of ["gallery-kinds", "gallery-filters"]) {
    await page.getByTestId(id).click();
    const sizes = await page.locator("#filter-bar button:visible").evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect().height));
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(44);
    expect(await sideways(page)).toEqual({ layout: 0, page: 0 });
  }
  const top = (id: string) => page.getByTestId(id).evaluate((node) => node.getBoundingClientRect().top);
  expect(await top("year-from")).toBe(await top("year-to"));
  await page.locator('[data-facet="maker"] > div').getByRole("button", { name: /^All \d+$/ }).click();
  const overflow = await page.locator(".filter-row").evaluateAll((rows) => rows.some((row) => row.scrollWidth > row.clientWidth));
  expect(overflow).toBe(false);
});
