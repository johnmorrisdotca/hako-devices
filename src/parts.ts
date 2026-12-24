// The parts a machine is assembled from, and how they fit: pure data in real millimetres, no drawing. A board offers mounts (a 40-pin header, four network power
// pins); a case says which board shapes it takes and whether the header stays reachable; a hat says what it needs and what it covers. `check` in fit.ts reads
// this table, and so does the builder in build/. Board coordinates: bx along the long edge from the corner by the power socket, bz in from the edge with the
// video sockets, y up from the underside of the board. Names are plain descriptive words: all trademarks belong to their owners.

import type { BoardPart, CasePart, CoolerPart, DrivePart, HatPart, HeaderMount, Part, ScreenPart, StandPart, TallZone } from "./part-types.ts";

export type { BoardPart, BoardShape, CasePart, CoolerPart, DrivePart, HatPart, HeaderMount, Part, Rect, ScreenInfo, ScreenPart, Size, StandPart, TallZone } from "./part-types.ts";

const HOLES_B: readonly (readonly [number, number])[] = [
  [3.5, 3.5],
  [61.5, 3.5],
  [3.5, 52.5],
  [61.5, 52.5],
];
const HOLES_ZERO: readonly (readonly [number, number])[] = [
  [3.5, 3.5],
  [61.5, 3.5],
  [3.5, 26.5],
  [61.5, 26.5],
];
const HEADER_B: HeaderMount = { kind: "soldered", bx: 32.5, bz: 52.5 };

/** The tall sockets of a full-size board at the right-hand edge. */
const sockets = (ethernet: number, usb: readonly [number, number]): TallZone[] => [
  { what: "the network socket", rect: [66.5, ethernet - 8, 87.5, ethernet + 8], top: 14.9 },
  { what: "the USB sockets", rect: [70, usb[0] - 6.6, 87.5, usb[0] + 6.6], top: 17.1 },
  { what: "the USB sockets", rect: [70, usb[1] - 6.6, 87.5, usb[1] + 6.6], top: 17.1 },
];

/**
 * The boards a machine can be built on, by id.
 *
 * @example
 * ```ts
 * import { BOARDS } from "@johnmorrisdotca/hako-devices";
 * console.log(BOARDS.pi5.name); // Raspberry Pi 5
 * ```
 */
export const BOARDS = {
  "pi1b-plus": { id: "pi1b-plus", kind: "board", name: "Raspberry Pi 1 Model B+", size: [85, 56, 17], shape: "b-classic", header: HEADER_B, poePins: false, holes: HOLES_B, tall: sockets(10.25, [29, 47]) },
  pi2b: { id: "pi2b", kind: "board", name: "Raspberry Pi 2 Model B", size: [85, 56, 17], shape: "b-classic", header: HEADER_B, poePins: false, holes: HOLES_B, tall: sockets(10.25, [29, 47]) },
  pi3b: { id: "pi3b", kind: "board", name: "Raspberry Pi 3 Model B", size: [85, 56, 17], shape: "b-classic", header: HEADER_B, poePins: false, holes: HOLES_B, tall: sockets(10.25, [29, 47]) },
  "pi3b-plus": { id: "pi3b-plus", kind: "board", name: "Raspberry Pi 3 Model B+", size: [85, 56, 17], shape: "b-classic", header: HEADER_B, poePins: true, holes: HOLES_B, tall: sockets(10.25, [29, 47]) },
  "pi3a-plus": {
    id: "pi3a-plus",
    kind: "board",
    name: "Raspberry Pi 3 Model A+",
    size: [65, 56, 11],
    shape: "a-plus",
    header: HEADER_B,
    poePins: false,
    holes: HOLES_B,
    tall: [{ what: "the USB socket", rect: [52.5, 24.2, 67.5, 38.8], top: 8.8 }],
  },
  pi4: { id: "pi4", kind: "board", name: "Raspberry Pi 4 Model B", size: [85, 56, 17], shape: "b-usbc", header: HEADER_B, poePins: true, holes: HOLES_B, tall: sockets(45.75, [27, 9]) },
  pi5: { id: "pi5", kind: "board", name: "Raspberry Pi 5", size: [85, 56, 17], shape: "b-pi5", header: HEADER_B, poePins: true, holes: HOLES_B, tall: sockets(10.2, [29.1, 47]) },
  "pi-zero-w": { id: "pi-zero-w", kind: "board", name: "Raspberry Pi Zero W", size: [65, 30, 5], shape: "zero", header: { kind: "pads", bx: 32.5, bz: 26.5 }, poePins: false, holes: HOLES_ZERO, tall: [] },
  "pi-zero-1": { id: "pi-zero-1", kind: "board", name: "Raspberry Pi Zero", size: [65, 30, 5], shape: "zero", header: { kind: "pads", bx: 32.5, bz: 26.5 }, poePins: false, holes: HOLES_ZERO, tall: [] },
  "pi-zero-2w": { id: "pi-zero-2w", kind: "board", name: "Raspberry Pi Zero 2 W", size: [65, 30, 5], shape: "zero", header: { kind: "pads", bx: 32.5, bz: 26.5 }, poePins: false, holes: HOLES_ZERO, tall: [] },
  "cm4-io": {
    id: "cm4-io",
    kind: "board",
    name: "Compute Module 4 on its IO board",
    size: [160, 90, 17],
    shape: "cm4-io",
    header: { kind: "soldered", bx: 35.5, bz: 86.5 },
    poePins: false,
    holes: [
      [3.5, 3.5],
      [156.5, 3.5],
      [3.5, 86.5],
      [156.5, 86.5],
    ],
    tall: [
      { what: "the network socket", rect: [25, -2.5, 41, 18.5], top: 14.9 },
      { what: "the USB sockets", rect: [48.4, -2.5, 61.6, 15], top: 17 },
      { what: "the module", rect: [72.5, 36, 127.5, 76], top: 10 },
    ],
  },
} as const satisfies Record<string, BoardPart>;

