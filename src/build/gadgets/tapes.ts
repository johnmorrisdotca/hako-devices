// Tapes in their cassettes, standing on their lower edge with the label to the front.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, type Making, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { circle, facing, type Gadget, inset, type Piece, type Point, place, roundRect, sheet, type Solid, solid } from "../solid.ts";
import { grooves } from "./cartridge-flat.ts";
import { flatCase, laid, layer, mirrored, onSide, plate } from "./flat-shell.ts";
import { feathers, jellyfish, notes, palms, piano, pinwheel, road, soundBars, stage, swallows } from "./label-art-tapes.ts";
import { behindPane, cutTo, hub, laidRound, liddedCase, type Lidded, onBack, toothed, well } from "./tape-shell.ts";

const round = (x: number, y: number, r: number, seg = 40): Point[] => circle(r, seg, x, y);
const moved = (points: readonly Point[], x: number, y: number): Point[] => points.map(([u, v]) => [u + x, v + y]);
/** A block standing in a case, from its lower left corner. */
const block = (mat: Material, wide: number, x0: number, y0: number, x1: number, y1: number, deep: number): Solid => solid(mat, layer([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], -deep, deep), place(-wide / 2, 0, 0), { only: "mesh", weight: 0 });
/** A small screw in its hole, on one side of a case. */
const screws = (wide: number, h: number, at: readonly Point[], r = 1.7): Piece[] => [1, -1].flatMap((side) => at.flatMap(([x, y]) => {
  const lie = side > 0 ? place(x - wide / 2, y, h) : place(x - wide / 2, y, -h, 0, 180, 0);
  const more = side > 0 ? { weight: 0.3 } : { weight: 0, only: "mesh" as const };
  return [sheet("hole", circle(r, 18), lie, { lift: 0.02, ...more }), sheet("hub-metal", circle(r * 0.72, 16), lie, { lift: 0.05, ...more }), sheet("hole", [[-r * 0.55, -0.12], [r * 0.55, -0.12], [r * 0.55, 0.12], [-r * 0.55, 0.12]], lie, { lift: 0.08, only: "mesh", weight: 0 })];
}));
/** An outline with notches cut up into its foot, [from, to, how deep], from the left. */
const feet = (points: readonly Point[], cuts: readonly (readonly [number, number, number])[]): Point[] => {
  const low = points.findIndex(([, y], i) => y < 1e-6 && points[(i + 1) % points.length][1] < 1e-6);
  return [...points.slice(low + 1), ...points.slice(0, low + 1), ...cuts.flatMap(([x0, x1, deep]): Point[] => [[x0, 0], [x0, deep], [x1, deep], [x1, 0]])];
};

/** The sound cassette of 1963, in a cream shell: the case, the hubs and the holes are the standard's; the band and the window are measured on photographs. */
export function compactCassette(lay?: Lay): Gadget {
  const [W, H, T] = [100.4, 63.8, 8.7];
  const h = T / 2;
  const [mat, shade] = ["game-white", "game-white-shade"] as const;
  const outline = plate(0, 0, W, H, 3, 4);
  const hubs = [W / 2 - 21.25, W / 2 + 21.25];
  const y = 34.8;
  const open = hubs.map((x) => toothed(x, y, 5, 1.1, 6, 1.5));
  const small = [round(W / 2 - 24, 3.5, 2.25, 20), round(W / 2 + 24, 3.5, 2.25, 20), plate(W / 2 - 16, 3.5, W / 2 - 12, 7.1, 1.4, 3), plate(W / 2 + 12, 3.5, W / 2 + 16, 7.1, 1.4, 3)];
  const hump: Point[] = [[W / 2 - 35.1, 0.3], [W / 2 + 35.1, 0.3], [W / 2 + 31.8, 15.6], [W / 2 - 31.8, 15.6]];
  const paper = plate(5.4, 17.6, 95, 60.6, 1.6, 4);
  const bandBottom = y - 8.5;
  const band = plate(W / 2 - 30.5, bandBottom, W / 2 + 30.5, y + 8.5, 8.2, 8);
  const paperY = 39.1;
  // In a player the stripes must clear the raised band on the front of the cassette.
  const stripeTop = lay ? bandBottom - paperY - 0.1 : undefined;
  const window = plate(W / 2 - 11.5, y - 4.6, W / 2 + 11.5, y + 4.6, 0.8, 3);
  const at = place(-W / 2, 0, 0);
  const mouths = [[16.8, 30.2, 5.4], [W / 2 - 7, W / 2 + 7, 5.4], [W - 30.2, W - 16.8, 5.4]] as const;
  const pack = (r: number, x: number) => round(x, y, r, 64);
  const dip = 0.35;
  // both sides are alike: what is on the front is on the back too, turned over
  const both = (z: number, material: Material, points: readonly Point[], holes: readonly (readonly Point[])[], thick: number, weight = 0.7) => ([1, -1] as const).map((side) => onSide(material, W, T, side, points, z, z + thick, holes, weight));
  const face: Piece[] = behindPane(W, h, dip + 0.4, window, "card-ink-shade", [{ mat: "tape-brown", of: pack(18.6, hubs[0]) }, { mat: "tape-brown", of: pack(24, hubs[1]) }]);
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline: feet(outline, mouths), edge: 0.35, skin: dip, through: [...hubs.map((x) => round(x, y, 5.6)), window, ...small], open: [...open, ...small], front: { outline, holes: [inset(paper, -0.25)] }, back: { outline, holes: [inset(paper, -0.25)] } }),
      ...both(0, mat, hump, small, 1.65, 1),
      ...both(-dip, "card-ink", band, [...hubs.map((x) => round(x, y, 5.6)), window], dip + 0.12),
      ...hubs.map((x, i) => hub("game-white-shade", W, h + 0.12, x, y, 8, open[i], 2.6)),
      // the tape behind the window and across the foot, and the felt that presses it to the head
      ...[[18.6, hubs[0]], [24, hubs[1]]].map(([r, x]) => solid("tape-brown", layer(cutTo(pack(r, x), plate(2, 17, W - 2, H - 2)), -1.9, 1.9, [round(x, y, 7.4)]), at, { only: "mesh", weight: 0 })),
      ...face.slice(0, 3).map((piece): Piece => (piece.is === "solid" ? { ...piece, only: "drawing" } : piece)),
      ...([1, -1] as const).map((side) => sheet("clear", window, side > 0 ? place(-W / 2, 0, h - 0.1) : place(W / 2, 0, 0.1 - h, 0, 180, 0), { only: "mesh", weight: 0, lift: 0 })),
      block("tape-brown", W, 15, 1.3, W - 15, 1.5, 1.9),
      block("hub-cream", W, W / 2 - 4, 1.5, W / 2 + 4, 4, 1.8),
      block("shutter-metal", W, W / 2 - 6, 4, W / 2 + 6, 4.4, 2.2),
      ...screws(W, h, [[4.4, 4.4], [W - 4.4, 4.4], [4.4, H - 3.4], [W - 4.4, H - 3.4]], 1.5),
      ...screws(W, h + 1.65, [[W / 2, 9.8]], 1.5),
      // the two tabs that are broken out to keep a recording
      ...[10.5, W - 10.5].map((x) => sheet(shade, roundRect(6, 4.4, 0.3, 2), facing.top(x - W / 2, H, 0), { weight: 0.4, lift: 0.04 })),
    ],
    sticker: palms(89.6, 43, 1.6, laidRound(W, W / 2, paperY, h, dip, roundRect(89.6, 43, 1.6, 4), [moved(band, -W / 2, -paperY)]), stripeTop),
    prints: [{ id: "sticker", at: [0, 52, h], turn: [0, 0, 0], w: 70, h: 14 }],
  };
}

