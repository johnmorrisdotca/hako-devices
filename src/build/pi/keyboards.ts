// The computers inside a keyboard: 286 by 122 by 23 mm from their published drawing: white keys on a white deck, a band round the foot (red on the 400), the deck
// sloping up to the back, and the sockets in a row along the back. Every key goes down in the live view. No mark on any key.
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import type { DeviceState } from "../../moving.ts";
import { placeKeys } from "../key-caps.ts";
import { box, type Box, disc, type Material, rbox, roundedSquare, slab } from "../kit.ts";
import { laptopKeys } from "../laptop-keys.ts";

const W = 286;
const D = 122;
const BACK = 23;
const FRONT = 12.5;
const SLOPE = (Math.atan2(BACK - FRONT, D) * 180) / Math.PI;

/** The body: the outline raised to the slope. */
function shell() {
  const g = slab(roundedSquare(W, D, 9, 8), BACK - 3, 2.2, { curve: 8, bevelSeg: 3 });
  const pos = g.getAttribute("position");
  const top = BACK - 3;
  for (let i = 0; i < pos.count; i++) {
    const t = pos.getY(i) / top;
    const height = FRONT - 3 + ((BACK - FRONT) * (D / 2 - pos.getZ(i))) / D;
    pos.setY(i, t * height);
  }
  g.deleteAttribute("normal");
  return toCreasedNormals(g, (35 * Math.PI) / 180);
}

/** The keys of each model, from the back of the deck's slope, in millimetres. */
export function piKeys(layout: "pi400" | "pi500") {
  const board = laptopKeys({ u: 18.1, gap: 2.6, layout });
  const back = -board.d / 2 + 4;
  return { keys: board.keys.map((key) => ({ ...key, z: back + key.z })), w: board.w, d: board.d, z: back + board.d / 2 };
}
/** How high the caps stand on the deck and how far they go down. */
export const PI_CAPS = { rise: 2.4, travel: 1.9 };

/** One keyboard deck, with its lights over the right-hand keys. The whole deck is drawn on the slope. */
function keyboardComputer(m: Box, { band, layout, lights }: { band: Material; layout: "pi400" | "pi500"; lights: readonly (readonly [number, "led-power" | "led-red"])[] }, state?: DeviceState) {
  m.add(band, slab(roundedSquare(W, D, 9, 8), 3.6, 0.8, { curve: 8, bevelSeg: 2 }), [0, 0, 0]);
  m.add("pi-deck", shell(), [0, 3, 0]);
  const middle = (FRONT + BACK) / 2;
  const frame = new THREE.Matrix4().makeTranslation(0, middle, 0).multiply(new THREE.Matrix4().makeRotationX((SLOPE * Math.PI) / 180));
  const board = piKeys(layout);
  // the gap the keys stand in shows as a soft grey well
  m.add("plastic-light-grey", rbox(board.w + 3, 0.3, board.d + 3, 3, 1), [0, 0.03, board.z], [0, 0, 0], { frame });
  placeKeys(m, board.keys, frame.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.25, 0)), { ...PI_CAPS, cap: "pi-cap", around: "grey-shade", legends: "pi" }, state);
  // the lights, in the gap the top row leaves behind it
  for (const [x, material] of lights) m.add(material, disc(0.8, 12), [x, 0.3, board.z - board.d / 2 - 2], [-90, 0, 0], { frame });
  return m;
}

/** A row of the same sockets along the back, whose face is at z = -D/2. `seen` runs left to right for someone behind the box. */
function back(m: Box, list: readonly (readonly [number, number, number])[]) {
  const b = -D / 2;
  const y = 11.5;
  for (const [seen, w, h] of list) m.add("hole", rbox(w, h, 1, Math.min(w, h) / 2 - 0.1, 2), [-seen, y, b + 0.3]);
}

const SOCKETS: readonly (readonly [number, number, number])[] = [
  [-95, 52, 6], // the 40-pin header's opening
  [-48, 13, 2.2], // the card
  [-30, 7, 3.2], // two micro HDMI
  [-17, 7, 3.2],
  [-3, 9, 3.4], // USB-C
  [14, 14, 6], // USB
  [32, 14, 6],
  [50, 14, 6],
  [72, 16, 13], // network
];

/** The keyboard computer of 2020. */
export function pi400(m: Box, state?: DeviceState) {
  keyboardComputer(m, {
    band: "foot-red",
    layout: "pi400",
    lights: [
      [92, "led-power"],
      [100, "led-red"],
      [108, "led-power"],
    ],
  }, state);
  m.printFace("deck", [0, 13, D / 2 + 0.05], [0, 0, 0], 80, 6);
  back(m, SOCKETS);
  m.add("usb-blue", box(11, 1.8, 0.6), [-14, 10.6, -D / 2 - 0.1]);
  m.add("usb-blue", box(11, 1.8, 0.6), [-32, 10.6, -D / 2 - 0.1]);
  return m;
}

/** The keyboard computer of 2024. */
export function pi500(m: Box, state?: DeviceState) {
  keyboardComputer(m, { band: "pi-deck", layout: "pi500", lights: [[104, "led-power"]] }, state);
  m.printFace("deck", [0, 13, D / 2 + 0.05], [0, 0, 0], 80, 6);
  back(m, SOCKETS);
  m.add("usb-blue", box(11, 1.8, 0.6), [-32, 10.6, -D / 2 - 0.1]);
  m.add("usb-blue", box(11, 1.8, 0.6), [-50, 10.6, -D / 2 - 0.1]);
  return m;
}
