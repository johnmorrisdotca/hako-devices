// The memory cards of consoles, standing on the edge a hand holds, with the label to the front and the end that goes into the console up: flat cases (flat-shell.ts).
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { circle, facing, type Gadget, inset, type Piece, type Point, place, roundRect, sheet, solid } from "../solid.ts";
import { flatCase, laid, layer, mirrored, onSide, plate } from "./flat-shell.ts";
import type { Laying } from "./label-art.ts";
import * as art from "./label-art-memory.ts";
import { VMU } from "./memory-unit.ts";
import { seam } from "./parts.ts";

/** One long edge of a card, from its foot up, with dents for the fingers: the middle of the first, how far apart they are, how many and how deep. `side` is 1 on the right. */
const grip = (x: number, side: 1 | -1, [first, apart, count, deep]: readonly [number, number, number, number]): Point[] =>
  Array.from({ length: count * 6 + 1 }, (_, k): Point => {
    const y = first + ((k - 3) / 6) * apart;
    return [x - (side * deep * (1 + Math.cos((2 * Math.PI * (k - 3)) / 6))) / 2, y];
  });
/** The line where the two halves of a case meet, all the way round it. */
const parting = (mat: Material, wide: number, outline: readonly Point[], z = 0): Piece => solid(mat, layer(inset(outline, -0.02), z - 0.07, z + 0.07), place(-wide / 2, 0, 0), { only: "mesh", weight: 0 });
/** The opening at the end of a card, with the contacts lying in it. */
const mouth = (high: number, wide: number, deep: number, count: number, z = 0): Piece[] => [
  sheet("hole", roundRect(wide, deep, 0.3, 1), facing.top(0, high, z), { weight: 0.4, lift: 0.02 }),
  ...Array.from({ length: count }, (_, k) => sheet("gold", roundRect((wide / count) * 0.6, deep * 0.5, 0, 1), facing.top(((k + 0.5) / count - 0.5) * wide * 0.96, high, z + deep * 0.2), { only: "mesh", weight: 0, lift: 0.04 })),
];

interface Card {
  mat: Material;
  shade: Material;
  /** The round of its two lower corners. */
  foot: number;
  /** The dents of its long edges. */
  dents: readonly [number, number, number, number];
  dimples: readonly [Point, Point];
  arrow: readonly [Point, Point, Point];
  field: readonly [number, number, number, number];
  picture: (w: number, h: number, r: number, lay: Laying) => Gadget["sticker"];
}
/** The card of the PlayStation and the one of the PlayStation 2, which goes into the same slot: 42 mm across, with a field for a label and dents in both long edges. */
function slotCard({ mat, shade, foot, dents, dimples, arrow, field, picture }: Card): Gadget {
  const [W, H, T] = [42, 55.2, 6.4];
  const [h, skin] = [T / 2, 0.5];
  const round = plate(0, 0, W, 30, [foot, 0, 0, foot], 7);
  const outline: Point[] = [...round.slice(0, 8), ...grip(W, 1, dents), [W, H - 2.2], [W - 1, H], [1, H], [0, H - 2.2], ...grip(0, -1, dents).reverse(), ...round.slice(-8)];
  const [x0, y0, x1, y1] = field;
  const dimple = ([x, y]: Point) => circle(1.25, 20, x, y);
  const rear = (points: readonly Point[], material: Material, low: number, more = {}) => sheet(material, points, place(W / 2, 0, -h + low, 0, 180, 0), { only: "mesh", weight: 0, lift: 0.03, ...more });
  // the back, as it is seen from behind: two screws, two sunk fields and a row of ribs at the foot
  const wells = [circle(1.9, 24, 3, 48.5), circle(1.9, 24, 39, 48.5)];
  const fields = [plate(2.4, 30.7, 39.8, 43.2, 0.8, 3), plate(2.5, 9.8, 39.2, 26.3, 0.8, 3), circle(0.9, 16, 20.9, 28.5)];
  const label = picture(x1 - x0 - 0.5, y1 - y0 - 0.5, 0.8, laid(W, (x0 + x1) / 2, (y0 + y1) / 2, h, skin));
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline, skin, edge: 0.45, front: { holes: [plate(x0, y0, x1, y1, 1, 4), arrow, ...dimples.map(dimple)] }, back: { holes: [...wells, ...fields].map((points) => mirrored(points, W)) } }),
      parting(shade, W, outline),
      ...mouth(H, 35, 3, 8),
      // the notch of each long edge that a spring in the slot falls into
      ...([1, -1] as const).map((side) => sheet("hole", roundRect(2.8, 3.7, 0.3, 1), (side > 0 ? facing.right : facing.left)((side * W) / 2, 49.7, -1.5), { weight: 0.4, lift: 0.02 })),
      sheet(shade, arrow, place(-W / 2, 0, h - skin), { only: "mesh", weight: 0, lift: 0.02 }),
      ...wells.flatMap((_, k) => [rear(circle(1.4, 20, k ? 39 : 3, 48.5), "steel", skin), ...[0, 90].map((a) => sheet("hole", roundRect(1.5, 0.35, 0, 1), place(W / 2 - (k ? 39 : 3), 48.5, -h + skin, 0, 180, 0).multiply(place(0, 0, 0, 0, 0, a + 20)), { only: "mesh", weight: 0, lift: 0.06 }))]),
      ...Array.from({ length: 6 }, (_, k) => rear(plate(1.9, 3.8 + k * 0.95, 39.5, 4.2 + k * 0.95), shade, 0)),
    ],
    sticker: label,
    prints: [{ id: "sticker", at: [0, (y0 + y1) / 2, h], turn: [0, 0, 0], w: 34, h: 14 }],
  };
}
/** The grey card of 1994. Measured on a photograph taken square on. */
export const playStationCard = (): Gadget =>
  slotCard({ mat: "card-ash", shade: "card-ash-shade", foot: 7.2, dents: [11.8, 4.3, 4, 0.55], dimples: [[3.8, 51.6], [38.2, 51.7]], arrow: [[14.9, 49.8], [27.2, 49.8], [21, 53.8]], field: [1.7, 9.2, 40.4, 28.4], picture: art.tent });
