// The demo's filters: years, brand, CPU maker, decade and the tags.
import { expect, test } from "@playwright/test";
import { catalogue } from "../src/index.ts";
import { inYears, matchesPicks, type Picks } from "../src/tags.ts";
import { count, tileOf, URL, watch } from "./demo-support.ts";

test("a from and to year sit in the filters, narrow like a facet, stay in the address and clear", async ({ page }) => {
  const problems = watch(page);
  await page.goto(URL);
  const tab = page.locator('[data-testid="gallery-filters"]');
  const from = page.locator('[data-testid="year-from"]');
  const to = page.locator('[data-testid="year-to"]');
  const models = page.locator('[data-testid="gallery-models"]');
  await expect(from).toHaveCount(0);
  await page.locator('[data-testid="filter-all"]').click();
  await tab.click();
  await expect(from).toBeVisible();
  await expect(to).toBeVisible();
  // a year half typed narrows nothing, the whole year does, and the box keeps the focus while the list changes
  await to.click();
  await page.keyboard.type("198");
  await expect(count(page)).toContainText("built");
  await expect(tab).toHaveText("Filters");
  await page.keyboard.type("5");
  const upTo = catalogue().filter((entry) => inYears(entry.key, { to: 1985 }));
  expect(upTo.length).toBeGreaterThan(10);
  await expect(count(page)).toContainText(`${upTo.length} of`);
  await expect(models).toHaveAttribute("data-total", String(upTo.length));
  await expect(tab).toHaveText("Filters: 1 on");
  await expect(to).toBeFocused();
  await expect(to).toHaveValue("1985");
  await from.fill("1984");
  const span = upTo.filter((entry) => inYears(entry.key, { from: 1984 }));
  await expect(count(page)).toContainText(`${span.length} of`);
  await expect(tab).toHaveText("Filters: 2 on");
  // it works with the facets, and they count only what it left
  const apple = page.locator('[data-testid="facet-chip"][data-facet="maker"][data-value="Apple"]');
  const both = span.filter((entry) => matchesPicks(entry.key, { maker: ["Apple"] }));
  expect(both.length).toBeGreaterThan(0);
  await expect(apple).toContainText(String(both.length));
  await apple.click();
  await expect(count(page)).toContainText(`${both.length} of`);
  await expect(tab).toHaveText("Filters: 3 on");
  // the address keeps it
  await expect(page).toHaveURL(/year-from=1984/);
  await expect(page).toHaveURL(/year-to=1985/);
  await expect(page).toHaveURL(/f-maker=Apple/);
  await page.reload();
  await expect(from).toHaveValue("1984");
  await expect(to).toHaveValue("1985");
  await expect(count(page)).toContainText(`${both.length} of`);
  await expect(tab).toHaveText("Filters: 3 on");
  await apple.click();
  // the kinds go on being narrowed, and the boxes come back as they were
  await page.locator('[data-testid="gallery-kinds"]').click();
  await expect(from).toHaveCount(0);
  await expect(count(page)).toContainText(`${span.length} of`);
  await expect(tab).toHaveText("Filters: 2 on");
  await tab.click();
  await expect(from).toHaveValue("1984");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  // an address that holds no year is no limit
  await page.goto(`${URL}?pane=filters&year-from=soon&year-to=19`);
  await expect(from).toHaveValue("");
  await expect(tab).toHaveText("Filters");
  await expect(count(page)).toContainText("built");
  // emptying a box and Clear filters both take a limit off
  await to.fill("1985");
  await to.fill("");
  await expect(tab).toHaveText("Filters");
  await to.fill("1985");
  await page.locator('[data-testid="facet-clear"]').click();
  await expect(to).toHaveValue("");
  await expect(count(page)).toContainText("built");
  await expect(page).not.toHaveURL(/year-to/);
  expect(problems).toEqual([]);
});

test("choosing a year with empty boxes keeps the kind and family", async ({ page }) => {
  await page.goto(`${URL}?pane=filters&kind=tablets&family=iPad`);
  const ipad = tileOf(page, "ipad-2");
  await expect(ipad).toBeVisible();
  await page.locator('[data-testid="year-field"]').selectOption("lastUpdate");
  await expect(page).toHaveURL(/kind=tablets/);
  await expect(page).toHaveURL(/family=iPad/);
  await expect(ipad).toBeVisible();
});

