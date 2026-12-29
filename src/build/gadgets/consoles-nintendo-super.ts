import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atHeight, bar, dots, facing, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, stud } from "../solid.ts";
import { fascia } from "./cartridge-shell.ts";
import { key, miniSockets, recess } from "./consoles-nintendo-parts.ts";
import { pinJack } from "./parts.ts";

const pale = "console-frost";
const junior = "super-nes-sns-101";
const mini = "super-nes-classic-edition";

function ports(z: number, y: number, distance: number, scale: number): Piece[] {
  return [-1, 1].flatMap((side) => {
    const x = side * distance;
    const at = facing.front(x, y, z);
    const outline = roundRect(37 * scale, 11.4 * scale, 3 * scale, 2);
    const pin = (dx: number): Point => [side * dx * scale, 0];
    return [
      ...recess("console-mist", roundRect(40 * scale, 14 * scale, 3 * scale, 2), [outline], 2, at),
      ...[-1, 1].map((end) => {
        const w = end < 0 ? 17 : 13;
        const shape = roundRect(w * scale, 7 * scale, end < 0 ? 1 : 3.4 * scale, 2);
        return pushed("plastic-char", shape, 1.4, 0.4, facing.front(x + side * end * 8.5 * scale, y, z - 2), { weight: 0.5 }, 1);
      }),
      dots("hole", 1.25 * scale, [[-15, -10.8, -6.6, -2.4, 4.4, 8.6, 12.8].map(pin)], facing.front(x, y, z - 0.6), { seg: 8 }),
      dots("console-stone", 0.7 * scale, side > 0 ? [[[0, 1.2]], [[0, -1.2]]] : [[[0, 0]]], facing.front(x + 21 * scale, y - 4 * scale, z)),
    ];
  });
}

function rear(): Piece[] {
  const at = (x: number) => facing.back(x, 17, -111.5);
  const opening = roundRect(23, 7, 0.9, 2);
  return [
    ...recess("console-stone", roundRect(27, 10, 1, 2), [opening], 2, at(-12)),
    bar("plastic-char", 19, 2.6, 1.5, 0.4, at(-12).multiply(place(0, 0, -1.3))),
    ...pinJack("plastic-char", 4.4, 1.5, at(-41)),
    bar("hole", 9, 4, 1.5, 0.5, at(-56)),
    ...pinJack("console-stone", 4.8, 1.8, at(-71)),
  ];
}

