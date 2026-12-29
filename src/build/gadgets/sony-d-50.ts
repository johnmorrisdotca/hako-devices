import type { DeviceState } from "../../moving.ts";
import { printed } from "./printed.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, dots, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, stud, turned } from "../solid.ts";
import { fine, offset } from "./atari-case.ts";
import { spot, strokes } from "./calculator-parts.ts";
import { print } from "./classic-keys.ts";
import { jack, screw } from "./player-sockets.ts";
import { body, eased } from "./pocket-parts.ts";

const shell = "disc-shell";
const black = "player-black";
const rim = roundRect(127.5, 133, 1.7, 2);
const front = facing.front(0, 0, 66.5);
const rear = facing.back(0, 0, -66.5);

function controls(): Piece[] {
  const glass = spot(-39.5, 23, 28, 14, 0.5, 1);
  const parts: Piece[] = [
    body("disc-keys", spot(-31.7, 23, 63.3, 19, 0.9, 2), -3.5, -0.3, {
      holes: [glass, ...[-18, -8].map((x) => spot(x, 20, 5.2, 4.7, 0.6, 1))], front: 0.45, steps: 1,
    }, front),
    pushed("black-glass", glass, 2.9, 0.35, offset(front, 0, 0, -3.5), fine, 1),
    print(offset(front, -58, 26, -0.2), "TRACK", 1.6, 8, "player-key"),
    print(offset(front, -58, 20, -0.2), "TIME", 1.6, 8, "player-key"),
    strokes("player-key", [[[-23.5, 24], [-23.5, 27], [-8, 27], [-8, 25.6]], [[-23.5, 20], [-21, 20]]], 0.18, offset(front, 0, 0, -0.2), fine),
    dots("player-key", 0.4, [[[-23.5, 24], [-23.5, 27], [-23.5, 20]]], offset(front, 0, 0, -0.19), { seg: 8, only: "mesh" }),
    bar("disc-keys", 2.6, 19, 3.3, 0.45, offset(front, 62, 23, -1.65), fine),
    bar("disc-keys", 32, 2.4, 3.3, 0.45, offset(front, 44.5, 22.6, -1.65), fine),
  ];
  for (const [x, name] of [[-18, "remain"], [-8, "mode"]] as const) {
    parts.push(print(offset(front, x, 24.5, -0.2), name.toUpperCase(), 1.45, 8, "player-key"));
    parts.push(pushed(black, roundRect(4.6, 4, 0.5, 1), 4.7, 0.45, offset(front, x, 20, -3.5),
      { press: { names: [name], travel: 0.85 } }, 1));
  }
  const transport = (x: number, y: number, w: number, h: number, name: string, marks: Point[][]) => {
    const press = { names: [name], travel: 1.1 };
    parts.push(
      pushed("player-key", roundRect(w, h, 0.6, 1), 3.5, 0.4, offset(front, x, y, -3.5), { press }, 1),
      ...marks.map((shape) => sheet(black, shape, offset(front, x, y, 0), { lift: 0.1, ...fine, press })),
    );
  };
  transport(14.2, 23, 28, 18.8, "play-pause", [
    [[-9, -2.7], [-2.6, 0], [-9, 2.7]], spot(5, 0, 1.2, 5.5, 0.2, 1), spot(8, 0, 1.2, 5.5, 0.2, 1),
  ]);
  for (const s of [-1, 1]) {
    const signs: Point[][] = [spot(3.9 * s, 0, 0.5, 4, 0.15, 1)];
    for (const edge of [-3.5, 0.2]) {
      const arrow: Point[] = [[edge * s, -1.8], [(edge + 3.1) * s, 0], [edge * s, 1.8]];
      signs.push(s < 0 ? arrow.reverse() : arrow);
    }
    transport(44.5 + s * 8, 28.3, 15.7, 8, s < 0 ? "previous" : "next", signs);
  }
  transport(44.5, 17.9, 31.7, 7.6, "stop", [roundRect(3.5, 3.5, 0.35, 1)]);
  return parts;
}

