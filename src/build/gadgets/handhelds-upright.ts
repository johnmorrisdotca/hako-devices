import type { Door, Making } from "../doors.ts";
import { printed } from "./printed.ts";
import { filleted } from "../forms.ts";
import {
  atDepth, circle, dots, facing, grid, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid,
} from "../solid.ts";
import { loadCells } from "./bays.ts";
import { letter } from "./controllers.ts";
import { press, word } from "./folding-handhelds.ts";
import {
  barrel, bore, cover, cross, housing, keyWell, offset, padWell, panel, roundKey, screw, slider, slot, vents,
} from "./handheld-parts.ts";
import { corners } from "./handhelds.ts";

const light = "game-boy-light-mgb-101";
const mini = "pokemon-mini";
const gold = "handheld-gold";
const blue = "handheld-ocean";
const small = { only: "mesh", weight: 0 } as const;
const menu = ["select", "start"] as const;

function dial(x: number, y: number): Piece[] {
  const at = facing.front(x, y, 5.8);
  return [
    pushed("console-iron", circle(6.2, 22), 3, 0.55, at, { weight: 0.5 }, 2),
    ...[-2, -1, 0, 1, 2].map((i) => {
      const ridge = at.clone().multiply(place(0, 0, 0, 0, 0, (x < 0 ? 180 : 0) + 12 * i));
      return pushed("console-mist", roundRect(0.7, 2, 0.3, 2), 0.45, 0.2,
        ridge.multiply(place(6.1, 0, 1.5, 0, 90)), small, 1);
    }),
  ];
}

function lightFront(): Piece[] {
  const face = (x: number, y: number) => facing.front(x, y, 12);
  const speaker = grid(6, 7, 2.25, 2.1, { stagger: true, keep: (x, y) => x * x + y * y < 58 });
  const wells = [
    padWell(-22.6, 41, 19.6), keyWell(13.5, 39, 4.55), keyWell(27, 44.2, 4.55),
    ...menu.map((_, i) => slot(i ? 5.8 : -5.8, 19.5, 8.5, 3.45, 0.95, 1.6)),
    ...vents(offset(speaker.flat(), 28.7, 16.4), 0.53),
  ];
  const bezel = corners(-34.5, 34.5, 66, 127, [1.5, 1.5, 1.5, 7], 4);
  const window = offset(roundRect(50.6, 45.5, 0.7, 2), 0, 97);
  return [
    ...moveAll(place(0, 67.5, 0, 90), housing({
      w: 80, d: 135, low: 3.3, high: 12, back: 3, front: 2.8, lowerRight: 15, edge: 1.1, mat: gold,
      top: wells.map((well) => ({ ...well, shape: offset(well.shape, 0, -67.5) })),
      rear: [slot(21.5, 7.4, 14.5, 3.6)],
      nose: [bore(-5, 7.5, 2.15, 4.5), bore(6.5, 7.5, 2.4, 4.5)],
      left: [slot(-32, 7.3, 12.4, 4.7, 2.5), slot(-15, 7.3, 12.3, 3.6)],
      right: [slot(22, 7.3, 14.2, 3.8)],
    })),
    ...slider(facing.top(-23, 135, 7.4), "console-iron", "power", 4.4),
    pushed("console-slate", roundRect(9.3, 1.6, 0.55, 2), 1.7, 0.45, facing.left(-38.2, 99.5, 7.3)
      .multiply(place(0, 0, 0, 0, 0, 90)), small, 2),
    sheet("steel", circle(2.95, 18), facing.bottom(-5, 0, 7.5), { ...small, holes: [circle(2.45, 18)] }),
    pushed("contact-gold", circle(0.65, 10), 3.8, 0.3, facing.bottom(6.5, 4.5, 7.5), small, 1),
    sheet("handheld-glass", bezel, face(0, 0), { holes: [window], weight: 0.85 }),
    sheet("front-glass", window, face(0, 0), { weight: 0.6, lift: 0.035 }),
    sheet("led-red", circle(0.9, 12), face(-30.5, 111), { ...small, lift: 0.12 }),
    word("console-pale", "POWER", 1.35, face(-30.5, 107.8).multiply(place(0, 0, 0.08))),
    ...printed("console-white", "GAME BOY", 3.6, face(-13, 70.2).multiply(place(0, 0, 0.1)), { wide: 22, weight: 0.17 }),
    ...printed("pcb-cyan", "LIGHT", 3.6, face(6.5, 70.2).multiply(place(0, 0, 0.1)), { wide: 13, lean: 0.2, weight: 0.17 }),
    ...printed("console-iron-deep", "Nintendo", 3.6, face(0, 60.5).multiply(place(0, 0, 0.1)), { wide: 19, weight: 0.17 }),
    ...cross(face(-22.6, 41), "console-iron-deep", 19.6, false),
    ...roundKey(face(13.5, 39), "b", "console-iron", 4.55, "console-mist", 1.35),
    ...roundKey(face(27, 44.2), "a", "console-iron", 4.55, "console-mist", 1.35),
    ...menu.flatMap((name, i) => {
      const x = i ? 5.8 : -5.8;
      return [
        pushed("console-cinder", roundRect(7.8, 2.8, 1.4, 4), 1.85, 0.65,
          facing.front(x, 19.5, 11.05), press(name, 0.55), 2),
        word("console-grey", name.toUpperCase(), 1.8, face(x, 14.1)),
      ];
    }),
    dots("hole", 0.53, speaker, face(28.7, 16.4), { only: "drawing" }),
  ];
}

