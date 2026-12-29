import { bar, circle, dots, facing, grid, type Piece, place, type Point, pushed, roundRect, sheet, stud } from "../solid.ts";
import type { Candybar, Numbers } from "./candybar.ts";
import { band } from "./phone-parts.ts";

const glass = { compact: true, blind: true, screen: "black-glass", coarse: 1.65 } as const;
const numbers = {
  symbols: "phone", fine: true, print: 2.45, high: 0.77,
  abc: ["", "", "ABC", "DEF", "GHI", "JKL", "MNO", "PQRS", "TUV", "WXYZ"],
} as const;
const detail = { only: "mesh", plain: true } as const;

function crown(y: number, radius: number, spread: number, z: number): Piece[] {
  return [
    stud("player-mirror", radius, 0.51, 0.24, place(0, y, z - 0.13), { plain: true, tint: true }, 22),
    stud("alu-dark", radius - 0.47, 0.46, 0.21, place(0, y, z - 0.02), detail, 20),
    ...[-1, 1].map((s) => bar("plastic-black", spread, 1.65, 0.42, 0.2, place(s * (radius + spread / 2 + 1.2), y, z + 0.1, 0, 0, -s * 7), detail, 1)),
  ];
}

// The centre column dips below the sides, which follow the shoulders of the pad.
const metalRows = [78.4, 85.3, 92.2, 99.1];
function metalKeys(): Numbers {
  const left = metalRows.map((y): Point[] => [
    [-18.8, y - 4.9], [-12.8, y - 4.9], [-9.7, y - 4.6], [-7.1, y - 2.9],
    [-6.5, y - 1.5], [-6.5, y + 2], [-7.4, y + 2.9], [-10.3, y + 1.6],
    [-13.2, y + 1.25], [-18.8, y + 1.25], [-19.3, y + 0.6], [-19.3, y - 4.1],
  ]);
  const middle = metalRows.map((y): Point[] => [[-6, y - 3], [6, y - 3], [6, y + 3], [-6, y + 3]]);
  return { ...numbers, x: [-13, 0, 13], y: [78.4, 85.3, 92.2, 99.1], w: 12, h: 6, r: 0.1, shapes: { left, middle }, symbols: "metal", print: 2.65 };
}

function metalFittings(): Piece[] {
  const dividers = [...metalRows, 106].map((y): Piece => {
    const edge: Point[] = [[-19, y - 5.25], [-12, y - 5.25], [-9.5, y - 4.95], [-7, y - 3.4], [-5, y - 3.4], [5, y - 3.4], [7, y - 3.4], [9.5, y - 4.95], [12, y - 5.25], [19, y - 5.25]];
    return pushed("steel", band(edge.map(([x, v]): Point => [x, 113 - v]), 0.57), 0.46, 0.21, place(0, 0, 4.48), detail, 2);
  });
  return [
    ...crown(106.2, 4.15, 8.1, 4.2),
    ...dividers,
    ...[-1, 1].map((s) => pushed("steel", band([[s * 19.4, 50.4], [s * 13.3, 50.4], [s * 11, 51.5], [s * 7.1, 56.6]], 0.66), 0.46, 0.2, place(0, 0, 4.48), detail, 2)),
    bar("steel", 5.2, 67, 0.4, 0.19, facing.right(24.46, 54, 0), detail, 1),
    sheet("hole", circle(0.85, 12), facing.right(24.66, 27, 0), detail),
  ];
}