function lower(): Piece[] {
  const slider = spot(13, 7.4, 15, 4.5, 0.65, 1);
  const wheel = spot(44, 7.4, 21, 4.5, 0.6, 1);
  const parts: Piece[] = [
    pushed(black, roundRect(126, 114, 2, 2), 9.6, 1.8, facing.top(0, 1, -1.5), fine, 2),
    body(black, spot(0, 6, 126, 10, 1.8, 2), -11, 0, { holes: [slider, wheel], front: 0.85, steps: 1 }, front),
    pushed("hole", slider, 1, 0.4, offset(front, 0, 0, -11), fine, 1),
    pushed("hole", wheel, 1, 0.4, offset(front, 0, 0, -11), fine, 1),
    pushed("disc-switch", roundRect(5, 3.4, 0.45, 1), 10.5, 0.4, facing.right(9.05, 7.4, 64.6),
      { press: { names: ["power"], travel: 3.2 } }, 1),
    stud("player-key", 10.5, 3.7, 0.5, facing.top(44, 5.55, 57.5), { weight: 0.5 }, 20),
    print(offset(front, -3, 7.4, 0.1), "POWER OFF", 1.45, 15, "player-key-shade"),
    print(offset(front, 23, 7.4, 0.1), "ON", 1.45, 4, "player-key-shade"),
    print(offset(front, 58.8, 7.4, 0.1), "VOL", 1.45, 6, "player-key-shade"),
  ];
  for (let i = -6; i <= 6; i++) {
    const a = i * Math.PI / 14;
    parts.push(bar("player-plate", 0.55, 3.1, 0.6, 0.23, place(44 + 10.5 * Math.sin(a), 7.4, 57.5 + 10.5 * Math.cos(a), 0, i * 180 / 14), fine, 1));
  }
  return parts;
}

function edges(): Piece[] {
  const cuts = [circle(3.1, 16, -50, 8), circle(4, 16, -28, 8)];
  const screws: Point[] = [[-42, 6.4], [44, 6.4], [-36, 30], [36, 30]];
  const parts: Piece[] = [
    body(shell, spot(0, 17, 127.5, 32, 1.3, 2), -8, 0, {
      holes: [...cuts, ...screws.map(([x, y]) => circle(1.25, 8, x, y))], front: 0.75, steps: 1,
    }, rear, { line: eased(spot(0, 17, 127.5, 32, 1.3, 2), -8, 0, { holes: cuts }) }),
    ...jack(offset(rear, -50, 8), "player-key", 3, 8),
    ...jack(offset(rear, -28, 8), black, 3.9, 8, true),
    ...screws.flatMap(([x, y]) => screw(offset(rear, x, y), 1.24)),
    print(offset(rear, -50, 16, 0.08), "LINE OUT", 2, 19, "player-key-shade"),
    print(offset(rear, -28, 16, 0.08), "DC IN 9V", 2, 18, "player-key-shade"),
    bar(shell, 122, 3, 119, 1, place(0, 12, -2), fine),
    bar(black, 126, 2.4, 129, 0.85, place(0, 12.4, 1)),
  ];
  for (const s of [-1, 1]) {
    const at = s < 0 ? facing.left(-63.75, 0, 0) : facing.right(63.75, 0, 0);
    const holes = s < 0 ? [] : [circle(3.1, 16, -38, 18)];
    parts.push(body(shell, spot(0, 23, 121, 20, 1, 2), -4, 0, { holes, front: 0.58, steps: 1 }, at));
    if (s > 0) parts.push(...jack(offset(at, -38, 18), "player-key", 3, 4));
    for (let i = 0; i < 4; i++) {
      const y = 14 + i * 2.92;
      const rib = (z: number, length: number) => bar("player-bay-rib", 0.65, 0.8, length, 0.3, place(s * 63.55, y, z), fine, 1);
      if (s > 0 && Math.abs(y - 18) < 3.6) parts.push(rib(-11, 89), rib(49, 14));
      else parts.push(rib(0, 112));
    }
  }
  return parts;
}