/** What a case with a lid adds to its pieces: the lid in its place, or as a door of its own. */
const lidOf = (key: string, state: DeviceState | undefined, spec: Lidded, more: readonly Piece[], on: readonly Piece[] = []): Doored => {
  const { pieces, lid } = liddedCase(spec);
  const whole = [...lid, ...on];
  return { pieces: [...pieces, ...more, ...(opens(state, "lid") ? [] : whole)], ...(opens(state, "lid") ? { doors: [doorOf(key, "lid", state, { pieces: whole })] } : {}) };
};
/** A hub of a video tape behind a window: its white disc, the well in it and the spokes. */
const reel = (x: number, y: number, r: number, pack: number, white: Material = "plastic-white") => [
  { mat: "tape-brown" as Material, of: round(x, y, pack, 72) },
  { mat: white, of: round(x, y, r, 40) },
  { mat: "hub-grey" as Material, of: round(x, y, r * 0.62, 32) },
  { mat: white, of: round(x, y, r * 0.5, 28) },
];

/** The large video cassette of 1976. Measured on straight photographs of both faces. */
export function vhsCassette(state?: DeviceState): Doored {
  const [W, H, T] = [187, 103, 25];
  const h = T / 2;
  const [mat, shade] = ["card-ink", "card-ink-shade"] as const;
  const y = 47;
  const hubs = [47.8, 139.2];
  const window = (x0: number): Point[] => {
    const arc = Array.from({ length: 13 }, (_, k): Point => [47.8 + 42.6 * Math.cos(((146 + (68 * k) / 12) * Math.PI) / 180), y + 42.6 * Math.sin(((146 + (68 * k) / 12) * Math.PI) / 180)]);
    const left: Point[] = [[47.2, 23.4], [47.2, 71], [arc[0][0], 71], ...arc.filter(([, v]) => v < 71 && v > 23.4), [arc[12][0], 23.4]];
    return x0 < W / 2 ? left : left.map(([x, v]): Point => [W - x, v]).reverse();
  };
  const windows = [window(0), window(W)];
  const paper = plate(53.4, 23.4, 133.6, 71, 1, 3);
  const wells = hubs.map((x) => round(W - x, y, 17.6));
  const lines = (y0: number, count: number, step: number, x0: number, x1: number) => Array.from({ length: count }, (_, i) => [x0 - W / 2, y0 + i * step, x1 - W / 2, y0 + i * step] as const);
  const low = 1.3;
  return {
    ...lidOf("vhs-cassette", state, {
      mat, shade, wide: W, high: H, thick: T, r: 2.6, edge: 0.5, skin: low, band: 9.5, cheek: 26.6, side: 1.7, mouth: 17, post: 13,
      front: { holes: [...windows, inset(paper, -0.4)] }, back: { holes: wells },
      gaps: [[165.5, 170.5, 9], [76, 102, 15.4], [5, 44, 13]],
    }, [
      ...windows.flatMap((points, i) => behindPane(W, h, low, points, "hub-grey", reel(hubs[i], y, 12.6, i ? 25 : 34))),
      sheet(mat, inset(paper, -0.4), place(-W / 2, 0, h - 0.42), { lift: 0, only: "mesh", weight: 0 }),
      ...grooves(shade, lines(5, 5, 3, 1.6, W - 1.6), 0.5, place(0, 0, h)),
      ...grooves(shade, lines(79.2, 4, 3.6, 3, W - 3), 0.5, place(0, 0, h)),
      sheet("hole", round(93, 30, 1.9, 20), place(-W / 2, 0, h - 0.4), { lift: 0.02, only: "mesh", weight: 0 }),
      ...hubs.flatMap((x) => well(W, h, low, x, y, 17, toothed(x, y, 9.4, 2.4, 8, 3))),
      ...[...hubs.map((x) => round(x, y, 13, 40))].map((points) => onBack(W, h, "hub-cream", points, 0.075 - low)),
      onBack(W, h, "hole", round(93.2, 78.5, 3.4, 24)),
      onBack(W, h, "hole", plate(2, 50, 27, 53, 0.4, 2)),
      onBack(W, h, shade, plate(1, 22.2, W - 1, 23.4)),
      ...lines(26, 6, 3.4, 0, 0).flatMap(([, v]) => [[1.5, 29], [66.5, 120.5], [158, W - 1.5]].map(([x0, x1]) => onBack(W, h, shade, plate(x0, v, x1, v + 0.5), 0.015))),
      ...[[11.6, 7.5], [W - 11.6, 7.5], [150, 95]].map(([x, v]) => onBack(W, h, "hole", round(x, v, 2.4, 20))),
      ...[[11.6, 7.5], [W - 11.6, 7.5], [150, 95]].map(([x, v]) => onBack(W, h, "hub-metal", round(x, v, 1.7, 18), 0.05)),
      // the place of the tab that keeps a recording, in the lower edge
      sheet("hole", roundRect(11, 9, 0.6, 2), facing.bottom(-W / 2 + 18, 0, -4), { only: "mesh", weight: 0, lift: 0.03 }),
    ], [sheet(shade, [[-3, 0], [3, 0], [0, 3.6]], place(0, 95.4, h), { lift: 0.03, weight: 0.4 })]),
    sticker: stage(79.4, 46.8, 0.8, laid(W, 93.5, 47.2, h, 0.42)),
    prints: [{ id: "sticker", at: [0, 47.2, h], turn: [0, 0, 0], w: 70, h: 40 }],
  };
}

