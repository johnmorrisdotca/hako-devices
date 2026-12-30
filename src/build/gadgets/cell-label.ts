import * as THREE from "three";
import { type BrandedMake, COPPER, type RoundSize } from "../../round-cells.ts";
import type { Material, Vec3 } from "../kit.ts";
import type { Point, Solid } from "../solid.ts";
import { ink, type Letter, type Print } from "./cell-ink.ts";
import { strokesFor } from "./letters.ts";
import { ribbons } from "./parts.ts";

// Duracell. The supplied outline, in its own units, with the letters placed on the same baseline.
const word: readonly Letter[] = [
  [
    [[34.358, 76.964], [7.954, 76.964], [3.559, 76.964, 0.0, 73.365, 0.0, 68.917], [0.0, 0.062], [34.511, 0.055], [55.426, 0.131, 71.35, 14.61, 71.251, 38.508], [71.14, 62.476, 55.35, 76.964, 34.358, 76.964]],
    [[25.547, 14.093], [18.683, 14.093], [18.683, 63.038], [25.547, 63.038], [39.162, 63.038, 52.294, 58.739, 52.294, 38.703], [52.294, 18.662, 39.162, 14.093, 25.547, 14.093]],
  ],
  [
    [[128.617, 68.916], [128.635, 28.469], [128.673, 20.21, 124.243, 12.418, 113.55, 12.418], [102.855, 12.418, 98.43, 20.21, 98.465, 28.469], [98.472, 76.929], [91.606, 76.929, 79.809, 76.923, 79.809, 76.923], [79.809, 30.659], [79.704, 9.018, 92.43, -1.799, 113.55, -1.799], [134.672, -1.799, 147.394, 9.018, 147.29, 30.659], [147.29, 76.962], [136.569, 76.962], [132.175, 76.962, 128.617, 73.364, 128.617, 68.916]],
  ],
  [
    [[253.935, 76.963], [247.651, 76.963, 244.893, 74.094, 243.112, 68.784], [220.284, 1.881], [205.568, 23.948], [218.471, 27.489, 223.208, 38.553, 223.208, 48.583], [223.208, 64.279, 209.958, 76.963, 194.271, 76.963], [166.788, 76.963], [162.393, 76.963, 158.834, 73.364, 158.834, 68.918], [158.837, 0.055], [177.381, 0.055], [177.381, 62.856], [188.39, 62.856], [203.779, 62.856, 206.096, 53.184, 206.096, 48.583], [206.096, 34.427, 192.864, 33.402, 183.855, 32.858], [202.856, 0.055], [225.958, 0.055], [238.804, 0.055], [242.708, 13.364], [271.899, 13.364], [275.797, 0.055], [296.251, 0.055], [270.377, 76.963]],
    [[245.663, 25.361], [257.298, 65.099], [268.94, 25.361]],
  ],
  [
    [[295.923, 38.508], [295.823, 14.61, 311.745, 0.131, 332.659, 0.055], [353.03, 0.062], [353.03, 14.093], [341.63, 14.093], [328.009, 14.093, 314.876, 18.662, 314.876, 38.703], [314.876, 58.739, 328.009, 63.038, 341.63, 63.038], [353.03, 63.038], [353.03, 76.962], [332.818, 76.962], [311.834, 76.962, 296.031, 62.476, 295.923, 38.508]],
  ],
  [
    [[384.692, 32.844], [410.731, 32.844], [410.731, 46.803], [384.692, 46.803], [384.692, 62.993], [416.885, 62.993], [416.885, 76.945], [366.015, 76.945], [366.051, 8.088], [366.051, 3.813, 369.342, 0.319, 373.493, 0.054], [415.055, 0.054], [418.706, 14.017], [384.692, 14.017]],
  ],
  [
    [[446.138, 76.944], [435.473, 76.934], [431.078, 76.934, 427.523, 73.334, 427.523, 68.885], [427.523, 0.053], [473.863, 0.053], [477.494, 14.017], [446.138, 14.017]],
  ],
  [
    [[504.494, 76.944], [493.829, 76.934], [489.429, 76.934, 485.869, 73.334, 485.869, 68.885], [485.869, 0.053], [532.222, 0.053], [535.85, 14.017], [504.494, 14.017]],
  ],
];

