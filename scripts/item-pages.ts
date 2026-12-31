import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { escapeHtml } from "@johnmorrisdotca/kazoku-ui/docs-site";
import { familyHead } from "@johnmorrisdotca/kazoku-ui/family-template";
import { drawingKey, type Item, itemPath, pageItems, realSize } from "../demo/gallery-model.ts";
import { toJapanese } from "../demo/words.ts";
import { tagsOf, yearOf } from "../src/tags.ts";
import { LINK_HEIGHT, LINK_WIDTH } from "./link-pictures.ts";
import { homeTitle, renderIndex } from "./page.ts";
import { WORDS } from "./page-words.ts";

/** The same markup for a page two folders down. */
const fromItem = (html: string) => html.replace(/(\s(?:src|href|open-href|docs-href)=")(?![a-z]+:|[#/.?])/g, "$1../../");

/** The package's card with the item's own picture in its place. */
export const linkCard = (card: string, picture: URL, name: string) => card
  .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*/g, (_, start: string) => `${start}${picture}`)
  .replace(/(property="og:image:width" content=")\d+/, `$1${LINK_WIDTH}`)
  .replace(/(property="og:image:height" content=")\d+/, `$1${LINK_HEIGHT}`)
  .replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*/g, (_, start: string) => `${start}${escapeHtml(name)}`);

function itemPage(item: Item, url: URL, template: string, card: string, home: string) {
  const maker = item.part ? null : tagsOf(item.key).maker?.[0];
  const brand = maker === "Generic" ? null : maker;
  const year = item.part ? null : yearOf(item.key);
  const size = realSize(item)?.join(" × ");
  const mesh = drawingKey(item);
  const picture = mesh ? `assets/${item.part ? "parts/" : ""}${mesh}.svg` : null;
  const facts = [brand, year, size && `${size} mm`].filter(Boolean);
  const title = `${item.name} · ${WORDS.en.pageName}`;
  const description = [item.name, ...facts, mesh ? WORDS.en.itemDrawing : WORDS.en.itemPlanned].join(" · ");
  const head = familyHead({ id: "hako-devices", title, description });
  const summary = (lang: "en" | "ja") => {
    const words = WORDS[lang];
    return `${lang === "ja" ? `<h2>${escapeHtml(toJapanese(item.name))}</h2>` : ""}
      ${mesh ? "" : words.itemPlanned}
      <dl>
        <dt>${words.deviceMaker}</dt><dd>${escapeHtml(brand ?? "—")}</dd>
        <dt>${words.deviceYear}</dt><dd>${year ?? "—"}</dd>
        <dt>${words.deviceSize}</dt><dd>${size ?? "—"}</dd>
      </dl>`;
  };
  return fromItem(template.replace("<!--item-head-->", () => `${head}
    ${mesh ? linkCard(card, new URL(`link/${mesh}.png`, home), item.name) : card}
    <link rel="icon" type="image/png" href="icon.png" />
    <link rel="canonical" href="${url}" />
    <meta property="og:url" content="${url}" />`).replace("<!--item-body-->", () => `<main id="item-preview">
      <h1>${escapeHtml(item.name)}</h1>
      ${picture ? `<img src="${picture}" alt="${escapeHtml(item.name)}" />` : ""}
      ${summary("en")}
      <noscript><section lang="ja">${summary("ja")}</section></noscript>
    </main>
    <script src="catalogue.js"></script>
    <script src="family-boot.js" data-demo></script>`));
}

export function writeItemPages(site: string, home: string, card: string) {
  const index = renderIndex("<!--item-head-->");
  const start = index.indexOf("<main>");
  const end = index.indexOf("</main>") + "</main>".length;
  if (start < 0 || end <= start) throw new Error("Missing catalogue markup");
  const main = index.slice(start, end).replace("<main>", `<main data-home-title="${escapeHtml(homeTitle)}">`);
  const shared = `document.getElementById("item-preview").outerHTML = ${JSON.stringify(fromItem(main))};\n`;
  writeFileSync(join(site, "catalogue.js"), shared);
  const template = index.slice(0, start).replace('<html lang="en">', '<html lang="en" data-root="../../">').replace('    <script src="family-boot.js" data-demo></script>\n', "") +
    "<!--item-body-->" + index.slice(end);
  if (!template.includes('data-root="../../"')) throw new Error("Missing the page's root");
  const locations = [home];
  let bytes = Buffer.byteLength(shared);
  for (const item of pageItems()) {
    const path = itemPath(item);
    const url = new URL(path, home);
    const html = itemPage(item, url, template, card, home);
    const length = Buffer.byteLength(html);
    if (length > 15_000) throw new Error(`${path} is ${length} bytes`);
    bytes += length;
    mkdirSync(join(site, path), { recursive: true });
    writeFileSync(join(site, path, "index.html"), html);
    locations.push(url.href);
  }
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locations.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join("\n")}
</urlset>\n`;
  bytes += Buffer.byteLength(sitemap);
  if (bytes > 60_000_000) throw new Error(`Permanent pages use ${bytes} bytes`);
  writeFileSync(join(site, "sitemap.xml"), sitemap);
  console.log(`${locations.length - 1} permanent pages, ${bytes} bytes including catalogue.js and sitemap.xml`);
}
