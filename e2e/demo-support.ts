// What the demo tests share: the address of the site, a watcher for console and policy errors, and the finders the gallery and the builder tests use.
import { expect, type Page } from "@playwright/test";

export const URL = "/hako-devices/";

/** Fails the test on any console error, page error, failed request or content security policy report. */
export function watch(page: Page): string[] {
  const problems: string[] = [];
  page.on("console", (message) => {
    // WebKit's own <select> styles itself, and the policy reports that against the page: its plain message is dropped here, and the report below names the element
    if (message.type() === "error" && !message.text().startsWith("Refused to apply a stylesheet")) problems.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => problems.push(`page: ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  void page.addInitScript(() => {
    document.addEventListener(
      "securitypolicyviolation",
      (event) => {
        if ((event.target as Element | null)?.nodeName !== "SELECT") console.error(`policy: ${event.violatedDirective} ${event.blockedURI} ${(event.target as Element | null)?.nodeName}`);
      },
      true,
    );
  });
  return problems;
}

export const is3d = (browserName: string) => browserName === "chromium";

export const kindRow = (page: Page, id: string) => page.locator(`[data-testid="gallery-card"][data-group="${id}"]`);

export const tileOf = (page: Page, key: string) => page.locator(`[data-testid="tile"][data-key="${key}"]`);

export const count = (page: Page) => page.locator('[data-testid="gallery-count"]');

/** A phone widens its layout to fit what overflows, so the page's own width says nothing: this measures against the screen. */
export const sideways = (page: Page) => page.evaluate(() => ({ layout: innerWidth - visualViewport!.width, page: document.documentElement.scrollWidth - visualViewport!.width }));

/** The filter panel: its button, Clear, the chips, a group's row, one choice in it, and the button of a group in the last row. A facet's group is `f-` and its name. */
export const opener = (page: Page) => page.locator("#filters .f-open");
export const clear = (page: Page) => page.locator("#filters .f-clear");
export const chips = (page: Page) => page.locator("#filters .f-chip");
export const group = (page: Page, id: string) => page.locator(`#filters .f-row[data-group="${id}"]`);
export const option = (page: Page, id: string, value: string) => group(page, id).locator(`.f-option[data-value="${value}"]`);
export const fold = (page: Page, id: string) => page.locator(`#filters .f-fold[data-fold="${id}"]`);
export const year = (page: Page, end: "from" | "to") => group(page, "year").locator(`input[data-end="${end}"]`);

/** Opens the panel and the group if they are closed, finds the choice by its name and shows it. */
export async function reveal(page: Page, id: string, value: string, name = value) {
  if ((await opener(page).getAttribute("aria-expanded")) !== "true") await opener(page).click();
  if ((await fold(page, id).count()) && (await fold(page, id).getAttribute("aria-expanded")) !== "true") await fold(page, id).click();
  const find = group(page, id).locator(".f-find");
  if (await find.count()) await find.fill(name);
  await expect(option(page, id, value)).toBeVisible();
  return option(page, id, value);
}
export const pick = async (page: Page, id: string, value: string, name = value) => (await reveal(page, id, value, name)).click();