// Energizer. The two sheets show the same small printed heading. The curves below follow its capitals, bowls and slanted stems.
const capital: Letter = [[[4, 0], [22, 52], [51, 52], [47, 41], [31, 41], [28, 32], [42, 32], [39, 22], [24, 22], [20, 11], [36, 11], [32, 0]]];
const bowl: Letter = [
  [[53, 17], [51, 12], [50, 8, 55, 8, 57, 11], [58, 14], [69, 14], [66, 4, 61, -1, 51, -1], [40, -1, 38, 5, 41, 14], [46, 28], [49, 36, 55, 39, 64, 39], [74, 39, 77, 34, 74, 25], [71, 17]],
  [[55, 24], [63, 24], [65, 30], [65, 34, 59, 34, 57, 29]],
];
const stem: Letter = [[[68, 0], [82, 39], [93, 39], [91, 34], [95, 38, 98, 40, 103, 39], [99, 27], [93, 28, 89, 25, 87, 20], [80, 0]]];
const repeat = (letter: Letter, dx: number): Letter => {
  const [outer, ...holes] = letter;
  const shift = (path: Letter[0]): Letter[0] => path.map((p): Letter[0][number] => p.length === 2
    ? [p[0] + dx, p[1]]
    : [p[0] + dx, p[1], p[2] + dx, p[3], p[4] + dx, p[5]]);
  return [shift(outer), ...holes.map(shift)];
};
const italic: readonly Letter[] = [
  capital,
  [[[36, 0], [50, 39], [61, 39], [60, 35], [64, 38, 67, 39, 71, 39], [77, 39, 78, 35, 76, 29], [66, 0], [54, 0], [63, 26], [65, 32, 58, 31, 57, 26], [48, 0]]],
  repeat(bowl, 33),
  repeat(stem, 33),
  [
    [[164, 39], [150, -1], [147, -10, 141, -14, 131, -14], [122, -14, 118, -10, 120, -3], [131, -3], [130, -8, 137, -7, 139, -2], [141, 5], [138, 2, 134, 1, 131, 1], [124, 1, 123, 6, 126, 14], [131, 29], [134, 37, 139, 39, 144, 39], [148, 39, 150, 38, 151, 35], [153, 39]],
    [[137, 14], [135, 9, 142, 9, 144, 15], [148, 27], [150, 32, 143, 32, 141, 26]],
  ],
  [[[150, 0], [164, 39], [176, 39], [162, 0]]],
  [[[166, 42], [169, 51], [181, 51], [178, 42]]],
  [[[165, 0], [168, 9], [190, 30], [176, 30], [179, 39], [207, 39], [204, 30], [182, 9], [197, 9], [194, 0]]],
  repeat(bowl, 155),
  repeat(stem, 153),
];

const max: readonly Letter[] = [
  [[[0, 0], [8, 22], [18, 22], [19, 10], [28, 22], [38, 22], [30, 0], [23, 0], [28, 13], [18, 0], [13, 0], [12, 13], [7, 0]]],
  [[[32, 0], [50, 22], [59, 22], [62, 0], [54, 0], [54, 4], [44, 4], [41, 0]], [[48, 9], [53, 9], [53, 16]]],
  [[[63, 0], [76, 12], [71, 22], [80, 22], [83, 16], [90, 22], [100, 22], [86, 11], [92, 0], [82, 0], [79, 6], [73, 0]]],
];

const plus: Letter = [[[-1, -0.18], [-0.18, -0.18], [-0.18, -1], [0.18, -1], [0.18, -0.18], [1, -0.18], [1, 0.18], [0.18, 0.18], [0.18, 1], [-0.18, 1], [-0.18, 0.18], [-1, 0.18]]];
const minus: Letter = [[[-1, -0.18], [1, -0.18], [1, 0.18], [-1, 0.18]]];

const bin: readonly Letter[] = [
  [[[-5, 4], [-2, 4], [-2, 5], [2, 5], [2, 4], [5, 4], [5, 3.2], [-5, 3.2]]],
  [[[-4, 3], [-3, -4], [2, -4], [2, -3.2], [-2.3, -3.2], [-3.2, 3]]],
  [[[3, 3], [4, 3], [3, -3], [2.2, -3]]],
  [[[3.6, -4], [3.6, -5.7, 1, -5.7, 1, -4], [1, -2.3, 3.6, -2.3, 3.6, -4]], [[2.8, -4], [2.8, -4.7, 1.8, -4.7, 1.8, -4], [1.8, -3.3, 2.8, -3.3, 2.8, -4]]],
  [[[-6, 5.6], [-5.4, 6], [6, -5.6], [5.4, -6]]],
  [[[-6, -5.6], [-5.4, -6], [6, 5.6], [5.4, 6]]],
];

const recycle: readonly Letter[] = [
  [[[-4, 1], [-2, 4.5], [-1, 5.2], [1.8, 5.2], [3, 3.2], [4, 3.8], [3.8, 0.6], [0.7, 0.5], [1.7, 1.2], [0, 4], [-2, 0]]],
  [[[4, 0], [5.5, -2.5], [5.4, -3.5], [4, -5], [1, -5], [1, -6], [-1.3, -4], [1, -2], [1, -3], [4, -3], [2.3, -0.6]]],
  [[[-2, -5], [-4, -5], [-5.6, -2.5], [-4.3, 0], [-5.3, 0.5], [-2.5, 0.7], [-1.2, -2], [-2.5, -1.4], [-3.5, -3], [-2, -3]]],
];

