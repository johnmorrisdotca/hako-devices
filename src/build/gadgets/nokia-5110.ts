// The Nokia 5110 of 1998, followed on a straight photograph of its front (1903 by 3383 pixels) and a photograph of its back with the pack off. The published size is 132 × 47.5 × 31 mm; the stub of the
// antenna stands over that. Heights of raised parts, the travel of the keys and the depth of the pack are estimates.
import * as THREE from "three";
import { type DeviceState, openOf, placesOf } from "../../moving.ts";
import type { Doored } from "../doors.ts";
import { bar, facing, type Gadget, inset, type Piece, type Point, place, roundRect, sheet, solid, stud, turned } from "../solid.ts";
import { fitted } from "./organiser-parts.ts";
import { band, mirrored, oval, type PhoneKey, phoneKeys, PHONE_SIGNS, plateOn, type Says, smooth, traced } from "./phone-parts.ts";
import { body, crossScrew, eased } from "./pocket-parts.ts";

const key = "nokia-5110";
const px = traced(988, 3285, 0.04726);
const face = 11;
/** Where the back of the phone's own case is, under the pack; the back of its crown; and the back of the pack. */
const floor = -6;
const crown = -15;
const deep = -17.6;
/** The pack covers the back from the foot to here. */
const seam = 100;
const shell = "phone-navy" as const;
const silver = "console-white" as const;

const outline = smooth(mirrored(px([
  [988, 492], [1098, 494], [1248, 508], [1326, 556], [1385, 655], [1416, 780], [1435, 960], [1449, 1240], [1459, 1600], [1466, 1900], [1474, 2450], [1476, 2950], [1466, 3100], [1438, 3170],
  [1378, 3232], [1288, 3268], [1138, 3282], [988, 3287],
])), 2);

/** The part of an outline over or under a height, closed along it. */
function cut(points: readonly Point[], y: number, over: boolean): Point[] {
  const keep = (p: Point) => (over ? p[1] >= y : p[1] <= y);
  return points.flatMap((p, i): Point[] => {
    const q = points[(i + 1) % points.length];
    const crossing: Point[] = keep(p) === keep(q) ? [] : [[p[0] + ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1]), y]];
    return [...(keep(p) ? [p] : []), ...crossing];
  });
}

/** The silver panel round the display. */
const panel = smooth(px([
  [568, 1158], [650, 1102], [780, 1040], [930, 992], [1075, 963], [1195, 950], [1228, 962], [1262, 1012], [1305, 1050], [1415, 1092], [1430, 1125], [1432, 1340], [1424, 1560], [1400, 1735], [1385, 1760],
  [1262, 1805], [1180, 1895], [1140, 1980], [1100, 2055], [1070, 2066], [950, 2048], [750, 2004], [640, 1945], [612, 1800], [590, 1545], [566, 1330],
]), 3);
// the window of the display, 680 by 468 pixels of the photograph, with its corners rounded
const window_ = roundRect(32.1, 22.1, 1.3, 4).map(([x, y]): Point => [x + px([[996, 1478]])[0][0], y + px([[996, 1478]])[0][1]]);

