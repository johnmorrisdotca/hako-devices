import assert from "node:assert/strict";
import { test } from "vitest";
import { attributesFromOptions, optionsFromAttributes } from "../src/attrs.ts";
import { LOUDEST, play, voiceOf } from "../src/element/sound.ts";
import type { SoundKind } from "../src/moving.ts";

const KINDS: readonly SoundKind[] = ["rubber-key", "click-key", "flat-key", "mouse-button", "wheel", "pad-button", "slide-switch", "lid", "cartridge", "plug", "disc", "tray"];

test("every kind of part has a sound of its own, and each is short and quiet", () => {
  const said = KINDS.map((kind) => JSON.stringify(voiceOf(kind, "press")));
  assert.equal(new Set(said).size, KINDS.length);
  for (const kind of KINDS) {
    const voice = voiceOf(kind, "press");
    assert.ok(voice.hiss <= 0.2 && voice.ring <= 0.2 && voice.hiss > 0 && voice.ring > 0, kind);
    assert.ok(voice.loud > 0 && voice.loud <= 1, kind);
  }
  assert.ok(LOUDEST <= 0.2);
});

test("a key, a mouse button, a controller button and a lid do not sound alike: a click is high and short, a lid low and long", () => {
  const [key, mouse, pad, lid] = (["click-key", "mouse-button", "pad-button", "lid"] as const).map((kind) => voiceOf(kind, "press"));
  assert.ok(mouse.noise > key.noise && key.noise > pad.noise && pad.noise > lid.noise);
  assert.ok(mouse.hiss < key.hiss && key.hiss < pad.hiss && pad.hiss < lid.hiss);
  assert.ok(mouse.tone > key.tone && key.tone > pad.tone && pad.tone > lid.tone);
});

test("a key coming up is lighter and higher than going down, a lid shutting is the heavier end of its way, and no two are quite the same", () => {
  const [down, up] = [voiceOf("click-key", "press"), voiceOf("click-key", "release")];
  assert.ok(up.loud < down.loud * 0.7 && up.noise > down.noise && up.tone > down.tone);
  assert.ok(voiceOf("lid", "open").loud < voiceOf("lid", "shut").loud);
  assert.ok(voiceOf("cartridge", "out").loud < voiceOf("cartridge", "in").loud);
  const [one, other] = [voiceOf("click-key", "press", -1), voiceOf("click-key", "press", 1)];
  assert.ok(other.noise > one.noise && other.loud > one.loud);
  assert.ok(other.noise / one.noise < 1.15 && other.loud / one.loud < 1.4);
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
