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
  await expect(from).toBeHidden();
  await tab.click();
  await page.getByTestId("filter-all").click();
  await expect(from).toBeVisible();
  await expect(to).toBeVisible();
  // a year half typed narrows nothing, the whole year does, and the box keeps the focus while the list changes
  await to.click();
  await page.keyboard.type("198");
  await expect(count(page)).toContainText("items");
  await expect(tab).toHaveText("Filters (1)");
  await page.keyboard.type("5");
  const upTo = catalogue().filter((entry) => inYears(entry.key, { to: 1985 }));
  expect(upTo.length).toBeGreaterThan(10);
  await expect(count(page)).toContainText(`${upTo.length} of`);
  await expect(models).toHaveAttribute("data-total", String(upTo.length));
  await expect(tab).toHaveText("Filters (2)");
  await expect(to).toBeFocused();
  await expect(to).toHaveValue("1985");
  await from.fill("1984");
  const span = upTo.filter((entry) => inYears(entry.key, { from: 1984 }));
  await expect(count(page)).toContainText(`${span.length} of`);
  await expect(tab).toHaveText("Filters (2)");
  // it works with the facets, and they count only what it left
  const apple = page.locator('[data-testid="facet-chip"][data-facet="maker"][data-value="Apple"]');
  const brandSearch = page.locator("#filter-row-maker input");
  if (await brandSearch.isVisible()) await brandSearch.fill("Apple");
  const both = span.filter((entry) => matchesPicks(entry.key, { maker: ["Apple"] }));
  expect(both.length).toBeGreaterThan(0);
  await expect(apple).toContainText(String(both.length));
  await apple.click();
  await expect(count(page)).toContainText(`${both.length} of`);
  await expect(tab).toHaveText("Filters (3)");
  // the address keeps it
  await expect(page).toHaveURL(/year-from=1984/);
  await expect(page).toHaveURL(/year-to=1985/);
  await expect(page).toHaveURL(/f-maker=Apple/);
  await page.reload();
  await expect(from).toHaveValue("1984");
  await expect(to).toHaveValue("1985");
  await expect(count(page)).toContainText(`${both.length} of`);
  await expect(tab).toHaveText("Filters (3)");
  if (await brandSearch.isVisible()) await brandSearch.fill("Apple");
  await apple.click();
  // the kinds go on being narrowed, and the boxes come back as they were
  await page.locator('[data-testid="gallery-kinds"]').click();
  await expect(from).toBeHidden();
  await expect(count(page)).toContainText(`${span.length} of`);
  await expect(tab).toHaveText("Filters (2)");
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
  await page.goto(`${URL}device/ipad-2/?pane=filters&q=ipad-2&year-from=2014&year-to=2014`);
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
  await page.getByTestId("gallery-filters").click();
  await page.getByTestId("filter-all").click();
  const chip = (facet: string, value: string) => page.locator(`[data-testid="facet-chip"][data-facet="${facet}"][data-value="${value}"]`);
  await chip("maker", "Apple").click();
  const cpuButton = page.locator('[aria-controls="filter-row-cpuMaker"]');
  await cpuButton.click();
  const cpu = page.locator('[data-testid="gallery-facet"][data-facet="cpuMaker"]');
  if (await cpu.locator("input").isVisible()) await cpu.locator("input").fill("Motorola");
  await chip("cpuMaker", "Motorola").click();
  await expect(cpuButton).toHaveText("CPU maker: Motorola");
  await cpuButton.click();
  await expect(cpu).toBeHidden();
  const picks = { maker: ["Apple"], cpuMaker: ["Motorola"] };
  const expected = catalogue().filter((entry) => matchesPicks(entry.key, picks));
  expect(expected.length).toBeGreaterThan(10);
  await expect(count(page)).toContainText(`${expected.length} of`);
  await expect(page.locator('[data-testid="gallery-models"]')).toHaveAttribute("data-total", String(expected.length));
  await expect(chip("maker", "Apple")).toHaveAttribute("aria-pressed", "true");
  const maker = page.locator('[data-testid="gallery-facet"][data-facet="maker"]');
  if (await maker.locator("input").isVisible()) await maker.locator("input").fill("Raspberry Pi");
  await expect(chip("maker", "Raspberry Pi")).toHaveCount(0);
  await page.locator('[data-testid="facet-clear"]').click();
  await expect(page.locator("#active-filters")).toBeHidden();
  await expect(maker.locator("input")).toHaveValue("");
  await expect(count(page)).toContainText("built");
  // the filters stay open after a clear
  await page.locator('[data-testid="gallery-facet"][data-facet="type"] input').fill("Single-board computer");
  await chip("type", "Single-board computer").click();
  const boards = catalogue().filter((entry) => entry.status === "built" && matchesPicks(entry.key, { type: ["Single-board computer"] }));
  await expect(page.getByTestId("gallery-models")).toHaveAttribute("data-total", String(boards.length));
  // the rest of a long list comes as it is scrolled
  await page.getByTestId("tile").last().scrollIntoViewIfNeeded();
  await expect.poll(() => page.getByTestId("tile").count()).toBeGreaterThan(80);
  expect(problems).toEqual([]);
});