/**
 * The cases, by id.
 *
 * @example
 * ```ts
 * import { CASES } from "@johnmorrisdotca/hako-devices";
 * console.log(Object.keys(CASES).join()); // armor,argon,unipi,plate
 * ```
 */
export const CASES = {
  armor: {
    id: "armor",
    kind: "case",
    name: "Finned aluminium case (Armor style)",
    size: [89, 60, 20],
    fits: ["b-usbc"],
    inner: [85, 56],
    below: 3.4,
    headerTop: 16.8,
    hidesBoard: false,
    top: 16.2,
    covers: [-1.6, -1.4, 65, 57.4],
  },
  argon: {
    id: "argon",
    kind: "case",
    name: "Faceted metal case (Argon ONE style)",
    size: [107, 96, 28],
    fits: ["b-usbc"],
    inner: [85, 56],
    below: 1,
    headerTop: null,
    hidesBoard: true,
    top: 28,
    covers: null,
  },
  unipi: {
    id: "unipi",
    kind: "case",
    name: "Small domed case (UniPiCase Zero style)",
    size: [82, 46, 15],
    fits: ["zero"],
    inner: [65, 30],
    below: 0,
    headerTop: null,
    hidesBoard: true,
    top: 15,
    covers: null,
  },
  plate: {
    id: "plate",
    kind: "case",
    name: "Plain base plate on standoffs",
    size: [200, 120, 8],
    fits: null,
    inner: [160, 90],
    below: 6,
    headerTop: 10.4,
    hidesBoard: false,
    top: 0,
    covers: null,
  },
} as const satisfies Record<string, CasePart>;

/**
 * The hats, by id.
 *
 * @example
 * ```ts
 * import { HATS } from "@johnmorrisdotca/hako-devices";
 * console.log(Object.keys(HATS).length); // 6
 * ```
 */
