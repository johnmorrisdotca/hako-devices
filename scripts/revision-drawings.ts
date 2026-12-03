// The fingerprint of each device's and part's drawings: what `pnpm revisions` counts a revision from, and what the tests check it against.
import { DEVICES } from "../src/catalogue.ts";
import { PARTS } from "../src/parts.ts";
import { STYLE_NAMES, STYLES, withHeavierLine } from "../src/styles.ts";
import { buildDevice, buildPart, type Built } from "../src/build/index.ts";
import { hashOf } from "./revisions.mjs";

/** The drawings a device is shipped with, as make-assets writes them: its SVG in every style, and the small one a client has. A part is `parts/<id>`. */
function drawingsOf(key: string, built: Built): string {
  const parts: string[] = [];
  for (const name of STYLE_NAMES) {
    parts.push(`${name}\n${built.svg(name)}`);
    const small: number | null = STYLES[name].small;
    if (small && key.startsWith("client-")) parts.push(`small ${name}\n${withHeavierLine(built.svg(name), small)}`);
  }
  return parts.join("\n");
}

/** Every device key and every `parts/<id>`, with the fingerprint of its drawings. */
export function drawingHashes(): Record<string, string> {
  const hashes: Record<string, string> = {};
  for (const { key } of DEVICES) hashes[key] = hashOf(drawingsOf(key, buildDevice(key)));
  for (const id of Object.keys(PARTS)) hashes[`parts/${id}`] = hashOf(drawingsOf(id, buildPart(id)));
  return hashes;
}
