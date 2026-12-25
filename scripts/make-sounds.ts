// Writes src/element/sound-clips.data.ts from data/sounds: the takes of every kind of sound, as text, so that the element can load them as code from any bundler, CDN or folder.
//
//   pnpm sounds
//
// A file is <kind>-<down|up>-<take>.mp3. `down` is a key going down, a lid shutting, a thing going in; `up` is the way back.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const folder = new URL("../data/sounds/", import.meta.url);
const clips: Record<string, { down: string[]; up: string[] }> = {};
for (const file of readdirSync(folder).sort()) {
  const [, kind, way] = /^([a-z-]+)-(down|up)-\d+\.mp3$/.exec(file) ?? [];
  if (!kind) throw new Error(`data/sounds/${file}: the name is not <kind>-<down|up>-<take>.mp3`);
  clips[kind] ??= { down: [], up: [] };
  clips[kind][way as "down" | "up"].push(readFileSync(new URL(file, folder)).toString("base64"));
}
const out = new URL("../src/element/sound-clips.data.ts", import.meta.url);
writeFileSync(
  out,
  `// Made by scripts/make-sounds.ts from data/sounds. Do not edit.\nimport type { SoundKind } from "../moving.ts";\n\nexport const CLIPS: Readonly<Record<SoundKind, { readonly down: readonly string[]; readonly up: readonly string[] }>> = ${JSON.stringify(clips, null, 2)};\n`,
);
console.log(`${Object.keys(clips).length} kinds, ${Object.values(clips).reduce((n, c) => n + c.down.length + c.up.length, 0)} takes`);
