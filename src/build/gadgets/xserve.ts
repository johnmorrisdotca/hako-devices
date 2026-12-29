// The Xserve and Xserve RAID, built from a row (xserve-rows.ts): the case and the front plate with its thumb screws, the keys and lamps, the vents, the drive trays, and on the Intel ones the sockets at the back.
// Sizes as the maker's pages give them. Places measured from straight pictures of the fronts and from a photograph of the back of the early 2008 one.
// The other backs follow the sockets and their order in the maker's developer notes and RAID service guide; their places are approximate. No page read shows the first Xserve's back.
import { trays, type XserveRow, XSERVES } from "../../xserve-rows.ts";
import { type Door, doorOf, type Making, opens } from "../doors.ts";
import { atHeight, bar, circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood } from "../solid.ts";
import { letter } from "./controllers.ts";
import { mainsSocket, netSocket, usbSocket } from "./parts.ts";

/** How wide the case is (the RAID's is narrower), and how wide the front plate with its ears is for a 19 inch rack. */
const [WIDE, NARROW, PLATE] = [447, 432, 482.6];
const height = (row: XserveRow) => (row.front === "raid" ? 133 : 44);

/** A drive tray: its face with the two lamps, and behind it, once drawn out, the carrier. */
function tray(row: XserveRow, [x0, x1]: readonly [number, number], F: number, out: boolean): Piece[] {
  const raid = row.front === "raid";
  const [y, high] = raid ? [63, 108] : [14.4, 25];
  const [x, wide] = [(x0 + x1) / 2, x1 - x0 - (raid ? 4.4 : 2.4)];
  const at = (u: number, v: number, lift: number) => facing.front(u, v, F + lift);
  const face: Piece[] = [
    sheet("hole", roundRect(wide + 2, high + 2.4, 1.4, 2), at(x, y, 0.06), { weight: 0.3, only: raid ? "mesh" : undefined }),
    pushed("rack-alu", roundRect(wide - 1.8, high - 1.4, 1, 2), 2, 0.6, at(x, y, 0), { weight: 1 }),
    ...(raid
      ? [sheet("led-power", circle(1.8, 12), at(x + 3, y + high / 2 - 7, 2.05), { weight: 0.3 }), sheet("hole", circle(1, 10), at(x - 7, y + high / 2 - 7, 2.05), { weight: 0, only: "mesh" })]
      : [sheet("led-power", roundRect(2, 3.6, 1, 4), at(x - wide / 2 + 6, y + 7, 2.05), { weight: 0.3 }), sheet("hole", circle(0.9, 10), at(x - wide / 2 + 5, y - 4, 2.05), { weight: 0 })]),
  ];
  if (!out) return face;
  return [...face, ...[-1, 1].map((s) => bar("plastic-char", 1.2, high - 4, 112, 0.3, place(x + s * (wide / 2 - 2), y, F - 56), { weight: 0.6 })), bar("plastic-char", wide - 4, 1.2, 112, 0.3, place(x, y - high / 2 + 2, F - 56), { weight: 0.6 })];
}

/** The front plate's raised lips round the drive trays, so that each tray sits in a hollow of its own. */
function frames(row: XserveRow, F: number): Piece[] {
  const [y, high] = row.front === "raid" ? [63, 108] : [14.4, 25];
  const spans = trays(row.front);
  const lip = (w: number, h: number, x: number, up: number) => bar("rack-alu", w, h, 3, 0.6, place(x, up, F + 1), { weight: 0, only: "mesh" }, 1);
  // trays that touch share one long lip above and below
  const runs = spans.reduce<[number, number][]>((all, [x0, x1]) => {
    const last = all.at(-1);
    if (last && x0 - last[1] < 3) last[1] = x1;
    else all.push([x0, x1]);
    return all;
  }, []);
  return runs.flatMap(([x0, x1]) => [-1, 1].map((s) => lip(x1 - x0, 1.1, (x0 + x1) / 2, y + (s * (high + 2.6)) / 2)));
}

