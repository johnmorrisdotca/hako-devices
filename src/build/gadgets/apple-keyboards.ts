// Apple's desk keyboards: each a case that rises towards the back, its key blocks written out row by row.
import type { Vec3 } from "../kit.ts";
import { type CapLayout, type CapRow, type CapShape, caps } from "../caps.ts";
import type { LegendSet } from "../legends.ts";
import type { Material } from "../materials.ts";
import { atHeight, bar, circle, facing, type Gadget, inset, type Piece, place, pushed, roundRect, sheet, skin, solid, stud, trailing, wire } from "../solid.ts";

const { atan2, PI } = Math;
const U = 19.05;

/** A block of keys: where its middle sits (mm, +z towards the typist), how many units across, and its rows from the back. A token is a key's name, `name:wide`, `name:wide:deep`, `_wide` for a gap, or `=name` for a key with nothing written. */
export interface Block {
  x: number;
  z: number;
  across: number;
  rows: readonly string[];
  /** Front to back of its keys, in units, when that is not one. */
  deep?: number;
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
  /** One plate of the well's material over the whole top, in place of one under each block. */
  plate?: boolean;
  /** A case that is a plate this thick lying on a slope, not a wedge down to the desk. */
  thick?: number;
  extra?: (on: (x: number, z: number, lift?: number) => ReturnType<typeof place>, top: (z: number) => number) => Piece[];
}

const TALL: CapShape = { high: 8.6, side: 2.4, front: 3.2, back: 1.4, dish: 0.8, lean: 0.6, round: 1.2 };
const LOW: CapShape = { high: 5.6, side: 1.8, front: 2, back: 1.2, dish: 0.5, round: 1.4 };
const FLAT: CapShape = { high: 1.6, side: 0.5, front: 0.5, back: 0.5, round: 2 };

