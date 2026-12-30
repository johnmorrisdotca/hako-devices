// The Super Nintendo Entertainment System of 1991, the North American case (SNS-001): about 200 by 242 by 72 mm (wiki.retrotechcollection.com, "Super Famicom"). Its side outline and the places
// of its parts were measured on public-domain photographs (Wikimedia Commons, Nintendo-Super-NES-Console-FL, -FR, -BL and -BR, by Evan-Amos) against that size.
import * as THREE from "three";
import { type DeviceState, openingsOf, openOf } from "../../moving.ts";
import { type DeskSpec, LIFT, onFace, type Piece } from "../desk.ts";
import { turnedOpen } from "../doors.ts";
import { filleted } from "../forms.ts";
import { signed } from "../gadgets/printed.ts";

const W = 200;
const FRONT = 121;
const BACK = -121;
/** The ribbed skirt the case stands on, the low deck at the front, the two raised decks that run back over it, and the flat back third. */
const SKIRT = 10;
const DECK = 50;
const RAIL = 55;
const REAR = 68;
/** The ridge across the middle: it starts at a short step up from the deck, arches to the top of the machine and ends in a small step down to the back. */
const RIDGE = { front: 6, peak: -22, back: -62, top: 72, start: 62, end: 70 };
const arch = (z: number) => RIDGE.top - (z > RIDGE.peak ? (RIDGE.top - RIDGE.start) * ((z - RIDGE.peak) / (RIDGE.front - RIDGE.peak)) ** 2 : (RIDGE.top - RIDGE.end) * ((z - RIDGE.peak) / (RIDGE.back - RIDGE.peak)) ** 2);
const over = Array.from({ length: 11 }, (_, k): [number, number] => {
  const z = RIDGE.front + ((RIDGE.back - RIDGE.front) * k) / 10;
  return [z, arch(z)];
});

/** The case from the side, over a line across the ridge from its front to its back. */
const caseOver = (line: readonly [number, number][]): [number, number][] => [...filleted([[BACK, SKIRT], [FRONT, SKIRT], [FRONT, DECK, 4], [12, DECK, 2]], 4).slice(0, -1), ...line, ...filleted([[RIDGE.back, RIDGE.end], [RIDGE.back, REAR], [BACK, REAR, 6], [BACK, SKIRT]], 4).slice(1, -1)];
const rail = filleted(
  [
    [FRONT + 3, SKIRT + 1],
    [FRONT + 3, RAIL, 4],
    [9, RAIL],
    [9, SKIRT + 1],
  ],
  4,
);
/** A thin line over the ridge: one side of the door a cartridge goes through. */
const seam: [number, number][] = [...over.map(([z, y]): [number, number] => [z, y + 0.15]), [RIDGE.back, RIDGE.end - 1], [RIDGE.front, RIDGE.start - 1]];
/** The frame of a line lying across the ridge at `z`. */
const onRidge = (z: number) => {
  const dz = 0.5;
  return onFace("top", 0, new THREE.Matrix4().makeTranslation(0, arch(z), z).multiply(new THREE.Matrix4().makeRotationX(Math.atan((arch(z - dz) - arch(z + dz)) / (2 * dz)))));
};

const deck = onFace("top", DECK);
const front = onFace("front", FRONT);
const nose = onFace("front", FRONT + 3);
const back = onFace("back", BACK);
/** The gaps between the small ribs of the bottom edge. */
const ribs = (face: "front" | "back" | "left" | "right", at: number, cols: number): Piece => onFace(face, at).mark("dark", 0, 4.8, 4.2, 9, { cols, gap: 9.8, mat: "plastic-mid-grey" });