/** The round keys at the left, the socket beside them and the lamps. */
function keys(row: XserveRow, F: number): Piece[] {
  const raid = row.front === "raid";
  const v = raid ? 125 : 35;
  const at = (u: number, up: number, lift = 0.06) => facing.front(u, up, F + lift);
  const xs = raid ? [-190, -174, -157] : row.front === "cluster" ? [-211, -195, -178] : [-206, -190, -173];
  const press = (name: string) => ({ weight: 0.7, group: "buttons", press: { names: [name], travel: 0.8 } });
  const keyed = xs.flatMap((x, i): Piece[] => [
    sheet("hole", circle(5, 24), at(x, v), { weight: 0.4 }),
    pushed("alu", circle(4.5, 24), 1.6, 0.6, at(x, v, 0), press(["power", "system", "alert"][i])),
    // the sign on the key: power, the lock, and the warning triangle
    ...(i === 0
      ? [sheet("plastic-char", circle(2.2, 20), at(x, v, 1.65), { holes: [circle(1.5, 20)], weight: 0 }), sheet("plastic-char", roundRect(0.8, 2.6, 0.3, 1), at(x, v + 1.8, 1.7), { weight: 0 })]
      : i === 1
        ? [sheet("plastic-char", roundRect(3.6, 2.6, 0.5, 2), at(x, v - 0.6, 1.65), { weight: 0 }), sheet("plastic-char", circle(1.4, 16, 0, 0), at(x, v + 1, 1.65), { holes: [circle(0.8, 16)], weight: 0 })]
        : [sheet("plastic-char", [[-2.6, -1.8], [2.6, -1.8], [0, 2.6]], at(x, v, 1.65), { holes: [[[-1.3, -1.1], [1.3, -1.1], [0, 1.1]]], weight: 0 })]),
  ]);
  if (raid) {
    const lamps = [-128, -122, -115, -108, 104, 110, 117, 124].map((x) => sheet("led-power", circle(1.3, 10), at(x, 122), { weight: 0.3 }));
    return [...keyed, ...lamps];
  }
  return [
    ...keyed,
    ...(row.usb
      ? [sheet("steel", roundRect(14, 6, 0.6, 2), at(-152, v), { weight: 0.5 }), sheet("hole", roundRect(12.4, 4.6, 0.4, 2), at(-152, v, 0.1), { weight: 0 }), sheet("plastic-char", roundRect(10.6, 1.6, 0.2, 1), at(-152, v - 1, 0.15), { weight: 0 })]
      : [sheet("plastic-white", roundRect(14, 9, 4, 6), at(-153, v), { weight: 0.5 }), sheet("hole", [[-5, -2.6], [3, -2.6], [5, -0.8], [5, 0.8], [3, 2.6], [-5, 2.6]], at(-153, v, 0.1), { weight: 0.3 })]),
    ...[38, 33].map((y) => sheet("led-power", circle(1.4, 10), at(-133, y), { weight: 0.3 })),
    ...[0, 1].flatMap((r) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => sheet("hole", roundRect(1.6, 1.6, 0.4, 1), at(-124 + i * 4, 37 - r * 4.6), { weight: 0 }))),
  ];
}

/** The slots in the front plate that let the air in, and the drive at the right. */
function vents(row: XserveRow, F: number): Piece[] {
  const at = (u: number, up: number, lift = 0.06) => facing.front(u, up, F + lift);
  const run = (from: number, to: number, up: number, high: number, only?: "mesh") => Array.from({ length: Math.floor((to - from) / 3.6) + 1 }, (_, i) => sheet("hole", roundRect(1.5, high, 0.7, 3), at(from + i * 3.6, up), { weight: 0.2, only }));
  if (row.front === "raid") {
    return [
      ...run(-95, -42, 123, 7), ...run(37, 92, 123, 7),
      // the two rows of holes down the middle, the lamps under them and the trays' numbers
      ...[-6, 4].flatMap((x) => Array.from({ length: 20 }, (_, i) => sheet("hole", circle(1.1, 8), at(x, 108 - i * 4.4), { weight: 0.2, only: i % 2 ? "mesh" : undefined }))),
      ...[-6, 4].map((x) => sheet("led-power", circle(1.6, 10), at(x, 15), { weight: 0.3 })),
      ...trays("raid").map(([x0, x1], i): Piece => ({ ...letter("plastic-char", String(i + 1), 4, 0.6, at((x0 + x1) / 2, 5, 0.1), { step: 3.2 }), only: "mesh" })),
    ];
  }
  // the line drawing keeps two of the cluster node's four rows
  if (row.front === "cluster") return [34.5, 27.5, 19.5, 11.5].flatMap((up, i) => [...run(-94, -26, up, 5.6, i % 2 ? "mesh" : undefined), ...run(38, 222, up, 5.6, i % 2 ? "mesh" : undefined)]);
  const slats = [...run(-94, -11, 35, 8), ...run(11, 80, 35, 8)];
  // the first one has a tray door with its eject sign where the later ones have a slot
  if (row.front === "first") return [...slats, sheet("hole", roundRect(129, 14, 1, 2), at(154, 35), { holes: [roundRect(128, 13, 0.8, 2)], weight: 0.5 }), sheet("plastic-char", [[-2.4, 0], [2.4, 0], [0, 2.6]], at(155, 35.4, 0.1), { weight: 0 }), sheet("plastic-char", roundRect(4.8, 1.2, 0.3, 1), at(155, 33.8, 0.1), { weight: 0 })];
  return [...slats, sheet("steel", roundRect(128, 5, 2.4, 6), at(154, 37), { weight: 0.5 }), sheet("hole", roundRect(125, 2.2, 1.1, 6), at(154, 37, 0.1), { weight: 0 })];
}

