// An upright arcade cabinet, a coin laundry's washing machine and an office water cooler. Our own designs of ordinary kinds, with no real game and no maker's name; data/drawn-from.json says which
// followed a photograph. Millimetres: x across from the middle, y up from the floor, z towards the reader.
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as THREE from "three";
import { cut, type Frame, on, sevenBar, upTo } from "../clock/parts.ts";
import { doorOf, type Making, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { turning } from "../moving-nodes.ts";
import { bar, circle, dots, facing, grid, lit, type Piece, place, type Point, pushed, roundRect, sheet, solid, type Solid, stood, stud, turned, wire } from "../solid.ts";
import { printed } from "./printed.ts";
import { back, chip, hoop, louvres, lying, quiet } from "./projector-parts.ts";

/** The side of the cabinet, [z, y], anticlockwise as seen from its right side turned to face the reader's right. */
const SIDE: readonly Point[] = [[-390, 0], [310, 0], [330, 90], [330, 770], [398, 812], [398, 866], [262, 946], [236, 990], [120, 1392], [128, 1424], [262, 1556], [282, 1590], [268, 1748], [240, 1780], [-390, 1780]];
/** Where a board between two points of that side is, facing out: its frame, its middle at the origin, and its height. */
function board([z0, y0]: Point, [z1, y1]: Point): { at: Frame; long: number } {
  const angle = (Math.atan2(z1 - z0, y1 - y0) * 180) / Math.PI;
  return { at: place(0, (y0 + y1) / 2, (z0 + z1) / 2, angle, 0, 0), long: Math.hypot(z1 - z0, y1 - y0) };
}
/** A stripe across a side board: what lies between two slanting lines, cut to the board. */
function stripe(low: number, wide: number): Point[] {
  const inside = (p: Point, q: Point, keep: (p: Point) => number): Point[] => {
    const [a, b] = [keep(p), keep(q)];
    const at: Point = [p[0] + ((q[0] - p[0]) * a) / (a - b), p[1] + ((q[1] - p[1]) * a) / (a - b)];
    return a >= 0 ? (b >= 0 ? [q] : [at]) : b >= 0 ? [at, q] : [];
  };
  let points: Point[] = SIDE.map(([z, y]): Point => [z * 0.985, 890 + (y - 890) * 0.992]);
  for (const keep of [([z, y]: Point) => y - z * 1.15 - low, ([z, y]: Point) => low + wide - y + z * 1.15]) points = points.flatMap((p, i) => inside(p, points[(i + 1) % points.length], keep));
  return points;
}

export const arcadeCabinet: Making = () => {
  const flip = (points: readonly Point[]): Point[] => [...points].map(([z, y]): Point => [-z, y]).reverse();
  const side = (k: -1 | 1): Piece[] => {
    // on the right side of the cabinet forward is to the left of who looks at it
    const at = facing[k > 0 ? "right" : "left"](k * 306, 0, 0);
    const face = (points: readonly Point[]) => (k > 0 ? flip(points) : [...points]);
    const paint = (mat: Material, low: number, wide: number): Piece => sheet(mat, face(stripe(low, wide)), on(at, 0, 0, 14), { weight: 0, tint: true, lift: 0.3 });
    return [
      pushed("arcade-side", face(SIDE), 14, 0, at, { weight: 2 }), wire("arcade-trim", [...SIDE, SIDE[0]].flatMap(([z, y], i, all): [number, number, number][] => {
        const next = all[i + 1];
        return next ? [[k * 313, y, z], [k * 313, y + (next[1] - y) * 0.04, z + (next[0] - z) * 0.04], [k * 313, y + (next[1] - y) * 0.96, z + (next[0] - z) * 0.96]] : [[k * 313, y, z]];
      }), 8.4, { only: "mesh" }, 130, 5),
      paint("arcade-red", 420, 120), paint("arcade-orange", 566, 84), paint("arcade-trim", 676, 52), paint("arcade-cream", 752, 26),
    ];
  };
  const wall = (mat: Material, a: Point, b: Point, more: { deep?: number } = {}): Piece => {
    const { at, long } = board(a, b);
    return bar(mat, 612, long, more.deep ?? 16, 0, on(at, 0, 0, -(more.deep ?? 16) / 2 - 6), { weight: 1.2 });
  };
  const deck = board([398, 866], [262, 946]);
  const panel = on(deck.at, 0, 0, -6);
  const screen = board([236, 990], [120, 1392]);
  const sign = board([282, 1590], [268, 1748]);
  const top = on(sign.at, 0, 0, -6);
  // the bulge of a picture tube: a face whose middle stands out
  const [sw, sh] = [452, 339];
  const tube = new THREE.PlaneGeometry(sw, sh, 20, 16);
  const p = tube.getAttribute("position");
  for (let i = 0; i < p.count; i++) p.setZ(i, 16 * (1 - (p.getX(i) / sw * 2) ** 2) * (1 - (p.getY(i) / sh * 2) ** 2));
  tube.computeVertexNormals();
  const glassy = on(screen.at, 0, 0, -44);
  const push = (name: string, x: number, y: number, mat: Material, r = 15): Piece[] => [lying("plastic-black", [[r + 5, 0], [r + 5, 2], [r + 3, 4], [r + 0.6, 4], [r + 0.6, 1]], on(panel, x, y), { only: "mesh" }, 24), stud(mat, r, 7, 2, on(panel, x, y), { weight: 0.7, press: { names: [name], travel: 3 } }, 20)];
  const slot = (x: number): Piece[] => [
    pushed("clock-steel", roundRect(74, 112, 6), 5, 1.4, facing.front(x, 566, 326), { weight: 1 }), chip("plastic-black", roundRect(46, 58, 4), 8, 2, facing.front(x, 582, 326), { weight: 0.7 }), sheet("arcade-coin", roundRect(38, 48, 3), facing.front(x, 582, 334), { weight: 0.5, tint: true }),
    ...printed("arcade-sign-word", "INSERT", 5.4, facing.front(x, 596, 334.2), { only: "mesh" }), ...printed("arcade-sign-word", "COIN", 5.4, facing.front(x, 587, 334.2), { only: "mesh" }), sheet("hole", roundRect(3.4, 24, 1), facing.front(x + 10, 571, 334.2), { weight: 0.5, tint: true }),
    sheet("hole", roundRect(40, 22, 3), facing.front(x, 528, 331), { weight: 0.6, lift: 0.2 }), bar("clock-steel", 36, 14, 1, 1, place(x, 526, 333, 18, 0, 0), { only: "mesh" }),
  ];
  const ray = (k: number): Point[] => { const [a, b] = [(Math.PI * k) / 14, (Math.PI * (k + 0.5)) / 14]; const far = (t: number): Point => { const s = Math.min(292 / Math.max(Math.abs(Math.cos(t)), 0.001), 142 / Math.max(Math.sin(t), 0.001)); return [s * Math.cos(t), -70 + s * Math.sin(t)]; }; return [[0, -70], far(a), far(b)]; };
  return {
    pieces: quiet([
      ...side(1), ...side(-1),
      // the boards between the sides: the foot, the lower front, the lip and the deck of the controls, the speaker's board, the sign, the top and the back
      bar("plastic-black", 612, 84, 16, 0, place(0, 46, 300), { weight: 1 }), wall("arcade-board", [330, 90], [330, 770]), wall("arcade-board", [330, 770], [398, 812]), wall("arcade-side", [398, 812], [398, 866]), wall("arcade-board", [398, 866], [262, 946]), wall("arcade-board", [262, 946], [236, 990]),
      wall("arcade-board", [128, 1424], [262, 1556]), wall("arcade-board", [268, 1748], [240, 1780]), bar("arcade-board", 612, 16, 620, 0, place(0, 1766, -76), { weight: 1.4 }), bar("arcade-board", 612, 1752, 14, 0, place(0, 890, -378), { weight: 1.4 }),
      ...louvres("arcade-board", 420, 120, 8, facing.back(0, 1540, -385), { out: 6 }),
      // the picture tube behind its smoked glass, and the bezel round it
      pushed("plastic-black", roundRect(612, screen.long, 0), 4, 0, on(screen.at, 0, 0, -62), { weight: 1 }), cut("arcade-board", roundRect(612, screen.long, 0), [roundRect(sw + 26, sh + 26, 30, 6)], 5, on(screen.at, 0, 0, -20), { weight: 1.2 }), cut("plastic-gloss", roundRect(sw + 26, sh + 26, 30, 6), [roundRect(sw - 4, sh - 4, 24, 6)], 26, on(screen.at, 0, 0, -46), { weight: 0.8 }),
      lit(sw, sh, glassy, { kind: "panel", radius: 24, face: tube }),
      // the grille of the loudspeaker
      dots("hole", 3.2, grid(23, 9, 11, 9.6, { stagger: true, keep: (x, y) => (x / 124) ** 2 + (y / 44) ** 2 < 1 }), on(board([128, 1424], [262, 1556]).at, 0, 0, -5.8), { seg: 8 }),
      // the lit sign: a sun behind a word, held by two metal strips
      pushed("arcade-sign", roundRect(612, sign.long - 4, 0), 5, 0, top, { weight: 1.2, tint: true }), ...upTo(14).map((k) => sheet("arcade-sign-gold", ray(k), on(top, 0, 0, 5), { weight: 0, tint: true, lift: 0.1 })), sheet("arcade-sign", circle(66, 40, 0, -8), on(top, 0, 0, 5), { weight: 0, tint: true, lift: 0.2, only: "mesh" }),
      ...printed("arcade-sign-word", "ARCADE", 62, on(top, 0, -4, 5.4), { weight: 0.24, wide: 470 }), ...[-1, 1].map((k) => bar("clock-steel", 612, 9, 9, 2, on(top, 0, k * (sign.long / 2 - 5), 6), { weight: 0.7 })),
      // the controls: a stick with a red ball, six buttons, two to start
      sheet("arcade-red", roundRect(600, 10, 0), on(panel, 0, 66), { weight: 0, tint: true }), sheet("arcade-trim", roundRect(600, 5, 0), on(panel, 0, 56), { weight: 0, tint: true }), sheet("arcade-red", roundRect(600, 7, 0), on(panel, 0, -68), { only: "mesh" }),
      lying("plastic-black", [[30, 0], [30, 1.4], [26, 2.4], [16, 2.4]], on(panel, -170, -4), { weight: 0.8 }, 40), lying("clock-chrome", [[6, 2], [6, 46], [4.6, 50]], on(panel, -170, -4), { weight: 0.7 }, 24, 12), solid("arcade-red", new THREE.SphereGeometry(18, 24, 14).toNonIndexed(), on(panel, -170, -4, 62), { weight: 1 }),
      ...upTo(6).flatMap((k) => push(`button-${k + 1}`, 56 + 52 * (k % 3), (k < 3 ? 26 : -22) + (k % 3 === 0 ? -8 : 0), k < 3 ? "arcade-red" : "arcade-trim")), ...push("start-1", -52, 32, "arcade-cream", 11), ...push("start-2", -8, 32, "arcade-cream", 11), ...printed("arcade-cream", "1P", 7, on(panel, -52, 10), { only: "mesh" }), ...printed("arcade-cream", "2P", 7, on(panel, -8, 10), { only: "mesh" }),
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stud("clock-steel", 5, 2, 1, on(panel, i * 288, k * 48), { weight: 0.4 }, 16))),
      // the coin door, its two slots, its lock and the cup the coins come back to
      pushed("plastic-black", roundRect(296, 356, 8, 4), 8, 2, facing.front(0, 476, 322), { weight: 1.4 }), chip("arcade-board", roundRect(270, 330, 5, 4), 3, 1, facing.front(0, 476, 329), { weight: 0.9 }), ...slot(-58).map(lift), ...slot(58).map(lift),
      lying("clock-chrome", [[13, 0], [13, 3], [11, 4], [6, 4]], facing.front(0, 420, 332), { weight: 0.7 }, 28, 16), sheet("hole", roundRect(2, 8, 0.6), facing.front(0, 420, 336), { weight: 0.3 }), sheet("hole", roundRect(86, 52, 4), facing.front(0, 356, 332), { weight: 0.8, lift: 0.2 }), chip("clock-steel", roundRect(96, 10, 3), 12, 2, facing.front(0, 330, 332), { weight: 0.7 }),
    ], 0.95, 0.55),
  };
};
/** The slots stand on the coin door, 6 mm before the board. */
const lift = (piece: Piece): Piece => ({ ...piece, at: place(0, 0, 6).multiply(piece.at) });

