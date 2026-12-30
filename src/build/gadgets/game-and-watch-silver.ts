// The first Game & Watch games (the silver series), built from a row (gw-rows.ts): the case, the brushed face plate with its raised middle round the screen, the keys and their words, and the screws and battery door behind.
// Upright, the face forward. Places measured from a straight photograph of the front of Ball; the back from photographs of the same case.
import { type Mark, type Silver, SILVERS } from "../../gw-rows.ts";
import type { Material } from "../kit.ts";
import { atDepth, circle, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { badge, gameName, label } from "./game-and-watch-words.ts";
import { markShape } from "./game-and-watch.ts";
import { seam } from "./parts.ts";

const [W, D, H] = [95, 11.5, 63];
const F = D / 2;
const on = (u: number, v: number, out = 0) => facing.front(u, H / 2 + v, F + out);
const ink = (word: string, u: number, v: number, out = 0.08, high = 2.3): Piece[] => label("plastic-black", word, high, on(u, v, out));

/** A frame pressed up out of a face plate: its sides slope, and both its edges are rounded. The line drawing takes a plainer outline for its one rim. */
export const mound = (mat: Material, outline: readonly Point[], drawn: readonly Point[], at: ReturnType<typeof place>): Piece =>
  solid(mat, skin(([[0, 0], [0.25, 0.4], [0.7, 0.75], [2.1, 1.65], [2.6, 1.95], [3.2, 2]] as const).map(([by, up]) => atDepth(inset(outline, by), up)), 50, [false, true]), at, { weight: 1, line: skin([atDepth(drawn, 0), atDepth(drawn, 2)], 35, [false, true]) });

function face(watch: Silver): Piece[] {
  // wider at its foot than at its head
  const raised = (segments: number) => roundRect(59, 44.5, 5, segments).map(([x, y]): Point => [x * (1 - (y + 22.25) / 1300), y + 5.75]);
  return [
    sheet("brushed-silver", roundRect(W - 4, H - 4, 2, 4), on(0, 0), { weight: 0.8, lift: 0.04 }),
    mound("brushed-silver", raised(6), raised(1), on(0, 0)),
    pushed(watch.shell, roundRect(47, 31, 2.6, 4), 0.7, 0.3, on(0, 8.8, 1.9), { weight: 0.8 }),
    sheet("lcd-grey", roundRect(39, 25, 1, 3), on(0, 8, 2.65), { weight: 0.8 }),
    ...watch.art.map((mark: Mark, i) => sheet(mark[1], markShape(mark), on(mark[2], 8 + mark[3], 2.7 + i * 0.004), { weight: 0.2 })),
    ...badge(on(-34, 22, 0.08), 11.5),
    ...ink(gameName(watch.key), 37.5, 25, 0.08, gameName(watch.key).length > 4 ? 2.2 : 2.8),
    // the mark round the clock-setting hole's name
    sheet("plastic-black", [[-4.2, 0], [0, 2], [4.2, 0], [0, -2]], on(-17.5, -12.6, 2.08), { holes: [[[-3.4, 0], [0, 1.6], [3.4, 0], [0, -1.6]]], weight: 0.3 }),
    ...ink("ACL", -17.5, -12.6, 2.1, 1.3),
  ];
}

function keys(watch: Silver): Piece[] {
  const press = (name: string) => ({ weight: 0.8, group: "buttons", press: { names: [name], travel: 0.8 } });
  const big = (name: string, u: number, v: number, r: number): Piece[] => [
    sheet(watch.shell, circle(r + 1, 36), on(u, v, 0.08), { weight: 0.5 }),
    sheet("hole", circle(r + 0.3, 36), on(u, v, 0.12), { weight: 0 }),
    pushed(watch.button, circle(r, 36), 2, 0.7, on(u, v), press(name)),
  ];
  const arrow = (u: number, turn: number): Piece => sheet("plastic-black", [[-1.8, -1.2], [1.8, 0], [-1.8, 1.2]], on(u, -0.9, 0.1).multiply(place(0, 0, 0, 0, 0, turn)), { weight: 0 });
  const play: Piece[] =
    watch.keys === "two"
      ? [...big("left", -36, -9, 4.4), ...big("right", 36, -9, 4.4), ...ink("LEFT", -34.5, -0.9), arrow(-41.5, 180), ...ink("RIGHT", 34, -0.9), arrow(41.5, 0)]
      : [
          ...big("up-left", -35.5, -6, 3.8), ...big("down-left", -35.5, -19, 3.6), ...big("up-right", 35.5, -6, 3.8), ...big("down-right", 35.5, -19, 3.6),
          ...(watch.words
            ? [-35.5, 35.5].flatMap((u) => [...ink(watch.words![0], u, -0.2, 0.08, 2), ...ink(watch.words![1], u, -12.3, 0.08, 1.9)])
            : [...ink("1", -42.5, -6), ...ink("3", -42.5, -19), ...ink("2", 42.5, -6), ...ink("4", 42.5, -19)]),
        ];
  return [
    ...play,
    ...(["game-a", "game-b", "time"] as const).flatMap((name, i): Piece[] => {
      const u = [1.5, 12.5, 23][i];
      return [
        sheet(watch.shell, roundRect(8.4, 5.8, 2.9, 6), on(u, -19.8, 0.08), { weight: 0.5 }),
        sheet("hole", roundRect(6.8, 4.2, 2.1, 6), on(u, -19.8, 0.12), { weight: 0 }),
        pushed("plastic-light-grey", roundRect(6.2, 3.6, 1.8, 6), 1.3, 0.5, on(u, -19.8), press(name)),
        ...ink(["GAME A", "GAME B", "TIME"][i], u, -12.6, 2.08, 1.7),
      ];
    }),
    // the pin hole that sets the clock
    sheet("hole", circle(1.2, 16), on(-17.5, -19.8, 0.08), { weight: 0.4 }),
  ];
}

function back(): Piece[] {
  const B = -D / 2;
  const at = (u: number, v: number, out = 0.05) => facing.back(0, 0, B - out).multiply(place(u, H / 2 + v, 0));
  const screws: Point[] = [[-40, 25], [0, 25], [40, 25], [-40, -24], [0, -24], [40, -24]];
  return [
    ...screws.flatMap(([u, v]) => [sheet("hole", circle(2.2, 16), at(u, v), { weight: 0.5 }), pushed("steel", circle(1.5, 14), 0.35, 0.2, at(u, v, 0.05), { weight: 0, only: "mesh" }, 2), sheet("hole", roundRect(2.2, 0.5, 0.2, 1), at(u, v, 0.43), { weight: 0, only: "mesh" })]),
    // the printed label, and the battery door at one corner
    ...[0, 1, 2, 3, 4].map((i) => sheet("plastic-grey", roundRect(30 - (i % 2) * 7, 1.1, 0.3, 1), at(2, 6 - i * 3), { weight: 0 })),
    seam([[24, -2], [24, 28], [45, 28]], 0.6, facing.back(0, H / 2, B - 0.05), { mat: "hole" }),
    seam([[24, -2], [47.4, -2]], 0.6, facing.back(0, H / 2, B - 0.05), { mat: "hole" }),
  ];
}

const silverBody = (watch: Silver): (() => Gadget) => () => {
  const outline = roundRect(W, H, 3, 4).map(([x, y]): Point => [x, y + H / 2]);
  const ring = (z: number, by: number) => atDepth(inset(outline, by), z);
  return {
    pieces: [solid(watch.shell, skin([ring(-F, 1.6), ring(-F + 0.6, 0.6), ring(-F + 2, 0), ring(F - 1.6, 0), ring(F - 0.5, 0.25), ring(F, 1)], 40), place(), { weight: 1.8 }), ...face(watch), ...keys(watch), ...back()],
    prints: [{ id: "back", at: [0, H * 0.28, -F - 0.3], turn: [0, 180, 0], w: 40, h: 10 }],
  };
};

export const SILVER_GADGETS: Readonly<Record<string, () => Gadget>> = Object.fromEntries(SILVERS.map((watch) => [watch.key, silverBody(watch)]));
