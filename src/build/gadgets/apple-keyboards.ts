// Apple's desk keyboards: each a case that rises towards the back, its key blocks written out row by row.
import type { Vec3 } from "../kit.ts";
import { type CapLayout, type CapRow, type CapShape, caps } from "../caps.ts";
import type { LegendSet } from "../legends.ts";
import type { Material } from "../materials.ts";
import { atHeight, circle, facing, type Gadget, inset, type Piece, place, pushed, roundRect, sheet, skin, solid, stud, wire } from "../solid.ts";

const { atan2, PI } = Math;
const U = 19.05;

/** A block of keys: where its middle sits (mm, +z towards the typist), how many units across, and its rows from the back. A token is a key's name, `name:wide`, `name:wide:deep`, `_wide` for a gap, or `=name` for a key with nothing written. */
export interface Block {
  x: number;
  z: number;
  across: number;
  rows: readonly string[];
}

export interface Board {
  /** Width, depth, and the case's height at its front and its back. */
  size: readonly [number, number, number, number];
  corner: number;
  body: Material;
  caps: Material;
  /** What shows between the keys. */
  well: Material;
  shape: CapShape;
  travel: number;
  legends: LegendSet;
  unit?: number;
  gap?: number;
  blocks: readonly Block[];
  extra?: (on: (x: number, z: number, lift?: number) => ReturnType<typeof place>, top: (z: number) => number) => Piece[];
}

const TALL: CapShape = { high: 8.6, side: 2.4, front: 3.2, back: 1.4, dish: 0.8, lean: 0.6, round: 1.2 };
const LOW: CapShape = { high: 5.6, side: 1.8, front: 2, back: 1.2, dish: 0.5, round: 1.4 };
const FLAT: CapShape = { high: 1.6, side: 0.5, front: 0.5, back: 0.5, round: 2 };

/** A block's rows as the layouts the caps are built from. */
function layoutOf(board: Board, block: Block): CapLayout[] {
  const unit = board.unit ?? U;
  const rows: CapRow[] = [];
  const bare: CapRow[] = [];
  block.rows.forEach((line, i) => {
    const y = ((block.rows.length - 1) / 2 - i) * unit;
    const keys: number[] = [];
    const names: string[] = [];
    let at = 0;
    for (const token of line.split(" ")) {
      if (token.startsWith("_")) {
        keys.push(-Number(token.slice(1)));
        at += Number(token.slice(1));
        continue;
      }
      const [name, wide = "1", deep = "1"] = token.split(":");
      const w = Number(wide);
      if (name.startsWith("=") || deep !== "1") {
        const one: CapRow = { y: y - ((Number(deep) - 1) * unit) / 2, from: at, keys: [w], deep: Number(deep) * unit, names: [name.replace("=", "")] };
        (name.startsWith("=") ? bare : rows).push(one);
        keys.push(-w);
      } else {
        keys.push(w);
        names.push(name);
      }
      at += w;
    }
    if (names.length > 0) rows.push({ y, keys, names });
  });
  const layout: CapLayout = { unit, gap: board.gap ?? 1.3, across: block.across, mat: board.caps, shape: board.shape, travel: board.travel, legends: board.legends, rows };
  return bare.length > 0 ? [layout, { ...layout, legends: undefined, rows: bare }] : [layout];
}

