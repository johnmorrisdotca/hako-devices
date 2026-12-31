// The demo's gallery in a real browser: it loads clean, the kinds and families, the address, the keyboard and a phone's width.
import { expect, type Page, test } from "@playwright/test";
import { allItems, drawingKey, FEATURED, itemById } from "../demo/gallery-model.ts";
import { catalogueCounts, PLANNED } from "../src/index.ts";
import { count, kindRow, sideways, tileOf, URL, watch } from "./demo-support.ts";

/** A small PC, and the family it sits in. */
const PC = allItems().filter((item) => item.kind === "mini-pcs" && item.status === "built" && item.family !== null)[3] as { key: string; family: string };

async function pickFamily(page: Page, family: string) {
  const filters = page.getByTestId("gallery-filters");
  if (!(await page.locator("#filter-panel").isVisible())) await filters.click();
  const find = page.locator("#gallery-steps input");
  if (await find.isVisible()) await find.fill(family);
  await page.locator(`[data-testid="gallery-family"][data-family="${family}"]`).click();
}

test("the page loads clean, every address under the site's own path", async ({ page }) => {
  const problems = watch(page);
  const addresses: string[] = [];
  page.on("request", (request) => addresses.push(request.url()));
  await page.goto(URL);
  await expect(page.getByTestId("tile").first()).toBeVisible();
  await page.waitForTimeout(800);
  expect(problems).toEqual([]);
  expect(addresses.length).toBeGreaterThan(5);
  for (const address of addresses) expect(new globalThis.URL(address).pathname.startsWith("/hako-devices/")).toBe(true);
});


test("the gallery opens on a few machines and a button to choose a kind", async ({ page }) => {
  const problems = watch(page);
  await page.goto(URL);
  const counts = catalogueCounts();
  expect(counts.total).toBeGreaterThan(1000);
  await expect(count(page)).toHaveText(`${counts.built} of ${counts.total} built`);
  await expect(page.locator('[data-testid="tile"]')).toHaveCount(FEATURED.length);
  for (const family of ["sbc", "mini-pcs", "desktops", "laptops", "tablets", "phones", "wearables", "audio", "tv", "consoles", "nas", "peripherals", "parts"]) await expect(kindRow(page, family)).toBeAttached();
  expect(await kindRow(page, "sbc").locator("img").count()).toBeGreaterThan(1);
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, "sbc").click();
  // every Raspberry Pi is a single-board computer: the list has no kind of its own for them, nor for a maker
  await expect(kindRow(page, "raspberry-pi")).toHaveCount(0);
  await expect(kindRow(page, "apple")).toHaveCount(0);
  await pickFamily(page, "Zero");
  await expect(tileOf(page, "rpi-zero-v13")).toContainText("Raspberry Pi Zero v1.3");
  await pickFamily(page, "Model A and B");
  await expect(tileOf(page, "rpi-2-model-b-v12")).toContainText("Raspberry Pi 2 Model B v1.2");
  await expect(tileOf(page, "nas-rack")).toHaveCount(0);
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, "parts").click();
  await expect(page.locator('[data-testid="part-tile"]').first()).toBeVisible();
  // every machine still to come is in a kind, and the kinds' counts add up to them
  await page.getByTestId("facet-clear").click();
  await page.getByTestId("gallery-filters").click();
  await page.getByTestId("filter-planned").click();
  const planned = await page.locator('[data-testid="gallery-card"]:not([data-group="start"])').evaluateAll((nodes) => nodes.filter((node) => !(node as HTMLElement).hidden).map((node) => Number((node as HTMLElement).dataset.count)));
  expect(planned.reduce((sum, one) => sum + one, 0)).toBe(counts.planned);
  const first = PLANNED.find((entry) => entry.shelf === "consoles" && entry.family === "DS") ?? PLANNED[0];
  const item = itemById(first.key);
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, item?.kind ?? "").click();
  if (item?.family) await pickFamily(page, item.family);
  await expect(tileOf(page, first.key)).toContainText(first.name);
  await expect(tileOf(page, first.key)).toContainText("Coming soon");
  // one picture for every machine still to come
  const sources = await page.evaluate(() => new Set([...document.querySelectorAll<HTMLImageElement>('[data-status="planned"] img')].map((image) => image.getAttribute("src"))).size);
  expect(sources).toBe(1);
  // and a machine with no shape yet still opens, as that one picture under its own name
  await tileOf(page, first.key).click();
  await expect(page.locator("hako-device#hero")).toHaveAttribute("data-view", "planned");
  await expect(page.locator('[data-testid="device-name"]')).toHaveText(first.name);
  await expect(page.locator('[data-testid="device-status"]')).toHaveText("Coming soon");
  await page.getByTestId("facet-clear").click();
  // the search looks through everything, under its other names too
  await page.locator('[data-testid="gallery-search"]').fill("rack nas");
  await expect(tileOf(page, "nas-rack")).toBeVisible();
  await page.locator('[data-testid="gallery-search"]').fill("trash-can");
  await expect(tileOf(page, "mac-pro-late-2013")).toBeVisible();
  await page.locator('[data-testid="gallery-search"]').fill("nothing has this name");
  await expect(page.locator('[data-testid="tile"]')).toHaveCount(0);
  await expect(count(page)).toHaveText("Nothing matches.");
  await page.getByTestId("facet-clear").click();
  await expect(page.getByTestId("tile")).toHaveCount(FEATURED.length);
  expect(problems).toEqual([]);
});

