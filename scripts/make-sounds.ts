// Writes src/element/sound-clips/ from data/sounds: the takes of every kind of sound, as text, so that the element can load them as code from any bundler, CDN or folder. Each kind is a file of its own, fetched when a device first needs it.
//
//   pnpm sounds
//
// A file is <kind>-<down|up>-<take>.mp3, or <kind>-<space|enter|backspace|shift>-<down|up>-<take>.mp3 for a keyboard's big keys. `down` is a key going down, a lid shutting, a thing going in; `up` is the way back.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

interface Takes {
  down: string[];
  up: string[];
  big?: Record<string, Takes>;
}
const folder = new URL("../data/sounds/", import.meta.url);
const kinds: Record<string, Takes> = {};
for (const file of readdirSync(folder).sort()) {
  const [, kind, big, way] = /^([a-z-]+?)(?:-(space|enter|backspace|shift))?-(down|up)-\d+\.mp3$/.exec(file) ?? [];
  if (!kind) throw new Error(`data/sounds/${file}: the name is not <kind>-<down|up>-<take>.mp3`);
  kinds[kind] ??= { down: [], up: [] };
  const own = kinds[kind];
  let takes: Takes = own;
  if (big) {
    const bigs = own.big ?? {};
    own.big = bigs;
    bigs[big] ??= { down: [], up: [] };
    takes = bigs[big];
  }
  takes[way as "down" | "up"].push(readFileSync(new URL(file, folder)).toString("base64"));
}
const out = new URL("../src/element/sound-clips/", import.meta.url);
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
const made = "// Made by scripts/make-sounds.ts from data/sounds. Do not edit.\n";
for (const [kind, takes] of Object.entries(kinds)) writeFileSync(new URL(`${kind}.ts`, out), `${made}import type { KindTakes } from "../sound.ts";\n\nexport const TAKES: KindTakes = ${JSON.stringify(takes, null, 2)};\n`);
const lines = Object.keys(kinds).map((kind) => `  "${kind}": () => import("./${kind}.ts").then((file) => file.TAKES),\n`);
writeFileSync(new URL("index.ts", out), `${made}import type { SoundKind } from "../../moving.ts";\nimport type { KindTakes } from "../sound.ts";\n\n/** Fetches the takes of a kind. */\nexport const CLIPS: Readonly<Record<SoundKind, () => Promise<KindTakes>>> = {\n${lines.join("")}};\n`);
console.log(`${lines.length} kinds, ${readdirSync(folder).length} takes`);