export function keyboard(board: Board): Gadget {
  const [w, d, front, back] = board.size;
  const unit = board.unit ?? U;
  const top = (z: number) => front + ((back - front) * (d / 2 - z)) / d;
  const slope = (atan2(back - front, d) * 180) / PI;
  /** A frame lying on the top of the case at (x, z): +Z out of it, +Y towards the back. */
  const on = (x: number, z: number, lift = 0) => facing.top(x, top(z) + lift, z).multiply(place(0, 0, 0, slope, 0, 0));
  const plan = roundRect(w, d, board.corner, 4);
  const low = Math.min(front, back);
  const ring = (by: number, y: (z: number) => number): Vec3[] => atHeight(inset(plan, by), 0).map(([x, , z]) => [x, y(z), z]);
  const ease = Math.min(1.2, low / 4);
  const shell = skin([ring(ease + 0.3, () => 0), ring(0, () => ease), ring(0, (z) => top(z) - ease), ring(ease, (z) => top(z))], 30);
  return {
    pieces: [
      solid(board.body, shell, place(), { weight: 1.6, crease: 18 }),
      ...board.blocks.flatMap((block): Piece[] => [
        sheet(board.well, roundRect(block.across * unit + 1.4, block.rows.length * unit + 1.4, 2, 3), on(block.x, block.z), { weight: 0.6, only: block.rows.length > 1 ? undefined : "mesh" }),
        ...layoutOf(board, block).flatMap((layout) => caps(layout, on(block.x, block.z, 0.1))),
      ]),
      ...(board.extra?.(on, top) ?? []),
      ...[-1, 1].flatMap((sx) => [-1, 1].map((sz) => stud("rubber", 6, 0.8, 0.2, facing.bottom(sx * (w / 2 - 18), 0.1, sz * (d / 2 - 14)), {}, 14))),
    ],
    prints: [{ id: "front", at: [0, front * 0.55, d / 2 + 0.2], turn: [0, 0, 0], w: Math.min(120, w / 2), h: Math.min(8, front * 0.6) }],
  };
}

/** A socket let into a face: a round one for the Desktop Bus, a flat one otherwise. */
const roundSocket = (at: ReturnType<typeof place>): Piece[] => [sheet("plastic-grey", circle(6.4, 24), at, { weight: 0.6, only: "mesh" }), sheet("hole", circle(4.2, 20), at, { lift: 0.1, weight: 0.5, only: "mesh" })];
const badge = (at: ReturnType<typeof place>): Piece => sheet("band-grey", roundRect(11, 11, 2, 3), at, { weight: 0.5, only: "mesh" });
const usbLead = (mat: Material, y: number, z: number): Piece[] => [wire(mat, [[0, y, z + 1], [0, y, z - 8]], 3.2, { weight: 0.8 }), wire(mat, [[0, y, z - 7], [0, y - 2, z - 18], [4, 2.4, z - 32], [16, 2, z - 44], [34, 2, z - 48]], 2, { weight: 1 })];
const coil = (mat: Material, y: number, z: number, x: number): Piece[] => {
  const turns = 14;
  const points: Vec3[] = [[x, y, z]];
  for (let k = 0; k <= turns * 8; k++) {
    const t = k / (turns * 8);
    const a = 2 * PI * turns * t;
    points.push([x + 62 * t * t, 5 + 3.6 * Math.sin(a), z - 10 - 46 * t + 3.6 * Math.cos(a)]);
  }
  return [wire(mat, points, 1.5, { weight: 0.7 }, 180, 5)];
};

const DIGITS = "backquote 1 2 3 4 5 6 7 8 9 0 minus equal";
const QWERTY = "q w e r t y u i o p bracket-left bracket-right";
const HOME = "a s d f g h j k l semicolon quote";
const BOTTOM = "z x c v b n m comma period slash";
const PAD = ["numpad-clear numpad-equal numpad-divide numpad-multiply", "numpad7 numpad8 numpad9 numpad-add", "numpad4 numpad5 numpad6 numpad-subtract", "numpad1 numpad2 numpad3 numpad-enter:1:2", "numpad0:2 numpad-decimal"];
const OLD_PAD = ["numpad-clear numpad-equal numpad-divide numpad-multiply", "numpad7 numpad8 numpad9 numpad-subtract", "numpad4 numpad5 numpad6 numpad-add", "numpad1 numpad2 numpad3 numpad-enter:1:2", "numpad0:2 numpad-decimal"];

