// The shapes of the parts table in parts.ts: what a board, a case, a hat, a screen, a cooler, a drive and a stand say about themselves.

/**
 * A rectangle on a board: bx0, bz0, bx1, bz1.
 *
 * @example
 * ```ts
 * import type { Rect } from "@johnmorrisdotca/hako-devices";
 * const hat: Rect = [0, 0, 85, 56];
 * console.log(hat[2] - hat[0]); // 85
 * ```
 */
export type Rect = readonly [number, number, number, number];
/**
 * Width, depth, height in millimetres.
 *
 * @example
 * ```ts
 * import type { Size } from "@johnmorrisdotca/hako-devices";
 * const board: Size = [85, 56, 17];
 * console.log(board.join(" x ")); // 85 x 56 x 17
 * ```
 */
export type Size = readonly [number, number, number];

/**
 * The outline and socket layout of a board. A case, a cooler and a display say which shapes they go with.
 *
 * @example
 * ```ts
 * import { BOARDS, type BoardShape } from "@johnmorrisdotca/hako-devices";
 * const shape: BoardShape = BOARDS.pi4.shape;
 * console.log(shape); // b-usbc
 * ```
 */
export type BoardShape = "b-classic" | "b-usbc" | "b-pi5" | "a-plus" | "zero" | "cm4-io";

/**
 * Something tall on a board that a hat over it would meet.
 *
 * @example
 * ```ts
 * import { BOARDS, type TallZone } from "@johnmorrisdotca/hako-devices";
 * const zone: TallZone = BOARDS.pi4.tall[0];
 * console.log(zone.what, zone.top); // the network socket 14.9
 * ```
 */
export interface TallZone {
  what: string;
  rect: Rect;
  top: number;
}

export interface HeaderMount {
  /** "soldered": pins stand ready. "pads": bare holes, a header must be soldered first. */
  kind: "soldered" | "pads";
  /** The header's middle on the board. */
  bx: number;
  bz: number;
}

/**
 * A single-board computer as a part: its size, header, screw holes and tall parts, in millimetres.
 *
 * @example
 * ```ts
 * import { BOARDS, type BoardPart } from "@johnmorrisdotca/hako-devices";
 * const board: BoardPart = BOARDS["pi-zero-w"];
 * console.log(board.header.kind); // pads
 * ```
 */
export interface BoardPart {
  id: string;
  kind: "board";
  name: string;
  /** Published outline, and the height of its tallest part above the underside. */
  size: Size;
  shape: BoardShape;
  header: HeaderMount;
  /** Four network power pins beside the header. */
  poePins: boolean;
  /** The screw holes, [bx, bz]. */
  holes: readonly (readonly [number, number])[];
  tall: readonly TallZone[];
}

/**
 * A case as a part: which boards it takes, whether a hat can still reach the header, and how much room it needs.
 *
 * @example
 * ```ts
 * import { CASES, type CasePart } from "@johnmorrisdotca/hako-devices";
 * const closed: CasePart = CASES.argon;
 * console.log(closed.headerTop); // null
 * ```
 */
export interface CasePart {
  id: string;
  kind: "case";
  name: string;
  /** The case's own outside size. */
  size: Size;
  /** The board shapes whose sockets line up with its openings. Null: any, it is only a plate. */
  fits: readonly BoardShape[] | null;
  /** The biggest board that goes in, width and depth. */
  inner: readonly [number, number];
  /** How far it reaches below the board's underside. */
  below: number;
  /** The height a hat's underside sits at on the case's raised header; null when the case closes over the header. */
  headerTop: number | null;
  /** Nothing of the board shows, so it is not drawn. */
  hidesBoard: boolean;
  /** The top of the case over the board, what a hat must clear. */
  top: number;
  /** Where the case covers the board. */
  covers: Rect | null;
}

/**
 * The picture a screen shows: which layout is painted on it and its size in pixels.
 *
 * @example
 * ```ts
 * import { HATS, type ScreenInfo } from "@johnmorrisdotca/hako-devices";
 * const screen: ScreenInfo = HATS["pitft-28"].screen;
 * console.log(screen.kind, screen.pixels.join("x")); // panel 320x240
 * ```
 */