test("every machine and part can be reached: a kind, a family, a machine", async ({ page }, info) => {
  test.skip(info.project.name !== "chromium-desk", "one browser is enough for this long walk");
  test.setTimeout(240_000);
  const problems = watch(page);
  await page.goto(`${URL}?show=all`);
  // walked in the page itself, because there are hundreds of families: real clicks on the real buttons, and a real scroll for the machines drawn only when scrolled to
  const reached = await page.evaluate(async () => {
    const all = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];
    const seen: { key: string; part: boolean; kind: string; family: string }[] = [];
    const collect = async (kind: string, family: string) => {
      const scroller = document.querySelector('[data-testid="gallery-models"]') as HTMLElement;
      const total = Number(scroller.dataset.total);
      for (let round = 0; round < 200 && all("#gallery-tiles button").length < total; round++) {
        scroller.scrollTo(0, scroller.scrollHeight);
        await new Promise((done) => setTimeout(done, 30));
      }
      for (const tile of all("#gallery-tiles button")) seen.push({ key: tile.dataset.key ?? "", part: tile.dataset.testid === "part-tile", kind, family });
    };
    for (const row of all('[data-testid="gallery-card"]')) {
      const kind = row.dataset.group ?? "";
      if (kind === "start") continue;
      document.getElementById("gallery-kinds")?.click();
      row.click();
      document.getElementById("filters")?.click();
      const more = document.querySelector<HTMLButtonElement>('#gallery-steps button[aria-expanded="false"]:not([hidden])');
      more?.click();
      const families = all('#gallery-steps:not([hidden]) [data-testid="gallery-family"]').map((chip) => chip.dataset.family ?? "");
      if (families.length === 0) await collect(kind, "");
      for (const family of families) {
        document.querySelector<HTMLElement>(`[data-testid="gallery-family"][data-family="${CSS.escape(family)}"]`)?.click();
        await collect(kind, family);
      }
    }
    return seen;
  });
  const key = (one: { key: string; part: boolean }) => `${one.part ? "part:" : ""}${one.key}`;
  // each exactly once, under the kind and family it belongs to
  expect(reached.map(key).sort()).toEqual(allItems().map((item) => item.id).sort());
  for (const one of reached) {
    const item = itemById(key(one));
    expect(one.family, item?.id).toBe(item?.family ?? "");
  }
  expect(problems).toEqual([]);
});

test("an address from before the kinds were kinds of device opens on the first row", async ({ page }) => {
  const problems = watch(page);
  await page.goto(`${URL}?kind=apple&family=iMac`);
  await expect(kindRow(page, "start")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('[data-testid="tile"]')).toHaveCount(FEATURED.length);
  expect(problems).toEqual([]);
});

test("a PC and its options are on the screen together", async ({ page }) => {
  const problems = watch(page);
  await page.goto(URL);
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, "mini-pcs").click();
  await pickFamily(page, PC.family);
  const tower = page.locator(`[data-testid="tile"][data-key="${PC.key}"]`);
  const key = PC.key;
  await tower.click();
  await expect(page.locator("hako-device#hero")).toHaveAttribute("key", key);
  await page.locator("#device-tab-facts").click();
  await expect(page.getByTestId("device-facts")).toBeVisible();
  await expect(page.locator('[data-testid="device-facts"]')).toContainText(key);
  await page.locator("#device-tab-code").click();
  await expect(page.locator('#embed-panel [part="code"]')).toBeVisible();
  await expect(page.locator('#embed-panel [part="code"]')).toContainText(`key="${key}"`);
  expect(problems).toEqual([]);
});