/** The keyboard with a number pad that came with the Macintosh Plus: taupe keys in a beige case, arrows among them. Measured from a photograph of its top against the 19.05 mm from key to key. */
export const macPlusKeyboard = (): Gadget =>
  keyboard({
    size: [390, 146, 22, 38], corner: 9, body: "case-beige", caps: "key-taupe", well: "plastic-char", shape: TALL, travel: 3.5, legends: "compact",
    blocks: [
      { x: -44, z: 2, across: 14.5, rows: [`${DIGITS} backspace:1.5`, `tab:1.5 ${QWERTY} =return`, `caps-lock:1.75 ${HOME} return:1.75`, `shift:2.25 ${BOTTOM} shift-right:1.25 arrow-up`, "option:1.5 command:1.75 space:7.25 backslash arrow-left arrow-right arrow-down"] },
      { x: 142, z: 2, across: 4, rows: OLD_PAD },
    ],
    extra: (on, top) => [...coil("case-beige", 9, -73, -110), sheet("hole", roundRect(13, 11, 1, 2), facing.back(-110, top(-73) / 2, -73.1), { weight: 0.6 }), badge(on(-170, 58))],
  });

/** The separate number pad of the first Macintosh. Measured from a photograph of its top against the 19.05 mm from key to key. */
export const macNumericKeypad = (): Gadget =>
  keyboard({
    size: [110, 144, 22, 38], corner: 9, body: "case-beige", caps: "key-taupe", well: "plastic-char", shape: TALL, travel: 3.5, legends: "compact",
    blocks: [{ x: 0, z: -3, across: 4, rows: ["numpad-clear numpad-subtract numpad-add numpad-multiply", "numpad7 numpad8 numpad9 numpad-divide", "numpad4 numpad5 numpad6 numpad-comma", "numpad1 numpad2 numpad3 numpad-enter:1:2", "numpad0:2 numpad-decimal"] }],
    extra: (_, top) => [...coil("case-beige", 9, -72, -20), sheet("hole", roundRect(13, 11, 1, 2), facing.back(-20, top(-72) / 2, -72.1), { weight: 0.6 })],
  });

const powerKey = (at: ReturnType<typeof place>, mat: Material, w: number, h: number): Piece[] => [
  sheet("plastic-grey", roundRect(w + 2.4, h + 2.4, 2, 3), at, { weight: 0.6 }),
  { ...sheet(mat, roundRect(w, h, 1.4, 2), at, { lift: 2, weight: 1 }), press: { names: ["power"], travel: 1.4 } },
  sheet("plastic-grey", [[-w * 0.32, 0], [-w * 0.18, h * 0.24], [-w * 0.18, -h * 0.24]], at, { lift: 2.1, weight: 0.4 }),
];

/** What sits on the Desktop Bus keyboards at both ends: a socket in each side. */
const sideSockets = (w: number, y: number, z: number): Piece[] => [-1, 1].flatMap((s) => roundSocket((s > 0 ? facing.right : facing.left)(s * (w / 2 + 0.05), y, z)));

const compactAdb = (size: Board["size"], body: Material, key: Material, rows: readonly string[], xs: readonly [number, number], z: number): Board => ({
  size, corner: 5, body, caps: key, well: "console-mist", shape: TALL, travel: 3.5, legends: "compact",
  blocks: [{ x: xs[0], z, across: 14.5, rows }, { x: xs[1], z, across: 4, rows: OLD_PAD }],
});
const M0116_ROWS = [`escape ${DIGITS.slice(10)} delete:1.5`, `tab:1.5 ${QWERTY} =return`, `control:1.75 ${HOME} return:1.75`, `shift:2.25 ${BOTTOM} shift-right:2.25`, "caps-lock option command:1.75 backquote space:4.75 backslash arrow-left arrow-right arrow-down arrow-up"];

/** The Apple Keyboard of 1987 (M0116). Measured from a photograph of its top against the 19.05 mm from key to key. */
export const appleKeyboardM0116 = (): Gadget => {
  const board = compactAdb([421, 144, 21, 36], "console-cream", "console-white", M0116_ROWS, [-48.4, 147.7], 12.6);
  return keyboard({ ...board, extra: (on) => [...powerKey(on(-73, -51, 0.1), "console-white", 37, 16), badge(on(-191, 40)), ...sideSockets(421, 12, -40)] });
};

