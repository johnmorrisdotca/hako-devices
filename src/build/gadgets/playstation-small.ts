// The PlayStation TV (Vita TV) and the second Vita, PCH-2000. Places are traced from photographs and scaled to the published
// sizes; the heights of keys, their travel and whatever no photograph shows are estimated.
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { atDepth, circle, dots, facing, grid, inset, lit, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, stud, turned } from "../solid.ts";
import { button } from "./controllers.ts";
import { shapeKeys } from "./controllers-sony.ts";
import { hdmiSocket, netSocket, seam, usbSocket } from "./parts.ts";
import { detail, directions, jack, oval, shoulders, socket, topKey } from "./playstation-controls.ts";

export function playstationTv(_lay?: Lay, state?: DeviceState): Doored {
  const [W, D, H] = [105, 65, 13.6];
  const plan = roundRect(W, D, 11, 8);
  // the case: a soft step under, straight walls, and the wide round edge of the top
  const row = (by: number, y: number) => inset(plan, by).map(([x, z]): [number, number, number] => [x, y, -z]);
  const back = (x: number, y = 6.4, out = 0) => facing.back(x, y, -D / 2 - out);
  return {
    pieces: [
      solid("console-night", skin([row(1.8, 0.8), row(0.5, 1.3), row(0, 2.4), row(0, H - 3.4), row(0.35, H - 2), row(1.1, H - 0.85), row(2.2, H - 0.2), row(3.6, H)], 40), place(), { weight: 1.5, plain: true }),
      // the back, from the power key to the power socket
      sheet("hole", circle(3.9, 28), back(43.5), { weight: 0.45 }),
      ...button("power", 0.6, "matt-black", 3.3, 0.9, back(43.5), { edge: 0.4, gap: 0 }),
      seam([[0, 0.5], [0, 2]], 0.4, back(43.5, 6.4, 0.95), { mat: "console-mist", ...detail, press: { names: ["power"], travel: 0.6 } }),
      sheet("hole", circle(1.5, 16, 0, 0), back(43.5, 6.4, 0.96), { ...detail, holes: [circle(1.1, 16)], press: { names: ["power"], travel: 0.6 } }),
      sheet("hole", roundRect(15.5, 6.6, 3.2, 4), back(30.5), { weight: 0.55 }),
      pushed("console-blue", roundRect(12.4, 2.4, 1, 3), 0.5, 0.2, back(30.5, 5.4), { weight: 0.45 }, 1),
      sheet("console-night", roundRect(13.6, 2.2, 1, 3), back(30.5, 8.1), { lift: 0.3, weight: 0.3 }),
      ...usbSocket(back(14.5)),
      ...hdmiSocket(back(-4.5)),
      ...netSocket(back(-24.5, 7.1)),
      sheet("console-ash", circle(4.2, 24), back(-43.5), { weight: 0.4 }),
      sheet("hole", circle(3.1, 24), back(-43.5), { weight: 0.45, lift: 0.14 }),
      stud("gold", 0.9, 0.9, 0.3, back(-43.5), { weight: 0.3 }, 14),
      // the four feet
      ...[-38, 38].flatMap((x) => [-20, 20].map((z) => stud("rubber", 3.4, 0.9, 0.35, facing.bottom(x, 0.9, z), { weight: 0.3 }, 16))),
      // the card's slot under its flap on the right end
      sheet("hole", roundRect(25.6, 6.4, 1.2, 3), facing.right(W / 2, 6.2, -2), { weight: 0.6 }),
      sheet("gold", roundRect(15, 0.8, 0.2, 1), facing.right(W / 2, 4.9, -2), { ...detail, lift: 0.14 }),
    ],
    doors: [doorOf("playstation-tv-vita-tv", "card", state, { pieces: [pushed("console-night", roundRect(25, 5.8, 1, 3), 0.9, 0.35, facing.right(W / 2 - 0.3, 6.2, -2), { weight: 0.55 }, 2)] })],
  };
}

const H = 85.1;
const F = 7.5;
const face = (x: number, y: number, lift = 0) => facing.front(x, y, F + lift);
const rear = (x: number, y: number, lift = 0) => facing.back(x, y, -F - lift);

