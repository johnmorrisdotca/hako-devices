// Solid-state drives, standing on their lower edge with the label to the viewer: the bare M.2 boards of every length, with their contacts at the left end, and the flat 2.5-inch case with its SATA plug at the right.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Lay } from "../placing.ts";
import { circle, facing, type Gadget, type Piece, type Point, place, sheet, solid } from "../solid.ts";
import { type Area, boardLabel, specks } from "./boards.ts";
import { layer, plate } from "./flat-shell.ts";
import { box, times } from "./label-art-discs.ts";
import type { Laying } from "./label-art.ts";
import { seam } from "./parts.ts";

// a label is a film: taken off, the drive is as thick as before
const lain = (x: number, y: number, z: number): Laying => (pieces) => pieces.map((piece) => ({ ...piece, at: place(x, y, z).multiply(new THREE.Matrix4().makeScale(1, 1, 0.3)).multiply(piece.at) }));

interface M2 {
  long: number;
  /** The keys: where each notch's middle is above the foot of the contact end. */
  keys: readonly number[];
  chips: readonly Area[];
  parts: readonly Area[];
  label: Area;
  colours: readonly [string, string];
  /** A metal block over the board, in place of a label. */
  sink?: boolean;
}

/** An M.2 drive: 22 mm wide, 0.8 thick, 75 places for contacts at one end and half a hole for its screw at the other. */
function m2({ long, keys, chips, parts, label: [lx0, ly0, lx1, ly1], colours, sink }: M2): Gadget {
  const [W, T, CHIP] = [22, 0.8, 1.35];
  const h = T / 2;
  const base = place(-long / 2, 0, 0);
  const face = place(-long / 2, 0, h);
  const notch = (y: number): Point[] => [[0, y + 0.6], [3, y + 0.6], [3.4, y + 0.3], [3.4, y - 0.3], [3, y - 0.6], [0, y - 0.6]];
  const bite: Point[] = Array.from({ length: 9 }, (_, k): Point => [long - 1.75 * Math.sin((Math.PI * k) / 8), W / 2 - 1.75 * Math.cos((Math.PI * k) / 8)]);
  const outline: Point[] = [[0, 0.5], [0.5, 0], [long - 0.6, 0], [long, 0.6], ...bite, [long, W - 0.6], [long - 0.6, W], [0.5, W], [0, W - 0.5], ...[...keys].sort((a, b) => b - a).flatMap(notch)];
  const pads = Array.from({ length: 36 }, (_, k) => 1.4 + k * 0.55).filter((y) => y < W - 1 && !keys.some((key) => Math.abs(y - key) < 1));
  const gold = (z: number, turned: number): Piece => solid("contact-gold", mergeGeometries(pads.map((y) => sheet("contact-gold", box(turned ? long - 3 : 0.25, y - 0.18, turned ? long - 0.25 : 3, y + 0.18), place(), { lift: 0.02 }).mesh.toNonIndexed())), place(turned ? long / 2 : -long / 2, 0, z, 0, turned, 0), { only: "mesh", weight: 0, tint: true });
  const [lw, lh] = [lx1 - lx0, ly1 - ly0];
  const top = sink ? 7 : CHIP;
  // the heat sink: a block that leaves the contacts clear, a rail down each long side, a raised middle and a screw hole near each end of a side
  const fins = (): Piece[] => [
    solid("shell-graphite", layer(plate(9, 0, long - 2, W, 0.6), h, h + 4), base, { weight: 1.2 }),
    solid("shell-graphite", layer(plate(9, 4.4, long - 2, W - 4.4, 0.4), h + 4, h + 7, [], [0, 1.2]), base, { weight: 1 }),
    ...[0.2, W - 1.8].map((y) => solid("shell-graphite", layer(box(9, y, long - 2, y + 1.6), h + 4, h + 5.4, [], [0, 0.3]), base, { weight: 0.8 })),
    ...[14, long - 8].map((x) => sheet("hole", circle(1, 14), facing.top(x - long / 2, W, h + 2), { lift: 0.02, weight: 0.4 })),
    // a mark of our own on top: a bar and two rules that stand for writing
    ...([[16, 9.4, 30, 12.6], [36, 11.4, 62, 12.4], [36, 9.4, 54, 10.2]] as const).map(([x0, y0, x1, y1]) => sheet("silk", box(x0, y0, x1, y1), place(-long / 2, 0, h + 7), { lift: 0.02, weight: 0.3, tint: true })),
  ];
  return {
    pieces: [
      solid("pcb-black", layer(outline, -h, h), base, { weight: 1.4 }),
      gold(h, 0),
      gold(-h, 180),
      ...pads.filter((_, k) => k % 3 === 0).map((y) => seam([[0.25, y], [3, y]], 0.36, face, { mat: "contact-gold", weight: 0.3, only: "drawing", tint: true })),
      sheet("contact-gold", circle(2.9, 20, long, W / 2).map(([x, y]): Point => [Math.min(long, x), y]), face, { holes: [circle(1.8, 16, long, W / 2).map(([x, y]): Point => [Math.min(long - 0.01, x), y])], lift: 0.02, weight: 0.3 }),
      ...chips.map(([x0, y0, x1, y1]) => solid("chip", layer(plate(x0, y0, x1, y1, 0.3, 2), 0, CHIP, [], [0, 0.15]), face, { weight: 0.8, line: layer(box(x0, y0, x1, y1), 0, CHIP) })),
      ...(chips.length === 0 ? [] : [specks("plug-grey", chips.flatMap(([x0, y0, x1, y1]): Area[] => [[x0 + 0.7, y0 + 0.7, x0 + 1.4, y0 + 1.4], [x0 + 2.2, (y0 + y1) / 2 + 0.6, x1 - 1.6, (y0 + y1) / 2 + 1.1], [x0 + 2.2, (y0 + y1) / 2 - 1.1, x1 - 3, (y0 + y1) / 2 - 0.6]]), place(-long / 2, 0, h + CHIP))]),
      specks("smd", parts, face, 0.5),
      ...(sink ? fins() : []),
    ],
    ...(sink ? {} : { sticker: boardLabel(lw, lh, lain(lx0 + lw / 2 - long / 2, ly0 + lh / 2, h + CHIP + 0.06), ...colours), prints: [{ id: "sticker", at: [lx0 + lw / 2 - long / 2, ly0 + lh / 2, top + h + 0.15] as [number, number, number], turn: [0, 0, 0] as [number, number, number], w: lw * 0.55, h: lh * 0.5 }] }),
  };
}

