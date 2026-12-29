import type { Material } from "../kit.ts";
import { bar, circle, moveAll, type Piece, place, type Point, sheet, stud, turned } from "../solid.ts";
import type { Cap } from "./candybar.ts";
import { button, dark, handset, type Handset, lens, outline, type Size, vents, volume } from "./nokia-parts.ts";
import { curved, mirrored, traced } from "./phone-parts.ts";
import { body } from "./pocket-parts.ts";

const black = "plastic-black";
const silver = "shell-titanium";
const chrome = "player-mirror";
const soft = "calc-print-sky";
const numbers = { high: 0.84, fine: true, r: 0.29, print: 2.25 };

function wings(x: number, y: number, w: number, h: number, gap: number, mat: Material, tilt = 0): Record<string, Cap> {
  return {
    "soft-left": { ...button(-x, y, w, h, "dash", mat, tilt), ink: soft },
    "soft-right": { ...button(x, y, w, h, "dash", mat, -tilt), ink: soft },
    send: button(-x, y + gap, w, h, "send", mat, tilt),
    end: button(x, y + gap, w, h, "end", mat, -tilt),
  };
}

interface Cover {
  rim: Point[];
  colour: Material;
  mic: Point[];
  trim?: Piece[];
}

function sliding([w, d, h]: Size, face: Parameters<typeof handset>[2], cover: Cover): Handset {
  const z = d / 2;
  const rim = curved(mirrored(traced(0, h, 1)(cover.rim)), 17, 0.09);
  const holes = cover.mic.map(([x, y]) => circle(0.65, 10, x, h - y));
  const moving: Piece[] = [
    body(cover.colour, rim, z - 2.25, z, { front: 1.1, back: 0.38, steps: 2, holes }),
    ...holes.map((hole) => sheet("hole", hole, place(0, 0, z - 0.66), { lift: 0, weight: 0.4 })),
    ...(cover.trim ?? []),
  ];
  const start = Math.min(...cover.rim.map(([, y]) => y));
  const fixed = handset([w, d - 3.5, h], -z, face);
  for (const sign of [-1, 1]) {
    const x = sign * (w / 2 - 2.1);
    const length = h - start - 12;
    const y = length / 2 + 5;
    fixed.push(bar("rubber", 1.8, length, 0.55, 0.24, place(x, y, z - 3.32), { only: "mesh" }));
    moving.push(bar("steel", 0.85, length - 2, 1.1, 0.32, place(x, y, z - 2.58), { only: "mesh" }));
  }
  return { fixed, moving, covered: (y) => y < h - start - 4 };
}

function green(): Handset {
  const shell = "shell-midnight-green";
  const rim: Point[] = [[0, 0], [13, 0.4], [20, 2], [23.8, 5], [26.1, 14], [26.5, 30],
    [25.9, 44], [23, 58], [22.4, 66], [22.4, 82], [23.2, 114], [21.5, 119], [15, 120], [0, 120]];
  const apron: Point[] = [[0, 6], [16, 7.5], [20, 10], [23, 23], [23, 38], [21.8, 51],
    [19.3, 59], [16.5, 65], [10, 69], [0, 70]];
  const panel = sliding([53, 24, 120], {
    half: rim, shell, rear: "shell-graphite", cap: "plastic-graphite", antenna: [14, 8, 5, black],
    plates: [[silver, apron, 1.2]], holes: vents([-3, 0, 3], [4.3, 8.4], 1.05),
    lcd: [-18.6, 17.4, 18.6, 48, 4.1], sides: volume(29),
    keys: {
      power: { ...button(18, 4.5, 4.2, 3.5, "power", black), ink: "calc-print-red" },
      ...wings(13.3, 53, 9.3, 5.2, 7.5, "plastic-graphite", 9),
      navi: { poly: [[-5.2, 55.7], [4.8, 55.7], [6.1, 57.6], [6.1, 62.5], [4.8, 64.3],
        [-5.2, 64.3], [-6.1, 62.5], [-6.1, 57.6]], high: 1.44, mat: black,
        says: [-2.6, -1.3, 0, 1.3, 2.6].map((y) => ({ lines: [[[-4.6, y], [4.6, y]]], ink: "plastic-grey", thick: 0.4 })) },
    },
    numbers: { ...numbers, x: [-12, 0, 12], y: [74, 83, 92, 101], w: 10.6, h: 6.5, lean: -6, drop: -0.45 },
  }, {
    colour: shell, rim: [[0, 69], [8, 68], [14, 66], [21, 65], [23.7, 66], [24.5, 86],
      [25.1, 115], [23.8, 119], [18, 120], [0, 120]],
    mic: [[-3.2, 113], [0, 113], [3.2, 113]],
    trim: [body(silver, curved(mirrored([[0, 50], [7, 51], [13, 53], [19, 54], [17, 49],
      [13, 43], [6, 41], [0, 41]]), 17, 0.1), 11.96, 12.65, { front: 0.31, steps: 2 })],
  });
  panel.fixed.push(stud("rubber", 3.4, 0.55, 0.22, place(0, 10, 8.45), {}, 14));
  return panel;
}