export function superNesJunior(_lay?: Lay, state?: DeviceState): Doored {
  const plan = roundRect(190, 220, 13, 4);
  const top = (z: number) => 45 - 0.1 * z;
  const deck = (x: number, z: number) => place(x, top(z), z, -84.29);
  const level = (y: number, by: number) => atHeight(inset(plan, by), y);
  const slope = (by: number, dy: number): Vec3[] => inset(plan, by).map(([x, a]) => [x, top(-a) + dy, -a]);
  const well = roundRect(138.6, 22.6, 1, 2);
  const mouth = facing.top(0, 59, -53);
  const rim = roundRect(166, 89, 5, 3);
  const rimFrame = facing.top(0, 59, -56);
  const lower = (by: number): Vec3[] => inset(rim, by).map(([x, a]) => [x, top(-56 - a) - 0.4, -56 - a]);
  const upper = (by: number, y: number): Vec3[] => inset(rim, by).map(([x, a]) => [x, y, -56 - a]);
  const door = (side: number) => {
    const name = side < 0 ? "door" : "front";
    const at = facing.top(0, 58.6, -53 + 5.6 * side);
    const flap = pushed("console-silver", roundRect(137.6, 10.6, 0.7, 2), 1.4, 0.4, at.clone().multiply(place(0, 0, -1.4)), { weight: 0.7 }, 1);
    const panel = doorOf(junior, name, state, { pieces: [flap] });
    if (state?.with?.cartridge && state.with.cartridge !== "none") panel.open = 1;
    return panel;
  };
  const doors = [-1, 1].map(door);
  const live = opens(state, "door") || opens(state, "front") || doors.some((panel) => panel.open > 0);
  const control = (name: string, z: number, slide: boolean) => {
    const at = deck(-49, z);
    const w = slide ? 18 : 17;
    const h = slide ? 27 : 17;
    const seat = roundRect(w + 2, h + (slide ? 8 : 2), 9, 4);
    const cap = pushed("button-violet", roundRect(w, h, 8.4, 4), 4.2, 1.6, at, { weight: 0.8 }, 2);
    const position = at.clone().multiply(place(0, 0, 4.2));
    return [
      pushed("console-mist", seat, 0.8, 0.35, at.clone().multiply(place(0, slide ? 3 : 0, -0.3)), { weight: 0.4 }, 1),
      ...key(name, cap, position, slide ? 6 : 1.5, "console-frost", 1.9, slide),
    ];
  };
  const back = facing.back(0, 0, -112.4);
  const slots = Array.from({ length: 18 }, (_, i) => roundRect(3.4, 16, 1, 1).map(([x, y]): Point => [x + (i - 8.5) * 7, y + 39]));
  const ribs = [-1, 1].flatMap((side) =>
    Array.from({ length: 19 }, (_, i) =>
      bar("console-silver", 3, 11, 3.4, 0.7, place(89 * side, 6, (i - 9) * 9.6), { weight: 0.4, group: "ribs", plain: true, only: i % 2 ? "mesh" : undefined }, 1),
    ),
  );
  const vents = recess("console-silver", roundRect(147, 20, 1.5, 2).map(([x, y]): Point => [x, y + 39]), slots, 2.4, back);
  return {
    ...(live ? { doors } : {}),
    pieces: [
      stood("console-mist", inset(plan, 6), 13, 1.6, place(), { weight: 1.2 }, 2),
      ...ribs,
      solid("console-silver", skin([level(10, 3), level(12, 0.5), level(14, 0), level(21, 0)], 50), place(), { weight: 1.3, line: skin([level(10, 3), level(21, 0)]) }),
      stood("hole", inset(plan, 1), 1.8, 0.5, place(0, 20.5, 0), { weight: 0.4 }),
      solid(pale, skin([level(21.6, 0.6), level(23, 0), slope(0, -2), slope(0.5, -0.6), slope(2, 0)], 45, [true, false]), place(), {
        weight: 1.6,
        line: skin([level(21.6, 0), slope(0, 0)]),
      }),
      sheet(pale, inset(plan, 2).map(([x, a]): Point => [x, a * 1.005]), deck(0, 0), { holes: [well.map(([x, a]): Point => [x, (53 + a) * 1.005])], lift: 0, only: "mesh" }),
      solid(pale, skin([lower(0), upper(0, 57.5), upper(0.5, 58.6), upper(1.5, 59)], 45, [false, false]), place(), { weight: 1, line: skin([lower(0), upper(0, 59)]) }),
      ...moveAll(rimFrame, fascia(pale, inset(rim, 1.5), [well.map(([x, a]): Point => [x, a - 3])], 26)),
      sheet("hole", well, facing.top(0, 33, -53), { only: "mesh" }),
      bar("bezel", 123, 4, 6, 0.6, place(0, 35, -53), { only: "mesh" }),
      sheet("hole", well, mouth, { only: "drawing", weight: 0.7 }),
      ...[-1, 1].map((s) => bar("console-silver", 8, 2, 22.6, 0.6, place(74 * s, 59, -53), { weight: 0.65 })),
      ...(!live ? doors.flatMap((panel) => panel.pieces) : []),
      ...control("power", 70, true),
      ...control("reset", 37, false),
      bar("console-mist", 133, 16, 2.6, 1.1, place(0, 19, 109.7)),
      ...ports(111, 19, 33, 1),
      ...vents.map((piece) => (piece.is === "solid" && piece.only === "drawing" && piece.mat === "hole" ? { ...piece, group: "vents" } : piece)),
      ...rear(),
    ],
  };
}