const slim: Candybar = {
  ...glass,
  size: [49, 11.5, 113], from: [0, 0, 113, 49],
  half: [[0, 0], [12, 0.7], [20.2, 2.8], [23.6, 5.5], [24.5, 10.5], [24.5, 102.6], [23.8, 107.6], [20, 110.5], [11, 112.4], [0, 113]],
  shell: "case-black", rear: "shell-graphite", cap: "shell-space-grey", ink: "calc-print-white", round: [1.6, 1.65],
  plates: [
    ["plastic-char", [[0, 10.1], [14, 10.5], [19.6, 11.9], [20.9, 14], [20.9, 53.7], [0, 54.1]], 0.3],
    ["shell-space-grey", [[0, 53.5], [20.4, 53.5], [20.9, 56], [20.9, 102.3], [19, 104.6], [10.2, 106.2], [0, 106.6]], 0.35],
  ],
  window: ["plastic-black", [-18, 14.7, 18, 52.7, 1.3]], lcd: [-16.1, 16.3, 16.1, 51.6, 0.75],
  trim: [
    ["plastic-black", [-10.2, 56.5, 10.2, 76.9, 10.2], 0.42],
    ["steel", [-9.6, 57.1, 9.6, 76.3, 9.6], 0.56],
  ],
  keys: {
    "soft-left": { poly: [[-19.5, 54.6], [-8.8, 54.6], [-12.1, 61.6], [-19.5, 61.6]], r: 0.13, sign: "dot", high: 0.66 },
    "soft-right": { poly: [[19.5, 54.6], [8.8, 54.6], [12.1, 61.6], [19.5, 61.6]], r: 0.13, sign: "dot", high: 0.66 },
    menu: { at: [0, 55.5, 7.1, 2.6], sign: "dash", high: 0.65 },
    send: { at: [-15.6, 67.1, 7.3, 7.4], r: 0.16, sign: "send", high: 0.68 },
    end: { at: [15.6, 67.1, 7.3, 7.4], r: 0.16, sign: "end", high: 0.68 },
  },
  nav: { kind: "pad", at: [0, 66.7, 17.6, 17.6], mat: "player-key", mid: "player-mirror", centre: 0.43, ink: "case-ink" },
  numbers: metalKeys(),
  sides: [["right", "volume-up", 47, 7], ["right", "volume-down", 54.3, 7], ["right", "camera", 68, 7]],
  back: { camera: [0.5, 0.11, 3.6], seam: 0.21, speaker: [0.5, 0.89, 7] },
  fittings: metalFittings,
};

function curvedKeys(): Numbers {
  const row = (y: number, middle: boolean): Point[] => {
    const x0 = middle ? -6 : -18.4;
    const x1 = middle ? 6 : -6.4;
    const edge = (x: number, side: number): Point => [x, y + 0.007 * x * x + side * 3.15];
    return [edge(x0, -1), edge((x0 + x1) / 2, -1), edge(x1, -1), edge(x1, -1), edge(x1, 1), edge(x1, 1), edge((x0 + x1) / 2, 1), edge(x0, 1), edge(x0, 1), edge(x0, -1)];
  };
  const y = [76, 83, 90, 97] as const;
  return { ...numbers, x: [-12.4, 0, 12.4], y, w: 12, h: 6.3, shapes: { left: y.map((v) => row(v, false)), middle: y.map((v) => row(v, true)) }, mat: "player-plate" };
}

function speakerSides(rear: number): Piece[] {
  const edge = (side: number): Piece[] => {
    const at = side < 0 ? facing.left(-22.95, 75, 0) : facing.right(22.95, 75, 0);
    return [
      bar("player-silver-shade", 9.5, 25, 0.56, 0.23, at, detail, 1),
      ...Array.from({ length: 10 }, (_, i) => bar("player-white", 9, 1.42, 0.87, 0.39, at.clone().multiply(place(0, (i - 4.5) * 2.4, 0.35)), detail, 1)),
    ];
  };
  return [
    ...edge(-1), ...edge(1),
    stud("player-mirror", 4.6, 0.62, 0.28, place(0, 101.5, 7.85), { plain: true }, 20),
    stud("plastic-char", 3.85, 0.55, 0.22, place(0, 101.5, 8.1), detail, 18),
    dots("alu", 0.36, grid(7, 7, 1.03, 0.94, { stagger: true, keep: (x, y) => x * x + y * y < 10.7 }), place(0, 101.5, 8.65), { only: "mesh", seg: 6 }),
    bar("player-silver-shade", 22.8, 5.3, 0.77, 0.37, facing.bottom(0, 0.1, 0), detail, 1),
    bar("plastic-black", 20.2, 3.3, 0.6, 0.27, facing.bottom(0, -0.2, 0), { plain: true }, 1),
    bar("alu-dark", 17.2, 1.7, 0.5, 0.23, facing.bottom(0, -0.35, 0), detail, 1),
    bar("player-silver", 36.2, 6.3, 0.53, 0.25, facing.back(0, 91, rear), detail, 1),
  ];
}

