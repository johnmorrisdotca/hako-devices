// What stands on a computer desk beside its screens: keyboards, mice, a speaker, headphones, a modem, a small rack of servers and a gaming computer with a glass side. Our own designs of ordinary kinds,
// for no maker in particular. Millimetres: x across from the middle, y up from the desk, z towards the reader.
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as THREE from "three";
import { cut, on, upTo } from "../clock/parts.ts";
import type { Making } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { turning } from "../moving-nodes.ts";
import { port } from "../ports.ts";
import { bar, circle, dots, facing, type Gadget, grid, type Piece, place, type Point, pushed, rod, roundRect, sheet, skin, solid, type SolidOptions, stood, stud, turned, wire } from "../solid.ts";
import { type Block, keyboard } from "./apple-keyboards.ts";
import * as screens from "./desk-screens.ts";
import { printed } from "./printed.ts";
import { chip, hoop, louvres, lying, quiet } from "./projector-parts.ts";

const U = 19.05;
const DIGITS = "backquote 1 2 3 4 5 6 7 8 9 0 minus equal";
const ROWS = [`${DIGITS} backspace:2`, "tab:1.5 q w e r t y u i o p bracket-left bracket-right backslash:1.5", "caps-lock:1.75 a s d f g h j k l semicolon quote enter:2.25", "shift:2.25 z x c v b n m comma period slash shift-right:2.75", "control:1.25 windows:1.25 alt:1.25 space:6.25 alt-right:1.25 fn:1.25 menu:1.25 control-right:1.25"];
const PAD = ["num-lock numpad-divide numpad-multiply numpad-subtract", "numpad7 numpad8 numpad9 numpad-add:1:2", "numpad4 numpad5 numpad6 _1", "numpad1 numpad2 numpad3 numpad-enter:1:2", "numpad0:2 numpad-decimal _1"];
const MECHANICAL = { high: 8.4, side: 2.6, front: 2.8, back: 1.6, dish: 0.7, lean: 0.4, round: 1.4 } as const;

/** The whole of a full keyboard: the main keys, the function keys in three groups, the keys between and the number pad. */
const full = (left: number, z: number, dark: Material, first: Material): Block[] => [
  { x: left + 0.5 * U, z: z - 3.35 * U, across: 1, rows: ["escape"], caps: first },
  ...[1, 5, 9].map((n, i): Block => ({ x: left + (4 + 4.5 * i) * U, z: z - 3.35 * U, across: 4, rows: [[0, 1, 2, 3].map((k) => `f${n + k}`).join(" ")], ...(i === 1 ? { caps: dark } : {}) })),
  { x: left + 7.5 * U, z, across: 15, rows: ROWS },
  { x: left + 16.75 * U, z: z - 3.35 * U, across: 3, rows: ["print-screen scroll-lock pause"], caps: dark }, { x: left + 16.75 * U, z: z - 1.5 * U, across: 3, rows: ["insert home page-up", "delete end page-down"], caps: dark },
  { x: left + 16.75 * U, z: z + U, across: 1, rows: ["arrow-up"], caps: dark }, { x: left + 16.75 * U, z: z + 2 * U, across: 3, rows: ["arrow-left arrow-down arrow-right"], caps: dark },
  { x: left + 20.5 * U, z, across: 4, rows: PAD },
];
const lights = (x: number, z: number, mat: Material) => (at: (x: number, z: number, lift?: number) => ReturnType<typeof place>): Piece[] => upTo(3).map((k) => sheet(mat, circle(1.5, 12), at(x + 19 * k, z, 0.1), { weight: 0.3, tint: true }));

/** A full keyboard drawn plainly: its hundred and four caps as their tops alone. */
const plainly = (gadget: Gadget): Gadget => ({ ...gadget, pieces: quiet(gadget.pieces, 1.5) });