export const HATS = {
  "pitft-28": {
    id: "pitft-28",
    kind: "hat",
    name: "2.8-inch touch screen hat (PiTFT Plus)",
    size: [85, 56, 5],
    needs: ["gpio-40"],
    reach: [0, 0, 85, 56],
    covers: true,
    turn: 180,
    screen: { kind: "panel", pixels: [320, 240] },
    displayHeader: false,
  },
  "pitft-35": {
    id: "pitft-35",
    kind: "hat",
    name: "3.5-inch touch screen hat (PiTFT Plus)",
    size: [85, 56, 5.4],
    needs: ["gpio-40"],
    reach: [0, 0, 85, 56],
    covers: true,
    turn: 180,
    screen: { kind: "desktop", pixels: [480, 320] },
    displayHeader: false,
  },
  "oled-bonnet": {
    id: "oled-bonnet",
    kind: "hat",
    name: "128 by 64 OLED bonnet with joystick",
    size: [65, 30, 8],
    needs: ["gpio-40"],
    reach: [0, 26, 65, 56],
    covers: false,
    turn: 0,
    screen: { kind: "oled", pixels: [128, 64] },
    displayHeader: false,
  },
  "epaper-213": {
    id: "epaper-213",
    kind: "hat",
    name: "2.13-inch e-paper hat",
    size: [65, 30.2, 2.8],
    needs: ["gpio-40"],
    reach: [0, 26, 65, 56],
    covers: false,
    turn: 180,
    screen: { kind: "paper", pixels: [250, 122] },
    displayHeader: false,
  },
  "poe-plus": {
    id: "poe-plus",
    kind: "hat",
    name: "Network power hat with fan (PoE+)",
    size: [65, 56.5, 10],
    needs: ["gpio-40", "poe-pins"],
    reach: [0, -0.25, 65, 56.25],
    covers: true,
    turn: 0,
    screen: null,
    displayHeader: false,
  },
  "proto-hat": {
    id: "proto-hat",
    kind: "hat",
    name: "Plain prototyping hat with a display header",
    size: [65, 56, 3],
    needs: ["gpio-40"],
    reach: [0, 0, 65, 56],
    covers: true,
    turn: 0,
    screen: null,
    displayHeader: true,
  },
} as const satisfies Record<string, HatPart>;

/**
 * The screens that are parts of their own, by id.
 *
 * @example
 * ```ts
 * import { SCREENS } from "@johnmorrisdotca/hako-devices";
 * console.log(Object.keys(SCREENS).join()); // oled-module,touch-7
 * ```
 */
export const SCREENS = {
  "oled-module": {
    id: "oled-module",
    kind: "screen",
    name: "1.3-inch OLED module",
    size: [36, 34, 9],
    on: "display-header",
    carries: [],
    screen: { kind: "oled", pixels: [128, 64] },
  },
  "touch-7": {
    id: "touch-7",
    kind: "screen",
    name: "7-inch touch display on a folding leg",
    size: [194, 110, 20],
    on: "board-back",
    carries: ["b-classic", "b-usbc", "b-pi5"],
    screen: { kind: "desktop", pixels: [800, 480] },
  },
} as const satisfies Record<string, ScreenPart>;

/**
 * The coolers, by id.
 *
 * @example
 * ```ts
 * import { COOLERS } from "@johnmorrisdotca/hako-devices";
 * console.log(Object.keys(COOLERS).join()); // active-cooler
 * ```
 */
export const COOLERS = {
  "active-cooler": { id: "active-cooler", kind: "cooler", name: "Fan and fins cooler", size: [54, 34, 11], fits: ["b-pi5"], top: 14.6, rect: [5, 13, 59, 47] },
} as const satisfies Record<string, CoolerPart>;

/**
 * The NAS drives, by id.
 *
 * @example
 * ```ts
 * import { DRIVES } from "@johnmorrisdotca/hako-devices";
 * console.log(Object.keys(DRIVES).join()); // hdd-35,ssd-25
 * ```
 */
export const DRIVES = {
  "hdd-35": { id: "hdd-35", kind: "drive", name: "3.5-inch hard drive", size: [101.6, 147, 26.1], fits: ["bay-35"] },
  "ssd-25": { id: "ssd-25", kind: "drive", name: "2.5-inch solid state drive", size: [69.9, 100, 7], fits: ["bay-35", "bay-25"] },
} as const satisfies Record<string, DrivePart>;

/**
 * The stands, by id.
 *
 * @example
 * ```ts
 * import { STANDS } from "@johnmorrisdotca/hako-devices";
 * console.log(Object.keys(STANDS).join()); // desk-stand
 * ```
 */
export const STANDS = {
  "desk-stand": { id: "desk-stand", kind: "stand", name: "Low desk stand with a leg", size: [120, 60, 60], holds: [60, 300] },
} as const satisfies Record<string, StandPart>;

