import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "vitest";
import { attributesFromOptions, optionsFromAttributes } from "../src/attrs.ts";
import { bigKeyOf, type KindTakes, LOUDEST, play, takeOf, type Takes } from "../src/element/sound.ts";
import { CLIPS } from "../src/element/sound-clips/index.ts";
import type { SoundKind } from "../src/moving.ts";

const KINDS = Object.keys(CLIPS) as SoundKind[];
/** Keys whose way back is too faint to be worth a sound. */
const ONE_WAY: readonly SoundKind[] = ["desk-key", "thumb-key", "scroll-tick"];

const bytesOf = (clip: string) => Buffer.from(clip, "base64");
const all = async (): Promise<[SoundKind, KindTakes][]> => Promise.all(KINDS.map(async (kind) => [kind, await CLIPS[kind]()] as [SoundKind, KindTakes]));
const setsOf = (takes: KindTakes): Takes[] => [takes, ...Object.values(takes.big ?? {})];
const down = { kind: "press", name: "a" } as const;
const up = { kind: "release", name: "a" } as const;

test("every kind of part has takes of its own for both ways it moves, short and small", async () => {
  const kinds = await all();
  const clips = kinds.flatMap(([, takes]) => setsOf(takes).flatMap((set) => [...set.down, ...set.up]));
  assert.equal(new Set(clips).size, clips.length);
  for (const [kind, takes] of kinds) {
    assert.ok(takes.down.length > 0 && (takes.up.length > 0 || ONE_WAY.includes(kind)), kind);
    let size = 0;
    for (const clip of setsOf(takes).flatMap((set) => [...set.down, ...set.up])) {
      const bytes = bytesOf(clip);
      size += bytes.length;
      assert.ok(bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0, `${kind} is an MP3 with nothing before its sound`);
      // 64 kbit a second
      assert.ok(bytes.length / 8000 < (kind === "tray" ? 1.6 : 0.75), `${kind} is ${bytes.length / 8000} s`);
    }
    // a page fetches a kind when a device first needs it
    assert.ok(size < 45_000, `${kind} is ${size} bytes`);
  }
});

test("the takes in the source are the files in data/sounds", async () => {
  const files = readdirSync("data/sounds").sort();
  const kinds = new Map(await all());
  assert.equal(files.length, [...kinds.values()].flatMap(setsOf).reduce((sum, set) => sum + set.down.length + set.up.length, 0));
  const inSource = new Set([...kinds.values()].flatMap(setsOf).flatMap((set) => [...set.down, ...set.up]));
  for (const file of files) assert.ok(inSource.has(readFileSync(`data/sounds/${file}`).toString("base64")), file);
});

test("a key coming up, a lid opening and a thing taken out have takes of their own and are lighter, and no two are quite the same", async () => {
  for (const [kind, takes] of await all()) {
    const [first, back] = [takeOf(takes, kind, down), takeOf(takes, kind, up)];
    assert.equal(first?.clip, takes.down[0], kind);
    assert.ok(first && first.loud > 0 && first.loud <= 1, kind);
    assert.equal(takeOf(takes, kind, down, 1)?.clip, takes.down.at(-1));
    if (takes.up.length === 0) assert.equal(back, null);
    else assert.ok(back?.clip === takes.up[0] && back.loud < first.loud * 0.7, kind);
  }
  const lid = await CLIPS.lid();
  assert.equal(takeOf(lid, "lid", { kind: "open", name: "lid" })?.clip, lid.up[0]);
  assert.equal(takeOf(lid, "lid", { kind: "shut", name: "lid" })?.clip, lid.down[0]);
  const cartridge = await CLIPS.cartridge();
  assert.equal(takeOf(cartridge, "cartridge", { kind: "out", name: "cartridge" })?.clip, cartridge.up[0]);
  assert.equal(takeOf(cartridge, "cartridge", { kind: "in", name: "cartridge" })?.clip, cartridge.down[0]);
  const keys = await CLIPS["click-key"]();
  const [one, other] = [takeOf(keys, "click-key", down, 0, -1), takeOf(keys, "click-key", down, 0, 1)];
  assert.ok(one && other && other.rate > one.rate && other.loud > one.loud);
  assert.ok(other.rate / one.rate < 1.15 && other.loud / one.loud < 1.4);
  assert.ok(LOUDEST <= 0.5);
});

test("a keyboard's big keys have sounds of their own where they were made, and a letter's where not", () => {
  for (const [name, big] of [["space", "space"], ["return", "enter"], ["enter-2", "enter"], ["backspace", "backspace"], ["delete", "backspace"], ["insert-delete", "backspace"], ["shift-right", "shift"], ["caps-lock", "shift"], ["tab", "shift"], ["a", undefined], ["f1", undefined]] as const) assert.equal(bigKeyOf(name), big, name);
  const takes: KindTakes = { down: ["letter"], up: ["letter up"], big: { space: { down: ["bar"], up: [] } } };
  assert.equal(takeOf(takes, "desk-key", { kind: "press", name: "space" })?.clip, "bar");
  assert.equal(takeOf(takes, "desk-key", { kind: "release", name: "space" })?.clip, "letter up");
  assert.equal(takeOf(takes, "desk-key", { kind: "press", name: "return" })?.clip, "letter");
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