const mechanical = (): Gadget => plainly(keyboard({
  size: [440, 136, 20, 30], corner: 5, body: "board-black", caps: "board-key", well: "board-glow", shape: MECHANICAL, travel: 4, legends: "compact", blocks: full(-11.25 * U, 9, "board-key-dark", "board-key-red"),
  extra: (at, top) => [...lights(20.5 * U - 11.25 * U - 19, -54.6, "led-white")(at), ...port("usb-c", facing.back(0, top(-68) - 14, -68.2))],
}));
/** Fourteen and a half keys wide, with a row of function keys and the arrows tucked under Enter. */
const compact = (): Gadget => keyboard({
  size: [318, 128, 19, 29], corner: 9, body: "board-black", caps: "board-key", well: "board-glow", shape: MECHANICAL, travel: 4, legends: "compact",
  blocks: [
    { x: -8 * U + 0.5 * U, z: -46, across: 1, rows: ["escape"], caps: "board-key-red" }, { x: -8 * U + 7.5 * U, z: -46, across: 13, rows: ["f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 delete"], caps: "board-key-dark" },
    { x: 0, z: 10.5, across: 16, rows: [`${ROWS[0]} home`, `${ROWS[1]} page-up`, `${ROWS[2]} page-down`, "shift:2.25 z x c v b n m comma period slash shift-right:1.75 arrow-up end", "control:1.25 windows:1.25 alt:1.25 space:6.25 alt-right fn control-right arrow-left arrow-down arrow-right"] },
  ],
  extra: (at, top) => [((knob) => turned("clock-steel", [[8.4, 0], [8.4, 9], [7.6, 10.4], [0.1, 10.6]], knob, { weight: 0.8 }, 32, 16))(at(7.5 * U, -46, 0.2).multiply(place(0, 0, 0, 90, 0, 0))), ...port("usb-c", facing.back(-110, top(-64) - 13, -64.2))],
});
const office = (): Gadget => plainly(keyboard({
  size: [456, 168, 20, 36], corner: 6, body: "office-beige", caps: "office-key", well: "office-beige-dark", shape: { ...MECHANICAL, high: 9, side: 2.9 }, travel: 3.8, legends: "compact", plate: true, blocks: full(-11.25 * U, 22, "office-key-dark", "office-key"),
  extra: (at, top) => [
    ...lights(20.5 * U - 11.25 * U - 19, -44, "led-green")(at), ...printed("dial-ink", "NUM    CAPS   SCROLL", 2.6, at(20.5 * U - 11.25 * U, -51, 0.1), { wide: 52 }).map((piece): Piece => ({ ...piece, only: "mesh" })),
    wire("office-beige", [[-120, top(-84) - 12, -82], [-120, 12, -100], [-112, 3, -120], [-80, 3, -138], [-20, 3, -142], [40, 3, -150]], 2.6, { weight: 0.8 }, 40, 8),
  ],
}));

/** A mouse from its plan and the curve of its back: rings of the plan, drawn in as they rise. `side` pinches the waist. */
function mouse(mat: Material, [w, h, d]: Vec3, { hump, pinch, foot }: { hump: number; pinch: number; foot: number }): { body: Piece; top: (x: number, z: number) => number } {
  const seg = 44;
  const back = (z: number) => h * (1 - 0.62 * Math.abs((z - hump * d) / (d * (z > hump * d ? 0.62 : 0.82))) ** 2.1);
  const plan = (a: number): Point => {
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const p = 2 / 2.9;
    const z = (d / 2) * Math.sign(s) * Math.abs(s) ** p;
    return [(w / 2) * Math.sign(c) * Math.abs(c) ** p * (1 - pinch * Math.exp(-(((z + d * 0.06) / (d * 0.2)) ** 2))), z];
  };
  const rise = (t: number) => (1 - t ** 2.7) ** (1 / 2.7);
  const ring = (t: number): Vec3[] => upTo(seg).map((k) => { const [x, z] = plan((-2 * Math.PI * k) / seg); const s = rise(t); return [x * s, foot + (back(z * s) - foot) * t, z * s]; });
  const levels = [0, 0.25, 0.5, 0.7, 0.84, 0.93, 0.975, 0.995, 0.9995];
  const start = upTo(seg).map((k): Vec3 => { const [x, z] = plan((-2 * Math.PI * k) / seg); return [x * 0.95, 0.8, z * 0.95]; });
  const top = (x: number, z: number) => {
    // how far out the point is, as a part of the way to the edge there
    let best = 1;
    for (let k = 0; k < 200; k++) { const [px, pz] = plan((2 * Math.PI * k) / 200); const l = px * x + pz * z; if (l > 0 && Math.abs(px * z - pz * x) < 0.06 * Math.hypot(px, pz) * Math.max(1, Math.hypot(x, z))) best = Math.min(best, Math.hypot(x, z) / Math.hypot(px, pz)); }
    const s = Math.hypot(x, z) < 0.5 ? 0 : best;
    return foot + (back(z) - foot) * (1 - Math.min(1, s) ** 2.7) ** (1 / 2.7);
  };
  return { body: solid(mat, skin([start, ...levels.map(ring)], 50), place(), { weight: 1.8, crease: 70 }), top };
}
/** A line over a mouse's back. */
const seam = (top: (x: number, z: number) => number, path: readonly Point[], thick: number, mat: Material = "mouse-seam"): Piece => wire(mat, path.map(([x, z]): Vec3 => [x, top(x, z) - thick * 0.35, z]), thick, { weight: 0.7 }, path.length * 4, 5);