function curvedPhone(): Handset {
  const shell = "plastic-char";
  const panel = sliding([48, 22.4, 120], {
    half: [[0, 0], [13, 0.8], [20.5, 2.5], [23.5, 5], [24, 10], [23.7, 36],
      [23.3, 72], [23, 116], [21, 119], [13, 120], [0, 120]],
    shell, cap: "plastic-graphite", sides: volume(25, 6),
    plates: [
      ["plastic-grey", [[0, 10], [12, 11], [19, 15], [21.5, 21], [21, 36], [18, 38], [0, 39]], 0.65],
      ["plastic-stone-grey", [[0, 19], [12, 20], [18, 22], [19.5, 28], [18.5, 36], [0, 37.5]], 1.05],
    ],
    holes: vents([-3.6, 0, 3.6], [13, 15.1], 0.92),
    lcd: [-15, 21.7, 15, 35.7, 2.8],
    keys: {
      ...wings(13.7, 45, 10, 5.8, 16, "plastic-graphite"),
      c: { at: [-13, 53, 6, 5], word: "C", r: 0.5 },
      abc: { at: [13, 53, 7.6, 5], word: "abc", r: 0.5 },
    },
    nav: { kind: "rocker", at: [0, 53, 8.8, 14], r: 0.33 },
    numbers: { ...numbers, x: [-12, 0, 12], y: [71, 82.5, 94, 105.5], w: 10.6, h: 8.2 },
  }, {
    rim: [[0, 40.5], [10, 39.9], [21.5, 39], [23.4, 40], [23.5, 60], [23.2, 115],
      [22, 118.5], [14, 119.8], [0, 120]],
    colour: shell, mic: [[-3.6, 114], [0, 114], [3.6, 114]],
    trim: [bar("plastic-grey", 14, 0.8, 0.45, 0.21, place(0, 76.7, 11.28))],
  });
  panel.fixed.push(turned(black, [[4.2, 116], [4.2, 122.5], [4, 123], [4.1, 124.7], [3.9, 125.1],
    [3.9, 126], [3.6, 139.5], [3, 140.6], [1.5, 141], [0, 141]], place(17.4, 0, -4), {}, 16, 10));
  return panel;
}