/** A place on the back, read from behind: across from the middle, up from the foot. */
type Behind = (u: number, up: number, lift?: number) => ReturnType<typeof place>;

/** The inlet of a server's mains lead, with its three pins. */
const inlet = (at: Behind, u: number, up: number): Piece[] => [
  sheet("plastic-char", roundRect(30, 26, 2, 2), at(u, up), { weight: 0.6 }),
  sheet("hole", [[-11, -8], [11, -8], [11, 4], [7, 9], [-7, 9], [-11, 4]], at(u, up, 0.16), { weight: 0.3 }),
  ...([[-6, -1], [0, 3], [6, -1]] as const).map(([x, y]) => sheet("steel", roundRect(2, 5, 0.3, 1), at(u + x, up + y, 0.22), { weight: 0 })),
];
/** A round fan behind its opening: a ring of blades and a bare hub. */
const fan = (at: Behind, u: number, up: number, r: number): Piece[] => [
  sheet("hole", circle(r, 36), at(u, up), { weight: 0.6 }),
  ...Array.from({ length: 11 }, (_, i) => sheet("plastic-grey", roundRect(r * 0.42, r * 0.34, 0.6, 1), at(u, up, 0.2).multiply(place(0, 0, 0, 0, 0, (i * 360) / 11)).multiply(place(0, r * 0.74, 0)), { weight: 0.2 })),
  sheet("steel", circle(r * 0.46, 28), at(u, up, 0.2), { weight: 0.3 }),
];
/** Six-sided vent holes, row on row; the line drawing keeps every other row. */
const hexes = (at: Behind, x0: number, x1: number, y0: number, rows: number): Piece[] =>
  Array.from({ length: rows }, (_, r) => Array.from({ length: Math.floor((x1 - x0) / 6.4) + 1 }, (_, i) => sheet("hole", circle(2.8, 6), at(x0 + i * 6.4 + (r % 2) * 3.2, y0 + r * 5.4), { weight: 0.15, only: r % 2 ? "mesh" : undefined }))).flat();
const serial = (at: Behind, u: number, up: number): Piece[] => [
  sheet("steel", [[-15, -1], [-12, -5], [12, -5], [15, -1], [15, 1], [12, 5], [-12, 5], [-15, 1]], at(u, up), { weight: 0.5 }),
  sheet("hole", [[-8, 3], [-6.5, -3], [6.5, -3], [8, 3]], at(u, up, 0.16), { weight: 0.2 }),
  ...[-11.5, 11.5].map((x) => sheet("hole", circle(1.4, 10), at(u + x, up, 0.16), { weight: 0 })),
];
/** A FireWire 800 socket: squarish, with its key at the top. */
const fireWire = (at: Behind, u: number, up: number): Piece[] => [
  sheet("steel", roundRect(12, 11, 0.8, 2), at(u, up), { weight: 0.5 }),
  sheet("hole", [[-4.4, -3.8], [4.4, -3.8], [4.4, 2.2], [2, 2.2], [2, 4], [-2, 4], [-2, 2.2], [-4.4, 2.2]], at(u, up, 0.16), { weight: 0 }),
];
const screwHead = (at: Behind, u: number, up: number, r = 7): Piece[] => [
  pushed("steel", circle(r, 24), 4, 1, at(u, up, 0), { weight: 0.8 }),
  sheet("hole", roundRect(r * 1.2, 1.4, 0.5, 1), at(u, up, 4.05).multiply(place(0, 0, 0, 0, 0, 45)), { weight: 0.3 }),
];