const gamingMouse: Making = () => {
  const { body, top } = mouse("mouse-black", [64, 39, 122], { hump: 0.12, pinch: 0.12, foot: 4 });
  const wheel = place(0, top(0, -33) - 8.2, -33, 0, 90, 0);
  const long = (x: number) => upTo(9).map((k): Point => [x, -56 + 7.4 * k]);
  return {
    pieces: [
      body, seam(top, long(5.2), 0.7), seam(top, long(-5.2), 0.7), seam(top, upTo(9).map((k): Point => [-26 + 6.5 * k, 6 + 4 * (1 - ((k - 4) / 4) ** 2)]), 0.6),
      // the wheel in its slot, with a ring of light on each side
      ...turning("wheel", wheel, [lying("rubber", [[8, -3.4], [11.4, -2.8], [11.8, 0], [11.4, 2.8], [8, 3.4]], wheel, { weight: 0.8 }, 36, 18), ...[-3.5, 3.1].map((z) => solid("board-glow", new THREE.TorusGeometry(9.4, 0.7, 6, 32).toNonIndexed(), on(wheel, 0, 0, z), { only: "mesh" })), solid("mouse-seam", mergeGeometries(upTo(18).map((k) => new THREE.BoxGeometry(0.7, 0.7, 5).translate(0, 11.8, 0).rotateZ((Math.PI * k) / 9))), wheel, { only: "mesh" })]),
      bar("plastic-gloss", 5, 1.6, 12, 0.7, place(0, top(0, -10) + 0.1, -10, 8, 0, 0), { weight: 0.5 }), sheet("board-glow", [[0, 6], [5, 0], [0, -6], [-5, 0]], place(0, top(0, 32) + 0.1, 32, -72, 0, 0), { weight: 0.4, tint: true, lift: 0.5 }),
      ...[-12, 8].map((z) => bar("plastic-gloss", 3, 6, 18, 1.2, place(-27.6, 20, z, 0, -3, 14), { weight: 0.7 })), ...port("usb-c", place(0, 10, -61.4, 0, 180, 0)),
      ...[-44, 44].map((z) => sheet("plastic-white", roundRect(34, 9, 4, 4), facing.bottom(0, 0.8, z), { weight: 0.4 })), sheet("hole", circle(4, 20), facing.bottom(0, 0.8, 0), { weight: 0.4 }),
    ],
  };
};
const officeMouse: Making = () => {
  const { body, top } = mouse("office-beige", [62, 35, 112], { hump: 0.06, pinch: 0.02, foot: 5 });
  return {
    pieces: [
      body, seam(top, upTo(9).map((k): Point => [0, -52 + 5.6 * k]), 0.7, "office-beige-dark"), seam(top, upTo(9).map((k): Point => [-28 + 7 * k, -7]), 0.7, "office-beige-dark"),
      wire("office-beige", [[0, 9, -54], [0, 9, -66], [0, 4, -82], [8, 3, -110], [40, 3, -138], [96, 3, -148], [130, 3, -136]], 2, { weight: 0.8 }, 40, 8), turned("office-beige-dark", [[3.4, 0], [3.4, 8], [2.4, 12]], place(0, 9, -54, -90, 0, 0), { weight: 0.6 }, 16, 10),
      sheet("office-beige-dark", circle(14, 36), facing.bottom(0, 0.8, 8), { weight: 0.5 }), sheet("rubber", circle(8, 28), facing.bottom(0, 0.8, 8), { weight: 0.4, lift: 0.1 }), ...[-42, 42].map((z) => sheet("plastic-white", roundRect(30, 6, 3, 3), facing.bottom(0, 0.8, z), { weight: 0.3 })),
    ],
  };
};

