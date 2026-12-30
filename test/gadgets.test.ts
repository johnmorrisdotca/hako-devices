import assert from "node:assert/strict";
import { test } from "vitest";
import * as THREE from "three";
import { buildDevice } from "../src/build/index.ts";
import { capGeometry, capsOf } from "../src/build/caps.ts";
import { GADGETS } from "../src/build/gadgets/index.ts";
import { atHeight, circle, inset, type Point, pushed, roundRect, skin, solid, surface } from "../src/build/solid.ts";
import { crossPad, roundButton } from "../src/build/buttons.ts";
import { Box } from "../src/build/kit.ts";
import { Drawing } from "../src/draw/drawing.ts";
import { gadgetDrawing } from "../src/draw/solid.ts";
import { DEVICES } from "../src/index.ts";
import { gadgetMesh, place } from "../src/build/solid.ts";
import { GADGET_LIDS, GADGET_PLACES, GADGET_PLUGS, GADGET_ROWS } from "../src/gadget-rows.ts";

/** The size each machine is listed with. */
const listed = new Map(DEVICES.map((device) => [device.key, device.size]));

/** Listed without what the drawing also shows: a cord, an aerial, a lid or a stand standing open. The number is the side that differs: width, depth or height. */
const LONGER: Readonly<Record<string, readonly number[]>> = { "surface-duo-2": [1], "apple-remote-2nd-generation": [1], "google-pixel-fold": [1], "samsung-galaxy-z-fold2": [1], "samsung-galaxy-z-fold4": [1], "samsung-galaxy-z-fold7": [1], "game-boy-advance-agb-001": [1], "apple-usb-mouse": [1], "apple-usb-keyboard": [1], "apple-pro-keyboard": [1], "apple-keyboard-white": [1], "macintosh-plus-keyboard": [1], "macintosh-numeric-keypad": [1], "apple-lisa-mouse": [1], "apple-macintosh-mouse": [1], "apple-mouse-ii": [1], "apple-mouse-iie": [1], "apple-desktop-bus-mouse": [1], "apple-desktop-bus-mouse-ii": [1], "apple-pro-mouse": [1], "apple-mighty-mouse": [1], "amiga-1000-mouse": [1], "family-computer-famicom": [1], "nintendo-ds-ntr-001": [1, 2], "nintendo-3ds-ctr-001": [1, 2], "wii-rvl-001": [0, 1, 2], "nes-controller": [2], "snes-controller": [2], "super-famicom-controller": [2], "famicom-controller-1": [2], "famicom-controller-2": [2], "nokia-2110": [2], "nokia-3110": [2], "nokia-6110": [2], "siemens-c35": [2], "siemens-s25": [2], "ericsson-gh337": [2], "ericsson-ga628": [2], "ericsson-a1018": [2], "ericsson-r320": [2], "google-pixel-9-pro-fold": [1], "siemens-sl45": [2], "treo-650": [2], "treo-600": [2], "treo-700p": [2], "ibm-simon": [2], "timeport-l7089": [2], "google-chromecast-3rd-generation": [1], "google-chromecast-ultra": [1], "pro-display-xdr": [1, 2], "nintendo-switch-2": [1], "palm-i705": [1], "wii-u-gamepad": [2], "treo-270": [2], "treo-300": [2], "ericsson-t28": [2], "ericsson-t39": [2], "ericsson-r380": [2], "microtac": [2], "mobira-cityman-900": [2], "siemens-s10": [0, 2], "siemens-sk65": [0, 1], "htc-dream": [2], "nintendo-switch-oled-model": [1], "next-mouse": [1], "bandai-tamagotchi": [2], "hp-omnibook-300": [0, 1, 2], "surface-pro-12-inch": [1], "surface-pro-12th-edition": [1], "surface-hub-55-inch": [1, 2], "surface-hub-84-inch": [1, 2], "surface-hub-2s": [1, 2], "surface-hub-3": [1, 2], "surface-laptop-13-inch": [1, 2], "surface-laptop-8th-edition-13-inch": [1, 2], "surface-laptop-8th-edition-13-8-inch": [1, 2], "surface-laptop-8th-edition-15-inch": [1, 2], "surface-laptop-ultra": [1, 2], "surface-laptop-se": [1, 2], "dell-xps-13-9343": [1, 2], "sony-vaio-pcg-505": [1, 2], "psion-series-7": [1, 2], "surface-neo": [1, 2], "macbook-pro-with-proled-xdr-display-14-inch": [1, 2], "macbook-pro-with-proled-xdr-display-16-inch": [1, 2], "color-stylewriter-2500": [2], "color-stylewriter-2400": [2], "treo-700w": [2], "v70": [0, 2], "blackberry-6510": [2], "tungsten-w": [2], "palm-vii": [2], "palm-viix": [2], "motorola-pageboy": [2], "treo-180": [2], "treo-180g": [2] };

