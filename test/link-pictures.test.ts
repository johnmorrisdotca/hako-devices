import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "vitest";
import { linkCard } from "../scripts/item-pages.ts";
import { cutToMachine, LINK_HEIGHT, LINK_WIDTH } from "../scripts/link-pictures.ts";
import { thumbnailHead } from "../scripts/family-thumbnail.mjs";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const site = join(root, "site");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as { name: string; homepage: string };

test("a page's card names its own picture, its size and its device", () => {
  const card = linkCard(thumbnailHead(pkg), new URL("link/pi4.png", pkg.homepage), 'A 3" & $1 board');
  assert.equal(card.match(/link\/pi4\.png"/g)?.length, 2);
  assert.ok(!card.includes("thumbnail.png"));
  assert.ok(card.includes(`og:image:width" content="${LINK_WIDTH}"`) && card.includes(`og:image:height" content="${LINK_HEIGHT}"`));
  assert.equal(card.match(/content="A 3&quot; &amp; \$1 board"/g)?.length, 2);
});

test("a drawing is cut to its machine and loses the halo", () => {
  const svg = '<svg data-box="100 20 220 210" viewBox="0 0 320 220" width="320" height="220"><ellipse cx="160" cy="110" rx="150" ry="100" fill="url(#halo)"/><path d="M0 0"/></svg>';
  assert.equal(cutToMachine(svg), '<svg data-box="100 20 220 210" viewBox="86 6 148 218" width="148" height="218"><path d="M0 0"/></svg>');
});

test("every built page's own picture is there, at the size it says", { skip: !existsSync(join(site, "link")) }, () => {
  let own = 0;
  for (const kind of ["device", "part"]) for (const key of readdirSync(join(site, kind))) {
    const html = readFileSync(join(site, kind, key, "index.html"), "utf8");
    const address = /property="og:image" content="([^"]+)"/.exec(html)?.[1] ?? "";
    assert.ok(address.startsWith(pkg.homepage), key);
    const file = join(site, decodeURIComponent(new URL(address).pathname.slice(new URL(pkg.homepage).pathname.length)));
    assert.ok(statSync(file).size > 1000, key);
    if (!address.includes("/link/")) continue;
    own += 1;
    const png = readFileSync(file);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [LINK_WIDTH, LINK_HEIGHT], key);
  }
  assert.ok(own > 1900, `${own} pages have their own picture`);
});