/**
 * The id of a board in `BOARDS`.
 *
 * @example
 * ```ts
 * import type { BoardId } from "@johnmorrisdotca/hako-devices";
 * const id: BoardId = "pi4";
 * console.log(id); // pi4
 * ```
 */
export type BoardId = keyof typeof BOARDS;
/**
 * The id of a case in `CASES`.
 *
 * @example
 * ```ts
 * import type { CaseId } from "@johnmorrisdotca/hako-devices";
 * const id: CaseId = "armor";
 * console.log(id); // armor
 * ```
 */
export type CaseId = keyof typeof CASES;
/**
 * The id of a hat in `HATS`.
 *
 * @example
 * ```ts
 * import type { HatId } from "@johnmorrisdotca/hako-devices";
 * const id: HatId = "oled-bonnet";
 * console.log(id); // oled-bonnet
 * ```
 */
export type HatId = keyof typeof HATS;
/**
 * The id of a screen in `SCREENS`.
 *
 * @example
 * ```ts
 * import type { ScreenId } from "@johnmorrisdotca/hako-devices";
 * const id: ScreenId = "touch-7";
 * console.log(id); // touch-7
 * ```
 */
export type ScreenId = keyof typeof SCREENS;
/**
 * The id of a cooler in `COOLERS`.
 *
 * @example
 * ```ts
 * import type { CoolerId } from "@johnmorrisdotca/hako-devices";
 * const id: CoolerId = "active-cooler";
 * console.log(id); // active-cooler
 * ```
 */
export type CoolerId = keyof typeof COOLERS;
/**
 * The id of a drive in `DRIVES`.
 *
 * @example
 * ```ts
 * import type { DriveId } from "@johnmorrisdotca/hako-devices";
 * const bays: (DriveId | null)[] = ["hdd-35", null];
 * console.log(bays.length); // 2
 * ```
 */
export type DriveId = keyof typeof DRIVES;
/**
 * The id of a stand in `STANDS`.
 *
 * @example
 * ```ts
 * import type { StandId } from "@johnmorrisdotca/hako-devices";
 * const id: StandId = "desk-stand";
 * console.log(id); // desk-stand
 * ```
 */
export type StandId = keyof typeof STANDS;

/**
 * Every part by its id.
 *
 * @example
 * ```ts
 * import { PARTS } from "@johnmorrisdotca/hako-devices";
 * console.log(PARTS["hdd-35"].name); // 3.5-inch hard drive
 * ```
 */
export const PARTS: Readonly<Record<string, Part>> = { ...BOARDS, ...CASES, ...HATS, ...SCREENS, ...COOLERS, ...DRIVES, ...STANDS };

/**
 * The parts of one kind, in the table's order.
 *
 * @param kind `"board"`, `"case"`, `"hat"`, `"screen"`, `"cooler"`, `"drive"` or `"stand"`.
 * @returns The parts of that kind.
 * @example
 * ```ts
 * import { partsOfKind } from "@johnmorrisdotca/hako-devices";
 * console.log(partsOfKind("cooler").map((part) => part.id).join()); // active-cooler
 * ```
 */
export function partsOfKind<K extends Part["kind"]>(kind: K): Extract<Part, { kind: K }>[] {
  return Object.values(PARTS).filter((part): part is Extract<Part, { kind: K }> => part.kind === kind);
}

/**
 * A hat's underside above the board's underside when it stands straight on the header's pins: board, header plastic, pins, the hat's own socket.
 *
 * @example
 * ```ts
 * import { HAT_STACK } from "@johnmorrisdotca/hako-devices";
 * console.log(HAT_STACK); // 10.4
 * ```
 */
export const HAT_STACK = 10.4;
/**
 * A hat may touch a part this much: two parts drawn to within half a millimetre are a fit, not a collision.
 *
 * @example
 * ```ts
 * import { FIT_TOLERANCE } from "@johnmorrisdotca/hako-devices";
 * console.log(FIT_TOLERANCE); // 0.5
 * ```
 */
export const FIT_TOLERANCE = 0.5;
/**
 * The tallest stacking header anyone sells.
 *
 * @example
 * ```ts
 * import { MAX_RISER } from "@johnmorrisdotca/hako-devices";
 * console.log(MAX_RISER); // 30
 * ```
 */
export const MAX_RISER = 30;