function lightBack(): Piece[] {
  const upper = [-33, 33];
  const lower = [-31.6, 31.6];
  const rear = (x: number, y: number) => facing.back(x, y, -13.5);
  return [
    ...moveAll(place(0, 67.5, 0, 90), housing({
      w: 80, d: 135, low: -3.75, high: 3.2, back: 3, front: 2.8, lowerRight: 15, edge: 0.85, mat: gold,
      bottom: [
        slot(0, 34.5, 62, 32, 6.35, 1.3),
        ...upper.map((x) => bore(x, -51.5, 2.3, 1.2)),
        ...[-14, 14].map((x) => slot(x, -56, 2.1, 14.5, 0.6, 1)),
      ],
    })),
    ...upper.flatMap((x) => screw(facing.back(x, 119, -3.75))),
    ...moveAll(place(0, 83, 0, 90), housing({
      w: 70.5, d: 62, low: -13.5, high: -3.75, back: 2.6, front: 1.2, edge: 0.65, mat: gold,
      bottom: lower.map((x) => bore(x, 7, 2.45, 1.2)),
      rear: [{ ...slot(0, -8.5, 58.2, 7.85, 4.8, 0.65), lip: 0.12 }],
    })),
    ...lower.flatMap((x) => screw(rear(x, 76))),
    ...[-1, 1].map((s) => pushed(gold, roundRect(4.3, 18, 1.4, 3), 8.8, 0.8, facing.back(s * 32, 122, -3.6), small, 2)),
    ...panel(gold, rear(0, 33), roundRect(70, 37.8, 1.9, 4), 9.75, 0.65,
      [{ ...slot(0, 0, 62, 32, 9.75, 1.3), through: true }]),
    ...panel(gold, rear(0, 10.6), roundRect(70, 7.1, 2.4, 4), 9.75, 1.2, [slot(0, 1, 12.3, 3.5, 2.2)]),
    ...[25.4, 40.6].flatMap((y, i) => [-1, 1].map((s) =>
      barrel(i ? "steel" : "contact-gold", s * 28, y, -4.9, 2.3, 5.5))),
  ];
}

function batteryCover(): Piece[] {
  const profile = filleted([
    [12.25, 15, 0.45], [13.1, 15, 0.5], [13.5, 17, 1.4], [13.4, 22, 2], [13, 26, 2],
    [13.4, 30, 2], [13.5, 35, 2], [13, 39, 2], [13.4, 43, 2], [13.5, 50, 1.5],
    [13, 51.7, 0.6], [12.25, 51.7, 0.45],
  ], 3);
  const rim = inset(profile, 0.3);
  return [
    solid(gold, skin([atDepth(rim, -34.7), atDepth(profile, -34.1), atDepth(profile, 34.1), atDepth(rim, 34.7)], 55),
      facing.right(0, 0, 0), { line: skin([atDepth(profile, -34.7), atDepth(profile, 34.7)]) }),
    pushed(gold, roundRect(8.2, 3.8, 0.9, 3), 1.7, 0.5, facing.back(0, 13.4, -11.7), press("release", 0.65), 2),
  ];
}

