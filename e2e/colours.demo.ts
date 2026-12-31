// The demo's colours: switching a drawn colour, the address and the side panel.
import { expect, test } from "@playwright/test";
import { tileOf, URL, watch } from "./demo-support.ts";

test("a machine's colours: a drawn colour switches, one with none says so and tints the body or does nothing", async ({ page }) => {
  const problems = watch(page);
  await page.goto(`${URL}device/macbook-pro-14/`);
  const hero = page.getByTestId("hero-device");
  const row = page.getByTestId("device-colours").getByTestId("colour-row");
  const chip = (name: string) => row.locator(`[data-colour="${name}"]`);
  await expect(chip("Space Black")).toHaveAttribute("aria-pressed", "true");
  await expect(chip("Space Gray")).toContainText("no drawing");
  await expect(chip("Silver")).not.toContainText("no drawing");

  await chip("Silver").click();
  await expect(hero).toHaveAttribute("key", "macbook-pro-14-silver");
  await expect(hero).not.toHaveAttribute("body-colour");
  await expect(row.getByTestId("colour-note")).toContainText("has a drawing of its own");
  await expect(row.getByRole("link", { name: "Where this comes from" })).toHaveAttribute("href", /support\.apple\.com/);
  // the code to copy is for what is on the screen
  await expect(page.locator('#embed-panel [part="code"]')).toContainText('key="macbook-pro-14-silver"');

  await chip("Space Gray").click();
  await expect(hero).toHaveAttribute("key", "macbook-pro-14");
  await expect(hero).toHaveAttribute("body-colour", /^#[0-9a-f]{6}$/);
  await expect(row.getByTestId("colour-note")).toContainText("no drawing of its own");
  await expect(row.getByTestId("colour-note")).toContainText("not the maker's paint");

  // another machine starts plain, and one nobody has checked says so
  await page.goto(`${URL}device/pi5/`);
  await expect(hero).not.toHaveAttribute("body-colour");
  await expect(page.getByTestId("device-colours").getByTestId("colour-note")).toContainText("nobody has checked");
  // a part has no row at all
  await page.goto(`${URL}part/armor/`);
  await expect(hero).toHaveAttribute("part", "armor");
  await expect(page.getByTestId("device-colours")).toBeHidden();
  expect(problems).toEqual([]);
});

test("the address keeps a chosen colour: reload and Back do what you expect", async ({ page }) => {
  const problems = watch(page);
  await page.goto(`${URL}device/macbook-pro-14/`);
  const hero = page.getByTestId("hero-device");
  const chip = (name: string) => page.getByTestId("device-colours").locator(`[data-colour="${name}"]`);
  const pressed = (name: string) => expect(chip(name)).toHaveAttribute("aria-pressed", "true");
  await pressed("Space Black");
  await chip("Silver").click();
  await expect(page).toHaveURL(/\/device\/macbook-pro-14\/\?.*colour=Silver/);
  await page.reload();
  await expect(hero).toHaveAttribute("key", "macbook-pro-14-silver");
  await pressed("Silver");
  await expect(page.getByTestId("colour-note")).toContainText("has a drawing of its own");
  await expect(page.locator('#embed-panel [part="code"]')).toContainText('key="macbook-pro-14-silver"');
  // a colour with no drawing keeps its tint
  await chip("Space Gray").click();
  await expect(hero).toHaveAttribute("key", "macbook-pro-14");
  await expect(hero).toHaveAttribute("body-colour", /^#[0-9a-f]{6}$/);
  await page.reload();
  await expect(hero).toHaveAttribute("body-colour", /^#[0-9a-f]{6}$/);
  await pressed("Space Gray");
  // each colour is a step for Back and Forward
  await page.goBack();
  await expect(hero).toHaveAttribute("key", "macbook-pro-14-silver");
  await expect(hero).not.toHaveAttribute("body-colour");
  await pressed("Silver");
  await page.goBack();
  await expect(hero).toHaveAttribute("key", "macbook-pro-14");
  await pressed("Space Black");
  await expect(chip("Silver")).toHaveAttribute("aria-pressed", "false");
  await page.goForward();
  await expect(hero).toHaveAttribute("key", "macbook-pro-14-silver");
  await pressed("Silver");
  // another machine starts plain, and Back brings the colour back with its machine
  await page.locator("#device-tab-choose").click();
  await tileOf(page, "macbook-pro-14").waitFor();
  await tileOf(page, "macbook-air-13").click();
  await expect(hero).toHaveAttribute("key", "macbook-air-13");
  await expect(page).not.toHaveURL(/colour=/);
  await page.goBack();
  await expect(hero).toHaveAttribute("key", "macbook-pro-14-silver");
  await pressed("Silver");
  // a colour this machine does not have is no colour, and a machine with its plain colour stays plain
  await page.goto(`${URL}device/macbook-pro-14/?colour=Nothing`);
  await expect(hero).toHaveAttribute("key", "macbook-pro-14");
  await pressed("Space Black");
  expect(problems).toEqual([]);
});

test("a colour with no value says only its name, and a covered machine switches to its finish's mesh", async ({ page }) => {
  const problems = watch(page);
  await page.goto(`${URL}device/macbook-air-m2-2022/`);
  const box = page.getByTestId("device-colours");
  await expect(box.locator('[data-colour="Midnight"]')).toHaveAttribute("aria-pressed", "true");
  await box.locator('[data-colour="Starlight"]').click();
  await expect(box.getByTestId("colour-note")).toContainText("only its name");
  await expect(page.getByTestId("hero-device")).not.toHaveAttribute("body-colour");
  await box.locator('[data-colour="Silver"]').click();
  await expect(page.getByTestId("hero-device")).toHaveAttribute("key", "macbook-air-13-silver");
  expect(problems).toEqual([]);
});

test("the colours stay in the side panel, one row of them, with no scroll of the page", async ({ page }, info) => {
  test.skip(info.project.name !== "chromium-desk");
  await page.goto(`${URL}device/macbook-pro-14/`);
  await expect(page.getByTestId("colour-row")).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeLessThanOrEqual(0);
});
