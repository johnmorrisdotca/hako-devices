// What the demo tests share: the address of the site, a watcher for console and policy errors, and the finders the gallery and the builder tests use.
import type { Page } from "@playwright/test";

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