function polished(w: number, d: number, h: number, shell: Material): Handset {
  const s = h / 100;
  const scaled = (points: Point[]): Point[] => points.map(([x, y]) => [x * w / 44, y * s]);
  const band = (x: number, y: number, mat: Material): [Material, Point[], number] => [mat,
    scaled([[0, 1.2], [x - 3, 1.5], [x, 2.4], [x + 1, 18], [x + 1, 37], [x, y - 6],
      [x - 3, y - 1.5], [x - 8, y - 0.2], [0, y]]), mat === chrome ? 0.65 : 0.92];
  const cap = (x: number, y: number, sign: "dash" | "send" | "end"): Cap => ({
    ...button(x * s, y * s, 10.6 * s, 4.8 * s, sign, chrome, x < 0 ? 14 : -14),
    ...(sign === "dash" && { ink: soft }),
  });
  const z = d / 2;
  const flutes = [-1, 1].map((sign) => {
    const curve = scaled([[17.2, 61], [18, 65], [17.3, 74], [15.6, 84], [12, 96],
      [13.8, 86], [15.1, 76], [16.4, 64]]);
    const points = curve.map(([x, y]): Point => [x * sign, h - y]);
    return body(shell, curved(points, 20, 0.1), z - 0.04, z + 0.32, { front: 0.22, steps: 2 });
  });
  return sliding([w, d, h], {
    half: scaled([[0, 0], [14, 0.5], [19, 1.6], [20.9, 4], [22, 23], [21.8, 55], [21.2, 83],
      [20, 96], [18, 98.8], [11, 99.8], [0, 100]]),
    shell, cap: chrome, ink: dark, sides: volume(16 * s, 7),
    plates: [band(17, 48, chrome), band(15.5, 46.5, "case-ink"),
      ["case-ink", scaled([[0, 46], [15, 45], [17, 49], [17, 57], [12, 62], [6, 64], [0, 64.6]]), 0.64]],
    holes: vents([0], [5 * s, 7 * s, 9 * s], 0.95),
    lcd: [-15 * s, 24 * s, 15 * s, 44.5 * s, 3.6],
    keys: { "soft-left": cap(-11.6, 51.5, "dash"), "soft-right": cap(11.6, 51.5, "dash"),
      send: cap(-10.6, 58, "send"), end: cap(10.6, 58, "end") },
    nav: { kind: "rocker", at: [0, 55.2 * s, 6.6, 11.2 * s], r: 0.49 },
    numbers: { ...numbers, x: [-10.8 * s, 0, 10.8 * s], y: [72 * s, 78 * s, 84 * s, 90 * s],
      w: 8.5 * s, h: 3.5 * s, print: 1.67, letters: "over", lean: -8, drop: -0.6, r: 0.47 },
  }, {
    colour: shell, rim: scaled([[0, 67], [8, 66], [14, 64], [17, 59], [18.5, 56], [21.8, 56],
      [21.5, 83], [20.6, 96], [18, 98.9], [12, 99.8], [0, 100]]),
    mic: [[0, 95.5 * s]],
    trim: [...flutes, ...[0, 1].map((i) => bar("alu-dark", 7 - i * 2, 0.6, 0.52, 0.25, place(0, (30 - 1.6 * i) * s, z + 0.06)))],
  });
}

function cameraPhone(): Handset {
  const shield: Point[] = [[0, 2.9], [14, 3.3], [20.5, 4.8], [22, 16], [22.4, 36], [21, 64],
    [17, 84], [12, 96], [6, 101.5], [0, 103]];
  const fixed = handset([56, 12.6, 114], -0.6, {
    shell: silver, half: outline(56, 114, 5, 2), cap: black, sides: [["right", "power", 13, 9]],
    plates: [[chrome, shield.map(([x, y]): Point => [x === 0 ? 0 : x + 1, y - 0.8]), 0.58], ["case-ink", shield, 1]],
    lcd: [-17.5, 33, 17.5, 76.6, 0.7], screen: "lit",
    holes: [...vents([-17.3], [11.3, 16.7], 3.1), ...vents([-4, -2, 0, 2, 4], [12], 0.9)],
    keys: {
      "soft-left": { poly: [[-16.2, 80], [-0.7, 81], [-0.7, 85.4], [-14.5, 86.8]], r: 0.14, sign: "dash", turn: 8 },
      "soft-right": { poly: [[16.2, 80], [0.7, 81], [0.7, 85.4], [14.5, 86.8]], r: 0.14, sign: "dash" },
      menu: { ...button(-19.9, 93, 4.5, 9, "menu", silver, -16), ink: dark },
    },
    nav: { kind: "pad", at: [0, 93, 11, 11], marks: [], mid: "plastic-graphite" },
  });
  const ear = curved([[-6, 6], [-4, 11.5], [0, 14], [4, 11.5], [6, 6], [5, 6], [2, 11], [0, 12], [-2, 11], [-5, 6]], 18, 0.08);
  fixed.push(body("alu-dark", ear.map(([x, y]): Point => [-x, 114 - y]), 12.32, 12.82, { front: 0.22, steps: 2 }));
  fixed.push(...lens(0, 94, -0.6, 4.3));

  const moving = handset([54, 10.7, 113], -13, {
    shell: dark, rear: silver, half: outline(54, 113, 4, 1), cap: "plastic-blue-grey",
    keys: {
      abc: { at: [-16.5, 73, 7.7, 4.9], word: "ABC", turn: 23, r: 0.47 },
      c: { at: [16.5, 73, 7.7, 4.9], word: "C", turn: -23, r: 0.47 },
      send: button(-5.5, 73.6, 9.7, 5.4, "send", "plastic-graphite", 9),
      end: button(5.5, 73.6, 9.7, 5.4, "end", "plastic-graphite", -9),
    },
    numbers: { ...numbers, x: [-13.6, 0, 13.6], y: [82, 89.6, 97.2, 104.8], w: 10.6, h: 4.65,
      lean: -21, r: 0.48, drop: -0.75, print: 2.05 },
  });
  for (const x of [-24, 24]) moving.push(bar("alu-dark", 1.2, 99, 1, 0.35, place(x, 56.5, -1.98), { only: "mesh" }));
  return { fixed, moving, behind: true, covered: (y) => y < 45 };
}