const stereo: Candybar = {
  ...glass,
  size: [46, 20.5, 108], from: [0, 0, 108, 46],
  half: [[0, 0], [10, 0.7], [18.5, 2.5], [22.1, 5.6], [23, 12], [23, 96], [22.4, 102.5], [18.7, 106], [11, 107.6], [0, 108]],
  shell: "player-white", rear: "console-white", cap: "player-white", ink: "case-ink", round: [2.2, 2.6],
  plates: [["player-silver", [[0, 11.7], [3.4, 10.7], [5, 6.5], [10.9, 6.8], [16.3, 8.4], [17.4, 10.2], [17.4, 53], [0, 54]], 0.35]],
  window: ["plastic-char", [-16.6, 12.5, 16.6, 51, 1.2]], lcd: [-15.5, 13.5, 15.5, 49.7, 0.8],
  trim: [
    ["player-silver-shade", [-18, 56.2, 18, 65.5, 1.6], 0.26],
    ["plastic-char", [-18.9, 72.1, 18.9, 103.2, 1.9], 0.21],
    ["player-silver-shade", [-9.4, 103.8, 9.4, 107.1, 1.3], 0.29],
    ["player-mirror", [-4, 64.1, 4, 72.1, 4], 0.37],
    ["plastic-char", [-3, 65.1, 3, 71.1, 3], 0.48],
  ],
  keys: {
    "soft-left": { poly: [[-17.6, 56.7], [-9.3, 56.7], [-9.3, 63.1], [-17.6, 60.8]], r: 0.14, sign: "dot", high: 0.73 },
    "soft-right": { poly: [[17.6, 56.7], [9.3, 56.7], [9.3, 63.1], [17.6, 60.8]], r: 0.14, sign: "dot", high: 0.73 },
    music: { poly: [[-8.9, 56.7], [-0.25, 56.7], [-0.25, 64.9], [-8.9, 63.2]], r: 0.13, high: 0.78, says: [{ lines: [[[-0.65, -0.7], [-0.65, 1], [0.85, 1.35], [0.85, -0.35]], [[-1.3, -0.9], [-0.65, -0.7]], [[0.25, -0.55], [0.85, -0.35]]], thick: 0.3 }] },
    menu: { poly: [[8.9, 56.7], [0.25, 56.7], [0.25, 64.9], [8.9, 63.2]], r: 0.13, sign: "menu", high: 0.78 },
    send: { at: [-12, 68, 9.6, 4.7], r: 0.48, turn: 14, sign: "send", mat: "plastic-char" },
    end: { at: [12, 68, 9.6, 4.7], r: 0.48, turn: -14, sign: "end", mat: "plastic-char" },
  },
  nav: { kind: "stick", click: true, at: [0, 68.1, 4.7, 4.7], mat: "player-mirror", mid: "alu-dark" },
  numbers: curvedKeys(),
  sides: [["right", "camera", 63, 8], ["left", "volume-up", 53, 7], ["left", "volume-down", 61, 7]],
  back: { camera: [0.5, 0.14, 4.5], flash: [0.68, 0.14, 1.7], seam: 0.25, plates: [["player-white", 0.06, 0.26, 0.94, 0.96, 6]] },
  fittings: speakerSides,
};

function sidePort(rear: number): Piece[] {
  const port = facing.left(-32, 14.5, 0);
  const hole = roundRect(9.5, 3.4, 0.72, 2);
  return [
    ...crown(109.5, 5.15, 9.1, 4.2),
    pushed("alu-dark", roundRect(11.7, 5.3, 1, 2), 0.62, 0.28, port, { plain: true }, 2),
    sheet("hole", hole, port.clone().multiply(place(0, 0, 0.62)), detail),
    bar("steel", 7.6, 0.65, 0.47, 0.2, port.clone().multiply(place(0, -0.55, 0.69)), detail, 1),
    bar("plastic-grey", 4, 19, 0.61, 0.26, facing.left(-31.9, 79.5, 0), detail, 1),
    bar("plastic-black", 1.1, 16.5, 0.3, 0.14, facing.left(-32.15, 79.5, 0), detail, 1),
    bar("plastic-black", 23, 2.1, 0.6, 0.24, facing.back(0, 14, rear), detail, 1),
  ];
}