/** The two red sweeps of the silver wrapper. Their tips share the same centre, at the black band. */
const sweep = (tip: number, inset: number): Letter => [[
  [0, 23 - inset], [52, 23 - inset, tip, 16, tip, 0],
  [tip, -15, 81, -21 + inset, 48, -21 + inset],
  [63, -18 + inset, tip - 28, -10, tip - 28, 0],
  [tip - 28, 11, 48, 21 - inset, 0, 23 - inset],
]];

function smallPrint(print: Print, mat: Material, text: string, length: number, height: number, lift: number): Solid {
  const { radius, start, baseline, direction } = print;
  const pitch = length / text.length;
  const on = (x: number, v: number): Vec3 => {
    const angle = direction * (baseline + v * height) / radius;
    return [(radius + lift) * Math.sin(angle), start - direction * x * pitch, (radius + lift) * Math.cos(angle)];
  };
  const lines = [...text].flatMap((char, i) => {
    const glyph: readonly (readonly Point[])[] = char === "." ? [[[-0.06, -0.44], [0.06, -0.44]]] : strokesFor(char);
    return glyph.map((line) => line.flatMap(([x, v], j) => {
      const next = line[j + 1];
      if (!next) return [on(i + 0.5 + x, v)];
      const dx = next[0] - x;
      const dv = next[1] - v;
      const steps = Math.max(1, Math.ceil(Math.abs(dv) * height / (radius * 0.09)));
      return Array.from({ length: steps }, (_, k) => on(i + 0.5 + x + dx * k / steps, v + dv * k / steps));
    }));
  });
  return ribbons(mat, lines, Math.min(height * 0.15, pitch * 0.16), ([x, , z]) => new THREE.Vector3(x, 0, z).normalize(), { only: "mesh" });
}

export function cellLabel(make: BrandedMake, size: RoundSize, radius: number, body: number, band: number, length: number, compact: boolean): Solid[] {
  const copper = make === COPPER;
  const direction = copper ? 1 : -1;
  const print = (start: number, baseline: number, scale: number): Print => ({ radius, compact, direction, start, baseline, scale });
  const lift = compact ? 0.105 : 0.052;
  const dark = "plastic-black";
  const white = "plastic-white";
  const written = copper ? white : dark;
  const sign = Math.min(radius * 0.29, body * 0.048);
  const pieces = [
    ink(print(body - band / 2, copper ? 0 : -radius * 0.94, sign), copper ? dark : white, [plus], lift),
    ink(print(body * 0.085, copper ? radius * 0.65 : 0, sign * 0.8), written, [minus], lift),
  ];
  const scale = length / (copper ? 536 : 251);
  const title = print(copper ? body - band - body * 0.023 : body * 0.1 - scale * 4, copper ? -38 * scale : -21 * scale, scale);
  if (copper) {
    pieces.push(ink(title, white, word, lift, true));
  } else {
    const arc = print(body * 0.32, 0, body * 0.005);
    pieces.push(
      ink(arc, white, [sweep(110, 0)], lift, true),
      ink(arc, "foot-red", [sweep(105, 1)], lift + 0.026, true),
      ink(arc, "print-red", [sweep(95, 2)], lift + 0.052, true),
      ink(title, white, italic, lift + 0.078, true, 1.65),
      ink(title, dark, italic, lift + 0.104, true),
      ink(print(body * 0.39, -55 * scale, scale * 0.81), "print-red", max, lift, true),
    );
  }
  const type = size.toUpperCase();
  const height = Math.min(radius * 0.32, body * 0.05);
  const typeStart = copper ? body - band - body * 0.035 : body * 0.12;
  const typeBase = copper ? -radius * 1.03 : -radius * 1.18;
  pieces.push(smallPrint(print(typeStart, typeBase, 1), written, type, height * type.length, height, lift));
  if (compact) return pieces;
  const fine = Math.min(radius * 0.18, body * 0.025);
  const line = copper ? "ALKALINE BATTERY/PILE ALCALINE" : "ALKALINE BATTERY";
  const base = copper ? -radius * 0.63 : radius * 0.84;
  pieces.push(
    smallPrint(print(typeStart, base, 1), copper ? "console-silver" : dark, line, length * 0.98, fine * 1.35, lift),
    smallPrint(print(typeStart - direction * height * (type.length + 0.6), typeBase, 1), written, "1.5 V", height * 3.9, height * 0.7, lift),
    ink(print(body - band / 2, radius * 0.95, sign * 0.17), copper ? dark : white, bin, lift),
    ink(print(body / 2, radius * 2.1, sign * 0.16), written, recycle, lift),
  );
  const warning = ["DO NOT RECHARGE OR OPEN", "KEEP AWAY FROM FIRE", "BEST BEFORE 2035/12"];
  for (const [i, text] of warning.entries()) {
    pieces.push(smallPrint(print(typeStart, radius * 2.45 + fine * i * 1.5, 1), written, text, length * 0.85, fine, lift));
  }
  return pieces;
}