function steelPhone(): Handset {
  const steel = "steel";
  const fixed = handset([44, 12, 107], -8.25, {
    shell: dark, rear: "shell-graphite", half: outline(44, 107, 6, 1.2), cap: black,
    keys: {
      ...wings(13.8, 20.5, 10.6, 4.8, 6.4, black),
      c: { at: [0, 17, 5, 3.4], r: 0.34, word: "C" },
    },
    nav: { kind: "pad", at: [0, 25.5, 11.2, 10.8], r: 0.24, mat: "plastic-gloss", mid: "plastic-graphite" },
    numbers: { ...numbers, x: [-13.5, 0, 13.5], y: [33.5, 39.5, 45.5, 51.5], w: 11.5, h: 5.2, r: 0.15, print: 2 },
  });
  const heel = curved(mirrored([[0, 0], [11, 1], [19, 5], [22.5, 12], [22.5, 30], [22, 52],
    [18, 52], [11, 51], [6, 49.5], [0, 49]]), 16, 0.08);
  fixed.push(body(steel, heel, 3.72, 8.25, { front: 1.5, back: 0.35, steps: 2 }));
  fixed.push(body(chrome, curved(mirrored([[0, 49.5], [7, 50], [6, 46.5], [4.5, 45], [0, 44.5]]), 18, 0.09),
    8.12, 8.56, { front: 0.28, steps: 2 }));
  for (const x of [-21, 21]) fixed.push(bar("alu-dark", 1.15, 45, 1.15, 0.38, place(x, 74, 4.65), { only: "mesh" }));
  const moving = moveAll(place(0, 54, 0), handset([45, 2.45, 53], 5.15, {
    shell: steel, half: outline(45, 53, 5.6, 1.2), round: [0.64, 0.48],
    plates: [["plastic-gloss", [[0, 2.1], [13, 2.3], [17, 4], [18.8, 8], [18.8, 44],
      [17.5, 49], [13, 50], [0, 50.5]], 0.6]],
    keys: {}, lcd: [-15, 15.6, 15, 45.6, 1.25], screen: "lit", holes: [[-6, 3.6, 6, 5.4, 0.82]],
  }));
  moving.push(bar(chrome, 14, 1.8, 0.6, 0.28, place(0, 105, 8.32)));
  return { fixed, moving, covered: (y) => y > 52 };
}

export const SLIDER_ROWS: Readonly<Partial<Record<string, () => Handset>>> = {
  "nokia-7110": green,
  "nokia-8110": curvedPhone,
  "nokia-8810": () => polished(46, 18, 107, chrome),
  "nokia-8850": () => polished(44, 17, 100, silver),
  "nokia-7650": cameraPhone,
  "nokia-8800": steelPhone,
};