function drive(): Piece[] {
  const slot = spot(-29, 0, 39, 7.8, 3.8, 3);
  const at = facing.top(0, 25.8, 0);
  const open = filleted([[39, -64, 1.4], [61.5, -64, 1.4], [61.5, -41, 1.4]], 2);
  const key = inset(open, 0.8);
  const press = { names: ["open"], travel: 1.4 };
  return [
    pushed(shell, roundRect(119, 121, 1.5, 2), 10.5, 1, facing.top(0, 13, 0), fine, 2),
    bar(black, 123, 20, 1.3, 0.45, place(0, 23, 62.4), fine),
    body("player-key-shade", circle(61.1, 32), -2.4, 0, { holes: [slot, ...[-17, 17].map((x) => circle(1.25, 8, x, 11))], front: 0.4, steps: 1 }, at, fine),
    pushed("hole", slot, 1, 0.4, offset(at, 0, 0, -2.4), fine, 1),
    stud("player-mirror", 2.8, 1.6, 0.5, facing.top(-18, 23.9, 0), fine, 16),
    stud("black-glass", 1.6, 0.3, 0.12, facing.top(-18, 25.4, 0), fine, 12),
    turned("player-mirror", [[0, 25.6], [11, 25.6], [11, 26], [10.6, 26.2], [7.4, 26.2],
      [7.1, 26.5], [7.1, 28], [6.4, 28.6], [2, 28.6], [1.6, 28.3], [0, 28.3]], place(), {}, 12, 8),
    body(shell, rim, 24, 33, { holes: [circle(61.4, 40)], front: 0.65, steps: 1 }, facing.top(0, 0, 0), { line: eased(rim, 24, 33, {}) }),
    body(black, filleted([[29.8, -66.5, 1], [63.75, -66.5, 1.3], [63.75, -32.5, 1]], 2), 33, 39.6,
      { holes: [open], front: 0.65, back: 0.4, steps: 1 }, facing.top(0, 0, 0)),
    pushed(shell, key, 6.5, 0.5, facing.top(0, 33, 0), { press }, 1),
    ...[-1, 1].map((s) => bar(black, 2, 3, 5, 0.55, place(s * 50, 27.4, 35), fine)),
    ...[-46, -26, 26, 46].map((x) => stud("hub-metal", 1.15, 10, 0.35, facing.right(x - 5, 33.4, -65.5), fine, 8)),
    ...[-1, 1].flatMap((s) => screw(facing.top(s * 17, 25.8, -11), 1.2)),
    { ...print(facing.top(55, 39.6, 56), "OPEN", 1.9, 8, "player-key"), press },
  ];
}

function lid(): Piece[] {
  const outline = filleted([[-63.75, -66.5, 1.6], [28.8, -66.5, 1], [63.75, -31.5, 1], [63.75, 64.5, 1.6], [-63.75, 64.5, 1.6]], 2);
  const window: Point[] = [[0, 0], ...circle(57.6, 48).slice(24, 37)];
  const ring: Point[] = [...circle(58.9, 48).slice(36), ...circle(58.9, 48).slice(0, 25),
    ...circle(57.65, 48).slice(0, 25).reverse(), ...circle(57.65, 48).slice(36).reverse()];
  const top = facing.top(0, 0, 0);
  return [
    body(shell, outline, 33.6, 39.6, { holes: [window], front: 0.9, back: 0.6, steps: 1 }, top),
    body(shell, spot(0, 36.6, 126.6, 6, 0.9, 2), -2.5, 0, {
      holes: [-50, 50].map((x) => circle(1.25, 8, x, 36.6)), front: 0.6, steps: 1,
    }, rear, fine),
    body(shell, circle(58.9, 48), 39.6, 41.7, { holes: [window], front: 0.5, steps: 1 }, top, fine),
    pushed("player-smoke", inset(window, 0.16), 7.7, 0.45, facing.top(0, 34, 0), { weight: 0.65 }, 1),
    pushed("player-mirror", ring, 0.5, 0.22, facing.top(0, 41.5, 0), fine, 1),
    ...printed("plastic-white", "SONY", 6.4, facing.top(-43, 39.65, -56), { wide: 26, weight: 0.19, only: "mesh" }),
    ...printed("plastic-white", "CD", 5.2, facing.top(-37, 41.75, -5), { weight: 0.14, only: "mesh" }),
    ...printed("plastic-white", "COMPACT PLAYER", 2.4, facing.top(-16, 41.75, -4.4), { wide: 29 }),
    ...printed("plastic-light-grey", "DIGITAL", 4, facing.top(-17, 41.8, 11), { wide: 22, only: "mesh" }),
    turned("player-key-shade", [[0, 30.1], [8, 30.1], [8, 29], [10, 29], [12, 31], [15, 32], [15, 33.8], [0, 33.8]], place(), {}, 12, 8),
    stud(black, 10, 1.2, 0.4, facing.bottom(0, 31, 0), fine, 20),
    stud("player-mirror", 5, 0.9, 0.35, facing.bottom(0, 30.2, 0), fine, 16),
    ...[-54, 54].map((x) => bar(black, 6, 4, 5, 0.75, place(x, 32, 54), fine)),
    ...[-50, 50].flatMap((x) => screw(offset(rear, x, 36.6), 1.2)),
  ];
}

export function sonyD50(_lay?: Lay, state?: DeviceState): Doored {
  const pieces = [...lower(), ...edges(), ...controls(), ...drive()];
  const cover = lid();
  // The rounded corners are two facets each; a wider crease keeps them out of the drawing.
  const soft = (list: Piece[]) => list.map((piece) => ({ ...piece, crease: 50 }));
  if (opens(state, "lid")) return { pieces: soft(pieces), doors: [doorOf("sony-d-50", "lid", state, { pieces: soft(cover) })] };
  return { pieces: soft([...pieces, ...cover]) };
}
