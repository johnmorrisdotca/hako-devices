// The picture an app shows beside a device's link: its drawing on the default skin's yellow. Apps do not draw an SVG, so each is a small PNG in site/link/, named by its mesh.
import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

export const LINK_WIDTH = 600;
export const LINK_HEIGHT = 315;
/** Room around the machine and its shadow, in the drawing's units. */
const MARGIN = 14;
const MOST_BYTES = 30_000;
const MOST_BYTES_IN_ALL = 45_000_000;

/** The drawing cut to its machine, without the pale halo made for a dark page. */
export function cutToMachine(svg: string): string {
  const box = /data-box="([^"]+)"/.exec(svg)?.[1].split(" ").map(Number);
  const plain = svg.replace(/<ellipse[^>]*fill="url\(#halo\)"[^>]*\/>/, "");
  if (!box) return plain;
  const [left, top, right, bottom] = box;
  const width = right - left + MARGIN * 2;
  const height = bottom - top + MARGIN * 2;
  return plain.replace(/viewBox="[^"]*" width="[^"]*" height="[^"]*"/, `viewBox="${left - MARGIN} ${top - MARGIN} ${width} ${height}" width="${width}" height="${height}"`);
}

async function draw(svg: string, ground: string): Promise<Buffer> {
  const machine = await sharp(Buffer.from(cutToMachine(svg)), { density: 288 }).resize(LINK_WIDTH, LINK_HEIGHT, { fit: "inside" }).png().toBuffer();
  return sharp({ create: { width: LINK_WIDTH, height: LINK_HEIGHT, channels: 3, background: ground } })
    .composite([{ input: machine }])
    .png({ palette: true, colours: 64, dither: 0, effort: 10 })
    .toBuffer();
}

/** Writes site/link/<mesh>.png for each mesh. A drawing that has not changed since the last build is taken from `kept`. */
export async function writeLinkPictures(root: string, site: string, meshes: ReadonlyMap<string, string>): Promise<void> {
  const ground = /--picture: (#[0-9a-f]{6});/.exec(readFileSync(join(root, "demo", "skins", "catalogue.css"), "utf8"))?.[1];
  if (!ground) throw new Error("The catalogue skin has no --picture colour");
  const kept = join(root, "node_modules", ".cache", "link-pictures");
  mkdirSync(kept, { recursive: true });
  mkdirSync(join(site, "link"), { recursive: true });
  const recipe = `${readFileSync(new URL(import.meta.url), "utf8")}${ground}${sharp.versions.sharp}`;
  const known = new Set(readdirSync(kept));
  const waiting = [...meshes];
  let bytes = 0;
  let drawn = 0;
  const work = async () => {
    for (let next = waiting.pop(); next; next = waiting.pop()) {
      const [mesh, file] = next;
      const svg = readFileSync(file, "utf8");
      const name = `${createHash("sha256").update(recipe).update(svg).digest("hex")}.png`;
      if (!known.has(name)) {
        writeFileSync(join(kept, name), await draw(svg, ground));
        drawn += 1;
      }
      const png = readFileSync(join(kept, name));
      if (png.length > MOST_BYTES) throw new Error(`link/${mesh}.png is ${png.length} bytes`);
      bytes += png.length;
      writeFileSync(join(site, "link", `${mesh}.png`), png);
    }
  };
  await Promise.all(Array.from({ length: Math.max(2, Math.floor(availableParallelism() / 2)) }, work));
  if (bytes > MOST_BYTES_IN_ALL) throw new Error(`The link pictures use ${bytes} bytes`);
  console.log(`${meshes.size} link pictures (${drawn} drawn now), ${bytes} bytes`);
}