const nokiaKey = (name: string, points: readonly Point[], says: readonly Says[] = [], more: Partial<PhoneKey> = {}): PhoneKey => ({ name, outline: smooth(px(points), 2), mat: silver, high: 1.4, says, ...more });
/** A digit and, beside it, its letters, higher on the cap as they are printed. */
const digit = (d: string, letters: string, [x, y]: Point = [0, 0]): Says[] => [{ word: d, high: 3, thick: 0.45, at: [x - letters.length * 0.55 - 0.1, y - 0.1] }, { word: letters, high: 1.8, thick: 0.22, at: [x + 1.35, y + 0.15] }];
const lean: Point = [0.95, 0.55];
const column = (points: readonly Point[], x: number, y: number): Point[] => points.map(([a, b]): Point => [a + x, b + y]);
/** The keys of the top row as traced, from the pixel of the lower crop: the left one, the middle one and the right one. */
const eggs: readonly (readonly Point[])[] = [
  [[600, 2210], [630, 2202], [700, 2213], [770, 2246], [820, 2300], [824, 2321], [790, 2336], [720, 2341], [650, 2326], [610, 2292], [595, 2240]],
  [[870, 2255], [920, 2240], [1000, 2235], [1070, 2240], [1135, 2255], [1120, 2300], [1080, 2340], [1010, 2350], [950, 2345], [905, 2315], [880, 2280]],
  [[1185, 2310], [1230, 2260], [1300, 2210], [1390, 2195], [1408, 2222], [1400, 2270], [1350, 2315], [1270, 2340], [1210, 2340], [1183, 2320]],
];
const numbers: PhoneKey[] = [
  nokiaKey("1", eggs[0], [{ word: "1", high: 3, thick: 0.45, at: [-1.8, -0.2] }, { lines: PHONE_SIGNS.mail(1.9), thick: 0.24, at: [1, -0.1] }]),
  nokiaKey("2", eggs[1], digit("2", "abc")),
  nokiaKey("3", eggs[2], digit("3", "def", lean)),
  nokiaKey("4", column(eggs[0], 8, 212), digit("4", "ghi")),
  nokiaKey("5", column(eggs[1], 3, 200), digit("5", "jkl")),
  nokiaKey("6", column(eggs[2], -6, 222), digit("6", "mno", lean)),
  nokiaKey("7", column(eggs[0], 16, 430), digit("7", "pqrs")),
  nokiaKey("8", column(eggs[1], 6, 392), digit("8", "tuv")),
  nokiaKey("9", column(eggs[2], -10, 438), digit("9", "wxyz", lean)),
  nokiaKey("star", [[648, 2910], [682, 2878], [752, 2842], [832, 2836], [842, 2860], [822, 2920], [772, 2954], [702, 2968], [662, 2954]], [{ lines: PHONE_SIGNS.star(2.4), thick: 0.4, at: [-1.3, -0.5] }, { lines: PHONE_SIGNS.plus(1.8), thick: 0.24, at: [1.3, 0.7] }]),
  nokiaKey("0", [[900, 2834], [952, 2820], [1042, 2816], [1122, 2830], [1108, 2874], [1062, 2918], [1002, 2928], [942, 2910], [912, 2872]], [{ word: "0", high: 3, thick: 0.45, at: [-1.4, 0.2] }, { lines: PHONE_SIGNS.space(1.9), thick: 0.24, at: [1.4, -0.4] }]),
  nokiaKey("hash", [[1180, 2836], [1242, 2828], [1312, 2846], [1368, 2882], [1381, 2912], [1358, 2946], [1303, 2958], [1242, 2946], [1197, 2900]], [{ lines: PHONE_SIGNS.shift(2), thick: 0.22, at: [-1.4, 0.5] }, { word: "#", high: 2.8, thick: 0.4, at: [1.2, -0.5] }]),
];

const rockerMiddle = px([[1262, 2010]])[0];
const onRocker = (x: number, y: number): Point => {
  const [a, b] = px([[x, y]])[0];
  return [a - rockerMiddle[0], b - rockerMiddle[1]];
};
const controls: PhoneKey[] = [
  nokiaKey("clear", [[640, 1920], [682, 1898], [740, 1884], [782, 1904], [818, 1962], [842, 2008], [820, 2024], [770, 2012], [700, 1980], [646, 1950]], [{ word: "C", high: 3.1, thick: 0.45, at: [-0.5, 0] }], { high: 1.3 }),
  nokiaKey("navigate", [[862, 1850], [902, 1830], [1000, 1822], [1096, 1830], [1136, 1848], [1112, 1896], [1052, 1944], [1000, 1962], [942, 1955], [890, 1908]], [{ lines: [[[-2.7, 0.25], [-1, 0.05], [1, 0], [2.7, 0.15]]], thick: 0.55, ink: "wire-blue", at: [0, 0.5] }], { high: 1.3 }),
  nokiaKey("rocker", [[1355, 1860], [1342, 1910], [1312, 1940], [1286, 1980], [1281, 2030], [1300, 2062], [1326, 2082], [1310, 2112], [1262, 2142], [1200, 2162], [1170, 2150], [1160, 2100], [1156, 2030], [1180, 1958], [1222, 1898], [1282, 1858]], [
    { lines: [[[-1.2, 0.25], [0.55, 0.6], [0.75, -1.1]]], thick: 0.5, at: onRocker(1315, 1884) },
    { lines: [[[-0.7, 1.1], [-0.45, -0.55], [1.25, -0.35]]], thick: 0.5, at: onRocker(1197, 2118) },
  ], { arms: ["up", "down"], pivot: rockerMiddle, high: 1.3 }),
];

/** The power key at the top, in its ring of the case. */
const power: PhoneKey = { name: "power", outline: oval(...px([[1268, 758]])[0], 2.6, 2.6, 24), mat: silver, high: 1.7, ink: "button-red", says: [{ lines: [Array.from({ length: 13 }, (_, i): Point => [1.3 * Math.cos((i / 12) * 2 * Math.PI), 1.3 * Math.sin((i / 12) * 2 * Math.PI)]), [[0, 0.75], [0, -0.75]]], thick: 0.34 }] };

