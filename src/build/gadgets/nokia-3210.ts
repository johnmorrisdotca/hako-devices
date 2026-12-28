// The Nokia 3210 of 1999, followed on a straight photograph of its front (1230 by 3024 pixels) and a photograph of its back cover. H × W × D is 123.8 × 50.5 × 22.5 mm.
// The bulge of the back, the travel of the keys and the raised parts' heights are estimates.
import { facing, type Gadget, type Piece, type Point, place, pushed, roundRect, sheet } from "../solid.ts";
import { band, mirrored, numbered, oval, type PhoneKey, phoneKeys, PHONE_SIGNS, plateOn, smooth, traced } from "./phone-parts.ts";
import { body } from "./pocket-parts.ts";

const px = traced(615, 3018, 0.042, 0.041);
const face = 9.6;
const back = -11.25;
const shell = "plastic-stone-grey" as const;
const cover = "case-silver" as const;
const cap = "console-white" as const;

const outline = smooth(mirrored(px([
  [615, 8], [800, 18], [960, 44], [1062, 82], [1128, 146], [1154, 245], [1170, 500], [1188, 750], [1206, 1000], [1214, 1300], [1210, 1600], [1196, 2000], [1174, 2400], [1153, 2750], [1138, 2895],
  [1098, 2973], [1015, 3006], [850, 3015], [615, 3018],
])), 2);
/** The silver cover over the screen, whose lower edge smiles round the three keys under it. */
const plate = smooth(mirrored(px([
  [615, 62], [820, 74], [960, 106], [1056, 162], [1094, 262], [1110, 500], [1124, 800], [1138, 1100], [1142, 1350], [1128, 1445], [1096, 1525], [1000, 1682], [850, 1782], [720, 1822], [615, 1832],
])), 3);
const window_ = smooth(px([[195, 722], [400, 700], [620, 692], [840, 700], [1052, 725], [1066, 800], [1055, 1050], [1040, 1270], [1000, 1300], [800, 1314], [620, 1318], [440, 1314], [260, 1302], [216, 1278], [198, 1050], [186, 800]]), 2);
const lcd = smooth(px([[222, 748], [400, 724], [620, 716], [840, 724], [1022, 747], [1036, 802], [1028, 1050], [1014, 1256], [984, 1276], [800, 1290], [620, 1294], [440, 1290], [268, 1280], [240, 1258], [226, 1050], [216, 800]]), 2);

const key = (name: string, points: readonly Point[], more: Partial<PhoneKey> = {}): PhoneKey => ({ name, outline: smooth(px(points), 2), mat: cap, high: 1.25, ...more });
/** The three columns of number keys, the left, the middle and the right, as their top row stands. */
const columns: readonly (readonly Point[])[] = [
  [[170, 1900], [192, 1882], [280, 1879], [390, 1886], [415, 1916], [420, 1968], [411, 2009], [388, 2026], [300, 2039], [230, 2035], [182, 2022], [170, 1990]],
  [[480, 1920], [512, 1903], [620, 1898], [720, 1903], [750, 1933], [750, 1998], [731, 2029], [640, 2045], [560, 2044], [500, 2030], [481, 1992]],
  [[815, 1906], [842, 1888], [950, 1876], [1038, 1881], [1061, 1910], [1052, 1980], [1031, 2014], [960, 2029], [850, 2034], [816, 2014], [808, 1960]],
];
const rows = [["1", "", "2", "abc", "3", "def"], ["4", "ghi", "5", "jkl", "6", "mno"], ["7", "pqrs", "8", "tuv", "9", "wxyz"]];
const numbers: PhoneKey[] = [
  ...rows.flatMap((row, r) => [0, 1, 2].map((c) => {
    const [digit, letters] = [row[2 * c], row[2 * c + 1]];
    const says = digit === "1" ? [{ word: "1", high: 3.2, at: [-2.2, 0] as Point }, { lines: PHONE_SIGNS.mail(2), thick: 0.26, at: [1.1, -0.5] as Point }] : numbered(digit, letters, 10);
    return key(digit, columns[c].map(([x, y]): Point => [x, y + [0, 221, 443][r]]), { says });
  })),
  key("star", columns[0].map(([x, y]): Point => [x, y + 665]), { says: [{ lines: PHONE_SIGNS.star(2.4), thick: 0.36, at: [-1.7, 0] }, { lines: PHONE_SIGNS.plus(2.2), thick: 0.28, at: [1.3, 0] }] }),
  key("0", columns[1].map(([x, y]): Point => [x, y + 668]), { says: [{ word: "0", high: 3.2, at: [-1.4, 0] }, { lines: PHONE_SIGNS.space(1.8), thick: 0.26, at: [1.5, -0.7] }] }),
  key("hash", columns[2].map(([x, y]): Point => [x, y + 665]), { says: [{ word: "#", high: 3, at: [-1.6, 0] }, { lines: PHONE_SIGNS.shift(2.4), thick: 0.26, at: [1.4, 0] }] }),
];