/** The smaller video cassette of 1975, with one round window. The face is traced from a free photograph; no photograph shows its back, which is an estimate. */
export function betamaxCassette(state?: DeviceState): Doored {
  const [W, H, T] = [156, 96, 25];
  const h = T / 2;
  const [mat, shade] = ["card-ink", "card-ink-shade"] as const;
  const [x, y] = [39.2, 38.9];
  const window = round(x, y, 33.6, 72);
  const paper = plate(82.6, 3.8, 148.2, 72.8, 1.2, 3);
  const low = 1.3;
  const other = W - x;
  return {
    ...lidOf("betamax-cassette", state, {
      mat, shade, wide: W, high: H, thick: T, r: 1.6, edge: 0.5, skin: low, band: 11.6, cheek: 27.9, side: 2.6, mouth: 19, post: 12,
      front: { holes: [window, inset(paper, -0.4)] }, back: { holes: [x, other].map((v) => round(W - v, y, 14.6)) }, gaps: [[60, 96, 14]],
    }, [
      ...behindPane(W, h, low, window, "card-ink-shade", [{ mat: "tape-brown", of: round(x, y, 32, 72) }, { mat: "disc-silver", of: round(x, y, 15.6, 48) }, { mat: "hub-grey", of: round(x, y, 6, 30) }, { mat: "disc-silver", of: round(x, y, 5, 30) }]),
      sheet(mat, inset(paper, -0.4), place(-W / 2, 0, h - 0.42), { lift: 0, only: "mesh", weight: 0 }),
      // the ribs of the face, which run up it
      ...grooves(shade, Array.from({ length: 38 }, (_, i) => 3 + i * 4.05).flatMap((v): (readonly [number, number, number, number])[] => {
        const reach = Math.abs(v - x) < 35 ? Math.sqrt(35 ** 2 - (v - x) ** 2) : 0;
        if (v > 81.6 && v < 149.2) return [[v - W / 2, 74.6, v - W / 2, 83]];
        return reach ? [[v - W / 2, y + reach, v - W / 2, 83], ...(y - reach > 2.4 ? [[v - W / 2, 1.6, v - W / 2, y - reach] as const] : [])] : [[v - W / 2, 1.6, v - W / 2, 83]];
      }), 0.35, place(0, 0, h)),
      ...[x, other].flatMap((v) => well(W, h, low, v, y, 14, toothed(v, y, 8, 2, 6, 3))),
      ...[[7, 7], [W - 7, 7]].flatMap(([u, v]) => [onBack(W, h, "hole", round(u, v, 2.4, 20)), onBack(W, h, "hub-metal", round(u, v, 1.7, 18), 0.05)]),
      onBack(W, h, "hole", round(W / 2, 70, 3, 24)),
    ], [sheet("hub-grey", [[-2.6, 0], [2.6, 0], [0, 4.4]], place(0, 88, h), { lift: 0.03, weight: 0.4 })]),
    sticker: road(65, 68.4, 1, laid(W, 115.4, 38.3, h, 0.42)),
    prints: [{ id: "sticker", at: [115.4 - W / 2, 38.3, h], turn: [0, 0, 0], w: 56, h: 60 }],
  };
}