const many = (count: number, make: (k: number) => Area): Area[] => Array.from({ length: count }, (_, k) => make(k));
/** The small parts beside a controller that starts at x. */
const beside = (x: number): Area[] => [...many(5, (k) => [x + k * 2.2, 1.6, x + 1.3 + k * 2.2, 2.4]), ...many(5, (k) => [x + k * 2.2, 19.4, x + 1.3 + k * 2.2, 20.2]), ...many(4, (k) => [4.2, 4 + k * 4, 5, 5.8 + k * 4])];
const M_KEY = [5.5];

const M2S: Readonly<Record<string, M2>> = {
  "m-2-ssd-2280": { long: 80, keys: M_KEY, chips: [[8.5, 5, 20.5, 17], [25, 3.5, 34, 18.5], [37.5, 3.5, 55, 18.5], [57.5, 3.5, 74, 18.5]], parts: beside(9), label: [6.5, 2, 72.5, 20], colours: ["#14181f", "#c2452e"] },
  "m-2-ssd-2230": { long: 30, keys: M_KEY, chips: [[5.6, 6, 13.4, 16], [15.2, 3.2, 27, 18.8]], parts: many(8, (k) => [6 + k * 1.9, 2 + (k % 2) * 17.4, 7.1 + k * 1.9, 2.8 + (k % 2) * 17.4]), label: [7, 4, 27.6, 18], colours: ["#1f4a6e", "#e8a23a"] },
  "m-2-ssd-heat-sink": { long: 80, keys: M_KEY, chips: [], parts: beside(9), label: [6.5, 2, 72.5, 20], colours: ["#14181f", "#c2452e"], sink: true },
};