/** The black card of 2000. Traced from photographs of both sides, set straight. */
export const playStation2Card = (): Gadget =>
  slotCard({ mat: "card-ink", shade: "card-ink-shade", foot: 1.9, dents: [11.9, 4.3, 4, 0.7], dimples: [[3.3, 51.3], [38.5, 51.2]], arrow: [[15.3, 50.9], [26.9, 50.9], [21.1, 53.2]], field: [1.5, 9.5, 40.5, 27.7], picture: art.washing });

/** The small lavender card of 2001. Its front is measured on a photograph; its back, its end and how thick it is are estimates. */
export function gameCubeCard(): Gadget {
  const [W, H, T] = [36, 40.1, 6];
  const [h, skin] = [T / 2, 0.5];
  const dents = [3.4, 4.45, 3, 0.4] as const;
  const outline: Point[] = [...plate(0, 0, W, 10, [1.1, 0, 0, 0]).slice(0, 5), ...grip(W, 1, dents), [W, H - 0.5], [W - 0.5, H], [0.5, H], [0, H - 0.5], ...grip(0, -1, dents).reverse(), ...plate(0, 0, W, 10, [0, 0, 0, 1.1]).slice(-5)];
  const arrow: Point[] = [[17.05, 36.6], [18.95, 36.6], [18, 38.5]];
  return {
    pieces: [
      ...flatCase({ mat: "card-lavender", wide: W, thick: T, outline, skin, edge: 0.45, front: { holes: [plate(1.8, 9.2, 34.2, 35.5, 1.6, 5), arrow] }, back: { holes: [plate(1.8, 9.2, 34.2, 35.5, 1.6, 5)] } }),
      parting("card-lavender-shade", W, outline),
      ...mouth(H, 28, 2.6, 12),
      sheet("card-lavender-shade", arrow, place(-W / 2, 0, h - skin), { only: "mesh", weight: 0, lift: 0.02 }),
    ],
    sticker: art.geranium(31.9, 25.8, 1.4, laid(W, 18, 22.35, h, skin)),
    prints: [{ id: "sticker", at: [0, 22.35, h], turn: [0, 0, 0], w: 28, h: 20 }],
  };
}

/** Lines pressed or printed on the front of a card, its corners from the lower left. */
const onFront = (wide: number, z: number, mat: Material, points: readonly Point[], width: number, more = {}): Piece => seam(points, width, place(-wide / 2, 0, z), { mat, weight: 0, ...more });