/** The video tape 8 mm wide of 1985. Measured on five photographs that show every side. */
export function video8Cassette(state?: DeviceState): Doored {
  const [W, H, T] = [95, 62.5, 15];
  const h = T / 2;
  const [mat, shade] = ["card-ink", "card-ink-shade"] as const;
  const y = 24.6;
  const hubs = [24.4, 70.8];
  const pane = plate(12.4, 1.2, 82.8, 38.6, 0.4, 2);
  const clear = plate(14, 1.6, 81.4, 29.8, 0.4, 2);
  const paper = plate(11.6, 39.4, 83.2, 47.4, 0.5, 2);
  const low = 0.9;
  return {
    ...lidOf("video8-cassette", state, {
      mat, shade, wide: W, high: H, thick: T, r: 1.4, edge: 0.35, skin: low, band: 5.4, cheek: 21.6, side: 1, mouth: 12.6, post: 10,
      front: { holes: [pane, inset(paper, -0.2)] }, back: { holes: hubs.map((x) => round(W - x, y, 9.4)) }, gaps: [[12, 83, 10]],
    }, [
      ...behindPane(W, h, low, pane, "card-ink-shade", []),
      ...behindPane(W, h, low, clear, "card-ink-shade", hubs.flatMap((x, i) => [{ mat: "tape-brown" as Material, of: cutTo(round(x, y, 21.4, 72), i ? [[47.6, 0], [W, 0], [W, H], [47.6, H]] : [[0, 0], [47.4, 0], [47.4, H], [0, H]]) }, { mat: "disc-silver" as Material, of: round(x, y, 7.8, 40) }, { mat: "hub-grey" as Material, of: round(x, y, 2.4, 20) }])),
      ...(["mesh", "drawing"] as const).map((only) => sheet("card-ink-shade", [[36.6, 1.6], [59, 1.6], [59, 10.4], [56, 13.6], [39.6, 13.6], [36.6, 10.4]], place(-W / 2, 0, only === "mesh" ? h - 0.14 : h + 0.3), { only, weight: only === "mesh" ? 0 : 0.5, lift: 0 })),
      ...grooves(shade, [2.6, 4.2, 5.8, 7.4, 9, 86, 87.6, 89.2, 90.8, 92.4].map((v) => [v - W / 2, 1, v - W / 2, 53] as const), 0.6, place(0, 0, h)),
      sheet("hub-grey", plate(11.4, 53.6, 83.2, 56.6), place(-W / 2, 0, h), { lift: 0.03, weight: 0.4 }),
      sheet(mat, inset(paper, -0.2), place(-W / 2, 0, h - 0.36), { lift: 0, only: "mesh", weight: 0 }),
      ...hubs.flatMap((x) => well(W, h, low, x, y, 8.9, toothed(x, y, 5, 1.4, 6, 1.9))),
      onBack(W, h, "hole", round(47.4, 39.6, 3.2, 24)),
      ...[[47.4, 33.6, 1.2], [6, 13, 1.5], [10.6, 13, 1.5], [6, 8.4, 1.5], [10.6, 5, 1.3], [6, 4.4, 1.5], [6.4, 47, 1.6], [W - 6.4, 47, 1.6]].map(([u, v, r]) => onBack(W, h, "hole", round(W - u, v, r, 18))),
      onBack(W, h, "hole", plate(44, 11.4, 47.4, 16)),
      ...Array.from({ length: 5 }, (_, i) => onBack(W, h, shade, plate(20 + i * 9.6, 3.6, 28.6 + i * 9.6, 8))),
      // the window for the lamp and the slots in the two ends
      ...[-1, 1].map((s) => sheet("hole", roundRect(3, 9, 0.3, 2), (s < 0 ? facing.left : facing.right)((s * W) / 2, 8, 0), { only: "mesh", weight: 0, lift: 0.03 })),
    ]),
    sticker: notes(71.4, 7.8, 0.4, laid(W, 47.4, 43.4, h, 0.36)),
    prints: [{ id: "sticker", at: [47.4 - W / 2, 43.4, h], turn: [0, 0, 0], w: 60, h: 6 }],
  };
}

/** The smallest of these video tapes, from 1995, with a red lid. Its face is traced from a free photograph; no photograph shows its back, which is an estimate. */
export function minidvCassette(state?: DeviceState): Doored {
  const [W, H, T] = [66, 48, 12.2];
  const h = T / 2;
  const [mat, shade] = ["card-ink", "card-ink-shade"] as const;
  const y = 19.2;
  const window = plate(16, 9.4, 30.6, 24.4, 0.4, 2);
  const paper = plate(33.4, 9.4, 62.4, 24.4, 0.6, 2);
  const low = 0.9;
  return {
    ...lidOf("minidv-cassette", state, {
      mat, shade, lidMat: "tape-red", wide: W, high: H, thick: T, r: 1.2, edge: 0.3, skin: low, band: 11.8, cheek: 19, side: 0.8, mouth: 11.6, post: 7,
      front: { holes: [window, inset(paper, -0.2)] }, back: { holes: [17.4, W - 17.4].map((x) => round(W - x, y, 7.2)) }, gaps: [[8, W - 8, 9]],
    }, [
      ...behindPane(W, h, low, window, "card-ink-shade", [{ mat: "hub-grey", of: round(17.4, y, 13.6, 60) }, { mat: "disc-silver", of: round(17.4, y, 5.4, 36) }, { mat: "hub-grey", of: round(17.4, y, 3.4, 28) }]),
      sheet(mat, inset(paper, -0.2), place(-W / 2, 0, h - 0.36), { lift: 0, only: "mesh", weight: 0 }),
      ...grooves(shade, [[3, 8, W - 3, 8], [14, 1, 14, 8], [25, 1, 25, 8], [36, 1, 36, 8], [47, 1, 47, 8]].map(([a, b, c, d]) => [a - W / 2, b, c - W / 2, d] as const), 0.3, place(0, 0, h)),
      ...[17.4, W - 17.4].flatMap((x) => well(W, h, low, x, y, 6.8, toothed(x, y, 4, 1.1, 6, 1.5))),
      ...[[5, 5], [W - 5, 5]].map(([u, v]) => onBack(W, h, "hole", round(u, v, 1.5, 18))),
      // the four contacts at the end of the lower edge
      ...Array.from({ length: 4 }, (_, i) => sheet("gold", roundRect(1.4, 4, 0.1, 1), facing.bottom(-W / 2 + 6 + i * 2.2, 0, -1), { only: "mesh", weight: 0, lift: 0.03 })),
    ], [
      sheet("card-ink", plate(3.2, 46, W - 3.2, H - 0.5), place(-W / 2, 0, h), { lift: 0.03, weight: 0.4 }),
      sheet("card-ink-shade", [[-1.6, 0], [1.6, 0], [0, 1.8]], place(0, 37.6, h), { lift: 0.03, weight: 0.3 }),
    ]),
    sticker: pinwheel(28.6, 14.6, 0.5, laid(W, 47.9, 16.9, h, 0.36)),
    prints: [{ id: "sticker", at: [47.9 - W / 2, 16.9, h], turn: [0, 0, 0], w: 25, h: 12 }],
  };
}

