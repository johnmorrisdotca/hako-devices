import assert from "node:assert/strict";
import { test } from "vitest";
import { candyKeys } from "../src/build/gadgets/candybar.ts";
import { CANDYBARS } from "../src/build/gadgets/candybars.ts";
import { buildDevice } from "../src/build/index.ts";
import { keyPlacements } from "../src/build/keys.ts";
import { laptopKeys } from "../src/build/laptop-keys.ts";
import { LAPTOPS } from "../src/build/laptop-models.ts";
import { MACHINES } from "../src/build/machines.ts";
import { NUC_BODIES } from "../src/build/nuc-bodies.ts";
import { piKeys } from "../src/build/pi/keyboards.ts";
import { DEVICES } from "../src/catalogue.ts";
import { DESKS } from "../src/build/desks/index.ts";
import { SHAPED } from "../src/build/shaped/index.ts";
import { pressingOf } from "../src/moving.ts";

/** Every drawn device with a keyboard or a keypad, and how many keys it is pressed by: a new one is added here. */
const KEYBOARDS: Readonly<Record<string, number>> = {
  "amiga-500": 96, "amiga-500-plus": 96, "amiga-600": 78, "amiga-1200": 96, thea1200: 96, "amiga-1000-keyboard": 89,
  "commodore-64": 66, "commodore-64c": 66, "commodore-64c-ultimate": 66, "commodore-64-ultimate": 66, thec64: 66, "commodore-vic-20": 66,
  "macintosh-portable": 64,
  "bold-9900": 40, "curve-8300": 40, "curve-8520": 40, "nokia-3210": 16, "nokia-5110": 17, "dynatac-8000x": 21, startac: 19, "razr-v3": 21, "razr-v3i": 19, "palm-v": 7,
  "commodore-pet-2001": 78,
  "commodore-128": 92, "commodore-sx-64": 66, "commodore-sx-64-keyboard": 66,
  // every phone with keys that is one bar: the keys its row has
  ...Object.fromEntries(Object.entries(CANDYBARS).map(([key, row]) => [key, candyKeys(row).length])),
  // every laptop: the keys its row's layout has, the touch strip left out
  ...Object.fromEntries(Object.entries(LAPTOPS).map(([key, { keys }]) => [key, laptopKeys(keys).keys.filter((each) => !each.strip).length])),
  pi400: piKeys("pi400").keys.length, pi500: piKeys("pi500").keys.length,
  "nuc-queens-county": 78, "nuc-king-county": 78, "nuc-bishop-county": 78, "nuc-p14e": 78,
};

interface Written {
  names: string[];
  travel: number;
  mat: string;
  tris: number;
  ink?: [string, number];
}

for (const [key, count] of Object.entries(KEYBOARDS))
  test(`the keys of ${key} are parts of their own, each by its name, and the reader's own keys press them`, () => {
    const live = buildDevice(key, { live: true });
    const keys: Written[] = [];
    for (const node of live.model.nodes.values()) {
      const written = node.extras?.press as Written[] | undefined;
      if (!written) continue;
      keys.push(...written);
      // a view finds a key by counting the triangles of its material in the order they are written
      for (const [mat, shapes] of node.parts) assert.equal(written.reduce((sum, each) => sum + (each.mat === mat ? each.tris : 0) + (each.ink?.[0] === mat ? each.ink[1] : 0), 0), shapes.reduce((sum, shape) => sum + (shape.index ?? shape.getAttribute("position")).count / 3, 0), mat);
    }
    assert.equal(new Set(keys.flatMap((each) => each.names)).size, count);
    assert.ok(keys.every((each) => each.travel > 0));
    // every letter and digit it has is written on its key, or on its own part of the same name
    for (const name of new Set(keys.flatMap((each) => each.names).filter((each) => /^[a-z0-9]$/.test(each)))) assert.ok(keys.some((each) => each.names.includes(name) && each.ink) || keys.filter((each) => each.names.includes(name)).length > 1, name);
    assert.ok(pressingOf(key)?.typed);
    assert.ok(live.glb().bytes.length <= 300 * 1024, `${live.glb().bytes.length}`);
    // at rest the drawing is the same, but for a device with a part that opens: it is drawn open here, or its keys are under the lid; a key that is held changes it
    const rest = [...live.model.nodes.keys()].some((name) => name.startsWith("open-")) ? { open: 1 } : {};
    const plain = buildDevice(key, rest).svg();
    if (!rest.open) assert.equal(live.svg(), plain);
    const held = buildDevice(key, { ...rest, pressed: [keys[0].names[0]] }).svg();
    assert.notEqual(held, plain);
    assert.ok(held.length <= 14 * 1024 + 512, `${held.length}`);
  });

test("no keyboard laid out as data has a key without a name", () => {
  for (const [key, spec] of Object.entries({ ...SHAPED, ...DESKS }))
    for (const piece of spec.pieces)
      if (piece.is === "keys") assert.deepEqual(keyPlacements(piece.layout).filter((each) => !each.name).length, 0, key);
});

test("no key on the front of a phone or a handheld is a flat mark", () => {
  // the 3310 is drawn as a gadget, with keys of its own; a key past the side is on the side
  for (const [key, { size, marks }] of Object.entries(MACHINES))
    if (key !== "nokia-3310") assert.deepEqual(marks.filter((mark) => mark.kind === "key" && mark.face === "front" && Math.abs(mark.x) <= size[0] / 2), [], key);
});

test("every laptop has keys that are pressed", () => {
  const laptops = [...DEVICES.filter((each) => each.family === "laptops").map((each) => each.key), ...Object.entries(NUC_BODIES).filter(([, body]) => body.form === "laptop").map(([key]) => key)];
  for (const key of laptops) assert.ok(key in KEYBOARDS && pressingOf(key)?.typed, key);
});

test("a laptop's row has no key twice and no key over another", () => {
  for (const [key, { keys }] of Object.entries(LAPTOPS)) {
    const all = laptopKeys(keys).keys;
    assert.equal(new Set(all.map((each) => each.name)).size, all.length, key);
    for (const [i, a] of all.entries()) for (const b of all.slice(i + 1)) assert.ok(Math.abs(a.x - b.x) >= (a.w + b.w) / 2 || Math.abs(a.z - b.z) >= (a.d + b.d) / 2, `${key} ${a.name} ${b.name}`);
  }
});