/** The card of 1999, in blue. The case, its contacts and its notches are the standard's; the label's field is measured on a photograph. */
export function sdCard(lay?: Lay): Gadget {
  const [W, H, T] = [24, 32, 2.1];
  const h = T / 2;
  const mat: Material = "card-blue";
  // the notch of the fixed side at the right, and the lane of the switch at the left
  const outline: Point[] = [...plate(0, 0, W, 9, [1, 0, 0, 0]).slice(0, 5), [W, 20.5], [23.25, 20.5], [23.25, 22], [W, 22], [W, 28], [20, H], [0.5, H], [0, 31.5], [0, 24.2], [0.75, 24.2], [0.75, 17.5], [0, 17.5], ...plate(0, 0, W, 9, [0, 0, 0, 1]).slice(-5)];
  const middle: Point[] = [[22.75, 0], [23.25, 0.5], [23.25, 28.75], [20, H], [1.25, H], [0.75, 31.5], [0.75, 0.5], [1.25, 0]];
  const field = plate(1.9, 2.1, 22.1, 28.7, 1, 4);
  // the back as it is seen from behind: seven windows side by side, the last with two contacts, and one lower down beside the cut corner
  const windows = [plate(1.3, 24.3, 3.3, 28.6), ...Array.from({ length: 6 }, (_, k) => plate(3.9 + k * 2.5, 26.2, 5.9 + k * 2.5, 31)), plate(18.9, 26.2, 22.2, 31)];
  const pads = [...windows.slice(0, 7), plate(18.9, 26.2, 20.4, 31), plate(20.7, 26.2, 22.2, 31)];
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline, edge: 0.12, front: { outline: middle, holes: [field, plate(4.3, 0.5, 19.2, 1.3, 0.4, 3)] }, back: { outline: middle, holes: windows.map((points) => mirrored(points, W)) } }),
      ...pads.map((points) => sheet("contact-gold", inset(points, 0.12), place(W / 2, 0, -h + 0.35, 0, 180, 0), { only: "mesh", weight: 0, lift: 0.03 })),
      solid("plastic-white", layer(plate(0.02, 21.4, 0.8, 24.1), -0.55, 0.55), place(-W / 2, 0, 0), { weight: 0.4 }),
    ],
    ...lay?.bare ? {} : {
      sticker: art.dandelion(19.8, 26.2, 0.9, laid(W, 12, 15.4, h)),
      prints: [{ id: "sticker", at: [0, 15.4, h], turn: [0, 0, 0], w: 17, h: 20 }],
    },
  };
}

/** The fingernail of 2005. The outline is traced from a scan, the contacts from a photograph of the back. */
export function microSdCard(lay?: Lay): Gadget {
  const [W, H, T] = [11, 15, 1];
  const h = T / 2;
  const outline: Point[] = [...plate(0, 0, W, 4, [0.6, 0, 0, 0]).slice(0, 5), [W, 4.7], [10.4, 5.8], [10.4, 7], [W, 7.2], [W, 8.4], [9.68, 9.65], ...plate(0, 0, 9.68, H, [0, 0.6, 0.6, 0]).slice(1, 11), ...plate(0, 0, W, 4, [0, 0, 0, 0.6]).slice(-5)];
  const lip: Point[] = [...plate(0, 0, W, 4, [0.6, 0, 0, 0]).slice(0, 5), [W, 1.3], [0, 1.3], ...plate(0, 0, W, 4, [0, 0, 0, 0.6]).slice(-5)];
  return {
    pieces: [
      ...flatCase({ mat: "card-coal", wide: W, thick: T, outline, skin: 0.3, edge: 0.1, front: { outline: lip } }),
      ...[1.81, 2.93, 4.07, 5.17, 6.27, 7.4, 8.5, 9.62].map((x, k) => sheet("contact-gold", plate(x, 10.6, x + 0.87, k > 0 && k < 7 ? 13.7 : 14, 0.1, 1), place(W / 2, 0, -h, 0, 180, 0), { only: "mesh", weight: 0, lift: 0.02 })),
    ],
    ...lay?.bare ? {} : {
      sticker: art.clover(8.1, 11.6, 0.5, laid(W, 4.84, 8, h, 0.3)),
      prints: [{ id: "sticker", at: [4.84 - W / 2, 8, h], turn: [0, 0, 0], w: 7, h: 9 }],
    },
  };
}