/** The digital sound tape of 1987, its lid and its slide shut. The case and its underside are the standard's; the face is traced from a free photograph. */
export function datCassette(state?: DeviceState): Doored {
  const [W, H, T] = [73, 54, 10.5];
  const h = T / 2;
  const [mat, shade] = ["card-ink", "card-ink-shade"] as const;
  const y = 20.8;
  const hubs = [21.6, 51.4];
  const window = plate(7.4, 6.8, 67.2, 31.8, 0.6, 2);
  const paper = plate(7.6, 33, 66, 40.6, 0.5, 2);
  const low = 0.8;
  const slide = plate(0.6, 15, W - 0.6, 42.4);
  return {
    ...lidOf("dat-cassette", state, {
      mat, shade, wide: W, high: H, thick: T, r: 1.2, edge: 0.3, skin: low, band: 1.6, cheek: 10.4, side: 1.6, mouth: 9, post: 8,
      front: { holes: [window, inset(paper, -0.2)] }, gaps: [[10, W - 10, 7]],
    }, [
      ...behindPane(W, h, low, window, "hub-grey", hubs.flatMap((x, i) => [{ mat: "tape-brown" as Material, of: cutTo(round(x, y, 15.4, 60), i ? [[36.6, 0], [W, 0], [W, H], [36.6, H]] : [[0, 0], [36.4, 0], [36.4, H], [0, H]]) }, { mat: "disc-silver" as Material, of: round(x, y, 7.4, 40) }, { mat: "card-ink-shade" as Material, of: round(x, y, 6.4, 40) }, { mat: "plastic-white" as Material, of: round(x, y, 5.6, 36) }, { mat: "hole" as Material, of: toothed(x, y, 4.4, 1.1, 6, 1.6) }])),
      ...(["mesh", "drawing"] as const).map((only) => sheet(mat, [[22, 31.8], [26, 27], [47, 27], [51, 31.8]], place(-W / 2, 0, only === "mesh" ? h - 0.12 : h + 0.4), { only, weight: only === "mesh" ? 0 : 0.5, lift: 0 })),
      ...grooves(shade, [[7, 41.4, 66.4, 41.4], [7, 5.4, 67.4, 5.4], [7, 4.4, 67.4, 4.4], [7, 3.4, 67.4, 3.4]].map(([a, b, c, d]) => [a - W / 2, b, c - W / 2, d] as const), 0.35, place(0, 0, h)),
      sheet("hole", plate(31.4, 43.8, 41.8, 46, 0.2, 2), place(-W / 2, 0, h), { lift: 0.03, weight: 0.4 }),
      sheet(shade, [[34.6, 47.4], [38.6, 47.4], [36.6, 51.2]], place(-W / 2, 0, h), { lift: 0.03, weight: 0.3 }),
      sheet(mat, inset(paper, -0.2), place(-W / 2, 0, h - 0.36), { lift: 0, only: "mesh", weight: 0 }),
      // the slide over the back, its two round holes and its two catches; the row of holes along the foot
      onBack(W, h, shade, slide, 0.02),
      onBack(W, h, mat, inset(slide, 0.25), 0.05),
      onBack(W, h, mat, plate(0.6, 5.4, W - 0.6, 14.4), 0.05),
      ...[21.4, 51.2].flatMap((x) => [onBack(W, h, shade, round(x, 30.8, 5.7), 0.08), onBack(W, h, "hole", round(x, 30.8, 5.2), 0.1), onBack(W, h, "card-ink", round(x, 30.8, 4.9), 0.12)]),
      ...[12.1, 60.5].map((x) => onBack(W, h, "hole", plate(x - 1, 37, x + 1, 51), 0.08)),
      ...[2, 6, 56.6, 63.2, 67.2, 71].map((x) => onBack(W, h, "hole", round(x, 2.2, 1.2, 18))),
      onBack(W, h, "hole", plate(15.4, 1, 17.6, 3.8, 1, 4)),
    ]),
    sticker: soundBars(58, 7.2, 0.4, laid(W, 36.8, 36.8, h, 0.36)),
    prints: [{ id: "sticker", at: [0.3, 36.8, h], turn: [0, 0, 0], w: 50, h: 6 }],
  };
}