test("the same year boxes can look for an end to sales or the last update", async ({ page }) => {
  const problems = watch(page);
  await page.goto(`${URL}?pane=filters&q=ipad-2&year-from=2014&year-to=2014#ipad-2`);
  const field = page.locator('[data-testid="year-field"]');
  const from = page.locator('[data-testid="year-from"]');
  const to = page.locator('[data-testid="year-to"]');
  const ipad = tileOf(page, "ipad-2");
  await expect(field).toHaveValue("released");
  await expect(ipad).toHaveCount(0);
  await field.selectOption("discontinued");
  await expect(ipad).toBeVisible();
  await expect(page.locator('[data-fact="Sales ended"]')).toHaveText("2014-03-18");
  await expect(page.locator('[data-fact="Last update"]')).toHaveText("2019-07-22");
  await field.selectOption("lastUpdate");
  await expect(ipad).toHaveCount(0);
  await to.fill("2019");
  await expect(ipad).toBeVisible();
  await expect(page).toHaveURL(/year-field=lastUpdate/);
  await page.reload();
  await expect(field).toHaveValue("lastUpdate");
  await expect(from).toHaveValue("2014");
  await expect(to).toHaveValue("2019");
  await expect(ipad).toBeVisible();
  await page.locator('[data-testid="facet-clear"]').click();
  await expect(field).toHaveValue("released");
  await expect(from).toHaveValue("");
  await expect(to).toHaveValue("");
  await expect(page).not.toHaveURL(/year-field/);
  expect(problems).toEqual([]);
});

test("filters by brand, CPU maker and decade narrow the whole catalogue, and clear", async ({ page }) => {
  const problems = watch(page);
  await page.goto(URL);
  await page.locator('[data-testid="filter-all"]').click();
  await page.locator('[data-testid="gallery-filters"]').click();
  const open = (facet: string) => page.locator(`[data-testid="gallery-facet"][data-facet="${facet}"]`).click();
  const chip = (facet: string, value: string) => page.locator(`[data-testid="facet-chip"][data-facet="${facet}"][data-value="${value}"]`);
  await open("maker");
  await chip("maker", "Apple").click();
  await open("cpuMaker");
  await chip("cpuMaker", "Motorola").click();
  const picks = { maker: ["Apple"], cpuMaker: ["Motorola"] };
  const expected = catalogue().filter((entry) => matchesPicks(entry.key, picks));
  expect(expected.length).toBeGreaterThan(10);
  await expect(count(page)).toContainText(`${expected.length} of`);
  await expect(page.locator('[data-testid="gallery-models"]')).toHaveAttribute("data-total", String(expected.length));
  await open("maker");
  await expect(chip("maker", "Apple")).toHaveAttribute("aria-pressed", "true");
  // another brand stays on offer only when it would show something
  await expect(chip("maker", "Raspberry Pi")).toHaveCount(0);
  await page.locator('[data-testid="facet-clear"]').click();
  await expect(page.locator('[data-testid="facet-clear"]')).toHaveCount(0);
  await expect(count(page)).toContainText("built");
  // the filters stay open after a clear
  await open("type");
  await chip("type", "Single-board computer").click();
  await expect(page.locator('[data-testid="tile"][data-key="rpi-zero"]')).toContainText("Raspberry Pi Zero");
  expect(problems).toEqual([]);
});

test("the filters offer operating system, wireless, weight, colour and discontinued year", async ({ page }) => {
  const problems = watch(page);
  await page.goto(URL);
  await page.locator('[data-testid="filter-all"]').click();
  await page.locator('[data-testid="gallery-filters"]').click();
  const picks: Picks = { os: ["Mac OS X"], wireless: ["Wi-Fi"], weight: ["3 to 10 kg"], colour: ["Black"], discontinued: ["2014"] };
  for (const [facet, values] of Object.entries(picks)) {
    await expect(page.locator(`[data-testid="gallery-facet"][data-facet="${facet}"]`)).toHaveCount(1);
    await page.locator(`[data-testid="gallery-facet"][data-facet="${facet}"]`).click();
    for (const value of values) await expect(page.locator(`[data-testid="facet-chip"][data-facet="${facet}"][data-value="${value}"]`)).toHaveCount(1);
  }
  for (const facet of ["os", "wireless"] as const) {
    const value = picks[facet]?.[0] ?? "";
    await page.locator(`[data-testid="gallery-facet"][data-facet="${facet}"]`).click();
    await page.locator(`[data-testid="facet-chip"][data-facet="${facet}"][data-value="${value}"]`).click();
  }
  const expected = catalogue().filter((entry) => matchesPicks(entry.key, { os: picks.os, wireless: picks.wireless }));
  expect(expected.length).toBeGreaterThan(5);
  await expect(count(page)).toContainText(`${expected.length} of`);
  expect(problems).toEqual([]);
});
