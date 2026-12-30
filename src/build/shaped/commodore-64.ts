// The Commodore 64 of 1982 in its first case, the "breadbin": 402 by 205 by 74 mm (rigpix.com, width by height by depth as 402*74*205). The case is the VIC-20's of 1980, so its side outline
// was measured on a photograph straight from that machine's side (Wikimedia Commons, Commovc20side5580-01, by Fentriss and MagentaGreen, CC0). Four public-domain photographs of the 64 itself
// (Commodore-64-Computer-FL, -FR, -BL and -BR, by Evan-Amos), solved together to one camera each, give the same heights and slopes, and the places of its keys, grooves and sockets.
// The keys are at the standard pitch of 19.05 mm. No badge, no word and no mark on any key.
import * as THREE from "three";
import { type DeskSpec, type Mark, onFace, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { backSide, cap, keyboard, PITCH, rightSide, slope } from "./commodore-parts.ts";

export const W = 402;
const BACK = -102.5;
const FRONT = 102.5;
/** Where the lower tray meets the upper shell. */
export const SEAM = 29.6;
/** The keyboard's deck: from the shoulder, 45 mm in front of the middle of the band, it falls 8.4 degrees to the front. */
const DECK = { z: -45, y: 72.6, fall: 8.4 };
/** The level band behind the shoulder, with the five grooves: counted from the back. */
const BAND = { z: BACK, y: DECK.y, fall: 0 };
const tan = (degrees: number) => Math.tan((degrees * Math.PI) / 180);
const LEFT = -184.6;
/** Where the long bar starts, in keys from the left, and the middle of the four wide keys. */
const BAR = 2.46;
const FUNCTIONS = 153.6;
const deckY = (z: number) => DECK.y - (z - DECK.z) * tan(DECK.fall);

/** The nose is one large curve from the deck to the seam, and from the seam to the underside: each outline is rounded with its front edge drawn long, then cut at the seam. */
const shell: [number, number][] = [
  ...filleted(
    [
      [BACK, SEAM],
      [BACK + 8, DECK.y, 11],
      [DECK.z, DECK.y, 40],
      [FRONT, deckY(FRONT), 22],
      [FRONT, -40],
    ],
    6,
  ).slice(0, -1),
  [FRONT, SEAM],
];
const tray: [number, number][] = [
  ...filleted(
    [
      [BACK + 1.2, SEAM - 0.7],
      [BACK + 2.4, 5.7, 6],
      [FRONT - 0.4, 5.7, 20],
      [FRONT - 0.4, 90],
    ],
    5,
  ).slice(0, -1),
  [FRONT - 0.4, SEAM - 0.7],
];

const deck = slope(DECK);
/** How far down the deck a depth is, and how far across the band. */
const down = (z: number) => (z - DECK.z) / Math.cos((DECK.fall * Math.PI) / 180);

/** The middle groove, on the band. */
export const GROOVE = -71 - BACK;

export const top = onFace("top", 0, deck);
export const band = onFace("top", 0, slope(BAND));
export const trayBack = onFace("back", BACK + 1.4);

const { right, stick } = rightSide(W / 2);
const { back, din } = backSide(BACK);
export { back, din, right, stick };

/** A well the keys stand in: from x0 to x1, and from one depth to another. */
const well = (x0: number, x1: number, z0: number, z1: number): Piece => top.mark("slot", (x0 + x1) / 2, (down(z0) + down(z1)) / 2, x1 - x0, down(z1) - down(z0), { r: 1.2 });

/** The mesh cuts an opening only where the case stands under it, so its mouth stops short of the rounded foot and of the seam. */
export const clear = (w: number, y0: number, y1: number, open: Mark["open"]): Mark["open"] => {
  if (!open) return open;
  const [mid, from, to] = [(y0 + y1) / 2, Math.max(y0, 8), Math.min(y1, SEAM - 0.9)];
  const tongue = open.tongue && ([open.tongue[0], open.tongue[1], open.tongue[2] + mid - (from + to) / 2, open.tongue[3]] as const);
  return { ...open, tongue, outline: [[-w / 2, from - mid], [w / 2, from - mid], [w / 2, to - mid], [-w / 2, to - mid]] };
};
/** An opening in the tray, from one height to another. */
export const opening = (x: number, w: number, y0: number, y1: number, open?: Mark["open"]): Piece => trayBack.mark("slot", x, (y0 + y1) / 2, w, y1 - y0, { r: 0.8, open: clear(w, y0, y1, open) });
/** An opening with the edge of the board in it, and the board's fingers. */
export const edge = (x: number, w: number, fingers: number, pitch: number): Piece[] => [
  opening(x, w, 3.9, 19.6, { deep: 8, tongue: [w - 10, 1.6, 2.65, fingers] }),
  trayBack.mark("shell", x, 14.4, w - 10, 1.6, { mat: "pcb-green", over: 1 }),
  trayBack.mark("metal", x, 12.2, pitch * 0.6, 3, { cols: fingers, gap: pitch * 0.4, mat: "plastic-beige", over: 2 }),
];
/** The cartridge slot, with the sprung fingers behind it, and the switch and the round socket beside it. */
export const CARTRIDGE: Piece[] = [opening(-119.4, 73, 6, SEAM, { deep: 10, pins: [22] }), trayBack.mark("metal", -119.4, 19, 1.5, 11, { cols: 12, gap: 4.1, over: 1 })];

/** The plain pill in the grooves at the left, with the five stripes. No word on it. */
export const pill = (mat: Material): Piece[] => [
  band.mark("shell", -119.3, GROOVE, 114, 10.4, { r: 5.2, mat, over: 2 }),
  ...(["rainbow-red", "rainbow-orange", "rainbow-yellow", "rainbow-green", "rainbow-blue"] as const).map((stripe, index) => band.mark("shell", -97.3, GROOVE - 3.6 + index * 1.8, 30, 1.8, { mat: stripe, over: 3, tint: true })),
];
/** The slots cut in the grooves of the 64, over the power end: two groups of them. */
export const VENTS: Piece[] = [98.2, 41.4].map((x) => band.mark("slot", x, GROOVE, 51.5, 1.1, { rows: 5, gapY: 3.9, over: 1 }));

/** The colours of a machine made in this case, and what lies in its grooves: the pill at the left, and any slots. */
export interface BreadbinLook {
  plastic: Material;
  shade: Material;
  keys: Material;
  functions: Material;
  badge: Material;
  grooves: Piece[];
  /** Where the lamp stands across the case, if not where the first machines have it. */
  lamp?: number;
}

/** The case with its keys: the VIC-20 of 1980, the 64 of 1982, and the ones made again in their shape. */
export const breadbin = ({ plastic, shade, keys, functions, badge, grooves, lamp = 154 }: BreadbinLook): Piece[] => [
  ...[-1, 1].flatMap((sx) => [-72, 67.7].map((z): Piece => ({ is: "turned", mat: "rubber", x: sx * 166, z, points: [[0, 0], [5.6, 0], [6.4, 6], [0, 6]], seg: 14, sides: 6, fine: true }))),
  { is: "side", mat: shade, points: [[BACK + 0.7, SEAM - 0.8], [FRONT - 0.7, SEAM - 0.8], [FRONT - 0.7, SEAM + 0.1], [BACK + 0.7, SEAM + 0.1]], w: W - 1.6 },
  { is: "side", mat: plastic, points: shell, w: W, edge: 5, round: 4, smooth: true, sharp: SEAM },
  { is: "side", mat: plastic, points: tray, w: W - 1.6, edge: 2.5, round: 2, smooth: true, tray: true },
  // the five grooves of the band, which run over its ends and a little way down the sides
  band.mark("dark", 0, GROOVE, W - 5, 1.6, { rows: 5, gapY: 3.4, mat: shade }),
  ...(["left", "right"] as const).map((side) => onFace(side, side === "left" ? -W / 2 : W / 2).mark("dark", side === "left" ? -71 : 71, DECK.y - 5.6, 1.6, 4, { cols: 5, gap: 3.4, mat: shade, ribs: true })),
  ...grooves,
  // the lamp in the grooves at the right: a red dome
  band.mark("shell", lamp - 7.5, GROOVE, 26, 10.4, { r: 5.2, mat: badge, over: 2 }),
  { is: "turned", mat: "led-ruby", x: lamp, z: BACK + GROOVE, points: [[0, DECK.y], [3, DECK.y], [2.8, DECK.y + 1.6], [1.7, DECK.y + 2.8], [0, DECK.y + 3.2]], seg: 20, sides: 6, fine: true },
  band.round("light", lamp, GROOVE, 6, { mat: "led-ruby", over: 3 }),
  // the line round the keys, and the wells they stand in
  top.mark("dark", 0, (down(-27.5) + down(85)) / 2, 387.4, down(85) - down(-27.5), { r: 5, line: 0.9, mat: shade }),
  well(LEFT - 1, LEFT + 16 * PITCH, -19.6, 19.2),
  well(LEFT - 1 - 0.25 * PITCH, LEFT + 15.75 * PITCH, 19, 58),
  well(LEFT + BAR * PITCH - 1, LEFT + (BAR + 9) * PITCH, 57.8, 77),
  well(FUNCTIONS - 15, FUNCTIONS + 15, -19.6, 58),
  { is: "keys", layout: keyboard({ down: down(-18.4), left: LEFT, bar: BAR, functions: FUNCTIONS }, functions), cap: cap(keys), frame: deck.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.3, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)) },
];