/** The tape of dictation machines, from 1969, in a clear shell. The face is traced from a free photograph. */
export function microcassette(): Gadget {
  const [W, H, T] = [50, 33, 8];
  const h = T / 2;
  const mat: Material = "tape-clear";
  const y = 17.2;
  const hubs = [14.8, 35.8];
  const open = hubs.map((x) => toothed(x, y, 4.6, 0.9, 8, 1.1));
  const outline = plate(0, 0, W, H, [1.8, 0.8, 0.8, 1.8], 4);
  const paper: Point[] = [[1.2, 3.6], [4, 3.6], [4, 6], [9.2, 6], [9.2, 3.4], [40, 3.4], [40, 6], [44.6, 6], [44.6, 3.6], [48.6, 3.6], [48.6, 29.6], [28, 29.6], [28, 26.8], [22, 26.8], [22, 29.6], [1.2, 29.6]];
  const ring = (x: number, r: number, from: number, to: number) => Array.from({ length: 21 }, (_, k): Point => [x + r * Math.cos(((from + ((to - from) * k) / 20) * Math.PI) / 180), y + r * Math.sin(((from + ((to - from) * k) / 20) * Math.PI) / 180)]);
  const band = [...ring(hubs[0], 6, 36, 324), ...ring(hubs[1], 6, -144, 144)];
  const at = place(-W / 2, 0, 0);
  const holes = hubs.map((x) => round(x, y, 5.2));
  const mid: Point = [W / 2, 16.6];
  const both = (material: Material, points: readonly Point[], cuts: readonly (readonly Point[])[], z: number, thick: number) => ([1, -1] as const).map((side) => onSide(material, W, T, side, points, z, z + thick, cuts, 0.6));
  const window = plate(20.6, 13.8, 30, 20.6);
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline: feet(outline, [[8, 15.5, 2.6], [20.4, 29.6, 2.2], [34.5, 42, 2.6]]), edge: 0.25, skin: 0.3, through: holes, open, front: { outline }, back: { outline } }),
      ...both("card-ink", band, [...holes, window], 0.02, 0.1),
      ...hubs.map((x, i) => hub("game-white-shade", W, h + 0.12, x, y, 6.6, open[i], 2.4)),
      ...[[9.6, hubs[0]], [11.6, hubs[1]]].map(([r, x], i) => solid("tape-brown", layer(cutTo(round(x, y, r, 56), plate(1.2, 3.6, W - 1.2, H - 1.2)), -1.6, 1.6 - i * 0.01, [round(x, y, 6)]), at, { only: "mesh", weight: 0 })),
      ...behindPane(W, h, 0.8, window, "hub-grey", [{ mat: "tape-brown", of: round(hubs[0], y, 9.6, 56) }, { mat: "tape-brown", of: round(hubs[1], y, 11.6, 56) }]).slice(0, 3).map((piece): Piece => (piece.is === "solid" ? { ...piece, only: "drawing" } : piece)),
      block("tape-brown", W, 4, 0.8, W - 4, 0.95, 1.5),
      ...[4, W - 4].map((x) => solid("plastic-white", layer(round(x, 2.6, 1.5, 20), -1.8, 1.8), at, { only: "mesh", weight: 0 })),
      sheet("hub-grey", round(3, 2, 1, 18), place(-W / 2, 0, h), { lift: 0.02, weight: 0.3 }),
      sheet("hub-grey", round(W - 3, 2, 1, 18), place(-W / 2, 0, h), { lift: 0.02, weight: 0.3 }),
      // the label of the other side is plain
      sheet("game-white", mirrored(paper, W), place(W / 2, 0, -h, 0, 180, 0), { only: "mesh", lift: 0.01, weight: 0, holes: [mirrored(band, W)] }),
    ],
    sticker: ((lay) => {
      const cut = moved(paper, -mid[0], -mid[1]);
      return swallows(47.4, 26, 0.6, ([base, ...inks]) => lay([{ ...base, line: sheet(base.mat, cut, place(), { lift: 0 }).mesh }, ...inks]));
    })(laidRound(W, mid[0], mid[1], h, 0.05, moved(paper, -mid[0], -mid[1]), [moved(band, -mid[0], -mid[1])])),
    prints: [{ id: "sticker", at: [0, 7, h + 0.02], turn: [0, 0, 0], w: 24, h: 5 }],
  };
}

/** The digital cassette of 1992, its metal slide shut. Traced from free photographs of both sides. */
export function digitalCompactCassette(): Gadget {
  const [W, H, T] = [100.4, 63.8, 9.6];
  const h = T / 2;
  const [mat, shade] = ["tape-slate", "tape-slate-shade"] as const;
  const outline = plate(0, 0, W, H, 1.6, 4);
  const paper = plate(4.6, 11.4, 95, 62.2, 0.8, 3);
  const slide: Point[] = [[15, 0], [84, 0], [84, 3], [82.6, 5.6], [82.6, 40], [81.4, 43.4], [19.4, 43.4], [18, 40], [18, 5.6], [15, 3]];
  const back = mirrored(slide, W);
  const hole = (points: readonly Point[]) => mirrored(points, W);
  const dark = [round(55, 33.6, 6.6), round(20.8, 4, 2.1, 24), round(47.4, 4.6, 2.2, 24), plate(17.6, 11, 23, 13.8), plate(41, 5, 44.6, 8.2), plate(74, 9.4, 80, 12), [[55.6, 0.8], [68, 0.8], [66, 4.4], [58, 4.4]] as Point[]];
  const dip = 0.35;
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline, edge: 0.4, skin: dip, front: { holes: [inset(paper, -0.25)] } }),
      onSide("shutter-metal", W, T, 1, plate(17, 0, 84, 9.6), 0, 0.12),
      onSide("shutter-metal", W, T, -1, back, 0, 0.12, dark.map(hole)),
      ...dark.map((points) => onBack(W, h, "hole", hole(points), 0.03)),
      onBack(W, h, mat, hole(round(55, 33.6, 6.6)), 0.06),
      // the slide goes round the foot in three straps, and the tape shows between them
      ...[[17, 34], [43.4, 58], [70, 84]].map(([x0, x1]) => solid("shutter-metal", layer([[x0, -0.12], [x1, -0.12], [x1, 0.1], [x0, 0.1]], -h - 0.12, h + 0.12), place(-W / 2, 0, 0), { weight: 0.6 })),
      ...[[35, 42.4], [59, 69]].flatMap(([x0, x1]) => [sheet("hole", roundRect(x1 - x0, 6.4, 0.2, 2), facing.bottom((x0 + x1) / 2 - W / 2, 0, 0), { only: "mesh", weight: 0, lift: 0.02 }), sheet("tape-brown", roundRect(x1 - x0, 3.8, 0.1, 1), facing.bottom((x0 + x1) / 2 - W / 2, 0, 0), { only: "mesh", weight: 0, lift: 0.05 })]),
      onBack(W, h, shade, plate(1.4, 45.6, W - 1.4, 46), 0.02),
      ...[-1, 1].flatMap((s) => [10, 55].map((v) => sheet("hole", roundRect(3, 5, 0.6, 2), (s < 0 ? facing.left : facing.right)((s * W) / 2, v, 0), { weight: 0.4, lift: 0.03 }))),
      sheet("hub-cream", roundRect(88, 7.4, 0.4, 2), facing.top(-1.6, H, 0), { weight: 0.5, lift: 0.03 }),
      ...[6, 7.4].map((v) => onBack(W, h, shade, plate(2, v, 15, v + 0.4))),
    ],
    sticker: feathers(90, 50.4, 0.6, laid(W, 49.8, 36.8, h, dip)),
    prints: [{ id: "sticker", at: [-0.4, 36.8, h], turn: [0, 0, 0], w: 80, h: 42 }],
  };
}