/** The card of 1994 with fifty holes along its end. Measured on a photograph taken at a slant. */
export function compactFlash(): Gadget {
  const [W, H, T] = [42.8, 36.4, 3.3];
  const h = T / 2;
  const nick = (x: number, side: 1 | -1): Point[] => [[x, 20.9], [x - side * 0.8, 20.9], [x - side * 0.8, 23.7], [x, 23.7]];
  const outline: Point[] = [[W - 0.6, 0], [W, 0.6], ...nick(W, 1), [W, H - 0.6], [W - 0.6, H], [0.6, H], [0, H - 0.6], ...nick(0, -1).reverse(), [0, 0.6], [0.6, 0]];
  // the steel plate of each side is a little narrower in its upper half
  const steel: Point[] = [[41, 1.5], [41.8, 2.3], [41.8, 18.1], [41.2, 18.7], [41.2, 32.9], [40.4, 33.7], [2.4, 33.7], [1.6, 32.9], [1.6, 18.7], [1, 18.1], [1, 2.3], [1.8, 1.5]];
  const across = (y: number): Point[] => Array.from({ length: 25 }, (_, k): Point => [(k - 12) * 1.27, y]);
  return {
    pieces: [
      ...flatCase({ mat: "card-coal", wide: W, thick: T, outline, edge: 0.25, front: { holes: [steel] }, back: { holes: [mirrored(steel, W)] } }),
      ...([1, -1] as const).map((side) => onSide("plate-tin", W, T, side, inset(side > 0 ? steel : mirrored(steel, W), 0.08), -0.34, -0.12, [], 0.5)),
      // the end that goes in: two rows of holes in a bar let into the case
      sheet("plug-grey", roundRect(33.4, 2.7, 0.2, 1), facing.top(0, H, 0), { weight: 0.4, lift: 0.02 }),
      { is: "dots", mat: "hole", r: 0.36, rows: [across(0.64), across(-0.64)], at: facing.top(0, H + 0.03, 0), seg: 10 },
      ...([1, -1] as const).map((side) => sheet("hole", plate(-0.55, 0.8, 0.55, 20.6), (side > 0 ? facing.right : facing.left)((side * W) / 2, 0, 0), { weight: 0.3, lift: 0.02 })),
    ],
    sticker: art.appleTree(38, 30.2, 1, laid(W, 21.4, 17.9, h, 0.12)),
    prints: [{ id: "sticker", at: [0, 17.9, h], turn: [0, 0, 0], w: 33, h: 22 }],
  };
}

/** The thin card of 1995, its gold contacts beside its label. Traced from a scan. */
export function smartMedia(): Gadget {
  const [W, H, T] = [37, 45, 0.76];
  const [h, skin] = [T / 2, 0.15];
  const outline: Point[] = [...plate(0, 0, W, 20, [1, 0, 0, 0]).slice(0, 5), [W, 40.3], [32, H], ...plate(0, 20, W, H, [0, 0, 1, 0]).slice(2, 7), ...plate(0, 0, W, 20, [0, 0, 0, 1]).slice(-5)];
  const field = plate(4.5, 23.3, 32.5, 40.3, 2.6, 6);
  const mm = (points: readonly Point[]): Point[] => points.map(([x, y]) => [(x - 420) * 0.05168, (937 - y) * 0.05149]);
  // two rows of contacts on either side of a wave, each with its own line under the one above it
  const wave = (down: number, from: number, to: number): Point[] => Array.from({ length: 23 }, (_, k): Point => {
    const x = from + ((to - from) * k) / 22;
    return [x, 320 + down - 35 * Math.cos((Math.PI * (x - 640)) / 270)];
  });
  const at = (points: readonly Point[], x: number) => points.reduce((near, point) => (Math.abs(point[0] - x) < Math.abs(near[0] - x) ? point : near))[1];
  const [high, low] = [wave(-35, 555, 1000), wave(35, 555, 1000)];
  const ups = Array.from({ length: 10 }, (_, k) => 555 + k * 49.4);
  const lines = [high.filter(([x]) => x < 753), high.filter(([x]) => x > 763), wave(0, 506, 1048), low, ...ups.map((x): Point[] => [[x, 154], [x, at(high, x)]]), ...ups.slice(1, 9).map((x): Point[] => [[x, at(low, x)], [x, 486]]), [[555, at(low, 555)], [555, 442]] as Point[]];
  return {
    pieces: [
      ...flatCase({ mat: "card-slate", wide: W, thick: T, outline, skin, edge: 0.1, front: { outline: [...outline, [4.8, 0], ...plate(4.8, 0, 32, 12, [0, 1.9, 1.9, 0], 4).slice(1, 11).reverse(), [32, 0]], holes: [circle(4.9, 36, 27.1, 17.6), plate(4, 15.1, 18.9, 20)] } }),
      sheet("contact-gold", field, place(-W / 2, 0, h), { weight: 0.4, lift: 0.01, tint: true }),
      onFront(W, h, "contact-line", [...field, field[0]], 0.3, { lift: 0.03, tint: true }),
      ...lines.map((points) => onFront(W, h, "contact-line", mm(points), 0.2, { lift: 0.03, tint: true })),
      ...[circle(4.9, 36, 27.1, 17.6), plate(4, 15.1, 18.9, 20)].map((points) => sheet("card-ink", points, place(-W / 2, 0, h - skin), { only: "mesh", weight: 0, lift: 0.02 })),
    ],
    sticker: art.crab(26.8, 11.7, 1.7, laid(W, 18.4, 5.95, h, skin, 0.25)),
    prints: [{ id: "sticker", at: [18.4 - W / 2, 5.95, h], turn: [0, 0, 0], w: 22, h: 8 }],
  };
}