const speaker: Making = () => {
  const face = (y: number) => place(0, y, 70);
  const [low, high] = [face(88), face(188)];
  return {
    pieces: [
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stood("rubber", circle(8, 20), 5, 1, place(i * 52, 0, k * 52), { only: "mesh" }))), pushed("speaker-ash", roundRect(140, 236, 7, 4), 114, 3, place(0, 122, -69), { weight: 2 }),
      cut("speaker-ash", roundRect(140, 236, 7, 4), [circle(52, 40, 0, -34)], 26, place(0, 122, 45), { weight: 1.2 }),
      // the woofer: its ring, the rolled edge, the cone and the cap; the cone is a part of its own, to be moved with the sound
      hoop("clock-steel", [[52, 1], [60, 1], [61, 3], [59, 5], [53, 5], [51, 3], [52, 1]], low, { weight: 1.2 }, 64, 28), ...upTo(6).map((k) => stud("plastic-black", 2.4, 1, 0.3, low.clone().multiply(place(56 * Math.cos((k * Math.PI) / 3), 56 * Math.sin((k * Math.PI) / 3), 4.8)), { only: "mesh" }, 10)),
      ...turning("cone", low, [hoop("rubber", [[51, 2.4], [48, 6.4], [44, 7], [41, 3], [41, 2], [51, 2]], low, { weight: 0.8 }, 56, 26), hoop("speaker-cone", [[42, 3], [30, -6], [17, -14], [17, -15], [42, 1]], low, { weight: 0.8 }, 56, 26), lying("speaker-dome", [[17, -15], [17, -13.4], [14, -9.6], [8, -7], [0.1, -6]], low, { weight: 0.8 }, 36, 18)]), 
      // the tweeter in its shallow horn, the light and the knobs
      lying("speaker-cone", [[30, 1], [30, 4], [28, 5], [14, 2.6], [14, 1]], high, { weight: 1 }, 48, 24), lying("speaker-dome", [[13, 1], [12.6, 4], [10, 8], [5, 10.4], [0.1, 11]], high, { weight: 0.8 }, 32, 18),
      ...[-44, 44].map((x) => lying("clock-steel", [[8, 0], [8, 9], [7, 10], [0.1, 10.2]], place(x, 26, 71), { weight: 0.8 }, 28, 16)), ...[-44, 44].map((x) => bar("plastic-black", 1, 5, 0.6, 0, place(x, 29, 81.2), { only: "mesh" })), sheet("led-blue", circle(1.8, 14), place(0, 26, 71), { weight: 0.4, tint: true }),
      // the port that breathes, and the sockets
      lying("plastic-black", [[24, 0], [24, 3], [20, 3.6], [17, 0.6]], facing.back(0, 180, -69), { weight: 0.8 }, 40, 20), sheet("hole", circle(17.4, 32), facing.back(0, 180, -69.8), { weight: 0.3 }), pushed("plastic-black", roundRect(96, 60, 4, 3), 1.6, 0.4, facing.back(0, 70, -69), { weight: 0.7 }), ...port("audio", facing.back(-24, 74, -70.7)), ...port("mains-c8", facing.back(18, 72, -70.7)),
    ],
  };
};

const headphones: Making = () => {
  const crown = 246;
  const strip = (out: number, wide: number, thick: number): Vec3[][] => upTo(25).map((k) => {
    const a = (Math.PI * k) / 24;
    const at = (r: number, z: number): Vec3 => [r * Math.cos(a), crown - 78 + r * Math.sin(a), z];
    return [at(out - thick, -wide / 2), at(out, -wide / 2 + 1), at(out, wide / 2 - 1), at(out - thick, wide / 2)];
  });
  const cup = (side: -1 | 1): Piece[] => {
    const at = place(side * 78, 118, 0, 0, side * 90, 0);
    const oval = (w: number, h: number) => roundRect(w, h, w / 2, 9);
    return [
      pushed("ear-shell", oval(78, 96), 16, 5, on(at, 0, 0, -2), { weight: 1.8 }), pushed("ear-foam", oval(80, 98), 20, 8, on(at, 0, 0, -23), { weight: 1.4 }), chip("plastic-gloss", oval(50, 66), 1.6, 0.6, on(at, 0, 0, 13.6), { weight: 0.8 }), sheet("clock-steel", oval(56, 72), on(at, 0, 0, 13.8), { holes: [oval(53, 69)], weight: 0.3, tint: true }),
      // the fork that holds the cup, and the slide into the band
      wire("clock-steel", [[side * 84, 118, -42], [side * 86, 146, -40], [side * 85, 166, -22], [side * 84, 172, 0], [side * 85, 166, 22], [side * 86, 146, 40], [side * 84, 118, 42]], 2.8, { weight: 0.9 }, 48, 8), bar("clock-steel", 3, 26, 12, 1, place(side * 80.4, 176, 0, 0, 0, side * 2), { weight: 0.8 }), ...[-1, 1].map((k) => stud("ear-shell", 5, 5, 1, place(side * 82, 118, k * 42, 0, side * 90, 0), { weight: 0.5 }, 18)),
    ];
  };
  return {
    pieces: quiet([
      // the stand: a round foot, a post and the saddle under the band
      turned("clock-steel", [[58, 0], [62, 2], [62, 9], [59, 12], [10, 13]], place(), { weight: 1.6 }, 64, 28), rod("clock-steel", 6.4, 212, place(0, 118, 0), { weight: 1.2 }, 24), pushed("ear-shell", [[-34, 0], [-20, -5], [20, -5], [34, 0], [30, 5], [16, 12], [0, 14], [-16, 12], [-30, 5]], 46, 3, place(0, 221, -23), { weight: 1.2 }),
      solid("ear-shell", skin(strip(80, 34, 3), 40), place(), { weight: 1.8 }), solid("ear-foam", skin(strip(76.8, 30, 9).slice(4, 21), 40), place(), { weight: 1.2 }), ...cup(-1), ...cup(1),
    ], 1),
  };
};

