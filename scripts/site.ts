// Builds the static demo for GitHub Pages into ./site: the page, its styles, its scripts bundled with three.js, the shipped assets and the docs. Local links are relative, so it
// works at the Pages address (https://johnmorrisdotca.github.io/hako-devices/) and anywhere else. `pnpm site` builds first.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { drawingKey, pageItems } from "../demo/gallery-model.ts";
import { writeItemPages } from "./item-pages.ts";
import { writeLinkPictures } from "./link-pictures.ts";
import { renderDocs } from "./docs-site.ts";
import { buildFamilyParts, copyFamilyCss } from "@johnmorrisdotca/kazoku-ui/family-style";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";
import { familyBoot, renderEmbed, renderIndex } from "./page.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = join(root, "site");
rmSync(site, { recursive: true, force: true });
mkdirSync(site, { recursive: true });
// The demo's page, with the family's card in its <head> (og:image, twitter:image, the icon), published beside it.
const ALT = "Hako Devices: a laptop, a Raspberry Pi with its touch screen, a two-bay NAS and an early compact Mac, in 3D.";
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
// The card of the package: apps that preview a link do not draw an SVG.
const card = thumbnailHead(pkg, { alt: ALT });
writeItemPages(site, pkg.homepage, card);
const drawings = new Map<string, string>();
for (const item of pageItems()) {
  const mesh = drawingKey(item);
  if (mesh) drawings.set(mesh, join(root, "dist", "assets", item.part ? "parts" : "", `${mesh}.svg`));
}
await writeLinkPictures(root, site, drawings);
writeFileSync(join(site, "index.html"), renderIndex().replace("  </head>", `    ${card}\n    <link rel="icon" type="image/png" href="icon.png" />\n  </head>`));
writeFileSync(join(site, "family-boot.js"), familyBoot());
publishThumbnails(root, site);
writeFileSync(join(site, "embed.html"), renderEmbed());
cpSync(join(root, "demo", "cards"), join(site, "cards"), { recursive: true });
cpSync(join(root, "demo", "skins"), join(site, "skins"), { recursive: true });
cpSync(join(root, "demo", "demo.css"), join(site, "demo.css"));
cpSync(join(root, "dist", "assets"), join(site, "assets"), { recursive: true });
cpSync(join(root, "dist", "machines.json"), join(site, "machines.json"));
await build({
  entryPoints: { demo: join(root, "demo", "demo.ts"), embed: join(root, "demo", "embed.ts"), "react-check": join(root, "demo", "react-check.ts"), "element-check": join(root, "demo", "element-check.ts") },
  outdir: join(site, "js"),
  bundle: true,
  splitting: true,
  format: "esm",
  target: "es2022",
  minify: true,
  legalComments: "none",
  sourcemap: false,
  chunkNames: "chunks/[name]-[hash]",
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
});
cpSync(join(root, "demo", "react-check.html"), join(site, "react-check.html"));
cpSync(join(root, "demo", "element-check.html"), join(site, "element-check.html"));
copyFamilyCss(site);
await buildFamilyParts(site, root);
renderDocs(root, site);
writeFileSync(join(site, ".nojekyll"), "");
console.log("site/ is ready");
