import assert from "node:assert/strict";
import { test } from "vitest";
import { buildDevice } from "../src/build/index.ts";
import { PLAY_MATERIALS } from "../src/build/play-materials.ts";
import { placesOf } from "../src/moving.ts";
import { SOCKET_PLACES } from "../src/socket-places.ts";

test("two labels in one picture keep their own colours", () => {
  const colours = (key: string) => [...buildDevice(key).model.tints.values()];
  for (const [host, one, other] of [["usb-c-hub", "sd-card", "microsd-card"], ["usb-card-reader", "sd-card", "compactflash-card"]]) {
    const both = buildDevice(host, { with: { [one]: one, [other]: other } }).model;
    for (const colour of [...colours(one), ...colours(other)]) assert.ok([...both.tints.values()].includes(colour), `${host}: ${colour}`);
    for (const ink of both.tints.keys()) assert.ok(Object.hasOwn(PLAY_MATERIALS, ink), ink);
  }
});

test("a card in a slot stands out by what is not inside", () => {
  for (const [host, front] of [["usb-c-hub", 21], ["usb-card-reader", 28.5]] as const)
    for (const [name, place] of Object.entries(placesOf(host)).filter(([name]) => !SOCKET_PLACES.has(name))) {
      const card = buildDevice(place.takes[0]).size;
      const deep = buildDevice(host, { with: { [name]: place.takes[0] }, wire: "none" }).size[1];
      const bare = buildDevice(host, { wire: "none" }).size[1];
      assert.ok(Math.abs(deep - (bare / 2 + front + card[2] - (place.depth ?? 0))) < 2, `${host} ${name}: ${deep}`);
    }
});

test("the cap comes off the plain stick, and the cover turns away from the plug of the other", () => {
  assert.ok(buildDevice("usb-flash-drive", { with: { cap: "none" } }).size[0] < buildDevice("usb-flash-drive").size[0]);
  assert.ok(buildDevice("usb-stick-swivel", { open: 1 }).size[0] > buildDevice("usb-stick-swivel").size[0] + 15);
});