test("every drawing the gallery can ask for loads, in thin and in thick, and the tiles change with the choice", async ({ page }) => {
  const problems = watch(page);
  await page.goto(URL);
  // each drawing once: a tile is drawn only when it is scrolled to, so asking for them is the whole check
  const files = [...new Set(allItems().flatMap((item) => (drawingKey(item) ? [`assets/${item.part ? "parts/" : ""}${drawingKey(item)}.svg`, `assets/${item.part ? "parts/" : ""}${drawingKey(item)}.thick.svg`] : [])))];
  expect(files.length).toBeGreaterThan(300);
  const bad = await page.evaluate(async (list) => {
    const failed: string[] = [];
    for (let at = 0; at < list.length; at += 40) {
      await Promise.all(
        list.slice(at, at + 40).map(async (file) => {
          if (!(await fetch(file)).ok) failed.push(file);
        }),
      );
    }
    return failed;
  }, files);
  expect(bad).toEqual([]);
  const loaded = async () =>
    page.evaluate(async () => {
      const images = [...document.querySelectorAll<HTMLImageElement>("#gallery-tiles img")];
      for (const image of images) image.loading = "eager";
      await Promise.all(images.map((image) => image.decode().catch(() => null)));
      return { total: images.length, bad: images.filter((image) => image.naturalWidth === 0).map((image) => image.src), thick: images.filter((image) => image.src.endsWith(".thick.svg")).length };
    });
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, "desktops").click();
  const thin = await loaded();
  expect(thin.bad).toEqual([]);
  expect(thin.total).toBeGreaterThan(5);
  expect(thin.thick).toBe(0);
  await page.locator("#device-tab-look").click();
  await page.getByTestId("style-thick").click();
  const thick = await loaded();
  expect(thick.bad).toEqual([]);
  expect(thick.thick).toBe(thin.total);
  await page.locator('[data-testid="style-both"]').click();
  const both = await loaded();
  expect(both.bad).toEqual([]);
  expect(both.total).toBe(thin.total * 2);
  expect(problems).toEqual([]);
});

test.describe("on a desk", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("the tab stays inside the window, whatever is open, and nothing folds", async ({ page }, info) => {
    test.skip(info.project.name !== "chromium-desk");
    const problems = watch(page);
    await page.goto(URL);
    const fits = async (where: string) => {
      const sizes = await page.evaluate(() => ({ page: Math.round(document.querySelector("[data-family-tabs]")!.getBoundingClientRect().bottom + scrollY), window: innerHeight, sideways: document.documentElement.scrollWidth - innerWidth, folds: document.querySelectorAll("details, summary").length }));
      expect(sizes.page, where).toBeLessThanOrEqual(sizes.window);
      expect(sizes.sideways, where).toBeLessThanOrEqual(0);
      expect(sizes.folds, where).toBe(0);
    };
    const onScreen = async (selector: string, where: string) => {
      const box = await page.locator(selector).boundingBox();
      expect(box, where).not.toBeNull();
      if (box) expect(box.y + box.height, `${where}: ${selector}`).toBeLessThanOrEqual(900);
    };
    await fits("the first screen");
    // the longest lists there are: the longest kind, every machine, and each filter
    await page.getByTestId("gallery-kinds").click();
    await kindRow(page, "mini-pcs").click();
    await fits("the longest kind");
    await page.getByTestId("gallery-filters").click();
    await page.locator('[data-testid="filter-all"]').click();
    await page.getByTestId("gallery-kinds").click();
    await kindRow(page, "phones").click();
    await fits("the most families");
    await page.locator('[data-testid="tile"]').first().click();
    await fits("a machine chosen");
    await page.getByTestId("gallery-filters").click();
    await page.locator('[data-testid="filter-built"]').click();
    await page.getByTestId("gallery-kinds").click();
    await kindRow(page, "laptops").click();
    await tileOf(page, "macbook-pro-14").click();
    for (const part of ["hako-device#hero", '[data-testid="view-bar"]', '[data-testid="tile"][aria-pressed="true"]']) await onScreen(part, "a machine and its options");
    for (const [tab, part] of [
      ["look", '[data-testid="device-options"]'],
      ["facts", '[data-testid="device-facts"]'],
      ["code", '#embed-panel [part="copy"]'],
    ]) {
      await page.locator(`#device-tab-${tab}`).click();
      await onScreen(part, tab);
      await onScreen("hako-device#hero", tab);
      await fits(tab);
    }
    await page.locator("#device-tab-choose").click();
    await page.locator('[data-testid="gallery-filters"]').click();
    await fits("the filters");
    for (const box of ["year-from", "year-to"]) await onScreen(`[data-testid="${box}"]`, "the filters");
    for (const facet of ["maker", "cpu", "ram", "generation"]) {
      if (facet !== "maker") await page.locator(`[aria-controls="filter-row-${facet}"]`).click();
      await expect(page.locator(`[data-testid="gallery-facet"][data-facet="${facet}"]`)).toBeVisible();
      await fits(`the filter ${facet}`);
    }
    await page.locator('[data-testid="gallery-kinds"]').click();
    for (const view of ["builder", "lineup", "screen"]) {
      await page.locator(`#tab-${view}`).click();
      await expect(page.locator(`#${view}`)).toBeVisible();
      await fits(`the view ${view}`);
    }
    expect(problems).toEqual([]);
  });
});