const rocker: Point[] = [[1080, 1495], [1088, 1522], [1070, 1574], [1000, 1662], [920, 1742], [840, 1796], [794, 1804], [772, 1776], [778, 1718], [830, 1622], [900, 1540], [990, 1478], [1048, 1470]];
const rockerMiddle = px([[932, 1638]])[0];
const tilt = -41.5;
/** A place on the rocker, from its middle, in its own frame. */
const onRocker = (x: number, y: number): Point => {
  const [[a, b], [c, d]] = [px([[x, y]])[0], rockerMiddle].map(([u, v]) => [u, v]);
  return [a - c, b - d];
};
const controls: PhoneKey[] = [
  key("clear", [[150, 1480], [178, 1465], [250, 1477], [330, 1522], [376, 1580], [367, 1622], [302, 1657], [232, 1663], [198, 1636], [165, 1550], [146, 1500]], { says: [{ word: "C", high: 3, thick: 0.45, at: [-0.4, 0] }] }),
  key("navigate", [[432, 1495], [452, 1472], [530, 1463], [620, 1460], [720, 1464], [792, 1473], [810, 1510], [781, 1556], [710, 1601], [620, 1619], [540, 1611], [480, 1581], [440, 1540]], {
    says: [{ lines: [[[-2.6, 0.1], [2.6, 0.1]]], thick: 0.6, ink: "wire-blue", at: [0, -0.3] }],
  }),
  key("rocker", rocker, {
    arms: ["up", "down"], pivot: rockerMiddle, turn: tilt,
    says: [
      { lines: [[[-0.75, -0.45], [0, 0.5], [0.75, -0.45], [-0.75, -0.45]], [[-0.25, -0.2], [0.25, -0.2]]], thick: 0.5, at: onRocker(986, 1570), turn: tilt },
      { lines: [[[-0.75, 0.45], [0, -0.5], [0.75, 0.45], [-0.75, 0.45]], [[-0.25, 0.2], [0.25, 0.2]]], thick: 0.5, at: onRocker(872, 1704), turn: tilt },
    ],
  }),
];

/** The two waved openings over the ear, each a raised lip with four holes. */
function speaker(): Piece[] {
  const slots: readonly (readonly [readonly Point[], readonly Point[]])[] = [
    [[[484, 303], [522, 318], [565, 323], [622, 333], [678, 330], [728, 316], [766, 303]], [[500, 310], [566, 323], [678, 328], [746, 309]]],
    [[[484, 424], [522, 437], [565, 444], [622, 453], [678, 449], [728, 436], [766, 424]], [[500, 429], [566, 443], [678, 446], [746, 429]]],
  ];
  return slots.flatMap(([line, holes], i) => [
    plateOn("console-silver", band(px(line), 1.5), face, face + 0.75, 0.3),
    ...holes.map((at, j) => {
      const [x, y] = px([at])[0];
      return sheet("hole", oval(x, y, j % 3 === 0 ? 0.75 : 0.55, 0.45, 12, (j < 2 ? -1 : 1) * (i ? 12 : 16)), place(0, 0, face + 0.8), { weight: 0.3, tint: true, lift: 0 });
    }),
  ]);
}

/** The waved ridges moulded between the rows of keys, and the two bumps in them. */
function ridges(): Piece[] {
  const line: Point[] = [[165, 2050], [290, 2070], [400, 2062], [480, 2060], [615, 2086], [750, 2060], [850, 2064], [940, 2070], [1065, 2047]];
  return [
    ...[0, 221, 443].map((dy) => plateOn("console-silver", band(smoothLine(px(line.map(([x, y]): Point => [x, y + dy]))), 0.4), face, face + 0.25, 0.1, 0.25)),
    ...[2083, 2305].map((y) => plateOn("console-silver", oval(...px([[615, y - 6]])[0], 0.45, 0.45, 10), face, face + 0.5, 0.2, 0.25)),
  ];
}
const smoothLine = (points: readonly Point[]): Point[] => points.flatMap((p, i): Point[] => (i + 1 < points.length ? [p, [(p[0] + points[i + 1][0]) / 2, (p[1] + points[i + 1][1]) / 2]] : [p]));

/** The back cover's raised strip near the top, its two grips down the sides and its latch at the foot. */
function rear(): Piece[] {
  const out = (mat: typeof shell | "console-slate", points: readonly Point[], x: number, y: number, deep: number) => pushed(mat, points, deep, deep * 0.5, facing.back(x, y, back + 0.05), { weight: 0.5, plain: true, tint: true });
  return [
    out("console-slate", roundRect(26, 5.6, 2.2, 5), 0, 108.5, 0.35),
    out("console-slate", roundRect(2.6, 40, 1.3, 5), -20.4, 36, 0.45),
    out("console-slate", roundRect(2.6, 40, 1.3, 5), 20.4, 36, 0.45),
    out("console-slate", roundRect(19, 6.4, 3.2, 6), 0, 5.6, 0.5),
    sheet("hole", roundRect(11, 0.7, 0.35, 3), facing.back(0, 7.2, back - 0.52), { weight: 0 }),
  ];
}

/** The plug for the charger and the connector in the foot. */
function foot(): Piece[] {
  return [
    sheet("hole", circle(1.6), facing.bottom(-9, -0.02, -1), { weight: 0.4 }),
    sheet("hole", roundRect(11, 3.2, 1.2, 3), facing.bottom(3, -0.02, -1), { weight: 0.4 }),
    ...[-2, 0, 2, 4, 6, 8].map((x) => sheet("gold", roundRect(0.8, 2, 0.2, 2), facing.bottom(x, -0.06, -1), { weight: 0, only: "mesh" })),
  ];
}
const circle = (r: number) => oval(0, 0, r, r, 16);

export function nokia3210(): Gadget {
  return {
    pieces: [
      body(shell, outline, back, face, { front: 2.2, back: 4, steps: 4 }, place(), { weight: 1.6 }),
      plateOn(cover, plate, face - 0.2, face + 0.35, 0.3, 0.7),
      plateOn("console-slate", window_, face + 0.2, face + 0.75, 0.4, 0.6),
      sheet("lcd-pale", lcd, place(0, 0, face + 0.78), { weight: 0.5, tint: true, lift: 0 }),
      ...speaker(),
      ...ridges(),
      ...phoneKeys(controls, { face: face + 0.35, well: 0.45 }),
      ...phoneKeys(numbers, { face, well: 0.45, wellMat: "console-night" }),
      ...rear(),
      ...foot(),
    ],
  };
}