function vitaBody(): Piece[] {
  const outline = roundRect(183.6, H, 39, 12);
  const side = (by: number, z: number) => atDepth(inset(outline, by), z);
  const shell = skin([side(6, -F), side(3.6, -6.9), side(1.7, -5.6), side(0.5, -3.6), side(0, -1), side(0, 3)], 45);
  const rim = skin([side(0, 3), side(0, 5.4), side(0.45, 6.6), side(1.3, 7.25), side(2.2, F)], 45);
  // the glass ends where the flat of the face ends, so it follows the pill's own curve at its corners
  const edge = (x: number) => 3.55 + Math.sqrt(36.7 ** 2 - Math.max(0, Math.abs(x) - 52.8) ** 2);
  const along = Array.from({ length: 33 }, (_, i) => -64 + i * 4);
  const glass: Point[] = [...along.map((x): Point => [x, -edge(x)]), ...[...along].reverse().map((x): Point => [x, edge(x)])];
  return [
    solid("console-night", shell, place(0, H / 2), { weight: 1.3, crease: 50, plain: true }),
    solid("plastic-gloss", rim, place(0, H / 2), { weight: 0.8, crease: 60, plain: true }),
    seam([[-91.4, -6], [-91.5, 6]], 0.5, face(0, H / 2, -3), detail),
    pushed("bezel", glass, 0.45, 0.2, face(0, H / 2, -0.1), { weight: 0.9, crease: 55 }, 1),
    sheet("screen-glass", roundRect(111.4, 63.2, 0.6, 2), face(-0.4, 46.6, 0.42), { weight: 0.7 }),
    lit(110.4, 62.4, face(-0.4, 46.6, 0.56), { radius: 0.4, pixels: [960, 544] }),
    // the two eyes for a strap, cut through the lower corners
    ...[-1, 1].flatMap((s) => {
      const eye = circle(1, 28).map(([u, v]): Point => [u * 4, v * 1.7]);
      const at = face(s * 73, 13, 0.02).multiply(place(0, 0, 0, 0, 0, -s * 36));
      return [sheet("console-slate", inset(eye, -0.7), at, { weight: 0.55 }), sheet("hole", eye, at, { weight: 0.45, lift: 0.14 })];
    }),
  ];
}

// the second Vita's small sticks: 11 mm caps in shallow wells
function smallStick(at: ReturnType<typeof place>): Piece[] {
  const turn = at.clone().multiply(place(0, 0, 0, 90));
  return [
    sheet("console-ash", circle(7.2, 32), at, { weight: 0.5 }),
    sheet("hole", circle(5.6, 28), at, { weight: 0.3, lift: 0.1 }),
    turned("plastic-black", [[3, 0], [2.6, 2.2], [3.6, 2.6]], turn, { weight: 0, only: "mesh" }, 24),
    turned("rubber", [[3.6, 2.5], [5.2, 3], [5.3, 3.9], [4.8, 4.4], [3.6, 4.2], [0.2, 4]], turn, { weight: 0.55, plain: true }, 28, 16),
  ];
}

function vitaControls(): Piece[] {
  const home = face(-73.5, 22);
  return [
    ...directions(face(-73.6, 61.6), 0.98),
    ...shapeKeys("plastic-gloss", face(74, 59.6), 8.4, 3.7, 1.8, true, "console-silver"),
    ...[-71.3, 70].flatMap((x) => smallStick(face(x, 38.2))),
    ...[-84.4, 84.6].map((x) => dots("hole", 0.8, [[-1.6, 1.6].map((u): Point => [u, 3]), [-3.2, 0, 3.2].map((u): Point => [u, 0]), [-1.6, 1.6].map((u): Point => [u, -3])], face(x, 37.8, 0.08), { seg: 10 })),
    ...button("home", 0.6, "plastic-gloss", 4.5, 1.3, home, { edge: 0.5 }),
    sheet("console-silver", circle(2.4, 24), home.clone().multiply(place(0, 0, 1.34)), { holes: [circle(1.9, 24)], ...detail, press: { names: ["home"], travel: 0.6 } }),
    ...oval("select", face(67.4, 21.6), 8, 8, "SELECT"),
    ...oval("start", face(77.4, 20), 8, 8, "START"),
    // the camera over the face buttons
    sheet("console-slate", circle(3.1, 24), face(65.2, 72.4), { weight: 0.5 }),
    turned("black-glass", [[2.3, 0], [2.1, 0.35], [1.4, 0.6], [0, 0.7]], face(65.2, 72.4).multiply(place(0, 0, 0, 90)), { weight: 0.4 }, 24),
    ...shoulders(66, 79.4, 1.5, 19, "console-slate"),
  ];
}