/** The round boss over the ear with its six small holes, and the boss round the power key. */
function top(): Piece[] {
  const holes: readonly Point[] = [[995, 680], [1025, 755], [1003, 825], [930, 871], [840, 861], [786, 795]];
  return [
    plateOn(shell, oval(...px([[905, 745]])[0], 8.6, 8.4, 36), face - 0.3, face + 1.3, 1, 0.8),
    ...holes.map((at) => sheet("hole", oval(...px([at])[0], 0.5, 0.62, 6), place(0, 0, face + 1.32), { weight: 0.25, tint: true, lift: 0 })),
    plateOn(shell, oval(...px([[1268, 758]])[0], 4.3, 4.3, 28), face - 0.3, face + 0.55, 0.4, 0.5),
  ];
}

/** The waved ridges between the rows of keys, and the two bumps in them. */
function ridges(): Piece[] {
  const line: Point[] = [[610, 2368], [715, 2346], [850, 2364], [1005, 2410], [1300, 2344], [1405, 2372]];
  return [
    ...[0, 195].map((dy) => plateOn(shell, band(px(line.map(([x, y]): Point => [x, y + dy])), 0.7), face, face + 0.45, 0.25, 0.35)),
    ...[2386, 2579].map((y) => ({ ...plateOn(shell, oval(...px([[1006, y]])[0], 0.5, 0.5, 10), face, face + 0.6, 0.3, 0.35), only: "mesh" as const })),
  ];
}

/** The front of the case: everything seen from the front and its round sides, down to the floor the pack lies on. */
function front(): Piece[] {
  const cap = cut(outline, seam, true);
  return [
    body(shell, outline, floor, face, { front: 3.6, back: 0.6, steps: 4 }, place(), { weight: 1.6 }),
    body(shell, cap, crown, floor + 0.2, { back: 5, steps: 4 }, place(), { weight: 1.3 }),
    ...top(),
    plateOn("deck-well", panel, face - 0.2, face + 0.3, 0.2, 0.7),
    plateOn("grey-shade", window_, face + 0.15, face + 0.45, 0.15, 0.5),
    sheet("lcd-grey", inset(window_, 0.45), place(0, 0, face + 0.48), { weight: 0.35, tint: true, lift: 0 }),
    // the bars for the signal at the left of the display and for the charge at the right
    ...[-1, 1].flatMap((s) => [0, 1, 2, 3].map((j) => sheet("lcd-dark", roundRect(1.1 + 0.3 * j, 1.1, 0.1, 1), place(px([[996, 0]])[0][0] + s * 13.4, 76.4 + 1.7 * j, face + 0.5), { weight: 0, only: "mesh", lift: 0 }))),
    ...ridges(),
    // the stud of the case that the rocker bends round
    plateOn(shell, oval(...px([[1340, 2006]])[0], 2.1, 2.1, 24), face - 0.2, face + 1.5, 0.6, 0.6),
    // the raised oval at the foot, where a network's name was printed
    plateOn(shell, smooth(px([[680, 3120], [752, 3066], [900, 3040], [1150, 3040], [1300, 3064], [1348, 3105], [1312, 3154], [1150, 3188], [900, 3190], [752, 3160]]), 2), face, face + 0.35, 0.3, 0.6),
    ...phoneKeys([power], { face: face + 0.5, well: 0.35 }),
    ...phoneKeys(controls, { face: face + 0.3, well: 0.45 }),
    ...phoneKeys(numbers, { face, well: 0.55, wellMat: "console-night" }),
    ...vents(),
  ];
}

/** The three short slits on the right side, near the top. */
function vents(): Piece[] {
  return [0, 1, 2].map((i) => sheet("hole", roundRect(0.7, 6.5, 0.35, 2), facing.right(22.3, 94, 3 - i * 1.7), { weight: 0.3, tint: true }));
}

/** The stub antenna behind the right shoulder. */
function antenna(): Piece[] {
  return [turned("case-dusk", [[4.3, 108], [4.3, 126], [3.8, 128], [3.8, 143], [3.2, 144.6], [1.8, 145]], place(15.6, 0, -9), { weight: 1.1 }, 18, 14)];
}

