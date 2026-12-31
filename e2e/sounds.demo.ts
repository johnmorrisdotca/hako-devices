import { expect, test } from "@playwright/test";
import { opener, option } from "./demo-support.ts";

test("the list can show only the devices that make a sound, and says so in the address", async ({ page }) => {
  await page.goto("/hako-devices/");
  const count = page.getByTestId("gallery-count");
  const all = await count.textContent();
  await opener(page).click();
  await option(page, "sounding", "on").click();
  await expect(option(page, "sounding", "on")).toHaveAttribute("aria-pressed", "true");
  await expect(count).not.toHaveText(all ?? "");
  await expect(page).toHaveURL(/sounding=on/);
});

test("the large view keeps the whole device on the screen and Escape closes it", async ({ page }) => {
  await page.goto("/hako-devices/device/nokia-3310/?large=on");
  const button = page.getByTestId("device-large");
  await expect(button).toHaveAttribute("aria-pressed", "true");
  const box = await page.getByTestId("hero-device").boundingBox();
  const width = page.viewportSize()?.width ?? 0;
  expect(box?.x ?? -1).toBeGreaterThanOrEqual(0);
  expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(width);
  await page.keyboard.press("Escape");
  await expect(button).toHaveAttribute("aria-pressed", "false");
});