test("only the one device on show is a live view: tiles and rows are drawings", async ({ page }) => {
  const problems = watch(page);
  await page.goto(URL);
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, "tablets").click();
  const live = () => page.evaluate(() => ({ devices: document.querySelectorAll("hako-device").length, canvases: document.querySelectorAll("canvas").length, hero: document.getElementById("hero")?.shadowRoot?.querySelectorAll("canvas").length ?? 0 }));
  expect(await live()).toMatchObject({ devices: 1, canvases: 0 });
  // leaving the gallery gives the other views' devices a place, and coming back takes them away
  await page.locator('#tab-builder').click();
  await expect(page.locator('[data-testid="builder-device"]')).toBeAttached();
  await page.locator('#tab-screen').click();
  await expect(page.locator('[data-testid="builder-device"]')).toHaveCount(0);
  await expect(page.locator('[data-testid="screen-device"]')).toBeAttached();
  await page.locator('#tab-browse').click();
  expect(await live()).toMatchObject({ devices: 1, canvases: 0 });
  expect(problems).toEqual([]);
});

test("the address keeps the choice: reload and Back do what you expect", async ({ page }) => {
  const problems = watch(page);
  await page.goto(URL);
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, "mini-pcs").click();
  await pickFamily(page, PC.family);
  const key = PC.key;
  await page.locator(`[data-testid="tile"][data-key="${key}"]`).click();
  await expect(page).toHaveURL(new RegExp(`device/${key}/[?].*kind=mini-pcs.*family=`));
  const pressed = (node: string) => expect(page.locator(node)).toHaveAttribute("aria-pressed", "true");
  const hero = page.locator("hako-device#hero");
  await page.reload();
  await expect(hero).toHaveAttribute("key", key);
  await pressed(`[data-testid="tile"][data-key="${key}"]`);
  await pressed('[data-testid="gallery-card"][data-group="mini-pcs"]');
  const familyFind = page.locator("#gallery-steps input");
  if (await familyFind.isVisible()) await familyFind.fill(PC.family);
  await pressed(`[data-testid="gallery-family"][data-family="${PC.family}"]`);
  await page.locator("#tab-builder").click();
  await expect(page).toHaveURL(/kind=mini-pcs.*family=.*#builder$/);
  await page.goBack();
  await expect(page.locator("#tab-browse")).toHaveAttribute("aria-selected", "true");
  await expect(hero).toBeVisible();
  await expect(hero).toHaveAttribute("key", key);
  // a step along the row is a step back
  await page.goBack();
  await expect(hero).not.toHaveAttribute("key", key);
  await pressed(`[data-testid="gallery-family"][data-family="${PC.family}"]`);
  await page.goBack();
  await pressed('[data-testid="gallery-family-all"]');
  await page.goBack();
  await pressed('[data-testid="gallery-card"][data-group="start"]');
  await page.goForward();
  await pressed('[data-testid="gallery-card"][data-group="mini-pcs"]');
  // a machine's own address finds its kind and family by itself
  await page.goto(`${URL}device/macbook-pro-14/`);
  await pressed('[data-testid="gallery-card"][data-group="laptops"]');
  await pressed('[data-testid="tile"][data-key="macbook-pro-14"]');
  // a search, the filters and the styles stay too, without an entry for each: the address is written a moment after the last change
  await page.goto(URL);
  await page.getByTestId("gallery-filters").click();
  await page.getByTestId("filter-all").click();
  await page.locator("#device-tab-look").click();
  await page.getByTestId("style-thick").click();
  await page.locator('[data-testid="gallery-search"]').fill("nintendo");
  const typeFind = page.locator('[data-testid="gallery-facet"][data-facet="type"] input');
  if (await typeFind.isVisible()) await typeFind.fill("Home console");
  await page.locator('[data-testid="facet-chip"][data-facet="type"][data-value="Home console"]').click();
  await expect(page).toHaveURL(/show=all/);
  await expect(page).toHaveURL(/style=thick/);
  await expect(page).toHaveURL(/q=nintendo/);
  await expect(page).toHaveURL(/f-type=Home/);
  const before = await count(page).textContent();
  await page.reload();
  await expect(page.locator('[data-testid="gallery-search"]')).toHaveValue("nintendo");
  await expect(count(page)).toHaveText(before ?? "");
  if (await typeFind.isVisible()) await typeFind.fill("Home console");
  await pressed('[data-testid="facet-chip"][data-facet="type"][data-value="Home console"]');
  await pressed('[data-testid="style-thick"]');
  // the sections have addresses of their own
  await page.goto(`${URL}#lineup`);
  await expect(page.locator('[data-testid="lineup"]')).toBeVisible();
  await expect(page.locator("#gallery")).toBeHidden();
  expect(problems).toEqual([]);
});