export function superNesClassic(_lay?: Lay, state?: DeviceState): Doored {
  const plan = roundRect(110, 133, 2.2, 3);
  const front = facing.front(0, 0, 66.5);
  const live = opens(state, "flap");
  const cover = [
    bar(pale, 94, 11, 1.4, 0.6, place(0, 14.5, 65.1), { weight: 0.8 }),
    ...[-1, 1].flatMap((s) => {
      const x = s * 23.5;
      return [
        bar("console-mist", 19, 5.6, 0.6, 0.3, place(x, 14.5, 65.85), { weight: 0.4 }),
        ...[-1, 1].map((end) => bar(pale, end < 0 ? 8.4 : 6.8, 4.2, 0.8, 0.4, place(x + end * s * 4, 14.5, 66), { weight: 0.4 }, 1)),
        dots("console-mist", 0.72, [[-7, -5, -3, -1, 2.5, 4.5, 6.5].map((u): Point => [u * s, 0])], facing.front(x, 14.5, 66.4), { seg: 8 }),
        dots("console-stone", 0.45, s < 0 ? [[[0, 0]]] : [[[0, 0]], [[0, 1.4]]], facing.front(x + 13.5, 10.8, 66.5)),
      ];
    }),
  ];
  const rail = (s: number) => {
    const x = s * 23.5;
    const name = s < 0 ? "power" : "reset";
    const at = facing.top(x, 33.5, 26);
    const cap = pushed("console-lilac", roundRect(31, 11.8, 1.2, 2), 3.8, 0.8, at, { weight: 0.7 }, 2);
    const face = facing.top(x, 37.3, 26);
    return [
      bar(pale, 28, 12, 54, 1.1, place(x, 27.5, 39.5), { weight: 1 }),
      bar("console-mist", 29, 1.4, 16.8, 0.6, place(x, 33, 24)),
      ...key(name, cap, face, s < 0 ? 4 : 1.3, "console-frost", 2.1, s < 0),
    ];
  };
  const profile = filleted([[13, 21, 1], [13, 34, 1], [11, 35, 1.6], [-2, 39.2, 2], [-18, 39.2, 2], [-31, 40.5, 1.8], [-66.5, 40.5, 1.4], [-66.5, 21, 1]], 3);
  const slot = facing.top(0, 39.8, -10);
  const bay = roundRect(95, 12, 0.9, 2);
  const lower = filleted([[-54.4, -65.9, 1.5], [-48, -65.9, 0.6], [-48, -61, 0.6], [48, -61, 0.6], [48, -65.9, 0.6], [54.4, -65.9, 1.5], [54.4, 64.5, 1.5], [-54.4, 64.5, 1.5]], 2);
  return {
    ...(live ? { doors: [doorOf(mini, "flap", state, { pieces: cover })] } : {}),
    pieces: [
      stood("console-silver", inset(plan, 5), 5, 1, place(), { weight: 1.2 }),
      ...Array.from({ length: 23 }, (_, i) => bar("console-silver", 2.6, 4, 3, 0.6, place((i - 11) * 4.3, 2, 61.5), { group: "ribs", weight: 0.4 }, 1)),
      stood("console-silver", lower, 15, 1, place(0, 4.6, 0), { weight: 1.4 }),
      bar("console-silver", 96, 4, 5, 0.7, place(0, 6.6, 63.5)),
      stood("hole", inset(plan, 1), 1.5, 0.5, place(0, 19, 0), { weight: 0.4 }),
      stood(pale, plan, 10.3, 1.2, place(0, 20.2, 0), { weight: 1.4 }),
      pushed(pale, profile, 110, 1.4, facing.left(55, 0, 0), { weight: 1.3, crease: 40 }, 2),
      ...[-1, 1].flatMap(rail),
      bar("console-mist", 18, 1.6, 33, 0.6, place(0, 30, 30)),
      bar("console-silver", 17, 1.6, 32.4, 0.6, place(0, 30.3, 30)),
      bar("console-mist", 75, 1.4, 12, 0.5, place(0, 38.7, -10), {}, 1),
      ...[-1, 1].map((s) => bar("console-silver", 74, 1.4, 5.3, 0.5, place(0, 39.1, -10 + s * 2.9), {}, 1)),
      ...[-1, 1].map((s) => bar("console-mist", 0.7, 0.7, 11, 0.3, place(s * 24, 39.52, -10), {}, 1)),
      sheet("console-mist", roundRect(75, 11.5, 0.8, 2), slot, { only: "drawing", weight: 0.5 }),
      ...recess("console-mist", roundRect(96, 12.8, 0.7, 2), [bay], 5.4, front.clone().multiply(place(0, 14.5, 0))),
      ...ports(63.4, 14.5, 23.5, 0.66),
      ...(!live ? cover : []),
      stud("hole", 0.9, 0.6, 0.3, facing.front(-46, 20, 66.2), { weight: 0.4 }, 10),
      ...miniSockets(-66.5, 12, -10.5),
    ],
  };
}