/** One raised deck: the purple slide against the step, with its lip in front and the dish a thumb sits in, and at the front the socket a controller plugs into, under the seam. */
const side = (x: number): Piece[] => [
  { is: "side", mat: "plastic-light-grey", points: rail, x, w: 53, edge: 2.5, round: 3, smooth: true, fine: true },
  { is: "block", mat: "slider-purple", x, z: 22.5, w: 53, d: 21, r: 2, y0: RAIL - 0.5, y1: RAIL + 4.4, fine: true },
  { is: "block", mat: "slider-purple-light", x, z: 32, w: 53, d: 3, r: 1, y0: RAIL, y1: RAIL + 5.4, fine: true },
  onFace("top", RAIL + 4.4).mark("dark", x, 20.5, 41, 9, { r: 4.5, mat: "slider-purple-dark" }),
  signed("console-white", x < 0 ? "POWER" : "RESET", 3.1, new THREE.Matrix4().makeTranslation(x, RAIL + 4.4, 27.6), { wide: 15, weight: 0.16 }),
  nose.mark("dark", x, 32, 52, 0.6, { mat: "grey-shade" }),
  nose.mark("shell", x, 22, 44, 14, { r: 7, mat: "plastic-mid-grey" }),
  nose.mark("slot", x - 7, 22, 19, 6, { r: 1.2, over: 1 }),
  nose.mark("slot", x + 11.5, 22, 12, 6, { r: 3, over: 1 }),
];

/** The strip of the ridge that is the door over the slot. */
const DOOR = { half: 68, front: -18.8, back: -39.8 };
const doorLine = Array.from({ length: 7 }, (_, k): [number, number] => {
  const z = DOOR.front - 0.4 + ((DOOR.back - DOOR.front + 1.2) * k) / 6;
  return [z, arch(z)];
});

const CASE: Piece[] = [
  // the skirt, ribbed all the way round
  { is: "block", mat: "plastic-light-grey", x: 0, z: 0, w: W - 6, d: FRONT - BACK - 6, r: 5, y0: 0, y1: SKIRT + 1 },
  ribs("right", W / 2 - 3, 17),
  ribs("left", -W / 2 + 3, 17),
  ribs("front", FRONT - 3, 13),
  ribs("back", BACK + 3, 13),
];
const BODY: Piece = { is: "side", mat: "plastic-light-grey", points: caseOver(over), w: W, edge: 5, round: 3, smooth: true };

const ridgeHeight = (z: number) => {
  const i = over.findIndex(([at]) => at <= z);
  const [a, y] = over[i - 1];
  const [b, end] = over[i];
  return y + ((z - a) * (end - y)) / (b - a);
};

const DETAILS: Piece[] = [
  ...side(-42.5),
  ...side(42.5),
  // between the raised decks: the grey eject panel, flush with the deck, from the step forward
  deck.mark("panel", 0, 38, 31, 52, { mat: "plastic-mid-grey" }),
  signed("console-white", "EJECT", 3, new THREE.Matrix4().makeTranslation(0, DECK + LIFT.panel, 58), { wide: 13 }),
  signed("grey-shade", "Nintendo", 3.6, new THREE.Matrix4().makeTranslation(73, REAR, -103), { wide: 28 }),
  signed("grey-shade", "SUPER NINTENDO", 6.5, new THREE.Matrix4().makeTranslation(-34, 0, -8), { wide: 50, weight: 0.11, lean: 0.18, fine: true, on: (_, z) => ridgeHeight(z - 8) }),
  signed("console-white", "ENTERTAINMENT SYSTEM", 2, new THREE.Matrix4().makeTranslation(-34, 0, -2.2), { wide: 50, on: (_, z) => ridgeHeight(z - 2.2) }),
  // the front of the case itself: the seam, and the lamp at the left
  front.mark("dark", -84.5, 32, 29, 0.6, { mat: "grey-shade" }),
  front.mark("dark", 0, 32, 30, 0.6, { mat: "grey-shade" }),
  front.mark("dark", 84.5, 32, 29, 0.6, { mat: "grey-shade" }),
  front.mark("light", -86, 39, 2.6, 2.6, { mat: "led-red" }),
  onFace("right", W / 2).mark("dark", 0, 32, FRONT - BACK - 12, 0.6, { mat: "grey-shade" }),
  onFace("left", -W / 2).mark("dark", 0, 32, FRONT - BACK - 12, 0.6, { mat: "grey-shade" }),
  // on the ridge, curved with it: the two sides of its middle, and across that the line along the front of the door over the slot and the gap along its back
  { is: "side", mat: "grey-shade", points: seam, x: -68, w: 0.6, smooth: true, fine: true },
  { is: "side", mat: "grey-shade", points: seam, x: 68, w: 0.6, smooth: true, fine: true },
  onRidge(DOOR.front).mark("dark", 0, 0, 2 * DOOR.half, 0.6, { mat: "grey-shade" }),
  onRidge(DOOR.back).mark("slot", 0, 0, 2 * DOOR.half, 1),
  // the back, as seen from behind: the row of vents, and the bay with the picture socket, the aerial socket, its channel switch and power
  back.mark("slot", 0, 47, 3, 20, { cols: 15, gap: 5.5 }),
  back.mark("dark", -52, 32, 90, 0.6, { mat: "grey-shade" }),
  back.mark("panel", 47, 21.5, 100, 20, { r: 1.5, mat: "grey-shade" }),
  back.mark("slot", 14, 22, 26, 9, { r: 1.5, open: { tongue: [20, 2, 0, 12] } }),
  back.round("metal", 42, 20, 8),
  back.round("slot", 42, 20, 3.6, { over: 1, open: {} }),
  back.mark("slot", 56, 19, 6, 3),
  back.round("slot", 80, 19, 8, { open: { pins: [1] } }),
];