test("the keyboard walks each row with the arrows, and each row is one Tab stop", async ({ page }, info) => {
  test.skip(info.project.name !== "chromium-desk");
  const problems = watch(page);
  await page.goto(URL);
  const active = () => page.evaluate(() => { const node = document.activeElement as HTMLElement; return { group: node.dataset.group, key: node.dataset.key, family: node.dataset.family, testid: node.dataset.testid }; });
  await page.getByTestId("gallery-kinds").click();
  await kindRow(page, "start").focus();
  await page.keyboard.press("ArrowRight");
  expect((await active()).group).toBe("sbc");
  await page.keyboard.press("End");
  expect((await active()).group).toBe("parts");
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  expect((await active()).group).toBe("desktops");
  await page.keyboard.press("Enter");
  await expect(kindRow(page, "desktops")).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("gallery-kinds")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByTestId("gallery-filters")).toBeFocused();
  await page.keyboard.press("Enter");
  await page.getByTestId("gallery-family-all").focus();
  await page.keyboard.press("ArrowRight");
  expect((await active()).testid).toBe("gallery-family");
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("gallery-filters")).toBeFocused();
  await page.locator("#gallery-tiles button").first().focus();
  const first = await active();
  expect(first.testid).toBe("tile");
  const firstKey = first.key;
  await page.keyboard.press("ArrowRight");
  expect((await active()).key).not.toBe(firstKey);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press(" ");
  const shown = (await active()).key ?? "";
  await expect(page.locator("hako-device#hero")).toHaveAttribute("key", shown);
  expect(problems).toEqual([]);
});


test("a finger reaches a machine, and nothing scrolls the page sideways", async ({ page }, info) => {
  test.skip(info.project.name === "chromium-desk");
  const problems = watch(page);
  await page.goto(URL);
  // on a phone each row scrolls sideways inside itself
  await page.getByTestId("gallery-kinds").tap();
  const row = kindRow(page, "laptops");
  await row.scrollIntoViewIfNeeded();
  await row.tap();
  await tileOf(page, "macbook-pro-14").tap();
  await expect(page.locator("hako-device#hero")).toHaveAttribute("key", "macbook-pro-14");
  await expect(page.locator("hako-device#hero")).toBeInViewport();
  // the longest rows there are, each in turn
  for (const address of ["", "?kind=phones&show=all", "?kind=apple", "?pane=filters&facet=cpu", "device/macbook-pro-14/", "#builder", "#lineup", "#screen"]) {
    await page.goto(`${URL}${address}`);
    await expect(page.locator("[data-family-tabs] > [role=tablist]")).toBeVisible();
    await page.waitForTimeout(300);
    expect(await sideways(page), address).toEqual({ layout: 0, page: 0 });
  }
  // The drawing comes first, followed by the search, kinds and first machines.
  await page.goto(URL);
  await expect(page.getByTestId("hero-device")).toBeInViewport();
  await page.locator("#filter-bar").evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
  for (const part of ['[data-testid="gallery-search"]', '[data-testid="gallery-kinds"]', '[data-testid="tile"]']) await expect(page.locator(part).first()).toBeInViewport();
  expect(problems).toEqual([]);
});