// Nintendo lists the case thickness separately from the depth over the sticks and triggers.
const OVER_STICKS: Readonly<Record<string, number>> = { "nintendo-switch": 28.4, "nintendo-switch-joy-con-grip": 49.1, "nintendo-switch-lite": 28.4 };

const volume = (g: THREE.BufferGeometry) => {
  const p = g.getAttribute("position");
  let sum = 0;
  const [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  for (let i = 0; i < p.count; i += 3) sum += a.fromBufferAttribute(p, i).dot(b.fromBufferAttribute(p, i + 1).cross(c.fromBufferAttribute(p, i + 2))) / 6;
  return sum;
};

test("every row of the machines made of solids has a description, and every description a row", () => {
  for (const [key] of GADGET_ROWS) assert.ok(GADGETS[key], key);
  for (const key of Object.keys(GADGETS)) assert.ok(listed.has(key), key);
});

test("a mesh made of solids is the size of its row", () => {
  const wrong: string[] = [];
  for (const key of Object.keys(GADGETS)) {
    const size = listed.get(key);
    if (!size) continue;
    const built = buildDevice(key);
    size.forEach((of, side) => {
      // Sony excludes projections. The Vita’s sticks and rear camera add 7.3 mm.
      if (key === "playstation-vita-pch-1000" && side === 1) of += 7.3;
      // The same for the second Vita.
      if (key === "playstation-vita-pch-2000" && side === 1) of += 5.7;
      // The first PSP has a raised analogue disc and battery release.
      if (key === "psp-psp-1000" && side === 1) of += 1.9;
      if (side === 1 && OVER_STICKS[key]) {
        if (built.size[side] !== OVER_STICKS[key]) wrong.push(`${key} side ${side}: mesh ${built.size[side]}, over the sticks ${OVER_STICKS[key]}`);
      }
      else if (LONGER[key]?.includes(side)) {
        if (!(built.size[side] > of)) wrong.push(`${key} side ${side}: mesh ${built.size[side]} is not more than the listed ${of}`);
      }
      else if (Math.abs(built.size[side] - of) > Math.max(1.6, of * 0.06)) wrong.push(`${key} side ${side}: mesh ${built.size[side]}, listed ${of}`);
    });
  }
  assert.deepEqual(wrong, []);
});

test("a machine made of solids gives the same drawing and mesh each time", () => {
  const [key] = GADGET_ROWS[0];
  assert.equal(buildDevice(key).svg(), buildDevice(key).svg());
  assert.deepEqual(buildDevice(key).glb().bytes, buildDevice(key).glb().bytes);
});

test("a skin over outlines is closed and right side out, whichever way its outlines run", () => {
  const plan = roundRect(20, 10, 0);
  const box = skin([atHeight(plan, 0), atHeight(plan, 5)]);
  assert.ok(Math.abs(volume(box) - 1000) < 0.01, `${volume(box)}`);
  const turned = skin([atHeight([...plan].reverse(), 0), atHeight([...plan].reverse(), 5)]);
  assert.ok(Math.abs(volume(turned) - 1000) < 0.01, `${volume(turned)}`);
  // an end that is not convex is cut inside its own outline
  const ell: Point[] = [[0, 0], [10, 0], [10, 4], [4, 4], [4, 10], [0, 10]];
  assert.ok(Math.abs(volume(skin([atHeight(ell, 0), atHeight(ell, 1)])) - 64) < 0.01);
});

test("an outline moved inwards keeps its points and its distance", () => {
  const inner = inset(roundRect(20, 10, 0), 2);
  assert.deepEqual(inner.map(([x, y]) => [Math.abs(Math.round(x * 1000) / 1000), Math.abs(Math.round(y * 1000) / 1000)]), [[8, 3], [8, 3], [8, 3], [8, 3]]);
  for (const [x, y] of inset(circle(10, 40), 1)) assert.ok(Math.abs(Math.hypot(x, y) - 9) < 0.05);
});

test("a cap is as wide as its key and as high as its shape, and rows leave gaps where they say", () => {
  const g = capGeometry(18, 18, { high: 10, side: 2, front: 3, back: 1, dish: 1 });
  g.computeBoundingBox();
  const size = g.boundingBox?.getSize(new THREE.Vector3()) ?? new THREE.Vector3();
  assert.ok(Math.abs(size.x - 18) < 0.01 && Math.abs(size.y - 18) < 0.01 && Math.abs(size.z - 10) < 0.01, size.toArray().join());
  const placed = capsOf({ unit: 10, gap: 1, across: 4, mat: "key", shape: { high: 1, side: 0, front: 0, back: 0 }, rows: [] }, { y: 0, keys: [1, -1, 2] });
  assert.deepEqual(placed.map(({ x, w }) => [x, w]), [[-15, 9], [10, 19]]);
});

test("a direction pad and a round button stand on their face, right side out, as wide as asked", () => {
  for (const [g, w, high] of [[crossPad(20, 7, 3, { rise: 0.5 }), 20, 3.5], [roundButton(5, 3, { dome: -0.4 }), 10, 3], [roundButton(5, 3, { dome: 0.4 }), 10, 3.4]] as const) {
    g.computeBoundingBox();
    const { min, max } = g.boundingBox ?? new THREE.Box3();
    assert.ok(Math.abs(max.x - min.x - w) < 0.01 && Math.abs(min.z) < 0.01 && Math.abs(max.z - high) < 0.06, `${max.toArray()}`);
    assert.ok(volume(g) > 0);
  }
});

test("a controller names every button once, and each goes down by less than it stands out", () => {
  const presses = new Map<string, number>();
  for (const piece of GADGETS["nes-controller"]().pieces) if (piece.is === "solid" && piece.press) for (const name of piece.press.names) presses.set(name, piece.press.travel);
  assert.deepEqual([...presses.keys()].sort(), ["a", "b", "down", "left", "right", "select", "start", "up"]);
  assert.ok([...presses.values()].every((travel) => travel > 0 && travel < 3));
});

test("a cord that trails off a device is in its mesh and left out of its size and its view", () => {
  const { size, glb } = buildDevice("nes-controller");
  assert.ok(size[1] < 54 && glb().size[1] > 100, `${size} ${glb().size}`);
});

test("in a drawing a hidden solid is left out and a nearer one is drawn over a farther one", () => {
  const block = (mat: "gold" | "steel" | "plastic-white", w: number, z: number) => pushed(mat, roundRect(w, w, 0), 5, 0, place(0, w / 2, z));
  const draw = (pieces: ReturnType<typeof block>[]) => {
    const model = gadgetMesh(new Box("t"), { pieces });
    return gadgetDrawing(new Drawing(model), { pieces }).svg();
  };
  const paths = (svg: string) => [...svg.matchAll(/<path d="[^"]*" fill="(#[0-9a-f]+)"/g)].map((m) => m[1]);
  const [near, far, hidden] = [block("steel", 40, 60), block("gold", 60, 0), block("plastic-white", 10, -1)];
  const shown = paths(draw([near, far, hidden]));
  const alone = (piece: typeof near) => new Set(paths(draw([piece])));
  assert.ok(shown.some((fill) => alone(near).has(fill)) && shown.some((fill) => alone(far).has(fill)));
  assert.ok(!shown.some((fill) => alone(hidden).has(fill)));
  assert.ok(alone(near).has(shown[shown.length - 1]));
});

test("a surface looks one way, and a solid's defaults are a detail's", () => {
  const g = surface([[[0, 0, 0], [1, 0, 0]], [[0, 1, 0], [1, 1, 0]]]);
  assert.ok(g.getAttribute("normal").getZ(0) > 0.99);
  assert.equal(solid("steel", g).weight, 0.8);
});

test("a part that comes off and the place it goes into are both on the list, and each says a way in and a way up at right angles", () => {
  const known = new Set(GADGET_ROWS.map(([key]) => key));
  for (const key of Object.keys(GADGET_PLUGS)) assert.ok(known.has(key), key);
  for (const key of Object.keys(GADGET_PLACES)) assert.ok(DEVICES.some((device) => device.key === key), key);
  for (const { into, up } of [...Object.values(GADGET_PLUGS), ...Object.values(GADGET_PLACES).flatMap((places) => Object.values(places))]) {
    assert.equal(Math.hypot(...into), 1);
    assert.equal(Math.hypot(...up), 1);
    assert.equal(into[0] * up[0] + into[1] * up[1] + into[2] * up[2], 0);
  }
});

test("a lid that opens is a group of its machine's own solids, and its hinge has a direction and an angle", () => {
  for (const [key, lids] of Object.entries(GADGET_LIDS)) {
    const groups = new Set(GADGETS[key]().pieces.map((piece) => ("group" in piece ? piece.group : undefined)));
    for (const [name, { axis, turn }] of Object.entries(lids)) {
      assert.ok(groups.has(name), `${key} ${name}`);
      assert.equal(Math.hypot(...axis), 1);
      assert.ok(Math.abs(turn) > 0 && Math.abs(turn) <= 180);
    }
  }
});