/** The two short lines across the door near its ends. */
const TICKS: Piece[] = [-44, 44].map((x) => onRidge((DOOR.front + DOOR.back) / 2).mark("dark", x, 0, 0.6, DOOR.front - DOOR.back - 2, { mat: "grey-shade" }));

export const SUPER_NINTENDO_SNS_001: DeskSpec = { pieces: [...CASE, BODY, ...DETAILS, ...TICKS] };

/** The console with its door as a part of its own, hinged along its front edge: a cartridge pushes it down against the front wall of the well. The well is judged; nobody shows it from inside. */
export function superNintendoLive(state: DeviceState): DeskSpec {
  const opening = openingsOf("super-nintendo-entertainment-system-sns-001").door;
  const open = openOf(state, "door");
  const frame = turnedOpen(opening, open);
  const floor = 42;
  const ridge = (from: number, to: number) => [[from, arch(from)] as [number, number], ...over.filter(([z]) => z < from && z > to), [to, arch(to)] as [number, number]];
  const cut: [number, number][] = [...ridge(RIDGE.front, DOOR.front), [DOOR.front - 0.01, floor], [DOOR.back + 0.01, floor], ...ridge(DOOR.back, RIDGE.back)];
  const side = (x: number, w: number, points: [number, number][], ends: [number, number]): Piece => ({ is: "side", mat: "plastic-light-grey", points, x, w, ends, edge: 5, round: 3, smooth: true, only: "mesh" });
  const wide = W / 2 - DOOR.half;
  const inside = onFace("top", floor);
  const middle = (DOOR.front + DOOR.back) / 2;
  // pushed down it is out of sight behind the front edge of the well
  const seen = open * opening.angle < 40 ? {} : ({ only: "mesh" } as const);
  return {
    pieces: [
      ...CASE,
      { ...BODY, only: "drawing" },
      side(-DOOR.half - wide / 2, wide, caseOver(over), [5, 0]),
      side(0, 2 * DOOR.half, caseOver(cut), [0, 0]),
      side(DOOR.half + wide / 2, wide, caseOver(over), [0, 5]),
      ...DETAILS,
      { ...inside.mark("slot", 0, middle, 2 * DOOR.half, DOOR.front - DOOR.back), only: "mesh" },
      { is: "block", mat: "matt-black", x: 0, z: middle, w: 98, d: 8, r: 0.6, y0: floor, y1: floor + 9, only: "mesh" },
      { ...onRidge(middle).mark("slot", 0, 0, 2 * DOOR.half, DOOR.front - DOOR.back), only: "drawing" },
    ],
    parts: [
      {
        node: "open-door",
        at: [...opening.hinge.at],
        extras: { open: { name: "door", axis: opening.hinge.axis, angle: opening.angle, at: open, sound: opening.sound ?? null } },
        pieces: [{ is: "side", mat: "plastic-light-grey", points: [...doorLine, ...[...doorLine].reverse().map(([z, y]): [number, number] => [z, y - 1.6])], w: 2 * DOOR.half - 0.8, smooth: true, fine: true, frame, ...seen }, ...TICKS.map((tick) => ({ ...tick, frame: frame.clone().multiply(tick.frame as THREE.Matrix4), ...seen }))],
        swing: { axis: [...opening.hinge.axis], shut: (-open * opening.angle * Math.PI) / 180, open: ((1 - open) * opening.angle * Math.PI) / 180 },
      },
    ],
  };
}