const modem: Making = () => {
  const front = place(0, 16, 84);
  const words = ["HS", "AA", "CD", "OH", "RD", "SD", "TR", "MR"];
  return {
    pieces: [
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stood("rubber", circle(6, 14), 3, 0.6, place(i * 52, 0, k * 66), { only: "mesh" }))), pushed("office-beige", roundRect(130, 28, 3, 3), 166, 1.4, place(0, 16.6, -84), { weight: 2 }), bar("office-beige-dark", 130.4, 0.8, 166, 0, place(0, 17, -1), { weight: 0.6 }),
      pushed("office-beige-dark", roundRect(126, 25, 2.4, 3), 3, 1, on(front, 0, 0.6, -2.4), { weight: 1 }), pushed("modem-window", roundRect(112, 12, 1.4, 2), 1, 0.3, on(front, 0, 3, 0.4), { weight: 0.8 }),
      ...words.flatMap((word, k): Piece[] => [sheet(k === 4 || k === 5 ? "led-disk-red" : k === 1 ? "hole" : "led-red", roundRect(5.4, 2.6, 0.6, 2), on(front, -47 + 13.4 * k, 3, 1.5), { weight: 0.3, tint: true }), ...printed("dial-ink", word, 2.8, on(front, -47 + 13.4 * k, -6.4, 0.7))]),
      ...upTo(9).map((k) => sheet("hole", roundRect(2, 60, 1, 2), facing.top(-32 + 8 * k, 30.6, -36), { weight: 0.4, only: k % 2 ? "mesh" : undefined })), ...port("db-25", facing.back(-28, 17, -84.2)), ...[8, 26].flatMap((x) => port("rj-11", facing.back(x, 17, -84.2))), ...port("barrel", facing.back(44, 17, -84.2)), chip("plastic-black", roundRect(9, 5, 1, 2), 3, 0.6, facing.back(56, 17, -84), { weight: 0.5 }),
    ],
  };
};

/** A plain box about its middle, its edges eased on the front and back alone: a third of the triangles of a `bar`. */
const block = (mat: Material, w: number, h: number, d: number, ease: number, at: ReturnType<typeof place>, more: SolidOptions = {}): Piece => chip(mat, roundRect(w, h, ease, 1), d, Math.min(ease, d / 3), on(at, 0, 0, -d / 2), more);
/** The heads of small screws, all in one. */
const screws = (r: number, high: number, points: readonly Vec3[], at = place()): Piece => solid("clock-steel", mergeGeometries(points.map(([x, y, z]) => new THREE.CylinderGeometry(r * 0.8, r, high, 7, 1).rotateX(Math.PI / 2).translate(x, y, z + high / 2))), at, { only: "mesh" });

