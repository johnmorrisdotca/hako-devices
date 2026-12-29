import type { Door, Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import {
  circle, dots, facing, grid, moveAll, type Piece, place, type Point, pushed, roundRect, sheet,
} from "../solid.ts";
import { letter } from "./controllers.ts";
import { press, word } from "./folding-handhelds.ts";
import {
  barrel, bore, cover, cross, glass, housing, keyWell, offset, padWell, panel, roundKey, screw, slider, slot, socket, vents,
} from "./handheld-parts.ts";

const spBlue = "game-boy-advance-sp-ags-101";
const spSilver = "game-boy-advance-sp-ags-001";
const micro = "game-boy-micro-oxy-001";
const small = { only: "mesh", weight: 0 } as const;
const menu = ["select", "start"] as const;

function shoulders(mat: Material, x: number, y: number, z: number, w: number, h: number, ink: Material): Piece[] {
  return ["l", "r"].flatMap((name, i) => {
    const at = facing.back(i === 0 ? -x : x, y, z + 1.5);
    return [
      pushed(mat, roundRect(w, h, 1.5, 3), 1.5, 0.65, at, press(name, 0.65), 2),
      letter(ink, name.toUpperCase(), 2.3, 0.35, at.clone().multiply(place(0, 0, 1.5)), {
        ...small, press: press(name, 0.65).press,
      }),
    ];
  });
}

function spBase(mat: Material): Piece[] {
  const top = (x: number, z: number) => facing.top(x, 14.2, z);
  const grille = grid(5, 5, 3.45, 3.45);
  const controls = [
    padWell(-20, 1, 18.4), keyWell(13.5, 1, 4.5), keyWell(27, 6, 4.5),
    keyWell(0, 21, 2.6), keyWell(-7, -26, 3), keyWell(7, -26, 3),
    ...vents(offset(grille.flat(), 0, -12), 0.48),
  ];
  return [
    ...housing({
      w: 82, d: 84, low: 0, high: 11.55, back: 5.5, front: 6.5, edge: 0.85, mat,
      nose: [slot(0, 5.8, 61.2, 9.4, 5.2)],
      left: [slot(-2, 6, 15, 3.3)], right: [slot(-23, 6, 14, 3.8)],
      rear: [slot(-11, 5.6, 11.2, 4, 2.8), slot(11, 5.6, 10, 4.2, 2.8)],
    }),
    ...housing({
      w: 82, d: 84, low: 11.65, high: 14.2, back: 5.5, front: 6.5, edge: 0.85, mat, top: controls,
    }),
    ...socket(facing.back(11, 5.6, -42), 11.2),
    ...socket(facing.back(-11, 5.6, -42), 10),
    ...slider(facing.right(41, 6, 24), "console-white", "power", 4),
    ...slider(facing.left(-41, 6, -3), "console-white", "volume", 4),
    ...shoulders("console-white", 31.5, 6.2, -43, 13.8, 7.4, "console-grey"),
    ...cross(top(-20, -1), "console-white", 18.4, false),
    ...roundKey(top(13.5, -1), "b", "console-white", 4.5, "console-mist", 1.3),
    ...roundKey(top(27, -6), "a", "console-white", 4.5, "console-mist", 1.3),
    ...roundKey(top(0, -21), "light", "console-white", 2.6, undefined, 0.8),
    ...menu.flatMap((name, i) => {
      const x = i ? 7 : -7;
      return [
        ...roundKey(top(x, 26), name, "console-white", 3, undefined, 0.9),
        word("console-mist", name.toUpperCase(), 1.6, top(x, 20.5)),
      ];
    }),
    dots("hole", 0.48, grille, top(0, 12), { only: "drawing" }),
    ...[0, 1].map((i) => pushed(i ? "led-amber" : "led-power", roundRect(2.3, 1.5, 0.6, 2), 0.48, 0.23,
      top(39.2, -14 + 6 * i).multiply(place(0, 0, -0.25)), small, 1)),
    ...[-1, 1].flatMap((s) => [
      barrel(mat, s * 37.7, 19.3, -36.9, 5.1, 6.4),
      pushed(mat, roundRect(6.4, 8.5, 1.25, 3), 5.3, 0.85, facing.top(s * 37.7, 13.9, -36.9), small, 2),
    ]),
    barrel(mat, 14.4, 19.3, -36.9, 5.08, 28.2),
    pushed(mat, roundRect(28.2, 8.4, 1, 3), 5.3, 0.65, facing.top(14.4, 13.9, -36.9), small, 2),
    sheet("console-white", circle(3.15, 16), facing.right(40.9, 19.3, -36.9), small),
  ];
}

function spLid(mat: Material): Piece[] {
  const inside = (x: number, z: number) => facing.bottom(x, 16.1, z);
  const stops = [[-34, 37], [0, 37], [34, 37], [-34, -26], [34, -26]] as const;
  const bezel = roundRect(70, 58, 1.3, 3);
  const window = roundRect(61.2, 40.8, 0.7, 2);
  return [
    ...moveAll(place(0, 0, 5.35), housing({
      w: 81.6, d: 73.3, low: 16.1, high: 24.4, back: 5.8, front: 5.8, edge: 1.1, mat,
      right: [slot(23, 20, 4, 1.25, 0.65, 0.5), slot(-23, 20, 4, 1.25, 0.65, 0.5)],
      bottom: [{ ...slot(0, 0.65, 69.8, 57.8, 0.65, 1.2), floor: "handheld-glass" }],
    })),
    sheet("handheld-glass", bezel, inside(0, 6), { holes: [window], lift: -0.12, weight: 0.65 }),
    sheet("front-glass", window, inside(0, 6), { lift: -0.24, weight: 0.55 }),
    ...stops.map(([x, z]) => pushed(mat, circle(2.55, 14), 0.8, 0.38, inside(x, z), small, 2)),
    ...[[-17.25, 34], [31.75, 5.5]].flatMap(([x, length]) => [
      barrel(mat, x, 19.3, -36.9, 5, length),
      pushed(mat, roundRect(length - 0.4, 4.6, 1.2, 2), 6.6, 0.8, facing.top(x, 17, -32.5), small, 2),
    ]),
  ];
}

function advanceSP(key: string, mat: Material): Making {
  return (_lay, state) => {
    const pieces = spBase(mat);
    const doors: Door[] = [];
    cover(pieces, doors, key, "lid", state, spLid(mat));
    return { pieces, doors };
  };
}

// The two long edges bow toward the display. The faceplate and its seat use the same curve.
function microOutline(w: number, d: number): Point[] {
  const corners = roundRect(w, d, 3.2, 4);
  const arc = (s: number) => Array.from({ length: 9 }, (_, i): Point => [s * (4 - i) * w / 11, s * d / 2]);
  const plan = [...corners.slice(0, 5), ...arc(1), ...corners.slice(5, 15), ...arc(-1), ...corners.slice(15)];
  return plan.map(([x, y]) => [x, y * (1 - 0.13 * (1 - (2 * x / w) ** 2))]);
}

const microSpeaker: Point[] = [[19.5, -15], [22.5, -15], [25.5, -15]];
const microKeys = [["b", 28, 0], ["a", 39, -4]] as const;

function microPlate(): Piece[] {
  const at = facing.top(0, 15.7, 0);
  const openings = [
    padWell(-36, 0, 18.4),
    ...microKeys.map(([, x, z]) => keyWell(x, -z, 4.3)),
    slot(0, 0, 43.2, 29.3, 1.2, 0.7),
    ...vents(microSpeaker, 0.72),
  ];
  return [
    ...panel("handheld-platinum", at, microOutline(98, 47), 1.2, 0.4,
      openings.map((well) => ({ ...well, through: true, depth: 1.2 }))),
    dots("hole", 0.72, [microSpeaker], at, { only: "drawing" }),
    ...[-1, 1].map((s) => pushed("console-iron", roundRect(1.6, 5, 0.65, 2), 1.4, 0.35,
      facing.bottom(46 * s, 14.6, 0), small, 1)),
  ];
}

function microBase(): Piece[] {
  const dark = "console-iron-deep";
  const top = (x: number, z: number) => facing.top(x, 14.4, z);
  const wells = [
    padWell(-36, 0, 18.4), ...microKeys.map(([, x, z]) => keyWell(x, -z, 4.3)),
    ...vents(microSpeaker, 0.72), ...[-1, 1].map((s) => slot(46 * s, 0, 2.3, 5.8, 2)),
  ];
  return [
    ...housing({
      w: 101, d: 50, low: 0, high: 10.8, back: 4, front: 4, edge: 0.55, mat: dark,
      nose: [slot(0, 5.4, 61.2, 9.4, 4.4), slot(-38, 5.6, 10, 3.6), bore(41.6, 5.5, 2, 4)],
      rear: [slot(0, 5.7, 11.3, 4.2, 2.6)],
      right: [bore(14, 6.2, 1.55), slot(-1.5, 6, 12.4, 3.5)],
      left: [slot(0, 6, 6, 2.8)],
      bottom: [slot(0, 17, 61, 10.8, 2.3), slot(-40, 0, 17.4, 42, 5.8, 3.2), bore(44, -17, 1.65)],
    }),
    ...housing({
      w: 101, d: 50, low: 10.9, high: 14.4, back: 4, front: 4, edge: 0.35, mat: dark,
      nose: menu.map((_, i) => slot(i ? 8 : -8, 12.65, 11, 2.1, 0.95, 0.55)), top: wells,
    }),
    ...socket(facing.back(0, 5.7, -25), 11.3),
    ...slider(facing.front(-39, 5.6, 25), "console-pale", "power", 2.2),
    ...screw(facing.right(50.5, 6.2, -14)),
    ...screw(facing.bottom(44, 0, -17)),
    ...["volume-down", "volume-up"].map((name, i) => pushed("console-mist", roundRect(5.4, 2.8, 0.65, 2), 1.6, 0.45,
      facing.right(49.5, 6, 4.4 - i * 5.7), press(name, 0.45), 2)),
    ...shoulders("handheld-platinum", 36, 11.4, -25.6, 25, 5.5, "console-grey"),
    ...menu.flatMap((name, i) => {
      const at = facing.front(i ? 8 : -8, 12.65, 24.2);
      return [
        pushed("handheld-platinum", roundRect(10.2, 1.7, 0.5, 2), 1.3, 0.38, at, press(name, 0.45), 2),
        letter("console-cinder", name.toUpperCase(), 1.05, 0.16, at.clone().multiply(place(0, 0, 1.3)), {
          ...small, press: press(name, 0.45).press,
        }),
      ];
    }),
    ...glass(top(0, 0), 41.3, 27.5, 1.5),
    ...cross(top(-36, 0), "console-cinder", 18.4, true, 2.47),
    ...microKeys.flatMap(([name, x, z]) => roundKey(top(x, z), name, "console-cinder", 4.3, "console-white", 2.65)),
    pushed(dark, roundRect(59, 3.4, 1.5, 3), 1.4, 0.55, facing.bottom(0, 1.4, 12.5), small, 2),
    pushed("console-slate", roundRect(16.3, 38.7, 2, 3), 3.7, 0.7, facing.bottom(-40, 5.8, 0), small, 2),
    ...[-1, 1].map((s) => sheet("contact-gold", roundRect(3.6, 1.7, 0.4, 2), facing.bottom(-40 + s * 3, 2.1, -17), small)),
  ];
}

const gameBoyMicro: Making = (_lay, state) => {
  const pieces = microBase();
  const doors: Door[] = [];
  cover(pieces, doors, micro, "faceplate", state, microPlate());
  cover(pieces, doors, micro, "battery", state, [
    ...panel("console-iron", facing.bottom(-40, 0, 0), roundRect(16.8, 41.4, 3.1, 3), 1.4, 0.5, [bore(0, -16.8, 1.65, 0.8)]),
    ...screw(facing.bottom(-40, 0, -16.8)),
  ]);
  return { pieces, doors };
};

export const ADVANCE_GADGETS: Record<string, Making> = {
  [spSilver]: advanceSP(spSilver, "handheld-platinum"),
  [spBlue]: advanceSP(spBlue, "handheld-pearl"),
  [micro]: gameBoyMicro,
};