/** The plug sockets and the contacts for a desk stand in the foot. */
function foot(): Piece[] {
  return [
    sheet("hole", oval(0, 0, 1.7, 1.7, 16), facing.bottom(-9, -0.02, 2), { weight: 0.4 }),
    sheet("hole", roundRect(12, 3.4, 1.2, 3), facing.bottom(4, -0.02, 2), { weight: 0.4 }),
    ...[-0.5, 1.5, 3.5, 5.5, 7.5].map((x) => sheet("gold", roundRect(0.8, 2.4, 0.2, 2), facing.bottom(x, -0.06, 2), { weight: 0, only: "mesh" })),
  ];
}

/** What the pack covers: the contacts at the top, the maker's plate (blank), four screws and the slot for the card. */
function bay(): Piece[] {
  const rear = (x: number, y: number, z = floor - 0.02) => facing.back(x, y, z);
  return [
    ...[-12.5, 12.5].flatMap((x) => [
      sheet("case-dusk", roundRect(8.4, 6.6, 0.8, 2), rear(x, 93), { weight: 0.5 }),
      ...[-1.7, 1.7].map((dx) => bar("gold", 1.7, 5, 1.6, 0.4, place(x + dx, 93, floor - 0.8), { weight: 0.3, plain: true }, 1)),
    ]),
    stud("gold", 1, 0.4, 0.15, rear(0, 87), { weight: 0.3, only: "mesh" }, 12),
    sheet("deck-white", roundRect(27, 17, 1.2, 3), rear(0, 70, floor - 0.04), { weight: 0.4 }),
    sheet("deck-white", roundRect(33, 22, 1, 3), rear(0, 28, floor - 0.04), { weight: 0.4 }),
    ...[0, 1, 2, 3, 4, 5].map((i) => sheet("case-ink", roundRect(i % 3 === 0 ? 24 : 27, 0.9, 0.2, 1), rear(0, 35 - i * 2.8, floor - 0.08), { weight: 0, tint: true })),
    ...[[-17, 51], [17, 51], [-17, 9], [17, 9]].flatMap(([x, y]) => crossScrew(place(x, y, floor).multiply(place(0, 0, 0, 0, 180, 0)), 1.4)),
    ...[-6, -3.6, -1.2, 1.2, 3.6, 6].map((x) => bar("gold", 1.1, 5.4, 0.8, 0.3, place(x, 7, floor - 0.3), { weight: 0, only: "mesh" }, 1)),
  ];
}

/** The pack: the whole back under the crown. It lies on the phone's floor and slides off towards the foot. */
export function nokia5110Battery(): Gadget {
  const plan = cut(outline, seam - 0.4, false);
  const inner = facing.back(0, 0, floor - 0.1);
  return {
    pieces: [
      solid("case-dusk", eased(plan, deep, floor - 0.06, { back: 5, front: 0.4, steps: 4 }), place(), { weight: 1.6, line: eased(plan, deep, floor - 0.06) }),
      // the catch at the foot of the back
      plateOn("matte-black", smooth([[-7, 4], [7, 4], [8, 7], [7, 10], [-7, 10], [-8, 7]], 3), deep - 0.5, deep + 0.3, 0.3, 0.5),
      // what faces the phone: two contacts at its top, our own label and the seat of the catch
      ...[-12.5, 12.5].flatMap((x) => [-1.8, 1.8].map((dx) => sheet("gold", roundRect(2.9, 7, 0.3, 1), facing.front(x + dx, 93, floor - 0.02), { weight: 0.3, tint: true }))),
      sheet("deck-white", roundRect(23, 30, 1.4, 3), facing.front(0, 66, floor), { weight: 0.3, only: "mesh" }),
      ...[0, 1, 2, 3].map((i) => sheet("button-blue", roundRect(17 - 2 * i, 1.6, 0.3, 1), facing.front(0, 74 - i * 4.4, floor + 0.03), { weight: 0, only: "mesh" })),
      sheet("case-ink", roundRect(1, 1, 0.1, 1), inner, { weight: 0, only: "mesh" }),
    ],
  };
}

export function nokia5110(_lay?: unknown, state?: DeviceState): Doored {
  // the bay is drawn only when something lets it be seen
  const bare = state?.with?.battery === "none" || openOf(state, "battery") > 0;
  const model: Doored = { pieces: [...front(), ...antenna(), ...foot(), ...bay().map((p) => (bare ? p : { ...p, only: "mesh" as const }))] };
  fitted(model, new THREE.Matrix4(), nokia5110Battery(), "battery", state, key);
  const places = placesOf(key);
  for (const door of model.doors ?? []) door.behind = places[door.name].behind;
  return model;
}
