import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "vitest";
import { attributesFromOptions, optionsFromAttributes } from "../src/attrs.ts";
import { LOUDEST, play, takeOf } from "../src/element/sound.ts";
import { CLIPS } from "../src/element/sound-clips.data.ts";
import type { SoundKind } from "../src/moving.ts";

const KINDS: readonly SoundKind[] = ["rubber-key", "click-key", "flat-key", "mouse-button", "wheel", "pad-button", "slide-switch", "lid", "cartridge", "plug", "disc", "tray"];

const bytesOf = (clip: string) => Buffer.from(clip, "base64");

test("every kind of part has takes of its own for both ways it moves, short and small", () => {
  assert.deepEqual(Object.keys(CLIPS).sort(), [...KINDS].sort());
  const all = KINDS.flatMap((kind) => [...CLIPS[kind].down, ...CLIPS[kind].up]);
  assert.equal(new Set(all).size, all.length);
  for (const kind of KINDS) {
    assert.ok(CLIPS[kind].down.length > 0 && CLIPS[kind].up.length > 0, kind);
    for (const clip of [...CLIPS[kind].down, ...CLIPS[kind].up]) {
      const bytes = bytesOf(clip);
      assert.ok(bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0, `${kind} is an MP3 with nothing before its sound`);
      // 64 kbit a second
      assert.ok(bytes.length / 8000 < (kind === "tray" ? 1.6 : 0.5), `${kind} is ${bytes.length / 8000} s`);
    }
  }
  assert.ok(all.reduce((sum, clip) => sum + bytesOf(clip).length, 0) < 120_000);
});

test("the takes in the source are the files in data/sounds", () => {
  const files = readdirSync("data/sounds").sort();
  assert.equal(files.length, KINDS.reduce((sum, kind) => sum + CLIPS[kind].down.length + CLIPS[kind].up.length, 0));
  for (const file of files) {
    const [, kind, way, take] = /^([a-z-]+)-(down|up)-(\d+)\.mp3$/.exec(file) ?? [];
    assert.ok(readFileSync(`data/sounds/${file}`).equals(bytesOf(CLIPS[kind as SoundKind][way as "down" | "up"][Number(take) - 1])), file);
  }
});

test("a key coming up, a lid opening and a thing taken out have takes of their own and are lighter, and no two are quite the same", () => {
  for (const kind of KINDS) {
    const [down, up] = [takeOf(kind, "press"), takeOf(kind, "release")];
    assert.ok(down.clip === CLIPS[kind].down[0] && up.clip === CLIPS[kind].up[0], kind);
    assert.ok(up.loud < down.loud * 0.7 && down.loud > 0 && down.loud <= 1, kind);
    assert.equal(takeOf(kind, "press", 1).clip, CLIPS[kind].down.at(-1));
  }
  assert.equal(takeOf("lid", "open").clip, CLIPS.lid.up[0]);
  assert.equal(takeOf("lid", "shut").clip, CLIPS.lid.down[0]);
  assert.equal(takeOf("cartridge", "out").clip, CLIPS.cartridge.up[0]);
  assert.equal(takeOf("cartridge", "in").clip, CLIPS.cartridge.down[0]);
  const [one, other] = [takeOf("click-key", "press", 0, -1), takeOf("click-key", "press", 0, 1)];
  assert.ok(other.rate > one.rate && other.loud > one.loud);
  assert.ok(other.rate / one.rate < 1.15 && other.loud / one.loud < 1.4);
  assert.ok(LOUDEST <= 0.5);
});

test("where there is nothing to play with, or the move has no sound, nothing happens", () => {
  assert.equal(typeof AudioContext, "undefined");
  play({ kind: "press", name: "a", sound: "click-key" });
  play({ kind: "press", name: "a", sound: null });
});

test("sound is an option that is on only where it is set", () => {
  assert.deepEqual(attributesFromOptions({ key: "pi4", sound: true }), { key: "pi4", sound: "" });
  assert.deepEqual(attributesFromOptions({ key: "pi4" }), { key: "pi4" });
  const read = (attributes: Record<string, string>) => (name: string) => attributes[name] ?? null;
  assert.equal(optionsFromAttributes(read({ key: "pi4", sound: "" })).sound, true);
  assert.equal(optionsFromAttributes(read({ key: "pi4" })).sound, undefined);
});