/** The 2.5-inch drive of 2008: a 7 mm metal case, four screws and the SATA plug in two tongues at its right end. */
function sata(): Gadget {
  const [L, W, T] = [100, 69.85, 7];
  const h = T / 2;
  const base = place(-L / 2, 0, 0);
  const face = place(-L / 2, 0, h);
  // the case steps in where the plug stands; [from the foot, to] of the power and the data tongue
  const [power, data] = [[31.5, 56], [17, 28.5]] as const;
  const bay: Point[] = [[L, data[0] - 3], [L - 5, data[0] - 3], [L - 5, power[1] + 3], [L, power[1] + 3]];
  const outline: Point[] = [...plate(0, 0, L, W, 2.2, 4).slice(0, 5), ...bay, ...plate(0, 0, L, W, 2.2, 4).slice(5)];
  const tongue = ([from, to]: readonly [number, number], contacts: number): Piece[] => [
    solid("plastic-black", layer([[L - 5, from], [L - 0.2, from], [L - 0.2, to - 1.2], [L - 1.6, to - 1.2], [L - 1.6, to], [L - 5, to]], -1.7, -0.3), base, { weight: 0.8 }),
    ...Array.from({ length: contacts }, (_, k) => sheet("contact-gold", box(L - 4.4, from + 0.8 + (k * (to - from - 2.4)) / contacts, L - 0.5, from + 1.4 + (k * (to - from - 2.4)) / contacts), place(-L / 2, 0, -0.3), { lift: 0.02, weight: contacts > 8 ? 0 : 0.3, tint: true })),
  ];
  const screws: readonly Point[] = [[4.2, 4.2], [4.2, W - 4.2], [86, 4.2], [86, W - 4.2]];
  const [lx0, ly0, lx1, ly1] = [8, 10, 90, 60];
  return {
    pieces: [
      solid("band-grey", layer(outline, -h, h, [], [0.5, 0.5]), base, { weight: 1.6, line: layer(outline, -h, h) }),
      ...tongue(power, 15),
      ...tongue(data, 7),
      seam([[0.6, W * 0.5], [L - 5.5, W * 0.5]], 0.01, face, { mat: "plate-tin", weight: 0, only: "mesh" }),
      ...screws.flatMap(([x, y]) => [sheet("hole", circle(1.7, 16, x, y), face, { lift: 0.03, weight: 0.5 }), sheet("steel", circle(1.1, 12, x, y), face, { lift: 0.06, weight: 0.3 }), sheet("hole", box(x - 0.8, y - 0.18, x + 0.8, y + 0.18), face, { lift: 0.09, weight: 0 })]),
      // the underside: the same four screws
      ...screws.map(([x, y]) => sheet("hole", circle(1.7, 16, L / 2 - x, y), place(0, 0, -h, 0, 180, 0), { only: "mesh", weight: 0, lift: 0.03 })),
    ],
    sticker: boardLabel(lx1 - lx0, ly1 - ly0, lain((lx0 + lx1) / 2 - L / 2, (ly0 + ly1) / 2, h + 0.02), "#1f6b84", "#c2452e"),
    prints: [{ id: "sticker", at: [(lx0 + lx1) / 2 - L / 2, (ly0 + ly1) / 2, h + 0.12], turn: [0, 0, 0], w: 50, h: 26 }],
  };
}

/** The mSATA drive: a board 50.95 by 29.85 mm with two screw holes at one end and its contacts and one notch at the other. Traced from a photograph of its front. */
function msata(): Gadget {
  const [L, W, T, CHIP] = [50.95, 29.85, 1, 1.2];
  const h = T / 2;
  const base = place(-L / 2, 0, 0);
  const face = place(-L / 2, 0, h);
  const outline: Point[] = [[0, 0.8], [0.8, 0], [L, 0], [L, 9.9], [L - 3.2, 9.9], [L - 3.2, 12.2], [L, 12.2], [L, 27.55], [L - 3.2, 27.55], [L - 3.2, W], [0.8, W], [0, W - 0.8]];
  const screws: readonly Point[] = [[2.85, 2.9], [2.85, W - 2.9]];
  const holes = screws.map(([x, y]) => circle(1.3, 14, x, y));
  const pads = times(34, (k) => 2.9 + k * 0.72).filter((y) => y < 9.5 || (y > 12.6 && y < 27));
  const chips: readonly Area[] = [[11, 4, 23.5, 26], [26, 1, 44, 28.8]];
  const [lx0, ly0, lx1, ly1] = [10, 3, 40, 26];
  return {
    pieces: [
      solid("pcb-blue", layer(outline, -h, h, holes), base, { weight: 1.4, line: layer(outline, -h, h) }),
      ...screws.flatMap(([x, y]) => [sheet("contact-gold", circle(2.7, 20, x, y), face, { holes: [circle(1.3, 14, x, y)], lift: 0.02, weight: 0.4 }), sheet("hole", circle(1.3, 14, x, y), face, { lift: 0.02, weight: 0.4, only: "drawing" })]),
      ...pads.map((y) => sheet("contact-gold", box(L - 2.9, y - 0.25, L - 0.3, y + 0.25), face, { lift: 0.02, weight: 0.2, tint: true })),
      ...chips.map(([x0, y0, x1, y1]) => solid("chip", layer(plate(x0, y0, x1, y1, 0.3, 2), 0, CHIP, [], [0, 0.15]), face, { weight: 0.8, line: layer(box(x0, y0, x1, y1), 0, CHIP) })),
      specks("smd", [...many(8, (k) => [45.4, 7 + k * 2.3, 46.9, 8.1 + k * 2.3]), ...many(5, (k) => [6.2, 7 + k * 3.4, 7.4, 8.8 + k * 3.4])], face, 0.5),
    ],
    sticker: boardLabel(lx1 - lx0, ly1 - ly0, lain((lx0 + lx1) / 2 - L / 2, (ly0 + ly1) / 2, h + CHIP + 0.06), "#14181f", "#c2452e"),
    prints: [{ id: "sticker", at: [(lx0 + lx1) / 2 - L / 2, (ly0 + ly1) / 2, h + CHIP + 0.15], turn: [0, 0, 0], w: 18, h: 11 }],
  };
}

export const SSDS: Readonly<Record<string, (lay?: Lay) => Gadget>> = {
  ...Object.fromEntries(Object.entries(M2S).map(([key, spec]) => [key, () => m2(spec)])),
  "ssd-2-5-inch": sata,
  "msata-ssd": msata,
};
