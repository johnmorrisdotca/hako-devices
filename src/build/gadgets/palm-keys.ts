import type { Making } from "../doors.ts";
import { filleted } from "../forms.ts";
import { own } from "../ports-own.ts";
import { circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, stud } from "../solid.ts";
import { flats, spot } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { detail } from "./organiser-parts.ts";
import { appKey, jackAt, navigator, palmBack, palmKey, windowAt } from "./palm-colour.ts";
import { type PhoneKey, phoneKeys, type Says } from "./phone-parts.ts";
import { body, eased } from "./pocket-parts.ts";

const letters = [
  [..."qwertyuiop"],
  [..."asdfghjkl", "delete"],
  ["shift", ..."zxcvbnm", "point", "enter"],
];

function legend(name: string, number: string, small: boolean): Says[] {
  const high = small ? 1.85 : 2.55;
  if (name.length === 1) {
    const marks: Says[] = [{ word: name.toUpperCase(), high, at: [0, number ? -0.62 : 0], only: "mesh" }];
    if (number) marks.push({ word: number, high: 1.05, at: [0, 1.01], ink: "palm-cherry", only: "mesh" });
    return marks;
  }
  if (name === "point") return [{ word: ".", high, only: "mesh" }];
  if (name === "alt") return [{ word: "ALT", high: 1.15, only: "mesh" }];
  const signs: Record<string, Point[][]> = {
    shift: [[[0, -0.9], [0, 0.9]], [[-0.8, 0.1], [0, 0.9], [0.8, 0.1]]],
    delete: [[[1, 0], [-1, 0]], [[-0.3, 0.7], [-1, 0], [-0.3, -0.7]]],
    enter: [[[1, 0.9], [1, -0.35], [-1, -0.35]], [[-0.35, 0.3], [-1, -0.35], [-0.35, -1]]],
    menu: [[[-1, 0.65], [1, 0.65]], [[-1, 0], [1, 0]], [[-1, -0.65], [1, -0.65]]],
    option: [[[-0.65, 0], [0, 0.65], [0.65, 0], [0, -0.65], [-0.65, 0]]],
  };
  return signs[name] ? [{ lines: signs[name], thick: 0.28, only: "mesh" }] : [];
}

function keyboard(small: boolean): PhoneKey[] {
  const keys: PhoneKey[] = [];
  const pitch = small ? 4.65 : 6.55;
  const add = (name: string, x: number, y: number, w: number, h: number, number = "") => {
    const pale = small && (number || name === "0");
    const r = small && h > 4.6 ? 1.2 : Math.min(w, h) / 2 - 0.1;
    keys.push({
      name, outline: spot(x, y, w, h, r, 2), drawn: [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]],
      mat: pale ? "game-white" : small ? "palm-cherry" : name === "option" ? "line-blue" : "palm-silver",
      ink: small && !pale ? "game-white" : "case-ink",
      high: 1.9, says: legend(name, number, small),
    });
  };
  for (const [row, names] of letters.entries()) {
    for (const [i, name] of names.entries()) {
      const n = small && i >= 2 && i <= 4 ? String(row * 3 + i - 1) : "";
      add(name, (i - 4.5) * pitch, (small ? 24.6 : 46.1) - row * (small ? 6.3 : 7.7),
        small ? 4.05 : 5.8, small ? 5.2 : 6.7, n);
    }
  }
  const bottom = small ? 5.9 : 23;
  const offsets = small ? [0, 0.25, 0.65, 0.25, 0] : [0, 0, 0, 0, 0];
  const widths = small ? [6.5, 4.5, 13.4, 4.5, 6.5] : [8.7, 8.7, 21, 8.7, 8.7];
  const centres = small ? [-15.8, -9.3, 0, 9.3, 15.8] : [-27.9, -18.5, 0, 18.5, 27.9];
  for (const [i, name] of ["option", "0", "space", "alt", "menu"].entries()) {
    add(name, centres[i], bottom + offsets[i], widths[i], small ? 4.25 : 5.7);
  }
  return keys;
}

function deck(small: boolean, panel: Point[], openings: Point[][]): Piece[] {
  const keys = keyboard(small);
  const wells = keys.map((key) => inset(key.outline, -0.2));
  return [
    body("hole", inset(panel, 0.5), -1.55, -0.95, {}, place(), detail),
    body(small ? "palm-cherry" : "palm-silver", panel, -0.95, 0, {
      front: 0.42, holes: [...openings, ...wells], steps: 2,
    }, place(), { line: eased(panel, -0.95, 0, { holes: openings }) }),
    // the caps are in the mesh only: thirty-six of them with walls are too many bytes for a drawing
    ...phoneKeys(keys, { face: -0.95, well: 0, travel: 0.62 }).map((piece) => ({ ...piece, only: "mesh" as const })),
    ...[...new Set(keys.map((key) => key.mat))].map((mat) => flats(mat, keys.flatMap((key) => (key.mat === mat && key.drawn ? [key.drawn] : [])), place(0, 0, 0.9), { only: "drawing", weight: 0.45 })),
  ];
}

