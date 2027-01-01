import { placesOf, plugOf } from "../../moving.ts";
import { seated } from "../placing.ts";
import { backupCell } from "./bays.ts";
import { layer } from "./flat-shell.ts";
import { fitted } from "./organiser-parts.ts";
import type { Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { atDepth, bar, circle, facing, inset, type Piece, place, type Point, roundRect, sheet, skin, solid, stud } from "../solid.ts";
import { modeHole, modes, offset, pin, rim, rocker, roundKey, withBack } from "./game-and-watch-parts.ts";
import { badge, gameName, label } from "./game-and-watch-words.ts";

const chrome = "watch-chrome";
const panel = "watch-satin";
const at = (x: number, y: number, out = 0) => facing.front(x, y, 5.5 + out);
const windowFrame = roundRect(35, 65, 3.2, 3);

function stripes(vertical: boolean): Piece[] {
  const colors: Material[] = ["watch-lilac", "watch-sea", "watch-rose", "watch-sky"];
  if (vertical) {
    const crab: Point[] = [
      [-3, 2], [-2, 1], [-1, 1.5], [1, 1.5], [2, 1], [3, 2], [3, 0], [2, -0.5],
      [2.8, -1.8], [1, -1], [-1, -1], [-2.8, -1.8], [-2, -0.5], [-3, 0],
    ];
    return [
      ...colors.map((mat, i) =>
        sheet(mat, roundRect(6.95, 49, 0.45, 1), at((i - 1.5) * 7, 62.5, 1.32), { tint: true, weight: 0 }),
      ),
      ...[0, 1, 2, 3].map((i) =>
        sheet("black-glass", crab, at((i - 1.5) * 7, 76 - 9 * i, 1.42), {
          group: "crabs",
          weight: 0,
          tint: true,
        }),
      ),
    ];
  }
  const bands: [Material, number, number][] = [
    ["watch-rose", 83, 7],
    ["watch-sky", 74.5, 10],
    ["watch-sea", 64.5, 10],
    ["watch-lilac", 48.75, 21.5],
  ];
  return [
    ...bands.map(([mat, y, h]) =>
      sheet(mat, roundRect(28, h, 0.45, 1), at(0, y, 1.32), { tint: true, weight: 0 }),
    ),
    ...[-1, 1].flatMap((s) =>
      [-8, 0, 8].map((x) =>
        sheet("lcd-dark", roundRect(6, 2.4, 0.45, 1), at(x, 73 + s * 6, 1.42), {
          group: "blocks",
          tint: true,
          weight: 0,
        }),
      ),
    ),
    sheet("black-glass", circle(1.65, 14), at(4, 59, 1.42), { tint: true }),
    sheet("black-glass", roundRect(9, 1.6, 0.7, 2), at(-4, 43, 1.42), { tint: true }),
  ];
}

function screen(vertical: boolean): Piece[] {
  const inner = roundRect(31.5, 61.5, 2.2, 3);
  const glass = roundRect(28.6, 58.6, 1.4, 3);
  return [
    rim(chrome, windowFrame, inner, 2.45, at(0, 65), 0.6, 1.3),
    rim(vertical ? "plastic-char" : panel, inner, glass, 1.3, at(0, 65), 0.35),
    sheet("screen-glass", glass, at(0, 65), { lift: 1.2, weight: 0.5, tint: true }),
    ...stripes(vertical),
  ];
}

const upright = (key: string, vertical: boolean): Making => (_lay, state) => {
  const shell = roundRect(52, 121, 2.8, 3);
  const level = (z: number, by: number) => atDepth(inset(shell, by), z);
  const body = skin([
    level(-6.5, 1.4),
    level(-5.9, 0.5),
    level(-4.8, 0),
    level(3.4, 0),
    level(4, 0.35),
    level(5.2, 1.95),
    level(5.5, 2.45),
  ], 42, [false, true]);
  const cap = roundRect(46.8, 12.8, 1.2, 2);
  const plate = roundRect(45.8, 101.6, 1.2, 2);
  const y = 54;
  const left = roundRect(16.6, 11.6, 2.3, 2);
  const right = vertical ? roundRect(11.6, 16.6, 2.3, 2) : circle(5.55, 20);
  const holes = [
    offset(windowFrame, 0, 65 - y),
    offset(left, -14, 20 - y),
    offset(right, 14, 20 - y),
    ...[-8.4, 0, 8.4].map((x) => offset(modeHole, x + 4, 7 - y)),
    ...[-11, 19].map((x) => circle(1.1, 12, x, 7 - y)),
    ...(vertical ? [] : [13, 31].map((v) => offset(roundRect(44, 0.65, 0.3, 1), 0, v - y))),
  ];
  const keyMat = vertical ? "watch-wine" : "plastic-gloss";
  const pieces: Piece[] = [
    solid(chrome, body, at(0, 60.5, -5.5), { weight: 1.8 }),
    rim(chrome, cap, roundRect(44.8, 10.8, 0.8, 2), 1, at(0, 112), 0.32),
    sheet("plastic-graphite", roundRect(44.8, 10.8, 0.8, 2), at(0, 112), { lift: 0.85, weight: 0.65 }),
    rim(chrome, roundRect(47, 102.8, 1.7, 2), plate, 1, at(0, y), 0.3),
    sheet(panel, plate, at(0, y), { holes, lift: 1, weight: 1 }),
    ...(vertical ? [] : [13, 31].map((v) =>
      sheet("plastic-graphite", roundRect(44, 0.65, 0.3, 1), at(0, v), { weight: 0.35 }),
    )),
    ...screen(vertical),
    ...rocker(keyMat, chrome, at(-14, 20), false, 16.6, 11.6),
    ...(vertical ? rocker(keyMat, chrome, at(14, 20), true, 16.6, 11.6) : roundKey("shooter", keyMat, chrome, 3.9, at(14, 20))),
    ...modes("console-silver", chrome, at(4, 7), 8.4),
    ...pin("reset", chrome, at(-11, 7), 1),
    ...pin("alarm", chrome, at(19, 7), 1),
    ...badge(at(-16.5, 112, 0.9), 8.5),
    ...label("plastic-white", "Nintendo", 3.4, at(10, 113.6, 0.92)),
    ...label("plastic-white", "SUPER COLOR", 2.4, at(8, 108.6, 0.92)),
    ...label("plastic-black", gameName(key), 2.8, at(0, 101.3, 1.06)),
    ...label("plastic-black", vertical ? "LEFT RIGHT" : "LEFT  RIGHT", 1.5, at(-14, 12.4, 1.06)),
    ...label("plastic-black", vertical ? "UP DOWN" : "SHOOTER", 1.5, at(14, 12.4, 1.06)),
    ...["GAME A", "GAME B", "TIME"].flatMap((text, i) => label("plastic-black", text, 1.1, at(4 + (i - 1) * 8.4, 3.2, 1.06))),
    ...label("plastic-black", "ACL", 1.1, at(-11, 3.2, 1.06)),
    ...label("plastic-black", "ALARM", 1.1, at(19, 3.2, 1.06)),
  ];
  const screws: Point[] = [[-19, 52], [0, 52], [19, 52], [-19, -52], [0, -52], [19, -52]];
  const bay = offset(roundRect(22, 31, 2, 2), -11, 28);
  const slots = placesOf(key);
  const cells = [slots["cell-1"], slots["cell-2"]];
  const wells = cells.map(({ at: [x, y] }) => circle(6.1, 16, x, y - 60.5));
  const fine = { only: "mesh", weight: 0 } as const;
  pieces.push(
    solid(chrome, layer(inset(shell, 1.4), -6.5, -5.2, [bay]), place(0, 60.5), fine),
    solid("plastic-dove-grey", layer(bay, -5.2, 0.5, wells), place(0, 60.5), fine),
    bar("hole", 21, 30, 0.4, 0, place(-11, 88.5, 0.7), fine),
  );
  for (const { at: [x, y] } of cells) {
    pieces.push(stud("steel", 3.8, 0.6, 0.1, facing.back(x, y, 0.5), fine, 12),
      bar("steel", 0.4, 2.4, 3, 0.1, place(x + 6, y, -3.2), fine, 1));
  }
  const model = withBack({ pieces }, key, state, "plastic-dove-grey", facing.back(0, 60.5, -6.5), screws, [11, 28], 22, 31, true);
  const plug = plugOf("lr44-battery");
  if (plug) {
    const cell = backupCell("lr44", "battery", state);
    for (const name of ["cell-1", "cell-2"]) fitted(model, seated(slots[name], plug), cell, name, state, key);
  }
  return model;
};

export const UPRIGHT_WATCH_GADGETS: Record<string, Making> = {
  "game-and-watch-spitball-sparky-bu-201": upright("game-and-watch-spitball-sparky-bu-201", false),
  "game-and-watch-crab-grab-ud-202": upright("game-and-watch-crab-grab-ud-202", true),
};