export interface ScreenInfo {
  /** Which picture the viewer paints: its own layout for each. */
  kind: "panel" | "oled" | "paper" | "desktop";
  pixels: readonly [number, number];
}

/**
 * A hat as a part: what it needs from the board, where it reaches and its screen, if it has one.
 *
 * @example
 * ```ts
 * import { HATS, type HatPart } from "@johnmorrisdotca/hako-devices";
 * const hat: HatPart = HATS["poe-plus"];
 * console.log(hat.needs.join(" and ")); // gpio-40 and poe-pins
 * ```
 */
export interface HatPart {
  id: string;
  kind: "hat";
  name: string;
  /** Its outline and height above its own underside. */
  size: Size;
  needs: readonly ("gpio-40" | "poe-pins")[];
  /** Its outline in the coordinates of a full-size board, whose header is at bx 32.5, bz 52.5: where it reaches round the header. */
  reach: Rect;
  /** It hides the board under it, so the board's small parts are left out. */
  covers: boolean;
  /** Which way round the device stands so a screen reads the right way up to someone at the header's side. */
  turn: 0 | 180;
  screen: ScreenInfo | null;
  /** A plain board that takes a small display module. */
  displayHeader: boolean;
}

/**
 * A screen that is a part of its own: a module on a hat's display header, or a display with the board on its back.
 *
 * @example
 * ```ts
 * import { SCREENS, type ScreenPart } from "@johnmorrisdotca/hako-devices";
 * const screen: ScreenPart = SCREENS["touch-7"];
 * console.log(screen.on); // board-back
 * ```
 */
export interface ScreenPart {
  id: string;
  kind: "screen";
  name: string;
  size: Size;
  /** "hat": on a hat's display header. "back": the board is held on the screen's back. */
  on: "display-header" | "board-back";
  /** For "back": the board shapes whose holes line up with its standoffs. */
  carries: readonly BoardShape[];
  screen: ScreenInfo;
}

/**
 * A cooler as a part: the boards it fits and the height a hat must clear.
 *
 * @example
 * ```ts
 * import { COOLERS, type CoolerPart } from "@johnmorrisdotca/hako-devices";
 * const cooler: CoolerPart = COOLERS["active-cooler"];
 * console.log(cooler.fits.join(), cooler.top); // b-pi5 14.6
 * ```
 */
export interface CoolerPart {
  id: string;
  kind: "cooler";
  name: string;
  size: Size;
  fits: readonly BoardShape[];
  /** What a hat must clear. */
  top: number;
  rect: Rect;
}

/**
 * A drive as a part: its size and the NAS bays it goes in.
 *
 * @example
 * ```ts
 * import { DRIVES, type DrivePart } from "@johnmorrisdotca/hako-devices";
 * const drive: DrivePart = DRIVES["ssd-25"];
 * console.log(drive.fits.join()); // bay-35,bay-25
 * ```
 */
export interface DrivePart {
  id: string;
  kind: "drive";
  name: string;
  size: Size;
  /** The bays it goes in. */
  fits: readonly ("bay-35" | "bay-25")[];
}

/**
 * A stand for a tablet or a phone, with the range of widths it holds.
 *
 * @example
 * ```ts
 * import { STANDS, type StandPart } from "@johnmorrisdotca/hako-devices";
 * const stand: StandPart = STANDS["desk-stand"];
 * console.log(stand.holds.join(" to ")); // 60 to 300
 * ```
 */
export interface StandPart {
  id: string;
  kind: "stand";
  name: string;
  size: Size;
  /** The width range of what it holds, in millimetres. */
  holds: readonly [number, number];
}

/**
 * Any part a machine is assembled from. Its `kind` says which.
 *
 * @example
 * ```ts
 * import { PARTS, type Part } from "@johnmorrisdotca/hako-devices";
 * const part: Part = PARTS.argon;
 * console.log(part.kind); // case
 * ```
 */
export type Part = BoardPart | CasePart | HatPart | ScreenPart | CoolerPart | DrivePart | StandPart;