/** The recess across the seam on the right side, with the sockets and the switch in it. */
export const RECESS = right.mark("panel", 34.2, 24.4, 104.7, 23.2, { r: 4, mat: "plastic-char" });
/** The power switch and the round power socket of the first machines. */
export const POWER = (x: number): Piece[] => [
  right.mark("shell", x, 20, 12.4, 13.4, { mat: "plastic-grey", over: 1 }),
  right.mark("slot", x, 20, 10.6, 11.6, { over: 2 }),
  right.mark("dark", x, 22.6, 9.4, 4.4, { mat: "plastic-char", over: 3 }),
  right.round("shell", 72.8, 22.1, 18, { mat: "plastic-grey", over: 1 }),
  right.round("slot", 72.8, 22.1, 14.6, { over: 2, open: { pins: [4, 3] } }),
];

export const COMMODORE_64: DeskSpec = {
  pieces: [
    ...breadbin({ plastic: "plastic-tan", shade: "beige-shade", keys: "key-brown", functions: "key-tan", badge: "grey-shade", grooves: [...VENTS, ...pill("grey-shade")] }),
    // the right side: two joystick sockets, the power switch and the power socket
    RECESS,
    ...stick(-2.2, 19.5),
    ...stick(32, 19.5),
    ...POWER(54.4),
    // the back, as seen from behind, left to right: the cartridge slot, the channel switch, the aerial socket, two round sockets, and the edges for a tape deck and for the user's own things
    ...CARTRIDGE,
    back.mark("slot", -60.3, 24.4, 8.6, 10, { r: 0.6, over: 1 }),
    back.round("slot", -35, 24.6, 12.4, { over: 1 }),
    back.round("metal", -35, 24.6, 8, { over: 2 }),
    back.round("slot", -35, 24.6, 3.6, { over: 3, open: {} }),
    ...din(0.4, 22.7, "plastic-char", { w: 18, h: 17 }),
    ...din(29.6, 22.7, "plastic-char", { w: 18, h: 17 }),
    ...edge(74.1, 50.7, 6, 3.96),
    ...edge(147.6, 77.3, 12, 3.96),
  ],
};