const RACK = 44.45;
const rack: Making = () => {
  const [w, d, units] = [482.6, 450, 10];
  const high = units * RACK;
  const base = 24;
  const front = (u: number) => place(0, base + (units - u - 0.5) * RACK, d / 2 - 12);
  const plate = (u: number, tall: number, mat: Material, deep = 380): Piece[] => { const at = front(u + (tall - 1) / 2); return [chip(mat, roundRect(w - 4, tall * RACK - 1.4, 1.4, 2), 4, 0.8, at, { weight: 1 }), block(mat, 440, tall * RACK - 3, deep, 0, on(at, 0, 0, -deep / 2), { weight: 0.8 }), screws(3, 1.6, [-1, 1].flatMap((i) => [-1, 1].map((k): Vec3 => [i * 232, k * (tall * RACK * 0.36), 4])), at)]; };
  const row = (at: ReturnType<typeof place>, mat: Material, points: readonly Point[], rw: number, rh: number): Piece => solid(mat, mergeGeometries(points.map(([x, y]) => new THREE.PlaneGeometry(rw, rh).translate(x, y, 0.3).toNonIndexed()).map((g) => { g.deleteAttribute("uv"); return g; })), at, { only: "mesh" });
  // twenty-four sockets in two rows, each with its two lights
  const network = (u: number, mat: Material): Piece[] => {
    const at = on(front(u), 0, 0, 4);
    const spots = upTo(24).map((k): Point => [-196 + 15.6 * (k % 12) + (k % 12 >= 6 ? 8 : 0), k < 12 ? 8 : -9]);
    return [...plate(u, 1, mat, 260), ...upTo(4).map((k) => sheet("plastic-black", roundRect(94, 14.6, 1, 1), on(at, -157 + 101.6 * (k % 2), k < 2 ? 8 : -9), { weight: 0.6 })), row(at, "hole", spots, 12, 9.6), row(at, "port-metal", spots.map(([x, y]): Point => [x, y - 3.4]), 9, 0.8),
      row(at, "led-power", spots.filter((_, k) => k % 5 !== 3).map(([x, y]): Point => [x - 3.4, y + 5.9]), 2.2, 1.2), row(at, "led-amber", spots.filter((_, k) => k % 3 === 0).map(([x, y]): Point => [x + 3.4, y + 5.9]), 2.2, 1.2),
      ...upTo(4).map((k) => sheet("hole", roundRect(14, 9, 0.6, 1), on(at, 40 + 19 * k, -2), { weight: 0.4 })), ...louvres("rack-frame", 56, 26, 9, on(at, 172, 0), { upright: true, out: 1.6 }), sheet("led-blue", circle(2, 12), on(at, 128, 6), { weight: 0.2, tint: true })];
  };
  const server = (u: number, tall: 1 | 2, busy: number): Piece[] => {
    const at = on(front(u + (tall - 1) / 2), 0, 0, 4);
    const across = tall === 1 ? 4 : 8;
    const step = 400 / across;
    return [...plate(u, tall, "rack-front"), ...upTo(across).flatMap((k): Piece[] => {
      const bay = on(at, -212 + step * (k + 0.5), 0);
      const [bw, bh] = tall === 1 ? [step - 4, 25] : [step - 3, 78];
      return [chip("rack-frame", roundRect(bw, bh, 1.4, 1), 3, 0.6, bay, { weight: 0.7 }), ...(tall === 1 ? [] : [chip("rack-front", roundRect(bw - 16, 34, 2, 1), 2, 0.6, on(bay, 0, -14, 3), { weight: 0.4 })]), dots("hole", 1.1, tall === 1 ? grid(12, 3, 5.4, 5.6, { stagger: true }) : grid(5, 3, 6.4, 7, { stagger: true }), on(bay, tall === 1 ? -6 : 0, tall === 1 ? 0 : 20, 3.1), { seg: 6, only: "mesh" }), sheet((k + busy) % 3 ? "led-power" : "led-disk", circle(1.3, 6), on(bay, bw / 2 - 5, tall === 1 ? 6 : 34, 3.1), { weight: 0, tint: true }), sheet((k + busy) % 4 ? "led-power" : "led-blue", circle(1.3, 6), on(bay, bw / 2 - 5, tall === 1 ? 0 : 29, 3.1), { weight: 0, tint: true })];
    }), stud("clock-steel", 5, 2, 0.6, on(at, 206, tall === 1 ? 6 : 20), { weight: 0.5 }, 12), sheet("led-green", circle(2, 12), on(at, 206, tall === 1 ? -8 : 4), { weight: 0.2, tint: true })];
  };
  const patch = (u: number): Piece[] => {
    const at = on(front(u), 0, 0, 4);
    return [...plate(u, 1, "rack-front", 40), ...(["cooler-cold", "cooler-hot", "led-lime", "dial-grey", "cooler-cold", "arcade-trim"] as const).map((mat, k) => { const x = -170 + 62 * k; const to = -190 + 31 * ((k * 5) % 11); return wire(mat, [[x, 0, 6], [x, -2, 24], [x + (to - x) * 0.3, -26, 36], [x + (to - x) * 0.7, -RACK * 0.6, 34], [to, -RACK - 6, 22], [to, -RACK - 9, 6]].map(([a, b, c]): Vec3 => [a, b + base + (units - u - 0.5) * RACK, c + d / 2 - 8]), 2.4, { weight: 0.5 }, 16, 6); }), row(at, "hole", upTo(24).map((k): Point => [-190 + 16.4 * k, 0]), 12, 10)];
  };
  return {
    pieces: quiet([
      // the open frame: four posts with their holes, a top, a foot on wheels
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => block("rack-frame", 22, high + 8, 24, 1, place(i * (w / 2 + 9), base + high / 2, k * (d / 2 - 20)), { weight: 1.4 }))), ...[-1, 1].map((i) => solid("hole", mergeGeometries(upTo(units * 3).map((k) => new THREE.PlaneGeometry(6, 6).translate(i * (w / 2 + 9), base + 7 + (k * RACK) / 3, d / 2 - 7.8))), place(), { only: "mesh" })),
      block("rack-frame", w + 40, 14, d, 3, place(0, base + high + 8, 0), { weight: 1.6 }), block("rack-frame", w + 40, 12, d, 3, place(0, base - 7, 0), { weight: 1.4 }), ...[-1, 1].flatMap((i) => [-1, 1].map((k) => lying("rubber", [[7, 0], [8.6, 1], [8.6, 9], [7, 10]], place(i * (w / 2 - 20) - 5, 8.6, k * (d / 2 - 40), 0, 90, 0), { weight: 0.7 }, 14, 10))),
      ...patch(0), ...network(1, "rack-switch"), ...network(2, "rack-front"), ...server(3, 1, 0), ...server(4, 1, 1), ...server(5, 2, 2), ...server(7, 2, 0), ...louvres("rack-frame", 440, 34, 18, on(front(9), 0, 0, 2), { upright: true, out: 3 }),
    ], 0.95, 0.65),
  };
};