const WASHER = "coin-laundry-washer";
export const washer: Making = (_lay, state) => {
  const [cy, front] = [560, 350];
  const drum = facing.front(0, cy, 60);
  const face = facing.front(0, cy, front);
  // holes round the drum, on the side one looks at from within
  const holes = mergeGeometries(upTo(30).flatMap((k) => upTo(7).map((j) => new THREE.CircleGeometry(3.4, 5).toNonIndexed().rotateX(Math.PI / 2).translate(0, 233.4, -196 + 34 * j + (k % 2) * 17).rotateZ((2 * Math.PI * k) / 30))));
  holes.deleteAttribute("uv");
  const ribs = upTo(3).map((k): Solid => chip("washer-drum", back([[-26, 236], [-9, 196], [-5, 190], [5, 190], [9, 196], [26, 236]]), 226, 5, on(drum, 0, 0, -208, 120 * k), { weight: 0.8, plain: true }));
  const spun = turning("drum", drum, [
    // the wall of the drum, open to the front, and its pressed back
    hoop("washer-drum", back([[234, 22], [238, 22], [238, -214], [0.1, -214], [0.1, -208], [60, -206], [70, -198], [150, -198], [164, -206], [228, -206], [234, -198]]), drum, { weight: 1.2 }, 56), solid("hole", holes, drum, { only: "mesh" }),
    ...upTo(6).map((k) => chip("hole", roundRect(22, 72, 11, 4), 1, 0, on(drum, 0, 0, -198, 60 * k).multiply(place(0, 108)), { weight: 0.5, plain: true })), ...ribs, lying("washer-drum", [[44, 0], [44, 6], [30, 12], [0.1, 14]], on(drum, 0, 0, -207), { weight: 0.7 }, 32),
  ]);
  const door: Piece[] = [
    // the chrome ring, the grey surround with its pull, and the glass bowl
    hoop("clock-chrome", [[176, 4], [212, 4], [216, 8], [215, 18], [206, 28], [190, 32], [178, 28], [172, 16]], face, { weight: 1.8 }, 64, 32), hoop("rubber", [[168, 0], [178, 0], [178, 14], [168, 14]], face, { weight: 0.6 }, 64, 28),
    solid("washer-glass", new THREE.LatheGeometry([[0.1, -96], [90, -94], [132, -84], [152, -60], [164, -10], [170, 10]].map(([r, z]) => new THREE.Vector2(r, z)), 40).rotateX(Math.PI / 2).toNonIndexed(), face, { only: "mesh" }), sheet("washer-glass", circle(171, 48), face, { weight: 0.6, lift: 14, only: "drawing" }),
    // the pull on the right
    pushed("washer-panel", [[150, -92], [226, -92], [240, -76], [240, 76], [226, 92], [150, 92], [186, 66], [203, 30], [206, 0], [203, -30], [186, -66]], 18, 4, on(face, 0, 0, 12), { weight: 1.2 }), chip("plastic-black", roundRect(16, 100, 6, 4), 8, 3, on(face, 224, 0, 28), { weight: 0.8 }),
  ];
  const hinge: Piece[] = [-1, 1].map((k) => chip("washer-panel", roundRect(34, 40, 5), 22, 3, on(face, -222, 44 * k, 1), { weight: 0.8 }));
  const screen = place(-62, 1016, 333.4).multiply(place(0, 0, 0, -16.8, 0, 0));
  const bare = opens(state, "door");
  const made: Piece[] = [
    // the plinth, the steel case with its round opening, the panel that leans back above it
    bar("plastic-black", 670, 100, 660, 4, place(0, 50, 0), { weight: 1.2 }), cut("washer-steel", [[-345, 100], [345, 100], [345, 960], [-345, 960]], [circle(196, 72, 0, cy)], 4, facing.front(0, 0, front - 4), { weight: 1.8 }),
    ...[-1, 1].map((k) => bar("washer-steel", 4, 860, 700, 0, place(k * 343, 530, -4), { weight: 1.4 })), bar("washer-steel", 682, 860, 4, 0, place(0, 530, -352), { weight: 1 }),
    hoop("washer-drum-dark", [[196, 0], [200, 0], [246, -30], [246, -520], [242, -520], [242, -34], [196, -8]], on(face, 0, 0, -4), { weight: 0.6 }, 44), hoop("rubber", [[196, 1], [203, 1], [203, 5], [198, 6], [186, -10], [184, -34], [190, -34]], on(face), { weight: 0.8 }, 56, 28), sheet("washer-drum-dark", circle(240, 48), on(face, 0, 0, -524), { weight: 0 }),
    pushed("washer-panel", [[-354, 960], [350, 960], [312, 1086], [290, 1100], [-354, 1100]].map(([z, y]): Point => [-z, y]).reverse() as Point[], 682, 3, place(-341, 0, 0, 0, 90, 0), { weight: 1.6 }),
    bar("washer-steel", 690, 10, 700, 3, place(0, 962, 0), { weight: 1 }),
    // the number on it, the display, the buttons for the wash, the slot for coins
    pushed("plastic-black", roundRect(330, 92, 6), 2.4, 1, on(screen, 0, 10, 0), { weight: 1 }), sheet("washer-screen", roundRect(136, 52, 3), on(screen, -76, 20, 2.4), { weight: 0.6, tint: true }), ...[[2, -26], [8, 14]].map(([n, x]) => sevenBar("washer-digits", n, 26, 38, 6, on(screen, -76 + x, 20, 2.6))), ...printed("washer-digits", "MIN", 8, on(screen, -76 + 50, 8, 2.8)),
    ...upTo(4).flatMap((k) => [chip(k === 1 ? "cooler-cold" : "washer-panel", roundRect(30, 18, 4), 3.4, 1, on(screen, 28 + 38 * k, 2, 2.4), { weight: 0.6 }), ...printed("flip-ink", ["COLD", "WARM", "HOT", "START"][k], 4.2, on(screen, 28 + 38 * k, 24, 2.4)), sheet(k === 1 ? "led-green" : "hole", circle(2.4, 12), on(screen, 28 + 38 * k, 36, 2.4), { weight: 0.3, tint: true })]),
    ...printed("flip-ink", "COIN LAUNDRY", 6, on(screen, -76, -20, 2.4)),
    ...((at: Frame): Piece[] => [pushed("clock-steel", roundRect(96, 100, 6), 5, 1.4, at, { weight: 1 }), chip("clock-steel", roundRect(30, 48, 4), 9, 2, on(at, -20, 14, 5), { weight: 0.7 }), sheet("hole", roundRect(3, 28, 1), on(at, -20, 14, 14), { weight: 0.5 }), lying("clock-chrome", [[11, 0], [11, 5], [9, 6]], on(at, 24, 14, 5), { weight: 0.6 }, 28, 16), sheet("hole", roundRect(2, 8, 0.4), on(at, 24, 14, 11), { weight: 0 }), sheet("hole", roundRect(46, 20, 3), on(at, 0, -32, 5), { weight: 0.6 })])(place(256, 1022, 331.6).multiply(place(0, 0, 0, -16.8, 0, 0))),
    chip("cooler-white", roundRect(52, 40, 3), 1, 0.3, on(screen, -218, 16, 0), { weight: 0.6 }), ...printed("dial-ink", "7", 26, on(screen, -218, 16, 1), { weight: 0.16 }),
    ...[-1, 1].flatMap((i) => [130, 930].map((y) => stud("clock-steel", 5, 2, 1, facing.front(i * 322, y, front), { weight: 0.4 }, 14))),
    // the soap drawer's lid on top, and the pipes behind
    bar("washer-panel", 190, 14, 150, 4, place(-190, 1106, 160), { weight: 0.9 }), bar("washer-steel", 60, 6, 14, 2, place(-190, 1115, 226), { weight: 0.6 }), ...[-70, 0].map((x) => lying("clock-brass", [[13, 0], [13, 12], [16, 12], [16, 26], [11, 28]], facing.back(x + 200, 900, -354), { weight: 0.6 }, 24, 14)), lying("rubber", [[38, 0], [38, 40], [32, 40]], facing.back(-160, 180, -354), { weight: 0.7 }, 32, 18),
    ...spun, ...hinge,
  ];
  return bare ? { pieces: quiet(made, 0.95, 0.55), doors: [doorOf(WASHER, "door", state, { pieces: quiet(door, 0.95) })] } : { pieces: quiet([...made, ...door], 0.95, 0.55) };
};