const gameBoyLight: Making = (_lay, state) => {
  const pieces = [...lightBack(), ...lightFront()];
  const doors: Door[] = [];
  cover(pieces, doors, light, "battery", state, batteryCover());
  cover(pieces, doors, light, "contrast", state, dial(-34.5, 82.5));
  cover(pieces, doors, light, "volume", state, dial(34.5, 89.5));
  const model = { pieces, doors };
  loadCells(model, light, state);
  return model;
};

function miniOutline(): Point[] {
  return filleted([
    [18, 0, 5], [26, 0, 4.5], [29, 6, 5], [29, 33, 11], [27, 59, 10], [23, 71, 8],
    [14, 74, 8], [-14, 74, 8], [-23, 71, 8], [-27, 59, 10], [-29, 36, 11],
    [-28, 21, 8], [-25, 15, 6], [-18, 11, 9], [-3, 9.5, 16], [9, 5.5, 12],
  ], 4);
}

function miniFace(): Piece[] {
  const front = (x: number, y: number) => facing.front(x, y, 10);
  const outline = miniOutline();
  const glass = roundRect(28, 22, 0.9, 3);
  const oval = circle(1, 32).map(([x, y]): Point => [x * 20.5, y * 17.1]);
  const side = facing.right(25.9, 56, 1.3).multiply(place(0, 0, 0, -6));
  const screws = [[-12, 69], [12, 69], [-23.6, 36], [23.6, 36], [-21, 15.5], [19.5, 8]] as const;
  const wells = [
    padWell(-15.7, 22.6, 15.4), keyWell(17.2, 25, 3.65), keyWell(8.4, 17.8, 3.65),
    keyWell(0, 22.5, 2.1), keyWell(0, 12.5, 1.15),
    ...screws.map(([x, y]) => bore(x, y, 2, 2.1)),
  ];
  return [
    ...panel(blue, facing.back(0, 0, -11.5), outline.map(([x, y]): Point => [-x, y]).reverse(), 16.5, 1.75, []),
    pushed("console-slate", inset(outline, 2.2), 1.1, 0.5, facing.front(0, 0, 4.9), small, 2),
    ...screws.map(([x, y]) => pushed("handheld-platinum", circle(2.8, 12), 2.8, 0.6,
      facing.front(x, y, 5.8), small, 1)),
    ...panel("handheld-frost", front(0, 0), outline, 4.15, 1.45, wells),
    ...screws.flatMap(([x, y]) => screw(front(x, y))),
    sheet("handheld-glass", oval, front(0, 48), { holes: [glass], weight: 0.85 }),
    sheet("front-glass", glass, front(0, 48), { weight: 0.6, lift: 0.03 }),
    ...cross(front(-15.7, 22.6), blue, 15.4, false),
    ...roundKey(front(17.2, 25), "a", blue, 3.65, "handheld-slate", 1.35),
    ...roundKey(front(8.4, 17.8), "b", blue, 3.65, "handheld-slate", 1.35),
    ...roundKey(front(0, 22.5), "power", "console-slate", 2.1, undefined, 0.85),
    ...roundKey(front(0, 12.5), "reset", "console-cinder", 1.15, undefined, 0.55),
    word("console-grey", "POWER", 1.25, front(0, 26.8)),
    word("console-grey", "RESET", 1.05, front(0, 15.7)),
    pushed("console-iron", roundRect(7.5, 16.8, 3.2, 4), 1.4, 0.65, side, small, 2),
    pushed(blue, roundRect(6.7, 15.8, 2.8, 4), 1.8, 0.85, side.clone().multiply(place(0, 0, 1.1)), press("c", 0.7), 2),
    letter("handheld-slate", "C", 3, 0.45, side.clone().multiply(place(0, 0, 2.9)), {
      ...small, press: press("c", 0.7).press,
    }),
  ];
}

export const UPRIGHT_GADGETS: Record<string, Making> = {
  [light]: gameBoyLight,
  [mini]: () => ({ pieces: miniFace() }),
};