/** The large sound cassette of 1976, with its openings along the upper edge. Traced from a straight free photograph. */
export function elcaset(): Gadget {
  const [W, H, T] = [152, 106, 18];
  const h = T / 2;
  const [mat, shade] = ["card-ink", "card-ink-shade"] as const;
  const y = 43.4;
  const hubs = [45.4, W - 45.4];
  // from the middle of the upper edge out to the right: the two openings of that half
  const bay = (x0: number, x1: number, deep: number): Point[] => Array.from({ length: 7 }, (_, k): Point => {
    const [r, a] = [(x1 - x0) / 2, (-Math.PI * k) / 6];
    return [(x0 + x1) / 2 + r * Math.cos(a), H - deep + r + r * Math.sin(a)];
  });
  const right: Point[] = [[W, H - 6], [W - 3, H - 9], [W - 1.4, H], [137, H], [135.6, H - 4], ...bay(116.6, 136.6, 21.6), [115.8, H - 4], [115, H], [105, H], [104, H - 3], ...bay(93.4, 104, 14), [93, H - 3], [92.8, H]];
  const top = [[W, H - 9] as Point, ...right.slice(0, 1), ...right.slice(2)];
  const outline: Point[] = [...plate(0, 0, W, 20, [2.4, 0, 0, 2.4], 4).filter(([x, v]) => v < 20 && x > W / 2), ...top, ...top.map(([x, v]): Point => [W - x, v]).reverse(), ...plate(0, 0, W, 20, [2.4, 0, 0, 2.4], 4).filter(([x, v]) => v < 20 && x < W / 2)];
  const open = hubs.map((x) => toothed(x, y, 8.6, 1.8, 14, 1.9));
  const holes = hubs.map((x) => round(x, y, 10));
  const small = [round(9.2, 78.6, 4.8), round(W - 9.2, 78.6, 4.8), plate(39.6, 84.6, 43.6, 93), plate(W - 43.6, 84.6, W - 39.6, 93)];
  const paper: Point[] = [[8.9, 16.6], [10, 15.4], [W - 10, 15.4], [W - 8.9, 16.6], [W - 8.9, 68], [W - 21.6, 79], [21.6, 79], [8.9, 68]];
  const band = plate(30.4, y - 14.2, W - 30.4, y + 14.2, 14, 10);
  const window = plate(59.6, y - 6.4, 92.4, y + 6.4, 0.6, 2);
  const at = place(-W / 2, 0, 0);
  const dip = 0.4;
  const lay = laidRound(W, W / 2, 47.2, h, dip, moved(paper, -W / 2, -47.2), [moved(band, -W / 2, -47.2)]);
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline, edge: 0.4, skin: dip, through: [...holes, window, ...small], open: small, front: { holes: [inset(paper, -0.3)] }, back: { holes: [inset(paper, -0.3)] } }),
      ...([1, -1] as const).map((side) => onSide(mat, W, T, side, band, -dip, 0.15, [...holes, window])),
      ...open.map((points) => sheet("hole", points, place(-W / 2, 0, h + 0.16), { only: "drawing", weight: 0, lift: 0 })),
      ...hubs.map((x, i) => hub("game-white-shade", W, h + 0.15, x, y, 12, open[i], 5)),
      ...[[28, hubs[0]], [31, hubs[1]]].map(([r, x], i) => solid("tape-brown", layer(cutTo(round(x, y, r, 72), i ? [[W / 2 + 2, 4], [W - 4, 4], [W - 4, 76], [W / 2 + 2, 76]] : [[4, 4], [W / 2 - 2, 4], [W / 2 - 2, 76], [4, 76]]), -3.1, 3.1, [round(x, y, 11)]), at, { only: "mesh", weight: 0 })),
      ...behindPane(W, h, 0.9, window, "hub-grey", [{ mat: "tape-brown", of: round(hubs[0], y, 28, 72) }, { mat: "tape-brown", of: round(hubs[1], y, 31, 72) }]).map((piece): Piece => (piece.is === "solid" && piece.mat !== "clear" ? { ...piece, only: "drawing" } : piece)),
      sheet("clear", window, place(W / 2, 0, 0.15 - h, 0, 180, 0), { only: "mesh", weight: 0, lift: 0 }),
      // the back of the case behind the window, and the tape across the openings
      block("hub-grey", W, 58, 34, W - 58, 53, 0.3),
      block("tape-brown", W, 3, H - 2, W - 3, H - 1.8, 3.1),
      onSide(shade, W, T, 1, plate(61, 87.6, W - 61, 103, 0.4, 2), 0, 0.12),
      ...screws(W, h, [[17, 83.8], [W / 2, 83.8], [W - 17, 83.8], [11.4, 10.8], [W - 11.4, 10.8]], 2.2),
      ...[18.8, W - 12].map((x) => sheet("hole", roundRect(4.6, 4.6, 0.2, 2), place(x - W / 2, 4.4, h), { lift: 0.03, weight: 0.4 })),
      sheet("hole", roundRect(6.4, 5, 0.3, 2), place(0, 3, h), { lift: 0.03, weight: 0.4 }),
      sheet("game-white", mirrored(paper, W), place(W / 2, 0, dip - h, 0, 180, 0), { only: "mesh", lift: 0.05, weight: 0, holes: [mirrored(band, W)] }),
    ],
    sticker: piano(moved(paper, -W / 2, -47.2), 134.2, 63.6, lay),
    prints: [{ id: "sticker", at: [0, 69, h], turn: [0, 0, 0], w: 90, h: 10 }],
  };
}