/** The keyboard of the Apple IIGS, the first for the Desktop Bus: the M0116's keys in a smaller case. Size from the Smithsonian's record. */
export const desktopBusKeyboard = (): Gadget => {
  const board = compactAdb([382, 126, 15, 23], "case-beige", "console-cream", M0116_ROWS, [-41, 143], 7);
  return keyboard({ ...board, unit: 18.6, extra: (on) => [sheet("plastic-tan", roundRect(20, 8, 1.5, 2), on(-90, -52), { lift: 1.6, weight: 0.8 }), badge(on(-155, -50)), ...sideSockets(382, 8, -36)] });
};

/** The Apple Keyboard II, with the strip along its back that carries the power key. */
export const appleKeyboardII = (): Gadget => {
  const board = compactAdb([420, 150, 17, 33], "console-cream", "console-white", [`${DIGITS} delete:1.5`, `tab:1.5 ${QWERTY} backslash`, `caps-lock:1.75 ${HOME} return:1.75`, `shift:2.25 ${BOTTOM} shift-right:2.25`, "control option:1.25 command:2 space:5.25 escape arrow-left arrow-right arrow-down arrow-up"], [-48, 148], 14);
  return keyboard({
    ...board,
    extra: (on) => [
      pushed("console-cream", roundRect(322, 24, 3, 3), 4, 1, on(-20, -62, -0.5), { weight: 1.2 }),
      ...powerKey(on(-74, -62, 3.6), "console-white", 36, 13),
      badge(on(-130, -62, 3.6)),
      ...sideSockets(420, 10, -45),
    ],
  });
};

/** The left edge of the extended keyboards' main keys. */
const LEFT = -75 - 7.5 * U;
const extendedBlocks: readonly Block[] = [
  { x: LEFT + 0.5 * U, z: -45, across: 1, rows: ["escape"] },
  ...[1, 5, 9].map((n, i): Block => ({ x: LEFT + (4 + 4.5 * i) * U, z: -45, across: 4, rows: [[0, 1, 2, 3].map((k) => `f${n + k}`).join(" ")] })),
  { x: 104, z: -45, across: 3, rows: ["f13 f14 f15"] },
  { x: -75, z: 31, across: 15, rows: [`${DIGITS} delete:2`, `tab:1.5 ${QWERTY} backslash:1.5`, `caps-lock:1.75 ${HOME} return:2.25`, `shift:2.25 ${BOTTOM} shift-right:2.75`, "control:1.5 option:1.25 command:1.5 space:6.5 command-right:1.5 option-right:1.25 control-right:1.5"] },
  { x: 104, z: 31 - 1.5 * U, across: 3, rows: ["help home page-up", "forward-delete end page-down"] },
  { x: 104, z: 31 + U, across: 1, rows: ["arrow-up"] },
  { x: 104, z: 31 + 2 * U, across: 3, rows: ["arrow-left arrow-down arrow-right"] },
  { x: 184, z: 31, across: 4, rows: PAD },
];
const extended = (body: Material, key: Material, corner: number, lamps: Material): Gadget =>
  keyboard({
    size: [475, 195, 22, 37], corner, body, caps: key, well: "console-mist", shape: LOW, travel: 3.6, legends: "compact", blocks: extendedBlocks,
    extra: (on) => [
      ...powerKey(on(204, -45, 0.1), key, 17, 15),
      ...[150, 163, 176].map((x) => sheet(lamps, roundRect(7, 2, 0.8, 2), on(x, -52), { weight: 0.5, only: "mesh" })),
      badge(on(-221, 62)),
      ...sideSockets(475, 14, -60),
    ],
  });
/** The Apple Extended Keyboard (M0115), 475 by 195 by 40 mm, as the Smithsonian gives its successor. */
export const extendedKeyboard = (): Gadget => extended("case-beige", "console-cream", 4, "plastic-grey");
/** The Extended Keyboard II: the same keys in a paler, rounder case. 475 by 195 by 40 mm (Smithsonian). */
export const extendedKeyboardII = (): Gadget => extended("console-cream", "console-white", 9, "visor-green");