/** The G4 and G5 ones: the inlet and fan at the left, the sockets along the foot, the card openings at the right. */
function powerPcBack(row: XserveRow, at: Behind): Piece[] {
  const g5 = row.back === "g5";
  const card = (u: number, up: number, wide: number) => [
    sheet("hole", roundRect(wide + 1.6, 16.6, 1, 2), at(u, up), { weight: 0.5 }),
    pushed("steel", roundRect(wide, 15, 1, 2), 1, 0.5, at(u, up, 0), { weight: 0.3 }, 2),
  ];
  const usb = (u: number) => usbSocket(at(u, 15, 0).multiply(place(0, 0, 0, 0, 0, 90)));
  const sockets = g5
    ? [
      // two network sockets stacked, then the light's button, the serial socket, FireWire and USB
      ...netSocket(at(-94, 29)), ...netSocket(at(-94, 13)),
      ...hexes(at, -78, -54, 8, 6), ...hexes(at, -28, 106, 28, 3),
      sheet("steel", circle(3.6, 18), at(-42, 11), { weight: 0.5 }),
      ...serial(at, -10, 11),
      ...fireWire(at, 17, 11), ...fireWire(at, 34, 11),
      ...usb(58), ...usb(68),
    ]
    : [
      ...netSocket(at(-101, 11)),
      // the card at the upper left: a second network socket on the slot load one
      ...card(-64, 31, 122),
      ...(row.back === "g4" ? netSocket(at(-77, 31, 1.1)) : []),
      ...hexes(at, -88, -56, 7, 2),
      sheet("steel", circle(3.6, 18), at(-48, 11), { weight: 0.5 }),
      ...fireWire(at, -33, 11), ...fireWire(at, -15, 11),
      ...usb(8), ...usb(19),
      ...screwHead(at, 21, 33, 6),
      ...hexes(at, 33, 72, 24, 3), ...serial(at, 52, 11),
    ];
  return [
    ...inlet(at, -198, 22),
    ...fan(at, -149, 22, 19),
    ...[9, 15, 21].map((y) => sheet("hole", roundRect(3, 3, 0.4, 1), at(-123, y), { weight: 0 })),
    ...sockets,
    ...card(137, 31, 114), ...card(137, 12, 114),
    // the video socket of the card in the slot load one
    ...(row.back === "g4" ? [sheet("usb-blue", [[-9, 4], [-7.5, -4], [7.5, -4], [9, 4]], at(116, 12, 1.1), { weight: 0.4 }), sheet("hole", roundRect(11, 4, 1, 2), at(116, 12, 1.2), { weight: 0 })] : []),
    ...screwHead(at, 209, 15, 8),
  ];
}

/** The RAID one: a power supply at each side with a battery bay over it, and between them two controllers with two cooling modules. */
function raidBack(at: Behind): Piece[] {
  const panel = (u: number, up: number, wide: number, high: number) => [
    sheet("hole", roundRect(wide, high, 1.6, 2), at(u, up), { weight: 0.6 }),
    pushed("steel", roundRect(wide - 2, high - 2, 2, 2), 2.4, 1, at(u, up, 0), { weight: 0, only: "mesh" }, 1),
  ];
  // what sits on a panel stands on its face
  const on: Behind = (u, up, lift = 0.1) => at(u, up, lift + 2.4);
  const supply = (s: number) => [
    ...panel(s * 151, 58, 126, 106),
    ...fan(on, s * 151 - 18, 52, 34),
    ...inlet(on, s * 151 + 39, 34),
    ...[0, 1, 2].map((i) => sheet("led-power", circle(1.4, 10), on(s * 151 + 31 + i * 8, 72, 0.3), { weight: 0.3 })),
    ...panel(s * 151, 122, 126, 18),
    ...[-40, 40].map((x) => sheet("plastic-grey", roundRect(7, 12, 1, 2), on(s * 151 + x, 122, 0.3), { weight: 0.3 })),
  ];
  const controller = (up: number) => [
    ...panel(0, up, 150, 25),
    ...serial(on, -26, up), ...netSocket(on(6, up)),
    sheet("steel", roundRect(16, 11, 1, 2), on(34, up, 0.3), { weight: 0.5 }),
    sheet("hole", roundRect(12, 7, 0.6, 2), on(34, up, 0.4), { weight: 0 }),
  ];
  const cooling = (up: number) => [...panel(0, up, 150, 39), ...hexes(on, -62, 58, up - 13, 5)];
  return [
    ...supply(-1), ...supply(1),
    ...controller(119), ...cooling(86), ...cooling(46), ...controller(13),
    // the latches of the four modules
    ...[-82, 82].flatMap((x) => [119, 86, 46, 13].map((up) => pushed("alu", roundRect(9, 22, 2, 2), 5, 1, at(x, up, 0), { weight: 0.5 }, 2))),
    // the button panel at the top of the left side, and the one that switches it on at the right
    ...[-108, -96, 98].flatMap((x) => [sheet("hole", circle(4.6, 20), on(x, 122, 0.1), { weight: 0.4 }), pushed("alu", circle(3.6, 14), 1.6, 0.6, on(x, 122, 0), { weight: 0, only: "mesh" }, 1)]),
    ...[-6, 0, 6, 12].map((x) => sheet("led-power", circle(1.2, 8), on(158 + x, 122), { weight: 0.2 })),
  ];
}