const wide: Candybar = {
  ...glass,
  coarse: 2.6,
  size: [64, 11.5, 116], from: [0, 0, 116, 64],
  half: [[0, 0], [20, 0.45], [29.4, 1.6], [31.7, 3.6], [32, 8], [32, 108], [31.4, 112], [28.9, 114.1], [18, 115.6], [0, 116]],
  shell: "player-silver", rear: "plastic-grey", cap: "player-plate", ink: "case-ink", round: [1.5, 1.65],
  plates: [
    ["alu-dark", [[0, 9.2], [29.7, 9.2], [30.7, 11.1], [30.7, 56.5], [0, 56.5]], 0.31],
    ["plastic-graphite", [[0, 56.8], [30.6, 56.8], [30.6, 69.5], [0, 69.5]], 0.32],
  ],
  window: ["plastic-black", [-27.3, 14.6, 27.3, 54, 0.95]], lcd: [-25, 16.1, 25, 52, 0.48],
  holes: [[-21.2, 103.8, -19.6, 106.6, 0.7]],
  trim: [
    ["steel", [-10.2, 56.7, 10.2, 70.1, 5.1], 0.53],
    ["plastic-black", [-9.5, 57.3, 9.5, 69.5, 4.8], 0.62],
  ],
  keys: {
    "soft-left": { at: [-20, 59.45, 18.2, 4.3], sign: "dot", mat: "plastic-graphite", ink: "calc-print-white", high: 0.68 },
    "soft-right": { at: [20, 59.45, 18.2, 4.3], sign: "dot", mat: "plastic-graphite", ink: "calc-print-white", high: 0.68 },
    send: { at: [-25, 66.05, 8.6, 5.6], sign: "send", mat: "plastic-graphite", high: 0.73 },
    end: { at: [25, 66.05, 8.6, 5.6], sign: "end", mat: "plastic-graphite", high: 0.73 },
    home: { at: [-15.6, 66.05, 8.7, 5.6], sign: "home", mat: "plastic-graphite", ink: "calc-print-white", high: 0.73 },
    back: { at: [15.6, 66.05, 8.7, 5.6], sign: "back", mat: "plastic-graphite", ink: "calc-print-white", high: 0.73 },
  },
  nav: { kind: "pad", at: [0, 63.4, 18.2, 11.4], mat: "alu-dark", mid: "player-mirror", ink: "calc-print-white", r: 0.38, centre: 0.34 },
  board: {
    w: 5.25, h: 6.55, r: 0.43, high: 0.81, print: 2.15, blankSpace: true, footHeight: 4.9,
    other: ["plastic-char", "calc-print-white", "w e r s d f z x c 0"],
    signs: { mail: "letter", camera: "camera", speaker: "speaker" },
    rows: [
      [74.1, -27.2, 27.2, "q:# w:1 e:2 r:3 t:( y:) u:_ i:- o:+ p:="],
      [81.5, -27.2, 27.2, "a:* s:4 d:5 f:6 g:/ h:: j:; k:' l:@ enter"],
      [88.9, -27.2, 27.2, "alt z:7 x:8 c:9 v:? b:! n:, m:. delete shift"],
      [95.4, -21.9, -21.9, "mail*1.42"],
      [95.4, -13.7, -13.7, "0*1.34"],
      [95.4, 0, 0, "space*3.45"],
      [95.4, 13.7, 13.7, "camera*1.34"],
      [95.4, 21.9, 21.9, "speaker*1.42"],
    ],
  },
  fittings: sidePort,
  back: { camera: [0.5, 0.11, 4.6], flash: [0.66, 0.11, 1.7], seam: 0.22, plates: [["plastic-char", 0.05, 0.24, 0.95, 0.94, 4]] },
};

export const MOTOROLA_BARS: Readonly<Record<string, Candybar>> = {
  "slvr-l7": slim,
  "rokr-e1": stereo,
  "motorola-q": wide,
};