/** The endless tape for cars, from 1964: one reel, and the openings for the machine at the upper end. Traced from free photographs of the face and of that end. */
export function eightTrackCartridge(): Gadget {
  const [W, H, T] = [100, 136.5, 20.6];
  const h = T / 2;
  const [mat, shade] = ["card-ink", "card-ink-shade"] as const;
  const outline: Point[] = [...plate(0, 0, W, 60, [3, 0, 0, 3], 4).filter(([x, v]) => v < 60 && x > W / 2), [W, H - 10], [W - 4, H], [4, H], [0, H - 10], ...plate(0, 0, W, 60, [3, 0, 0, 3], 4).filter(([x, v]) => v < 60 && x < W / 2)];
  const paper = plate(8, 17.6, 92, 120.6, 2, 4);
  const [bays, deep, notch] = [[[71, 83], [39.3, 61.4], [12.5, 31.2]], 9, 6.4];
  const cut = (all: readonly (readonly number[])[], d: number): Point[] => outline.flatMap((p): Point[] => (p[0] === 4 && p[1] === H ? [...all.flatMap(([x0, x1]): Point[] => [[x1, H], [x1, H - d], [x0, H - d], [x0, H]]), p] : [p]));
  const dip = 0.4;
  const at = place(-W / 2, 0, 0);
  const [low, high] = [-5.6, 6.6];
  return {
    pieces: [
      solid(mat, mergeGeometries([
        layer(outline, -h, low, [], [0.9, 0]),
        layer(cut(bays, deep), low, high),
        layer(cut([bays[0]], notch), high, h - dip),
        layer(cut([bays[0]], notch), h - dip, h, [inset(paper, -0.3)], [0, 0.35]),
      ]), at, { weight: 1.6, line: layer(cut([bays[0]], notch), -h, h) }),
      sheet(mat, inset(paper, -0.3), place(-W / 2, 0, h), { only: "drawing", weight: 0.6 }),
      // the tape on its way past the openings, the roller in the first and the pads in the others
      block("tape-brown", W, 6, H - 2.4, W - 6, H - 2.2, 3.1),
      solid("hub-grey", new THREE.CylinderGeometry(5.4, 5.4, 9, 32).rotateX(Math.PI / 2), place(77 - W / 2, H - 7.8, 0.4), { only: "mesh", weight: 0 }),
      block("hub-cream", W, 45, H - 8, 56, H - 2.4, 2.8),
      block("hub-cream", W, 17, H - 8, 27, H - 2.4, 2.8),
      sheet("hub-cream", roundRect(84, 12, 0.6, 2), facing.bottom(0, 0, 0), { weight: 0.5, lift: 0.03 }),
      onBack(W, h, shade, plate(8, 17.6, 92, 120.6, 2, 4), 0.02),
      onBack(W, h, mat, plate(8.5, 18.1, 91.5, 120.1, 1.6, 4), 0.05),
      ...[-1, 1].map((s) => sheet(shade, roundRect(3, 7, 0.4, 2), (s < 0 ? facing.left : facing.right)((s * W) / 2, 100, 0), { weight: 0.4, lift: 0.03 })),
    ],
    sticker: jellyfish(83.6, 102.6, 1.8, laid(W, 50, 69.1, h, dip)),
    prints: [{ id: "sticker", at: [0, 69.1, h], turn: [0, 0, 0], w: 72, h: 90 }],
  };
}

export const TAPES: Readonly<Record<string, Making>> = {
  "compact-cassette": compactCassette,
  "vhs-cassette": (_lay, state) => vhsCassette(state),
  "betamax-cassette": (_lay, state) => betamaxCassette(state),
  "video8-cassette": (_lay, state) => video8Cassette(state),
  "minidv-cassette": (_lay, state) => minidvCassette(state),
  "dat-cassette": (_lay, state) => datCassette(state),
  microcassette: () => microcassette(),
  "digital-compact-cassette": () => digitalCompactCassette(),
  elcaset: () => elcaset(),
  "eight-track-cartridge": () => eightTrackCartridge(),
};