function vitaBack(): Piece[] {
  const pad = roundRect(156, 59, 27, 10);
  return [
    sheet("console-slate", pad, rear(0, 50.6), { weight: 0.6 }),
    sheet("case-matte", inset(pad, 0.8), rear(0, 50.6, 0.06), detail),
    dots("console-ash", 0.3, grid(38, 14, 2.3, 2.6), rear(0, 56, 0.16), { seg: 4, only: "mesh" }),
    seam([[-45, 0], [45, 0]], 0.3, rear(0, 36, 0.14), detail),
    // the two touch pads for the fingers behind the grips
    ...[-61, 61].flatMap((x) => {
      const oval = roundRect(26, 40, 12.6, 10);
      return [sheet("console-slate", oval, rear(x, 52, 0.18), { weight: 0.6 }), sheet("console-coal", inset(oval, 0.7), rear(x, 52, 0.24), detail)];
    }),
    // the rear camera in its raised seat
    pushed("console-night", roundRect(13.6, 7.6, 3.6, 4), 1.2, 0.5, rear(-1.8, 80.2, -0.4), { weight: 0.6 }, 2),
    sheet("console-slate", circle(2.4, 20), rear(-1.8, 80.2, 0.82), { weight: 0.3 }),
    turned("black-glass", [[1.7, 0], [1.4, 0.3], [0, 0.45]], rear(-1.8, 80.2, 0.84).multiply(place(0, 0, 0, 90)), { weight: 0 }, 18),
    // four screws with their crosses
    ...[[-84, 57], [84, 57], [-70, 17], [70, 17]].flatMap(([x, y]) => [
      sheet("hole", circle(2.5, 20), rear(x, y, -0.02), { weight: 0.4 }),
      stud("steel", 1.9, 0.35, 0.15, rear(x, y, -0.1), { weight: 0.3 }, 16),
      seam([[-1.1, 0], [1.1, 0]], 0.4, rear(x, y, 0.27), { mat: "hole", ...detail }),
      seam([[0, -1.1], [0, 1.1]], 0.4, rear(x, y, 0.27), { mat: "hole", ...detail }),
    ]),
    // the door of the memory card
    sheet("hole", roundRect(18.2, 12.4, 1.6, 3), rear(48, 12.6, 0.02), { weight: 0.5 }),
  ];
}

function vitaEdges(): Piece[] {
  const low = (x: number) => facing.bottom(x, 0, 0);
  return [
    ...topKey("power", facing.top(-52, H, 1)), ...topKey("volume-down", facing.top(-36, H, 1)), ...topKey("volume-up", facing.top(-27, H, 1)),
    ...socket(low(0), 8.4, 3.2),
    ...jack(low(21)),
    sheet("hole", circle(1.1, 12), low(-11), { weight: 0.3 }),
    sheet("hole", circle(0.7, 10), low(8.8), { weight: 0.3 }),
  ];
}

const KEY = "playstation-vita-pch-2000";

export function vitaSlim(_lay?: Lay, state?: DeviceState): Doored {
  return {
    pieces: [...vitaBody(), ...vitaControls(), ...vitaBack(), ...vitaEdges()],
    doors: [
      doorOf(KEY, "memory", state, { pieces: [pushed("console-night", roundRect(17.6, 11.8, 1.4, 3), 0.7, 0.25, rear(48, 12.6, -0.25), { weight: 0.55 }, 1)] }),
      doorOf(KEY, "card", state, { pieces: [stood("console-night", roundRect(26, 5.4, 1, 3).map(([x, z]): Point => [x - 16, z - 1]), 0.9, 0.3, place(0, H - 0.6, 0), { weight: 0.6 }, 1)] }),
    ],
  };
}
