import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { URL } from "./demo-support.ts";

const embed = `${URL}embed.html?key=mac-studio&mode=drawing`;
const views = ["gallery", "builder", "lineup", "screen"] as const;
const pages = [
  ...views.map((name) => ({ name, address: `${URL}#${name}`, ready: `body[data-view="${name}"]` })),
  ...["museum", "box"].flatMap((skin) => views.map((name) => ({ name: `${name} in the ${skin} skin`, address: `${URL}?skin=${skin}#${name}`, ready: `body[data-view="${name}"]` }))),
  { name: "embed", address: embed, ready: 'html[data-ready="true"]' },
  { name: "docs", address: `${URL}docs/index.html`, ready: "h1" },
];

for (const { name, address, ready } of pages) {
  test(`${name} passes the accessibility scan`, async ({ page }, info) => {
    await page.goto(address);
    await expect(page.locator(ready).first()).toBeVisible();
    // A button still fading to its colour has the contrast of neither.
    await page.evaluate(() => Promise.allSettled(document.getAnimations().filter((one) => one instanceof CSSTransition).map((one) => one.finished)));
    const { violations } = await new AxeBuilder({ page }).analyze();
    if (violations.length) await info.attach("axe violations", { body: JSON.stringify(violations, null, 2), contentType: "application/json" });
    expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
  });
}

test.describe("demo snapshots", () => {
  test.use({ colorScheme: "dark" });
  test.beforeEach(async ({ page }, info) => {
    test.skip(info.project.name !== "chromium-desk" || process.platform !== "linux", "the baselines use desktop Chromium on Linux");
    // Check the still drawings with the same path the element takes on a data-saving connection.
    await page.addInitScript(() => Object.defineProperty(navigator, "connection", { value: { saveData: true } }));
  });

  for (const view of ["gallery", "builder", "lineup"] as const) {
    test(`${view} matches its screenshot`, async ({ page }) => {
      await page.goto(`${URL}#${view}`);
      const section = page.locator(`#${view}`);
      await expect(page.locator("body")).toHaveAttribute("data-view", view);
      await expect(section.locator("hako-device [part=drawing]")).toHaveCount(view === "lineup" ? 9 : 1);
      await page.evaluate(async () => {
        await document.fonts.ready;
        scrollTo({ top: 0, behavior: "instant" });
        await Promise.all(Array.from(document.images).filter((image) => image.checkVisibility() && image.getBoundingClientRect().top < innerHeight).map((image) => {
          image.loading = "eager";
          return image.decode();
        }));
      });
      // The QR code holds the address of the page, so its squares change with the port of the test server.
      await expect(page).toHaveScreenshot(`${view}.png`, { animations: "disabled", mask: [page.locator("#device-code svg")] });
    });
  }

  test("the embed matches its screenshot", async ({ page }) => {
    await page.goto(embed);
    const drawing = page.getByTestId("device").locator("img.drawing");
    await expect(drawing).toBeVisible();
    await drawing.evaluate((image: HTMLImageElement) => image.decode());
    await expect(page).toHaveScreenshot("embed.png", { animations: "disabled" });
  });
});
