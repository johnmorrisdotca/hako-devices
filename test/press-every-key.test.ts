import assert from "node:assert/strict";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { DEVICES } from "../src/catalogue.ts";
import { keyName } from "../src/element/moving.ts";
import { pressingOf } from "../src/moving.ts";
import { TAG_DATA } from "../src/tags.data.ts";

const CHUNK = 40;
const pressed = (key: string) => [...buildDevice(key, { live: true }).model.nodes.values()].flatMap((node) => ((node.extras?.press ?? []) as { names: string[] }[]).flatMap((each) => each.names));

for (let from = 0; from < DEVICES.length; from += CHUNK)
  test(`what moves on a device can be pressed and heard: ${from + 1} to ${Math.min(from + CHUNK, DEVICES.length)}`, () => {
    for (const { key } of DEVICES.slice(from, from + CHUNK)) {
      const names = pressed(key);
      const pressing = pressingOf(key);
      if (names.length > 0) assert.ok(pressing, `${key} has ${names.length} moving keys and nothing in the list of presses`);
      if (TAG_DATA[key]?.type?.includes("Keyboard")) assert.ok(names.length > 0, `${key} is a keyboard whose keys do not move`);
      // the attribute that holds the pressed keys has commas between them
      for (const name of names) assert.ok(name.trim() === name && name !== "" && !name.includes(","), `${key}: "${name}"`);
      // a keyboard's letters go down with the reader's own
      if (pressing?.typed && ["q", "w", "e", "z", "m"].every((letter) => names.includes(letter)))
        for (const code of ["KeyA", "KeyZ", "Space"]) if (names.includes(code === "Space" ? "space" : code.slice(3).toLowerCase())) assert.ok(names.includes(keyName(code, pressing.typed)), `${key} ${code}`);
    }
  });