/** The back of the Intel ones, read from behind: the lit sockets along the foot, the two grilles above and the power supply at the right. */
function intelBack(row: XserveRow, at: Behind): Piece[] {
  const grille = (x0: number, x1: number, y0: number, rows: number) => Array.from({ length: rows }, (_, r) => Array.from({ length: Math.floor((x1 - x0) / 7) }, (_, i) => sheet("hole", circle(3, 6), at(x0 + i * 7 + (r % 2) * 3.5, y0 + r * 5.6), { weight: 0.2 }))).flat();
  const fw = (x: number) => [sheet("steel", roundRect(11.5, 8, 1, 2), at(x, 11), { weight: 0.5 }), sheet("hole", roundRect(9.6, 6, 1.6, 2), at(x, 11, 0.16), { weight: 0 })];
  const video = row.back === "mini-dvi" ? roundRect(13, 7, 0.8, 2) : [[-3.8, -2.6], [3.8, -2.6], [3.8, 1.4], [2.4, 2.6], [-2.4, 2.6], [-3.8, 1.4]] as Point[];
  return [
    sheet("steel", circle(3.6, 18), at(-212, 11), { weight: 0.5 }),
    sheet("steel", [[-12, 5], [-10, -5], [10, -5], [12, 5]], at(-192, 11), { weight: 0.5 }),
    sheet("hole", [[-7, 3.2], [-6, -3.2], [6, -3.2], [7, 3.2]], at(-192, 11, 0.16), { weight: 0 }),
    ...[-205, -179].map((x) => sheet("steel", circle(2.4, 12), at(x, 11, 0.16), { weight: 0.3 })),
    sheet("steel", video, at(-162, 11), { weight: 0.5 }),
    sheet("hole", inset(video, 1), at(-162, 11, 0.16), { weight: 0 }),
    ...netSocket(at(-82, 11)), ...netSocket(at(-65, 11)),
    ...fw(10), ...fw(28),
    ...[48, 58].flatMap((x) => usbSocket(at(x, 13, 0).multiply(place(0, 0, 0, 0, 0, 90)))),
    ...grille(-148, -94, 4, 4), ...grille(-48, -4, 4, 4),
    ...grille(-176, -55, 26, 3), ...grille(-6, 70, 26, 3),
    ...[-200, 79].map((x) => pushed("steel", circle(9, 24), 4, 1, at(x, 30, 0), { weight: 0.8 })),
    // the power supply with its fan and inlet, and the empty bay beside it
    sheet("hole", roundRect(84, 40, 1.5, 2), at(131, 22), { holes: [roundRect(83, 39, 1, 2)], weight: 0.6 }),
    sheet("hole", circle(17, 36), at(114, 22), { weight: 0.5 }),
    ...[15, 9].map((r) => sheet("steel", circle(r, 32), at(114, 22, 0.2), { holes: [circle(r - 1.4, 32)], weight: 0.3 })),
    sheet("steel", roundRect(34, 1.4, 0.6, 1), at(114, 22, 0.25), { weight: 0 }),
    ...mainsSocket(at(150, 20)),
    sheet("hole", roundRect(48, 40, 1.5, 2), at(198, 22), { holes: [roundRect(47, 39, 1, 2)], weight: 0.6 }),
  ];
}

