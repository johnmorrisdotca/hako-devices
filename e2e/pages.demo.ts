// The demo's device page, the docs, planned and covered keys, the copy panel, the embed page and the React wrapper.
import { expect, test } from "@playwright/test";
import { COVERED, PLANNED } from "../src/index.ts";
import { kindRow, sideways, tileOf, URL, watch } from "./demo-support.ts";

test("a permanent page survives a choice, Back and reload", async ({ page }) => {
  const problems = watch(page);
  const path = `${URL}device/pi4/`;
  await page.goto(path);
  const hero = page.getByTestId("hero-device");
  const code = page.locator("#device-code");
  const permanent = new globalThis.URL(path, page.url()).href;
  await expect(hero).toHaveAttribute("key", "pi4");
  await expect(page.getByTestId("device-name")).toHaveText("Raspberry Pi 4");
  await expect(code).toHaveAttribute("href", permanent);
  await expect(code.locator("svg path")).toHaveCount(1);
  const original = await hero.elementHandle();
  await page.locator("#device-tab-choose").click();
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, "start").click();
  await tileOf(page, "pi5").click();
  await expect(page).toHaveURL(/\/device\/pi5\/\?.*kind=start/);
  await expect(hero).toHaveAttribute("key", "pi5");
  expect(await original.evaluate((node) => node.isConnected)).toBe(true);
  await expect(code).toHaveAttribute("href", new globalThis.URL(`${URL}device/pi5/`, permanent).href);
  await page.goBack();
  await expect(page).toHaveURL(/\/device\/pi4\/\?.*kind=start/);
  await expect(hero).toHaveAttribute("key", "pi4");
  await page.reload();
  await expect(hero).toHaveAttribute("key", "pi4");
  await expect(code).toHaveAttribute("href", permanent);
  expect(problems).toEqual([]);
});

test("a tile opens one device large beside its facts; a part too", async ({ page }) => {
  const problems = watch(page);
  await page.goto(URL);
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, "sbc").click();
  await page.getByTestId("gallery-search").fill("Raspberry Pi 4");
  await tileOf(page, "pi4").click();
  await page.getByTestId("gallery-search").fill("");
  const hero = page.locator("hako-device#hero");
  await expect(hero).toHaveAttribute("key", "pi4");
  await page.locator("#device-tab-facts").click();
  await expect(page.getByTestId("device-facts")).toBeVisible();
  await expect(page.locator('[data-testid="device-facts"]')).toContainText("85 by 56 by 17 mm");
  await page.locator("#device-tab-choose").click();
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, "parts").click();
  await page.locator('[data-testid="part-tile"][data-key="armor"]').click();
  await expect(hero).toHaveAttribute("part", "armor");
  await expect(hero).not.toHaveAttribute("key", /./);
  await page.locator("#device-tab-code").click();
  await expect(page.locator('#embed-panel [part="code"]')).toContainText('part="armor"');
  await expect(page).toHaveURL(/\/part\/armor\/(?:\?|$)/);
  expect(problems).toEqual([]);
});

test("no sideways scroll at a phone's width", async ({ page }, info) => {
  test.skip(info.project.name === "chromium-desk");
  await page.goto(URL);
  await page.getByTestId("gallery-kinds").tap();
  await expect(page.locator('[data-testid="gallery-card"]').first()).toBeVisible();
  expect(await sideways(page)).toEqual({ layout: 0, page: 0 });
});

test("the docs open at their relative address", async ({ page }) => {
  const problems = watch(page);
  await page.goto(`${URL}docs/index.html`);
  await expect(page.locator("h1").first()).toBeVisible();
  expect(problems).toEqual([]);
});

test("a planned key shows the one placeholder, a covered key its mesh; style= names a style", async ({ page }) => {
  await page.goto(`${URL}element-check.html`);
  const planned = page.locator("#planned");
  await expect(planned).toHaveAttribute("data-view", "planned");
  await expect(planned).toHaveAttribute("data-why", "unknown-key");
  await expect(planned.locator("svg")).toContainText("Coming soon");
  await page.evaluate(([plannedKey, coveredKey]) => {
    const add = (id: string, key: string) => {
      const d = document.createElement("hako-device");
      d.id = id;
      d.setAttribute("key", key);
      d.setAttribute("mode", "drawing");
      document.body.append(d);
    };
    add("on-the-list", plannedKey);
    add("covered", coveredKey);
  }, [PLANNED[0].key, COVERED[0].key]);
  await expect(page.locator("#on-the-list")).toHaveAttribute("data-why", "planned");
  await expect(page.locator("#on-the-list")).toHaveAttribute("data-name", PLANNED[0].name);
  await expect(page.locator("#covered img")).toHaveAttribute("src", new RegExp(`/${COVERED[0].mesh}\\.svg$`));
  await expect(page.locator("#by-style img")).toHaveAttribute("src", /pi4\.thick\.svg$/);
});

test("the copy panel matches the device on screen, and the embed page draws its address", async ({ page, context, browserName }) => {
  if (browserName === "chromium") await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const problems = watch(page);
  await page.goto(URL);
  const code = page.locator('#embed-panel [part="code"]');
  await expect(code).toContainText("hako-device");
  await expect(code).toContainText('key="game-boy-dmg-01"');
  await page.locator('[data-testid="tile"]').nth(2).click();
  await expect(code).toContainText('key="nintendo-64-controller"');
  await page.locator("#device-tab-code").click();
  await page.locator('#embed-panel button[data-kind="iframe"]').click();
  await expect(code).toContainText("embed.html");
  await expect(code).toContainText("nintendo-64-controller");
  await page.locator('#embed-panel [part="copy"]').click();
  await expect(page.locator("#embed-panel .status")).toHaveText("Copied");
  await page.goto(`${URL}embed.html?key=mac-studio&drawing-style=thick&spin=off`);
  await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
  await expect(page.locator('[data-testid="device"]')).toHaveAttribute("key", "mac-studio");
  await expect(page.locator('[data-testid="device"]')).toHaveAttribute("drawing-style", "thick");
  expect(problems).toEqual([]);
});

test("the React wrapper draws the element", async ({ page }) => {
  const problems = watch(page);
  await page.goto(`${URL}react-check.html`);
  const device = page.locator("hako-device#react-device");
  await expect(device).toHaveAttribute("device", "pi4");
  await expect(device.locator("img")).toHaveAttribute("src", /pi4\.svg$/);
  expect(problems).toEqual([]);
});