function tungstenC(): Piece[] {
  const shell = filleted([
    [0, 0, 85], [30, 3.4, 27], [39, 7, 6], [39, 122, 8], [-39, 122, 8],
    [-39, 7, 6], [-30, 3.4, 27],
  ], 3);
  const panel = filleted([
    [0, 1.8, 75], [29, 5.1, 24], [34.3, 8, 4], [34.3, 111.5, 3.5],
    [-34.3, 111.5, 3.5], [-34.3, 8, 4], [-29, 5.1, 24],
  ], 3);
  const apps = [-23.5, -12.5, 12.5, 23.5];
  const names = ["date", "address", "todo", "memo"];
  const holes = [
    plate(-30.6, 49.9, 30.6, 110.1, 2.1),
    ...apps.map((x) => circle(4.25, 16, x, 12.2)),
    circle(8.35, 20, 0, 11.3),
  ];
  return [
    ...palmBack(shell, 17, "palm-gunmetal", 92),
    body("palm-gunmetal", shell, -1.55, -0.25, { front: 0.63, holes: [inset(panel, -0.45)] }),
    ...deck(false, panel, holes),
    ...windowAt(58, 51, 109, 1.5),
    ...apps.flatMap((x, i) => appKey(names[i], "palm-silver", circle(3.72, 16), place(x, 12.2, -0.95))),
    ...navigator(11.3, 15.8, 15.8, 7.9, "alu-dark", "palm-silver"),
    pushed("alu-dark", roundRect(14, 3.4, 1.6, 3), 0.52, 0.25, place(18, 116, -0.25)),
    palmKey("power", "alu-dark", roundRect(3, 8.8, 1.4, 3), place(36.4, 22, -0.95)),
    sheet("led-green", roundRect(1.2, 3.6, 0.55, 3), place(36.4, 22, 0.7), {
      press: { names: ["power"], travel: 0.5 },
    }),
  ];
}

function centroBand(): Piece[] {
  const holes: Point[][] = [spot(0, 37.4, 17.9, 12.8, 6.3, 5)];
  const keys: PhoneKey[] = [];
  for (const s of [-1, 1]) {
    const name = s < 0 ? "call" : "power";
    keys.push({
      name, outline: spot(s * 22.7, 37.4, 6.3, 13.8, 2.6, 4), mat: "palm-silver",
      says: [{ lines: [[[0, -2.35], [0, 2.35]]], thick: 1.1, ink: s < 0 ? "pad-green" : "palm-cherry" }],
    });
    for (const t of [-1, 1]) {
      const app = s < 0 ? (t > 0 ? "phone" : "calendar") : (t > 0 ? "home" : "mail");
      keys.push({
        name: app, outline: spot(s * 14.4, 37.4 + t * 3.65, 9.7, 6.9, 1.1, 1),
        mat: "palm-silver", ink: "palm-writing",
        says: [{ lines: t < 0 ? [
          [[-1.6, 1], [1.6, 1], [1.6, -1], [-1.6, -1], [-1.6, 1]],
          [[-1.6, 1], [0, 0], [1.6, 1]],
        ] : s < 0 ? [[[-0.8, 1.4], [-1.2, 0.6], [0.5, -1.1], [1.4, -0.7]]] : [
          [[-1.6, 0], [0, 1.5], [1.6, 0]], [[-1.1, 0], [-1.1, -1.2], [1.1, -1.2], [1.1, 0]],
        ], thick: 0.32, only: "mesh" }],
      });
    }
  }
  return [
    body("hole", plate(-26.6, 29.2, 26.6, 45.6, 0.85), -1.55, -0.95, {}, place(), detail),
    body("palm-silver", plate(-27, 29, 27, 45.8, 0.85), -0.95, 0, {
      front: 0.42, holes: [...holes, ...keys.map((key) => inset(key.outline, -0.16))],
    }),
    ...phoneKeys(keys, { face: -0.95, well: 0, travel: 0.5 }),
    ...navigator(37.4, 17, 12, 5.9, "case-ink", "palm-silver"),
  ];
}

function centro(): Piece[] {
  const shell = plate(-27, 0, 27, 107, [14.5, 12.5, 12.5, 14.5], 4);
  const keyboardFace = plate(-27, 0, 27, 28.6, [14.5, 0.6, 0.6, 14.5], 3);
  const upper = plate(-27, 46.2, 27, 107, [0.6, 12.5, 12.5, 0.6], 3);
  const speaker = spot(0, 101.6, 4.5, 1.3, 0.65, 3);
  const plug = facing.bottom(3, 0, -8.5);
  return [
    ...palmBack(shell, 18.5, "palm-cherry", 84),
    body("palm-cherry", upper, -1.55, 0, {
      front: 0.76, holes: [plate(-21.7, 53.1, 21.7, 96.5, 2.1), speaker, circle(0.75, 10, -15, 103)],
    }),
    ...windowAt(41.2, 54.2, 95.4, 1.5),
    sheet("hole", speaker, place(0, 0, -1.3), detail),
    stud("case-ink", 0.6, 1.1, 0.3, place(-15, 103, -1.3), detail, 10),
    ...centroBand(),
    ...deck(true, keyboardFace, []),
    ...[62, 75].map((y, i) => palmKey(i ? "volume-up" : "volume-down", "palm-gunmetal",
      roundRect(10.8, 3.1, 1.3, 3), facing.left(-26.2, y, -6.5), 0.45, 1.45)),
    body("palm-gunmetal", roundRect(24, 5.8, 1.3, 3), -0.8, 0.65, {
      front: 0.38, holes: [roundRect(21.4, 3.5, 0.65, 3)],
    }, plug),
    ...own(roundRect(21.4, 3.5, 0.65, 3), facing.bottom(3, 0.65, -8.5), { pins: [10], deep: 4, ...detail }),
    ...jackAt(-13, -8.5, 1.45),
  ];
}

export const PALM_KEYS_GADGETS: Record<string, Making> = {
  "tungsten-c": () => ({ pieces: tungstenC() }),
  centro: () => ({ pieces: centro() }),
};