/** A block's rows as the layouts the caps are built from. */
export function layoutOf(board: Board, block: Block): CapLayout[] {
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
    if (names.length > 0) rows.push({ y, keys, names, ...(block.deep ? { deep: block.deep * unit } : {}) });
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
  const plan = roundRect(w, d, board.corner, 2);
  const low = Math.min(front, back);
  const ring = (by: number, y: (z: number) => number): Vec3[] => atHeight(inset(plan, by), 0).map(([x, , z]) => [x, y(z), z]);
  const ease = Math.min(1.2, (board.thick ?? low) / 4);
  const under = (z: number) => (board.thick ? Math.max(0, top(z) - board.thick) : 0);
  const shell = skin([ring(ease + 0.3, under), ring(0, (z) => under(z) + ease), ring(0, (z) => top(z) - ease), ring(ease, (z) => top(z))], 30);
  return {
    pieces: [
      solid(board.body, shell, place(), { weight: 1.6, crease: 18 }),
      ...(board.plate ? [sheet(board.well, roundRect(w - 1.6, d - 1.6, board.corner, 3), on(0, 0), { weight: 0.6, only: "mesh" })] : []),
      ...board.blocks.flatMap((block): Piece[] => [
        // under a whole plate, the block's own outline is left for the drawing
        ...(board.plate && block.rows.length === 1 ? [] : [sheet(board.well, roundRect(block.across * unit + 1.4, block.rows.length * unit * (block.deep ?? 1) + 1.4, 2, 3), on(block.x, block.z), { weight: 0.6, only: board.plate ? "drawing" : block.rows.length > 1 && board.body !== "clear-shell" ? undefined : "mesh" })]),
        ...layoutOf(board, block).flatMap((layout) => caps(layout, on(block.x, block.z, 0.1))),
      ]),
      ...(board.extra?.(on, top) ?? []),
      ...[-1, 1].flatMap((sx) => (board.thick ? [1] : [-1, 1]).map((sz) => stud("rubber", 6, 0.8, 0.2, facing.bottom(sx * (w / 2 - 18), board.thick ? under(sz * (d / 2 - 14)) + 0.1 : 0.1, sz * (d / 2 - 14)), { only: "mesh" }, 14))),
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

/** The number pad of the full keyboards, under a row of four keys of their own. */
const FULL_ROWS = [`${DIGITS} delete:2`, `tab:1.5 ${QWERTY} backslash:1.5`, `caps-lock:1.75 ${HOME} return:2.25`, `shift:2.25 ${BOTTOM} shift-right:2.75`];
const FUNCTION_GROUPS = (left: number, z: number, unit: number): Block[] => [
  { x: left + 0.5 * unit, z, across: 1, rows: ["escape"] },
  ...[1, 5, 9].map((n, i): Block => ({ x: left + (4 + 4.5 * i) * unit, z, across: 4, rows: [[0, 1, 2, 3].map((k) => `f${n + k}`).join(" ")] })),
];
/** The tray seen through a clear case, under the keys. */
const tray = (mat: Material, w: number, d: number): Piece => pushed(mat, roundRect(w, d, 5, 3), 4, 0.6, facing.top(0, 2, 0), { only: "mesh" });
/** The rod along the back of the clear keyboards, on its two white ends. */
const rod = (w: number, y: number, z: number): Piece[] => [
  wire("clear-shell", [[-w / 2, y, z], [w / 2, y, z]], 4.6, { weight: 0.9 }),
  ...[-1, 1].map((s) => wire("plastic-white", [[s * (w / 2 - 7), y, z], [s * (w / 2 + 2), y, z]], 5.4, { weight: 0.8, only: "mesh" })),
];
const power = (at: ReturnType<typeof place>): Piece[] => [
  sheet("plastic-grey", circle(5.8, 24), at, { weight: 0.6 }),
  { ...stud("console-white", 9.4, 1.6, 0.5, at, {}, 20), press: { names: ["power"], travel: 1 } },
];

/** The black keyboard of the slot-loading years, in blue-tinted clear plastic. Measured from photographs of its top against the 19.05 mm from key to key. */
export const appleUsbKeyboard = (): Gadget => {
  const left = -44 - 7.5 * 18;
  return keyboard({
    size: [388, 140, 14, 27], corner: 8, body: "frosted", caps: "plastic-char", well: "console-mist", shape: { ...LOW, high: 5 }, travel: 3, legends: "compact", unit: 18,
    blocks: [
      ...FUNCTION_GROUPS(left, -36, 18).map((block): Block => ({ ...block, deep: 0.6 })),
      { x: -44, z: 16, across: 15, rows: [`${DIGITS} delete:2`, `tab:1.5 ${QWERTY} backslash:1.5`, `caps-lock:1.75 ${HOME} return:2.25`, `shift:2.25 ${BOTTOM} shift-right:2.75`, "control:1.25 option:1.25 command:1.5 space:6.5 command-right:1.5 arrow-left _1 arrow-right"] },
      { x: -44 + 5.5 * 18, z: 16 + 1.75 * 18, across: 1, rows: ["arrow-up"], deep: 0.5 },
      { x: -44 + 5.5 * 18, z: 16 + 2.25 * 18, across: 1, rows: ["arrow-down"], deep: 0.5 },
      { x: 143, z: -36, across: 4, rows: ["help home page-up page-down"], deep: 0.6 },
      { x: 143, z: 16, across: 4, rows: OLD_PAD },
    ],
    extra: (on, top) => [tray("console-white", 374, 126), ...rod(300, top(-70) + 1, -66), ...power(on(92, -55, 0.1)), ...usbLead("clear-shell", top(-70) - 8, -70)],
  });
};

/** The full keyboard of 2000, black keys in clear plastic, and its white successor: one body. 436 by 146 by 32 mm (Smithsonian). */
const clearKeyboard = (key: Material, plate: Material): Gadget => {
  const left = -79 - 7.5 * U;
  return keyboard({
    size: [436, 146, 13, 25], corner: 9, body: "clear-shell", caps: key, well: plate, shape: { ...LOW, high: 6 }, travel: 3, legends: "compact", unit: U,
    blocks: [
      ...FUNCTION_GROUPS(left, -38, U),
      { x: -79, z: 9.6, across: 15, rows: [...FULL_ROWS, "control:1.5 option:1.25 command:1.5 space:6.5 command-right:1.5 option-right:1.25 control-right:1.5"] },
      { x: 99, z: -38, across: 3, rows: ["f13 f14 f15"] },
      { x: 99, z: 9.6 - 1.5 * U, across: 3, rows: ["help home page-up", "forward-delete end page-down"] },
      { x: 99, z: 9.6 + U, across: 1, rows: ["arrow-up"] },
      { x: 99, z: 9.6 + 2 * U, across: 3, rows: ["arrow-left arrow-down arrow-right"] },
      { x: 177, z: -38, across: 4, rows: ["volume-down volume-up mute eject"] },
      { x: 177, z: 9.6, across: 4, rows: PAD },
    ],
    extra: (on, top) => [
      sheet(plate, roundRect(428, 134, 5, 4), on(0, 3), { lift: 0.02, weight: 0.7, only: "mesh" }),
      tray(plate, 424, 132),
      ...rod(350, top(-73) + 1, -69),
      ...usbLead("clear-shell", top(-73) - 8, -73),
    ],
  });
};
export const appleProKeyboard = (): Gadget => clearKeyboard("plastic-char", "console-white");
export const appleKeyboardWhite = (): Gadget => clearKeyboard("plastic-white", "console-white");

/** An aluminium keyboard of the flat years: white keys on a thin slab. */
const slabBoard = (size: Board["size"], blocks: readonly Block[], extra: Board["extra"]): Board => ({ size, corner: 7, body: "alu-board", caps: "console-white", well: "plastic-dove-grey", plate: true, shape: FLAT, travel: 1, legends: "mac-full", gap: 3, blocks, extra });
const slab = (size: Board["size"], blocks: readonly Block[], extra: Board["extra"]): Gadget => keyboard(slabBoard(size, blocks, extra));

/** The keys of the compact keyboards: a low row of function keys, five full rows and half-high arrows up and down. */
const compactBlocks = (z: number, top: string, bottom: string): Block[] => {
  const left = -7.25 * U;
  const last = z + 2 * U;
  return [
    { x: 0, z: z - 2.9 * U, across: 14.5, rows: [top], deep: 0.82 },
    { x: 0, z, across: 14.5, rows: [`${DIGITS} delete:1.5`, `tab:1.5 ${QWERTY} backslash`, `caps-lock:1.75 ${HOME} return:1.75`, `shift:2.25 ${BOTTOM} shift-right:2.25`, bottom] },
    { x: left + 13 * U, z: last - U / 4, across: 1, rows: ["arrow-up"], deep: 0.5 },
    { x: left + 13 * U, z: last + U / 4, across: 1, rows: ["arrow-down"], deep: 0.5 },
  ];
};
const MAGIC_BOTTOM = "fn control option command:1.25 space:5 command-right:1.25 option-right arrow-left _1 arrow-right";
const underSlab = (w: number, port: number): Piece[] => [
  sheet("hole", roundRect(port, 3.4, 1.6, 3), facing.back(0, 6, -57.55), { weight: 0.6 }),
  { ...pushed("plastic-white", roundRect(9, 3.2, 1.5, 3), 1.2, 0.3, facing.back(w / 2 - 34, 6, -57.4), { weight: 0.6 }), press: { names: ["power-switch"], travel: 0.6 } },
];
/** The first Magic Keyboard, 279 by 114.9 by 10.9 mm (Wikipedia). */
export const magicKeyboard2015 = (): Gadget => slab([279, 114.9, 4.2, 9.3], compactBlocks(7.7, "escape:1.5 f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 eject", MAGIC_BOTTOM), () => underSlab(279, 9));
/** Its successor of 2021: the same slab with a lock key in the eject key's corner. */
export const magicKeyboard2021 = (): Gadget => slab([279, 114.9, 4.2, 9.3], compactBlocks(7.7, "escape:1.5 f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 lock", MAGIC_BOTTOM), () => underSlab(279, 9));

/** The Magic Keyboard with a number pad, 418.6 by 114.9 by 10.9 mm (Wikipedia). */
export const magicKeyboardNumeric = (): Gadget => {
  const [main, z] = [-69.8, 7.7];
  const fn = z - 2.9 * U;
  return slab(
    [418.6, 114.9, 4.2, 9.3],
    [
      { x: main, z: fn, across: 14.5, rows: ["escape:1.5 f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 eject"], deep: 0.82 },
      { x: main, z, across: 14.5, rows: [`${DIGITS} delete:1.5`, `tab:1.5 ${QWERTY} backslash`, `caps-lock:1.75 ${HOME} return:1.75`, `shift:2.25 ${BOTTOM} shift-right:2.25`, "control:1.5 option:1.25 command:1.5 space:6 command-right:1.5 option-right:1.25 control-right:1.5"] },
      { x: 98.5, z: fn, across: 3, rows: ["f13 f14 f15"], deep: 0.82 },
      { x: 98.5, z: z - 1.5 * U, across: 3, rows: ["fn home page-up", "forward-delete end page-down"] },
      { x: 98.5, z: z + U, across: 1, rows: ["arrow-up"] },
      { x: 98.5, z: z + 2 * U, across: 3, rows: ["arrow-left arrow-down arrow-right"] },
      { x: 168.5, z: fn, across: 4, rows: ["f16 f17 f18 f19"], deep: 0.82 },
      { x: 168.5, z, across: 4, rows: PAD },
    ],
    () => underSlab(418.6, 9),
  );
};

/** The wireless aluminium keyboard of 2007, its batteries in the tube along its back. Measured from photographs against the 19.05 mm from key to key. */
export const appleWirelessKeyboard2007 = (): Gadget =>
  slab(
    [281, 130, 3.6, 12],
    compactBlocks(12, "escape:1.5 f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 eject", "fn control option command:1.25 space:5 command-right:1.25 option-right arrow-left _1 arrow-right"),
    () => [
      pushed("alu-board", circle(9.6, 28), 281, 1.2, facing.right(-140.5, 9.8, -57), { weight: 1.4 }),
      { ...stud("alu-dark", 9, 2, 0.6, facing.right(140.4, 9.8, -57), {}, 20), press: { names: ["power"], travel: 0.8 } },
    ],
  );

/** The wired aluminium keyboard with a number pad (A1243): a thin plate tilted on a white bar that carries a USB socket in each end. Size measured from photographs against the 19.05 mm from key to key. */
export const appleKeyboardAluminium = (): Gadget => {
  const z = 7.7;
  const fn = z - 2.9 * U;
  const [main, nav, num] = [-72.7, 100, 172.7];
  const board = slabBoard(
    [428, 115, 5, 13],
    [
      { x: main, z: fn, across: 14.5, rows: ["escape:1.5 f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 eject"], deep: 0.82 },
      { x: main, z, across: 14.5, rows: [`${DIGITS} delete:1.5`, `tab:1.5 ${QWERTY} backslash`, `caps-lock:1.75 ${HOME} return:1.75`, `shift:2.25 ${BOTTOM} shift-right:2.25`, "control:1.5 option:1.25 command:1.5 space:6 command-right:1.5 option-right:1.25 control-right:1.5"] },
      { x: nav, z: fn, across: 3, rows: ["f13 f14 f15"], deep: 0.82 },
      { x: nav, z: z - 1.5 * U, across: 3, rows: ["fn home page-up", "forward-delete end page-down"] },
      { x: nav, z: z + U, across: 1, rows: ["arrow-up"] },
      { x: nav, z: z + 2 * U, across: 3, rows: ["arrow-left arrow-down arrow-right"] },
      { x: num, z: fn, across: 4, rows: ["f16 f17 f18 f19"], deep: 0.82 },
      { x: num, z, across: 4, rows: PAD },
    ],
    () => [
      bar("plastic-white", 420, 7.4, 15, 2, place(0, 3.8, -44), { weight: 1 }),
      ...[-1, 1].map((s) => sheet("hole", roundRect(12, 4.6, 0.6, 2), (s > 0 ? facing.right : facing.left)(s * 210.05, 3.8, -44), { weight: 0.6 })),
      ...trailing(usbLead("plastic-white", 9.6, -57.5)),
    ],
  );
  return keyboard({ ...board, well: "alu-board", thick: 4.6 });
};

/** A ring a little inside the edge of a top, as a shallow groove. */
const groove = (mat: Material, w: number, d: number, r: number, at: ReturnType<typeof place>): Piece => sheet(mat, roundRect(w, d, r, 3), at, { holes: [roundRect(w - 2.6, d - 2.6, Math.max(0.5, r - 1.3), 3)], weight: 0.6 });

/** The keyboard of the Lisa, on its coiled cord. Its size is measured from a photograph of its top against the 19.05 mm from key to key. */
export const lisaKeyboard = (): Gadget =>
  keyboard({
    size: [462, 165, 24, 40], corner: 8, body: "case-putty", caps: "key-taupe", well: "plastic-char", shape: TALL, travel: 3.5, legends: "compact",
    blocks: [
      { x: -56.5, z: 2 - U / 2, across: 14.5, rows: [`${DIGITS} backspace:1.5`, `tab:1.5 ${QWERTY} backslash`, `caps-lock:1.75 ${HOME} return:1.75`, `shift:2.25 ${BOTTOM} shift-right:2.25`] },
      // the bottom row is shorter than the rest at both ends, and the case shows beside it
      { x: -56.5 - U / 4, z: 2 + 2 * U, across: 12, rows: ["option command:1.25 space:7.5 enter:1.25 option-right"] },
      { x: 156.5, z: 0, across: 4, rows: ["numpad-clear numpad-subtract numpad-add numpad-multiply", "numpad7 numpad8 numpad9 numpad-divide", "numpad4 numpad5 numpad6 numpad-comma", "numpad1 numpad2 numpad3 numpad-enter:1:2", "numpad0:2 numpad-decimal"] },
    ],
    extra: (on, top) => [
      groove("beige-shade", 448, 150, 6, on(0, 1.5)),
      bar("case-putty", 458, 10, 4, 1.8, on(0, -76, 1.2), { weight: 0.9 }),
      sheet("console-white", roundRect(13, 11, 1, 2), on(-205, 52), { weight: 0.5, only: "mesh" }),
      ...trailing(coil("plastic-mid-grey", 12, -82.5, -185)),
      sheet("hole", roundRect(12, 9, 1, 2), facing.back(-185, top(-82.5) / 2, -82.6), { weight: 0.6 }),
    ],
  });

/** The AppleDesign Keyboard of 1994: the extended layout with the power key at the back right and a panel of three lamps beside it. 482 mm wide (Computer History Museum); the rest is measured from photographs. */
export const appleDesignKeyboard = (): Gadget => {
  const [w, main, nav, num, z, fn] = [482, -81.2, 105, 187, 27.7, -39];
  return keyboard({
    size: [w, 180, 20, 36], corner: 4, body: "console-pale", caps: "console-silver", well: "console-grey", shape: { ...LOW, round: 0.8 }, travel: 3, legends: "compact",
    blocks: [
      { x: -219.6, z: fn, across: 1, rows: ["escape"] },
      ...[-154, -67.6, 22.7].map((x, i): Block => ({ x, z: fn, across: 4, rows: [[1, 2, 3, 4].map((k) => `f${k + 4 * i}`).join(" ")] })),
      { x: nav, z: fn, across: 3, rows: ["f13 f14 f15"] },
      { x: main, z, across: 15, rows: [...FULL_ROWS, "control:1.5 option:1.25 command:1.5 space:6.5 command-right:1.5 option-right:1.25 control-right:1.5"] },
      { x: nav, z: z - 1.5 * U, across: 3, rows: ["help home page-up", "forward-delete end page-down"] },
      { x: nav, z: z + U, across: 1, rows: ["arrow-up"] },
      { x: nav, z: z + 2 * U, across: 3, rows: ["arrow-left arrow-down arrow-right"] },
      { x: num, z, across: 4, rows: PAD },
    ],
    extra: (on, top) => [
      sheet("console-white", roundRect(52, 22, 1.5, 2), on(172, fn), { weight: 0.6, only: "mesh" }),
      ...[-16, 0, 16].map((dx) => sheet("plastic-grey", roundRect(5, 2, 0.6, 2), on(172 + dx, fn + 6), { lift: 0.14, weight: 0.4, only: "mesh" })),
      ...powerKey(on(217, fn, 0.1), "console-silver", 17, 15).map((piece, i): Piece => (i === 2 && piece.is === "solid" ? { ...piece, only: "mesh" } : piece)),
      // underneath: the cord's channel, the label, the two folding feet and the two pads
      sheet("console-mist", roundRect(64, 66, 4, 3), facing.bottom(0, -0.02, -54), { weight: 0.5, only: "mesh" }),
      sheet("console-mist", roundRect(118, 66, 2, 3), facing.bottom(112, -0.02, 12), { weight: 0.5, only: "mesh" }),
      ...[-1, 1].map((s) => sheet("console-mist", roundRect(26, 22, 2, 2), facing.bottom(s * 212, -0.02, -66), { weight: 0.6, only: "mesh" })),
      ...[-1, 1].map((s) => sheet("rubber", roundRect(12, 12, 1, 2), facing.bottom(s * 205, -0.04, 68), { weight: 0.5, only: "mesh" })),
      ...trailing([
        wire("plastic-dove-grey", [[0, top(-90) - 12, -89], [0, top(-90) - 14, -102], [22, 2.6, -116]], 2.6, { weight: 1 }),
        bar("plastic-dove-grey", 12, 9, 22, 3, place(31, 4.6, -118, 0, 77, 0), { weight: 0.9 }),
      ]),
    ],
  });
};

/** The Newton Keyboard (X0044): a small black board of closely set keys in a raised frame, on a short cord. 264 by 103 by 27 mm (RetroTechWiki). */
export const newtonKeyboard = (): Gadget =>
  keyboard({
    size: [264, 103, 13, 20], corner: 4, body: "matt-black", caps: "plastic-char", well: "plastic-black", shape: { high: 6.4, side: 1.6, front: 2.4, back: 0.8, dish: 0.4, round: 1 }, travel: 2.5, legends: "compact", unit: 16, gap: 1.2,
    blocks: [{ x: 0, z: -2, across: 14.5, rows: [`${DIGITS} delete:1.5`, `tab:1.5 ${QWERTY} backslash`, `caps-lock:1.75 ${HOME} return:1.75`, `shift:2.25 ${BOTTOM} shift-right:2.25`, "control:1.5 option:1.75 command:1.5 space:5.75 arrow-left arrow-right arrow-down arrow-up"] }],
    extra: (on, top) => [
      bar("matt-black", 262, 8.6, 5.6, 1.8, on(0, -46.8, 1.8), { weight: 0.9 }),
      bar("matt-black", 262, 10.4, 4, 1.8, on(0, 45.8, 1), { weight: 0.9 }),
      ...[-1, 1].map((s) => bar("matt-black", 14.6, 82, 5, 1.8, on(s * 124.4, -2, 1.5), { weight: 0.9 })),
      // underneath: the label's plate, six screws and four feet
      sheet("plastic-black", roundRect(104, 38, 1, 2), facing.bottom(0, -0.02, 6), { weight: 0.6 }),
      ...[-124, 0, 124].flatMap((x) => [-44, 44].map((z) => sheet("hole", circle(2.4, 16), facing.bottom(x, -0.03, z), { weight: 0.5 }))),
      ...[-1, 1].flatMap((s) => [-27, 29].map((z) => sheet("rubber", roundRect(5, 17, 2.4, 3), facing.bottom(s * 110, -0.03, z), { weight: 0.5 }))),
      ...trailing([
        wire("plastic-black", [[-80, top(-52) - 6, -51], [-80, top(-52) - 8, -60], [-72, 2.2, -74], [-30, 2.2, -88], [30, 2.2, -86], [62, 2.2, -92]], 2.2, { weight: 1 }),
        bar("plastic-black", 24, 9, 11, 3, place(74, 4.6, -92), { weight: 0.9 }),
        wire("steel", [[86, 4.6, -92], [93, 4.6, -92]], 3.6, { weight: 0.7 }, 4, 10),
      ]),
    ],
  });