test("the filters offer operating system, wireless, weight, colour and discontinued year", async ({ page }) => {
  const problems = watch(page);
  await page.goto(URL);
  await page.getByTestId("gallery-filters").click();
  await page.getByTestId("filter-all").click();
  const picks: Picks = { os: ["Mac OS X"], wireless: ["Wi-Fi"], weight: ["3 to 10 kg"], colour: ["Black"], discontinued: ["2014"] };
  for (const [facet, values] of Object.entries(picks)) {
    await page.locator(`[aria-controls="filter-row-${facet}"]`).click();
    await expect(page.locator(`[data-testid="gallery-facet"][data-facet="${facet}"]`)).toHaveCount(1);
    const find = page.locator(`[data-testid="gallery-facet"][data-facet="${facet}"] input`);
    if (await find.isVisible()) await find.fill(values[0] ?? "");
    for (const value of values) await expect(page.locator(`[data-testid="facet-chip"][data-facet="${facet}"][data-value="${value}"]`)).toHaveCount(1);
  }
  for (const facet of ["os", "wireless"] as const) {
    await page.locator(`[aria-controls="filter-row-${facet}"]`).click();
    const value = picks[facet]?.[0] ?? "";
    await page.locator(`[data-testid="facet-chip"][data-facet="${facet}"][data-value="${value}"]`).click();
  }
  const expected = catalogue().filter((entry) => matchesPicks(entry.key, { os: picks.os, wireless: picks.wireless }));
  expect(expected.length).toBeGreaterThan(5);
  await expect(count(page)).toContainText(`${expected.length} of`);
  expect(problems).toEqual([]);
});

test("the two panels take turns and a kind combines with a removable search", async ({ page }) => {
  await page.goto(URL);
  const kinds = page.getByTestId("gallery-kinds");
  const filters = page.getByTestId("gallery-filters");
  await expect(kinds).toHaveAttribute("aria-expanded", "false");
  await expect(filters).toHaveAttribute("aria-expanded", "false");
  await filters.click();
  await kinds.click();
  await expect(page.locator("#filter-panel")).toBeHidden();
  await page.locator('[data-testid="gallery-card"][data-group="tablets"]').click();
  await expect(kinds).toBeFocused();
  await expect(kinds).toHaveAttribute("aria-expanded", "false");
  await page.getByTestId("gallery-search").fill("ipad");
  await expect(filters).toHaveText("Filters (2)");
  await expect(page.getByTestId("gallery-models")).toHaveAttribute("data-kind", "tablets");
  await page.getByRole("button", { name: "Remove ipad", exact: true }).click();
  await expect(filters).toHaveText("Filters (1)");
  await expect(page.getByTestId("gallery-search")).toHaveValue("");
  await page.getByTestId("facet-clear").click();
  await expect(page.locator("#active-filters")).toBeHidden();
  await expect(page.getByTestId("gallery-search")).toBeFocused();
});

test("year presets fill both limits and the sort order survives reload", async ({ page }) => {
  await page.goto(`${URL}?pane=filters`);
  await page.locator("#year-row button").filter({ hasText: "2010 to 2019" }).click();
  await expect(page.getByTestId("year-from")).toHaveValue("2010");
  await expect(page.getByTestId("year-to")).toHaveValue("2019");
  const sort = page.locator("#sort");
  await sort.getByText("Name", { exact: true }).click();
  await sort.getByText("↑ Ascending").click();
  await expect(page).toHaveURL(/sort=-name/);
  await page.reload();
  await expect(sort.getByRole("button", { name: "Name" })).toHaveAttribute("aria-pressed", "true");
  await expect(sort.getByRole("button", { name: "↓ Descending" })).toHaveAttribute("aria-pressed", "true");
});
