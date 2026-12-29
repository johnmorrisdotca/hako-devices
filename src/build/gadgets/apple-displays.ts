// The maker's flat displays, built from a row: the aluminium Cinema Displays, with a plain frame on a bent stand, and the LED Cinema and Thunderbolt ones, with black glass to the edge on a stand with a round hole for the cables.
// Sizes with the stand as the maker's pages give them; the picture's size from its diagonal. Borders and stands measured from straight photographs. The thickness of the panel is estimated, and no picture read shows the back of an aluminium one.
import { atDepth, atHeight, bar, circle, facing, type Gadget, inset, type Piece, place, type Point, roundRect, sheet, skin, solid } from "../solid.ts";
import { netSocket, seam, usbSocket } from "./parts.ts";

interface Display {
  key: string;
  /** width, depth of the stand and height with it, and the picture, in millimetres */
  w: number;
  d: number;
  h: number;
  screen: readonly [number, number];
  /** black glass to the edge, with the sockets behind: three USB ones, and on the Thunderbolt one more */
  glass?: "led" | "thunderbolt";
}

export const DISPLAYS: readonly Display[] = [
  { key: "apple-cinema-display-20-inch-aluminum", w: 471, d: 174, h: 410, screen: [431, 269] },
  { key: "apple-cinema-hd-display-23-inch-aluminum", w: 536, d: 187, h: 450, screen: [495, 309] },
  { key: "apple-cinema-hd-display-30-inch-aluminum", w: 688, d: 215, h: 543, screen: [646, 404] },
  { key: "led-cinema-display-24-inch", w: 573, d: 197, h: 478, screen: [517, 323], glass: "led" },
  { key: "led-cinema-display-27-inch", w: 650, d: 207, h: 491, screen: [598, 336], glass: "led" },
  { key: "apple-thunderbolt-display", w: 650, d: 207, h: 491, screen: [598, 336], glass: "thunderbolt" },
];

const body = (row: Display) => (): Gadget => {
  const { w: W, d: D, h: H, screen: [sw, sh], glass } = row;
  const tall = glass ? sh + (W > 600 ? 58 : 49) : sh + 40;
  const thick = glass ? 30 : 42;
  const [foot, F] = [H - tall, D * 0.2];
  const mid = foot + tall / 2;
  const at = (v: number, out = 0.05) => facing.front(0, mid + v, F + out);
  const outline = roundRect(W, tall, glass ? 14 : 4, 5).map(([x, y]): Point => [x, y + mid]);
  const ring = (z: number, by: number) => atDepth(inset(outline, by), z);
  const face: Piece[] = glass
    ? [
      sheet("front-glass", roundRect(W - 4, tall - 4, 12, 5), at(0), { weight: 0.8 }),
      sheet("plastic-char", roundRect(sw, sh, 1, 1), at(0, 0.12), { weight: 0.6 }),
      sheet("black-glass", circle(2.4, 16), at(sh / 2 + (tall - sh) / 4, 0.12), { weight: 0.3 }),
    ]
    : [sheet("front-glass", roundRect(sw, sh, 1, 1), at(0), { weight: 0.8 }), sheet("black-glass", circle(2, 16), at(-sh / 2 - 10, 0.1), { weight: 0.3 })];
  const back = (x: number, y: number) => facing.back(x, y, F - thick - 0.2);
  const sockets: Piece[] = !glass
    ? []
    : [
      // seen from behind, at the lower left
      ...[0, 1, 2].flatMap((i) => usbSocket(back(W * 0.36 - i * 18, foot + 40).multiply(place(0, 0, 0, 0, 0, 90)))),
      ...(glass === "thunderbolt" ? [...netSocket(back(W * 0.36 - 66, foot + 40)), sheet("steel", roundRect(12, 9, 1, 2), back(W * 0.36 - 88, foot + 40), { weight: 0.4 }), sheet("steel", roundRect(9, 6, 1, 2), back(W * 0.36 - 106, foot + 40), { weight: 0.4 }), sheet("hole", roundRect(7, 4, 0.8, 2), back(W * 0.36 - 106, foot + 40).multiply(place(0, 0, 0.1)), { weight: 0 })] : []),
    ];
  // the stand: the foot on the desk, and the leg that leans from its back edge up to the middle of the panel
  const wide = W * 0.3;
  const [front, rear] = [F + D * 0.3, F + D * 0.3 - D];
  const plate = (w: number, d: number, z: number, r: number) => roundRect(w, d, r, 4).map(([x, y]): Point => [x, y + z]);
  const floor = plate(wide, D, (front + rear) / 2, glass ? 6 : 14);
  const [z0, z1, y1] = [rear + 30, F - thick - 4, mid + tall * 0.02];
  const lean = Math.atan2(z1 - z0, y1 - 6);
  const long = Math.hypot(z1 - z0, y1 - 6);
  const leg = place(0, (y1 + 6) / 2, (z0 + z1) / 2, (lean * 180) / Math.PI, 0, 0);
  const stand: Piece[] = [
    solid("player-silver", skin([atHeight(inset(floor, 0.6), 0), atHeight(floor, 0.8), atHeight(floor, 6), atHeight(inset(floor, 0.8), 7)], 40), place(), { weight: 1.4 }),
    bar("player-silver", wide * (glass ? 0.62 : 0.72), long, 8, 2, leg, { weight: 1.4 }),
    ...(glass ? [sheet("hole", circle(27, 40), leg.clone().multiply(place(0, -long * 0.22, -4.2, 0, 180, 0)), { weight: 0.7 })] : []),
  ];
  return {
    pieces: [
      solid("shell-silver", skin([ring(F - thick, glass ? 6 : 2), ring(F - thick + (glass ? 6 : 2), 0), ring(F - 1, 0), ring(F, 0.8)], 40), place(), { weight: 1.8 }),
      ...face,
      ...sockets,
      ...stand,
      // the front lip of an aluminium one
      ...(glass ? [] : [seam([[-W / 2 + 4, tall - 6], [W / 2 - 4, tall - 6]], 0.8, facing.front(0, foot, F + 0.1), { mat: "plastic-grey" })]),
    ],
    prints: [{ id: "back", at: [0, foot + tall * 0.75, F - thick - 0.4], turn: [0, 180, 0], w: 140, h: 40 }],
  };
};

export const DISPLAY_GADGETS: Readonly<Record<string, () => Gadget>> = Object.fromEntries(DISPLAYS.map((row) => [row.key, body(row)]));