export const waterCooler: Making = () => {
  const base = 940;
  const bottle: Point[] = [[27, -30], [27, 26], [34, 38], [70, 52], [112, 70], [130, 92], [134, 110], [134, 150], [130, 156], [130, 162], [134, 168], [134, 212], [128, 220], [128, 232], [134, 240], [134, 284], [130, 290], [130, 296], [134, 302], [134, 356], [128, 376], [112, 390], [96, 392], [90, 384], [0.1, 382]];
  const level = 268;
  const water = [...bottle.filter(([, y]) => y < level).map(([r, y]): Point => [r - 3, y]), [126, level] as Point, [0.1, level + 0.2] as Point];
  const spun = (mat: Material, points: readonly Point[], seg: number) => solid(mat, new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), seg).toNonIndexed(), place(0, base, 0), { only: "mesh" });
  const bubble = (seedAt: number) => { const a = seedAt * 2.399; const r = 12 + ((seedAt * 37) % 60); return new THREE.SphereGeometry(2 + ((seedAt * 13) % 6), 10, 8).toNonIndexed().translate(r * Math.cos(a), 84 + ((seedAt * 53) % 176), r * Math.sin(a)); };
  const front = (y: number) => facing.front(0, y, 160);
  const tap = (x: number, mat: Material): Piece[] => [
    bar("cooler-white", 34, 30, 34, 6, place(x, 776, 122), { weight: 1 }), turned("cooler-white", [[7, 0], [9, 3], [9, 30], [13, 34]], place(x, 730, 130), { weight: 0.8 }, 24, 14), sheet("hole", circle(6, 16), facing.bottom(x, 730, 130), { weight: 0 }),
    bar(mat, 26, 8, 40, 3, place(x, 797, 142, 12, 0, 0), { weight: 0.9, press: { names: [mat === "cooler-hot" ? "hot" : "cold"], travel: 4 } }),
  ];
  return {
    pieces: [
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => turned("rubber", [[14, 0], [16, 2], [16, 14]], place(i * 118, 0, k * 118), { weight: 0.6 }, 20, 10))),
      // the case: a lower door, the niche of the taps, the head with its lights
      stood("cooler-white", roundRect(310, 312, 22, 6), 548, 5, place(0, 12, -2), { weight: 2 }), stood("cooler-white", roundRect(310, 210, 22, 6), 292, 2, place(0, 556, -53), { weight: 1.6 }), ...[-1, 1].map((k) => stood("cooler-white", roundRect(26, 292, 10, 4), 292, 2, place(k * 142, 556, 4), { weight: 1.4 })),
      stood("cooler-white", roundRect(310, 312, 22, 6), 96, 8, place(0, 842, -2), { weight: 2 }), pushed("cooler-white", roundRect(274, 470, 12, 5), 7, 3, front(300).multiply(place(0, 0, -7)), { weight: 1.2 }), chip("cooler-grey", roundRect(90, 14, 6, 4), 4, 1.6, front(512), { weight: 0.8 }),
      sheet("cooler-grey", roundRect(258, 286, 10, 4), facing.front(0, 698, 52), { weight: 0.8, lift: 0.4 }), ...tap(-62, "cooler-hot"), ...tap(62, "cooler-cold"),
      // the tray that catches drops, under a grating
      stood("cooler-grey", roundRect(250, 108, 12, 5), 14, 3, place(0, 558, 104), { weight: 1.1 }), stood("hole", roundRect(232, 90, 8, 4), 0.6, 0, place(0, 572, 104), { weight: 0.5 }), solid("cooler-grey", mergeGeometries([...upTo(23).map((k) => new THREE.BoxGeometry(3, 3, 90).translate(-110 + 10 * k, 573, 104)), ...[-30, 0, 30].map((z) => new THREE.BoxGeometry(232, 2.4, 3).translate(0, 572, 104 + z))]), place(), { only: "mesh" }),
      // its lights: hot, cold and the power
      chip("plastic-gloss", roundRect(150, 34, 12, 5), 1.6, 0.6, front(892).multiply(place(0, 0, -6)), { weight: 0.9 }), ...([["lamp-slit", -46], ["led-green", 0], ["led-blue", 46]] as const).map(([mat, x]) => sheet(mat, circle(3, 16, x, 5), front(892).multiply(place(0, 0, -4.4)), { weight: 0.3, tint: true })), ...([["HOT", -46], ["ON", 0], ["COLD", 46]] as const).flatMap(([word, x]) => printed("flip-ink", word, 4.6, front(885).multiply(place(x, 0, -4.4)))),
      ...louvres("cooler-white", 200, 260, 16, facing.back(0, 300, -158), { out: 5 }), ...louvres("cooler-white", 170, 90, 6, facing.right(155, 140, 0), { out: 4 }), ...louvres("cooler-white", 170, 90, 6, facing.left(-155, 140, 0), { out: 4 }),
      // the collar the bottle stands in, the bottle, the water and its bubbles
      turned("cooler-white", [[124, 0], [124, 8], [112, 20], [98, 24], [82, 22], [40, 8]], place(0, base - 3, 0), { weight: 1.2 }, 56, 24), turned("cooler-bottle", bottle.map(([r, y]): Point => [r, Math.max(y, 18)]).slice(1), place(0, base, 0), { only: "drawing", weight: 1.8 }, 40, 28),
      spun("cooler-bottle", bottle, 56), spun("cooler-water", water, 48), solid("cooler-bubble", mergeGeometries(upTo(26).map(bubble)), place(0, base, 0), { only: "mesh" }), ...[level].map((y) => sheet("cooler-bubble", circle(130, 40), facing.top(0, base + y, 0), { only: "drawing", weight: 0.6 })),
    ],
  };
};