function back(row: XserveRow): Piece[] {
  if (!row.back) return [];
  const B = -row.deep / 2;
  const at: Behind = (u, up, lift = 0.1) => facing.back(0, 0, B - lift).multiply(place(u, up, 0));
  if (row.back === "raid") return raidBack(at);
  if (row.back === "g4" || row.back === "g4-node" || row.back === "g5") return powerPcBack(row, at);
  return intelBack(row, at);
}

const body = (row: XserveRow): Making => (_lay, state) => {
  const [H, D] = [height(row), row.deep];
  const F = D / 2;
  const floor = roundRect(row.front === "raid" ? NARROW : WIDE, D - 6, 2, 3).map(([x, z]): Point => [x, z - 3]);
  const ring = (y: number, by: number) => atHeight(inset(floor, by), y);
  const pieces: Piece[] = [
    solid("rack-alu", skin([ring(0.4, 2.2), ring(1, 0.8), ring(2.6, 0), ring(H - 2.8, 0), ring(H - 1.2, 0.8), ring(H - 0.6, 2.2)], 40), place(), { weight: 1.7 }),
    bar("rack-alu", PLATE, H - 0.6, 6, 1.4, place(0, H / 2, F - 3), { weight: 1.6 }),
    ...[-1, 1].flatMap((s) => {
      const at = facing.front(s * (row.front === "raid" ? 232 : 234), row.front === "raid" ? 68 : 21, F);
      return [pushed("steel", circle(6.6, 28), 6, 1.2, at, { weight: 0.8 }), sheet("hole", roundRect(8, 1.6, 0.6, 1), at.clone().multiply(place(0, 0, 6.05, 0, 0, 40)), { weight: 0.3 })];
    }),
    ...frames(row, F),
    ...keys(row, F),
    ...vents(row, F),
    ...back(row),
    // the two dark openings between the three bays
    ...(row.front === "three" ? [-85, 80.5].flatMap((x) => [sheet("hole", roundRect(47, 22, 1, 2), facing.front(x, 14.4, F + 0.12), { weight: 0.3 }), ...[-1, 1].flatMap((s) => [bar("alu", 51, 2.2, 3, 0.9, place(x, 14.4 + s * 11.9, F + 1), { weight: 0.5 }), bar("alu", 2.2, 24, 3, 0.9, place(x + s * 24.4, 14.4, F + 1), { weight: 0.5 })])]) : []),
  ];
  // the lid, a step proud of the case behind the front, and the screws let into each side
  const side = (row.front === "raid" ? NARROW : WIDE) / 2;
  pieces.push(stood("rack-alu", roundRect(2 * side - 12, D - 52, 4, 3).map(([x, z]): Point => [x, z + 17]), 0.9, 0.45, place(0, H - 0.6, 0), { weight: 0.5 }, 2));
  for (const s of [-1, 1])
    pieces.push(...[0.34, 0.1, -0.16, -0.4].flatMap((t) => {
      const at = place(s * side, H / 2, t * D, 0, s * 90, 0);
      return [pushed("alu", circle(3.4, 12), 1, 0.5, at, { weight: 0, only: "mesh" }, 1), sheet("hole", roundRect(3.6, 0.9, 0.3, 1), at.clone().multiply(place(0, 0, 1.02, 0, 0, 45)), { weight: 0, only: "mesh" })];
    }));
  const doors: Door[] = [];
  trays(row.front).forEach((span, i) => {
    const name = `tray-${i + 1}`;
    // behind a tray that is drawn out: its empty bay
    if (opens(state, name)) {
      pieces.push(sheet("hole", roundRect(span[1] - span[0] - 0.2, row.front === "raid" ? 109.4 : 26.4, 1.2, 2), facing.front((span[0] + span[1]) / 2, row.front === "raid" ? 63 : 14.4, F + 0.03), { weight: 0.3 }));
      doors.push(doorOf(row.key, name, state, { pieces: tray(row, span, F, true) }));
    } else pieces.push(...tray(row, span, F, false));
  });
  return { pieces, doors, prints: [{ id: "top", at: [0, H + 0.3, 0], turn: [-90, 0, 0], w: 160, h: 60 }] };
};

export const XSERVE_GADGETS: Readonly<Record<string, Making>> = Object.fromEntries(XSERVES.map((row) => [row.key, body(row)]));