/** The violet stick of 1998, its ten contacts and its switch on the back. Measured on a scan of the front and a photograph of both sides. */
export function memoryStick(): Gadget {
  const [W, H, T] = [21.5, 50, 2.8];
  const h = T / 2;
  const mat: Material = "stick-violet";
  const top: Point[] = [[21, 0], [W, 0.5], [W, 49.5], [21, H]];
  const cut: Point[] = [[2.9, H], [2.1, 49.4], [1.4, 48.4], [0.8, 47.2], [0.3, 45.6], [0.05, 44], [0, 42.6]];
  const foot: Point[] = [[0, 0.5], [0.5, 0]];
  const lane: Point[] = [[2.7, 0], [2.7, 35.3], [3.2, 35.8], [18.2, 35.8], [18.7, 35.3], [18.7, 0]];
  // from behind the contacts lie in a bay open at the end, and the stick is cut at the right
  const flip = (points: readonly Point[]) => mirrored(points, W);
  const bay: Point[] = [[20.3, H], [20.3, 42.5], [3.9, 42.5], [3.9, H]];
  const rear = (points: readonly Point[], material: Material, low: number, lift = 0.03) => sheet(material, points, place(W / 2, 0, -h + low, 0, 180, 0), { only: "mesh", weight: 0, lift });
  const thumb = [[18.9, 0.01], [18.9, 9], [17.8, 11], [14, 11.8], [8, 11.8], [4.3, 11], [3.2, 9], [3.2, 0.01]] as const;
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline: [...top, ...cut, ...foot], edge: 0.25, front: { outline: [...top, ...cut, ...foot, ...lane] }, back: { outline: [...top, ...bay, ...cut, ...foot], holes: [flip(plate(5, 37.9, 14.4, 41.5, 1, 4)), flip(thumb)] } }),
      onFront(W, h, "stick-violet-shade", [[1.4, 48.5], [W - 0.2, 48.5]], 0.18, { weight: 0.4, lift: 0.02 }),
      ...Array.from({ length: 10 }, (_, k) => rear(plate(1.9 + k * 1.5, 43.9, 3.1 + k * 1.5, 48.8), "contact-copper", 0.35)),
      ...Array.from({ length: 11 }, (_, k) => solid(mat, layer(plate(W - (1.9 + k * 1.5), 42.5, W - (1.6 + k * 1.5), H), -h + 0.02, -h + 0.4), place(-W / 2, 0, 0), { only: "mesh", weight: 0 })),
      // the switch that keeps what is on the stick from being changed
      rear(plate(5.4, 38.2, 14, 41.2, 0.8, 3), "stick-violet-shade", 0.35),
      ...[plate(7, 38.5, 9.4, 40.9, 0.4, 2), plate(10.4, 38.5, 12.8, 40.9, 0.4, 2)].map((points) => rear(points, mat, 0.35, 0.08)),
      rear(Array.from({ length: 13 }, (_, k): Point => [W - 1.6 * Math.sin((Math.PI * k) / 12), 40.4 - 1.6 * Math.cos((Math.PI * k) / 12)]), "hole", 0),
      ...[5.4, 11, 16.7].flatMap((x) => [15.5, 19.8].map((y) => solid(mat, layer(circle(0.6, 14, W - x, y), -h - 0.12, -h + 0.05), place(-W / 2, 0, 0), { only: "mesh", weight: 0 }))),
    ],
    sticker: art.lanterns(15.6, 35.3, 0.5, laid(W, 10.7, 17.85, h)),
    prints: [{ id: "sticker", at: [-0.05, 17.9, h], turn: [0, 0, 0], w: 13, h: 30 }],
  };
}

export const MEMORY_CARDS: Readonly<Record<string, (lay?: Lay) => Gadget>> = {
  "playstation-memory-card": () => playStationCard(),
  "playstation-2-memory-card": () => playStation2Card(),
  "gamecube-memory-card": () => gameCubeCard(),
  ...VMU,
  "sd-card": () => sdCard(),
  "microsd-card": () => microSdCard(),
  "compactflash-card": () => compactFlash(),
  "smartmedia-card": () => smartMedia(),
  "memory-stick": () => memoryStick(),
};
