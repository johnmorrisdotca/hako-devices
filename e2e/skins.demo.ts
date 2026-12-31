// The three skins: chosen in the Menu, kept in the address and on the device, and there before the page is drawn.
import { expect, test } from "@playwright/test";
import { URL } from "./demo-support.ts";

test("a skin is chosen in the Menu, kept in the address and remembered", async ({ page }) => {
  await page.goto(URL);
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-skin", "catalogue");
  await page.locator("header").getByRole("button", { name: "Menu" }).click();
  await expect(page.locator("header kazoku-theme-switch")).toHaveCount(0);
  const ground = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const grounds = [await ground()];
  for (const [name, id] of [["Museum", "museum"], ["Box", "box"]]) {
    const button = page.locator("#skin-picker").getByRole("button", { name });
    await button.click();
    await expect(root).toHaveAttribute("data-skin", id);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page).toHaveURL(new RegExp(`[?&]skin=${id}`));
    grounds.push(await ground());
  }
  expect(new Set(grounds).size).toBe(3);
  await page.goto(URL);
  await expect(root).toHaveAttribute("data-skin", "box");
  await page.locator("header").getByRole("button", { name: "Menu" }).click();
  await page.locator("#skin-picker").getByRole("button", { name: "Catalogue" }).click();
  await expect(page).not.toHaveURL(/skin=/);
});

test("the skin of the address is set before the page's own scripts run, and an unknown one is the default", async ({ page }) => {
  await page.route("**/js/demo.js", (route) => route.abort());
  await page.goto(`${URL}?skin=museum`);
  await expect(page.locator("html")).toHaveAttribute("data-skin", "museum");
  await page.goto(`${URL}?skin=nothing`);
  await expect(page.locator("html")).toHaveAttribute("data-skin", "catalogue");
});

test("long names are shown in full and nothing scrolls sideways in any skin", async ({ page }) => {
  for (const skin of ["catalogue", "museum", "box"]) {
    await page.goto(`${URL}device/pi4-pitft/?skin=${skin}`);
    const name = page.getByTestId("device-name");
    await expect(name).toContainText("2.8-inch");
    // Less than half a line is hidden, so no line is cut off.
    expect(await name.evaluate((node) => node.scrollHeight - node.clientHeight), skin).toBeLessThan(10);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), skin).toBeLessThanOrEqual(0);
  }
});