const TOWER = [200, 440, 410] as const;
/** A fan about a frame's +Z: its square frame, a ring of light and nine blades that turn. */
function fan(name: string, at: ReturnType<typeof place>, r: number, ring: Material, blades = 9): Piece[] {
  const blade: Point[] = [[0.26, -0.1], [0.62, -0.2], [0.96, -0.06], [0.93, 0.3], [0.6, 0.18], [0.27, 0.12]].map(([x, y]): Point => [x * r, y * r]);
  const all = mergeGeometries(upTo(blades).map((k) => new THREE.ExtrudeGeometry(new THREE.Shape(blade.map(([x, y]) => new THREE.Vector2(x, y))), { depth: 1.6, bevelEnabled: false }).rotateX(0.32).rotateZ((2 * Math.PI * k) / blades)));
  all.deleteAttribute("uv");
  return [
    cut("tower-inside", roundRect(r * 2 + 12, r * 2 + 12, 9, 3), [circle(r + 2, 40)], 22, on(at, 0, 0, -11), { weight: 0.8, plain: true }), solid(ring, new THREE.TorusGeometry(r + 3.4, 2, 5, 40).toNonIndexed(), on(at, 0, 0, 11), { weight: 0.6, tint: true }),
    ...turning(name, at, [solid("tower-fan", all, at, { weight: 0.4, plain: true }), lying("tower-inside", [[r * 0.3, -7], [r * 0.3, 7], [r * 0.24, 9], [0.1, 9]], at, { weight: 0.5 }, 28, 14)]),
  ];
}
const tower: Making = () => {
  const [w, h, d] = TOWER;
  const base = 16;
  const mid = base + h / 2;
  const inside = -w / 2 + 6;
  // the board stands against the right side and faces the glass on the left
  const board = place(w / 2 - 40, mid + 40, -30, 0, -90, 0);
  const lamp = (k: number): Material => (k % 2 ? "tower-pink" : "tower-ring");
  return {
    pieces: quiet([
      ...[-1, 1].flatMap((k) => [block("rubber", w - 20, base, 30, 4, place(0, base / 2, k * (d / 2 - 50)), { weight: 0.8 })]),
      // the case: the floor and its shroud, the roof, the back, the right side, the front frame
      block("tower-shell", w, 8, d, 2, place(0, base + 4, 0), { weight: 1.4 }), block("tower-shell", w - 8, 86, d - 40, 2, place(0, base + 50, -14), { weight: 1 }), block("tower-shell", w, 8, d, 2, place(0, base + h - 4, 0), { weight: 1.6 }), block("tower-shell", w, h, 6, 0, place(0, mid, -d / 2 + 3), { weight: 1.4 }), block("tower-shell", 6, h, d, 1, place(w / 2 - 3, mid, 0), { weight: 1.6 }),
      block("tower-inside", 2, h - 100, d - 40, 0, place(w / 2 - 30, mid + 40, -10), { weight: 0.6 }), ...[-1, 1].map((k) => block("tower-shell", k < 0 ? 8 : 6, h, 14, 2, place(k * (w / 2 - 4), mid, d / 2 - 7), { weight: 1.2 })),
      // the glass, its corner screws and its tint
      block("tower-glass", 4, h - 10, d - 22, 0.6, place(-w / 2 + 2, mid, -6), { weight: 1.2 }), ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stud("clock-steel", 6, 4, 1, facing.left(-w / 2, mid + i * (h / 2 - 20), -6 + k * (d / 2 - 28)), { weight: 0.6 }, 20))),
      // three fans behind the mesh of the front, one at the back and the pair on the cooler
      ...upTo(3).flatMap((k) => fan(`fan-${k + 1}`, place(0, base + 82 + 134 * k, d / 2 - 24), 58, lamp(k))), ...fan("fan-back", place(0, mid + 112, -d / 2 + 22), 54, "tower-ring"), sheet("tower-glass", roundRect(w - 14, h - 16, 3, 2), place(0, mid, d / 2 - 2), { weight: 0.6 }),
      // the board, its plates, the memory with light on it, the cooler, the big card on its brace
      chip("tower-board", roundRect(244, 300, 4, 1), 3, 0.4, board, { weight: 0.8 }), ...[[-86, 96, 40, 70], [-10, 128, 90, 26], [30, -110, 130, 34], [-50, -60, 100, 18]].map(([x, y, bw, bh]) => chip("rack-front", roundRect(bw, bh, 3, 2), 14, 2, on(board, x, y, 3), { weight: 0.6 })),
      ...upTo(4).flatMap((k) => [block("board-black", 6, 120, 34, 0.6, on(board, 62 + 11 * k, 68, 20), { weight: 0.6, plain: true }), block(k % 2 ? "tower-pink" : "tower-ring", 6.4, 118, 5, 1, on(board, 62 + 11 * k, 68, 39), { weight: 0.4, tint: true })]),
      ...((at) => [solid("speaker-dome", mergeGeometries(upTo(22).map((k) => new THREE.BoxGeometry(104, 0.7, 60).translate(0, -46 + 4.4 * k, 40))), at, { only: "mesh" }), block("speaker-dome", 104, 96, 58, 1, on(at, 0, 0, 40), { only: "drawing", weight: 0.8, plain: true }), ...upTo(4).map((k) => rod("clock-brass-old", 3, 100, on(at, -30 + 20 * k, 0, 40), { only: "mesh" }, 10)), ...fan("fan-cooler", on(at, 0, 0, 84), 46, "tower-pink", 7)])(on(board, -8, 62, 3)),
      block("ear-shell", 104, 46, 290, 5, place(inside + 78, mid - 44, -34), { weight: 1.2 }), block("clock-steel", 104, 4, 292, 1, place(inside + 78, mid - 20, -34), { weight: 0.6 }), sheet("tower-ring", roundRect(210, 4, 2, 2), facing.left(inside + 26, mid - 34, -34), { weight: 0.4, tint: true, lift: 0.4 }), ...[-92, 0, 92].map((z) => lying("tower-inside", [[40, 0], [40, 2], [36, 3], [12, 3], [11, 5], [0.1, 5]], place(inside + 78, mid - 67, -34 + z, 90, 0, 0), { only: "mesh" }, 22)),
      wire("tower-inside", [[w / 2 - 34, mid - 60, 124], [w / 2 - 60, mid - 40, 120], [w / 2 - 72, mid - 30, 100], [w / 2 - 80, mid - 28, 84]], 6, { only: "mesh" }, 18, 8),
      // the roof: a grille, the switch and the sockets
      ...louvres("tower-shell", 130, 250, 24, facing.top(0, base + h, -40), { out: 2.4 }), stud("clock-steel", 8, 2, 0.6, facing.top(62, base + h, d / 2 - 34), { weight: 0.7, press: { names: ["power"], travel: 1 } }, 28), sheet("tower-ring", circle(10.4, 32), facing.top(62, base + h, d / 2 - 34), { holes: [circle(9, 32)], weight: 0.3, tint: true }),
      ...([["usb-a", 22], ["usb-a", -4], ["usb-c", -26], ["audio", -46]] as const).flatMap(([kind, x]) => port(kind, facing.top(x, base + h + 0.2, d / 2 - 34))),
      // the back: the board's sockets, the slots of the cards, the supply
      sheet("rack-switch", roundRect(44, 150, 1, 1), facing.back(62, mid + 96, -d / 2), { weight: 0.7, lift: 0.3 }), ...upTo(3).flatMap((k) => port("usb-a", facing.back(62, mid + 158 - 22 * k, -d / 2 - 0.4))), ...port("ethernet", facing.back(62, mid + 84, -d / 2 - 0.4)), ...port("hdmi", facing.back(62, mid + 60, -d / 2 - 0.4)), ...upTo(7).map((k) => sheet("rack-switch", roundRect(110, 14, 1, 1), facing.back(16, mid + 4 - 20 * k, -d / 2), { weight: 0.5, lift: 0.3 })), ...port("mains-c14", facing.back(-40, base + 46, -d / 2 - 0.3)), ...louvres("tower-shell", 76, 64, 8, facing.back(34, base + 48, -d / 2), { out: 2 }),
    ], 0.95, 0.55),
  };
};

export const DESK_GEAR: Readonly<Record<string, Making>> = {
  "curved-ultrawide-monitor": screens.ultrawide,
  "curved-gaming-monitor": screens.gamingScreen,
  "flat-monitor-27": screens.flatScreen,
  "monitor-arm": screens.oneArm,
  "monitor-arm-dual": screens.twoArms,
  "monitor-stand-five": screens.fiveArms,
  "beige-tube-monitor": screens.tubeMonitor,
  "monitor-light-bar": screens.lightBar,
  "mechanical-keyboard": mechanical,
  "mechanical-keyboard-compact": compact,
  "beige-office-keyboard": office,
  "gaming-mouse": gamingMouse,
  "beige-office-mouse": officeMouse,
  "desk-speaker": speaker,
  "headphone-stand": headphones,
  "dial-up-modem": modem,
  "desk-server-rack": rack,
  "gaming-tower": tower,
};
