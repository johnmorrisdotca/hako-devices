// Two inventions of our own: a projector the size of a palm that draws a hologram over itself, and a round table with a glowing board to play on. There is no such machine, so nothing was looked at.
// Millimetres: x across from the middle, y up from the table or the floor, z towards the reader.
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as THREE from "three";
import { glass, on, upTo } from "../clock/parts.ts";
import type { Making } from "../doors.ts";
import { port } from "../ports.ts";
import { quiet } from "./projector-parts.ts";
import { circle, facing, place, type Point, pushed, roundRect, sheet, solid, stud, turned } from "../solid.ts";

/** A ring sector lying on a face, from angle `a` to `b`. */
const sector = (inner: number, outer: number, a: number, b: number, steps = 5): Point[] => [
  ...upTo(steps + 1).map((k): Point => { const t = a + ((b - a) * k) / steps; return [outer * Math.cos(t), outer * Math.sin(t)]; }),
  ...upTo(steps + 1).map((k): Point => { const t = b - ((b - a) * k) / steps; return [inner * Math.cos(t), inner * Math.sin(t)]; }),
];

export const palmHologram: Making = () => {
  const top = facing.top(0, 15.6, 0);
  return {
    pieces: [
      // the puck: a knurled waist between two eased rims, the bowl of the lens in its top
      turned("holo-dark", [[30, 0], [33, 0.8], [34, 2]], place(), { weight: 0.6 }, 64), turned("holo-metal", [[34, 1.4], [38, 3], [39.6, 5.4], [40, 7], [38.8, 7.8], [38.8, 11.2], [40, 12], [39.4, 14], [37.4, 15.6], [31.6, 16]], place(), { weight: 1.8 }, 96, 32),
      solid("holo-metal", mergeGeometries(upTo(90).map((k) => new THREE.BoxGeometry(1.3, 3.2, 0.9).translate(0, 9.5, 39).rotateY((Math.PI * k) / 45))), place(), { only: "mesh" }),
      turned("holo-light", [[31.6, 15.4], [31.6, 16.4], [31, 16.9], [29.2, 16.9], [28.6, 16.4]], place(), { weight: 0.7, tint: true }, 96, 32), turned("holo-dark", [[28.6, 15.2], [28.6, 16.6], [27.6, 17], [17, 17.6], [15, 17], [13.6, 15.2]], place(), { weight: 0.8 }, 72, 28),
      // twelve small emitters, the marks between them, the lens
      ...upTo(12).map((k) => sheet("holo-core", circle(0.9, 10, 22.4 * Math.cos((k * Math.PI) / 6), 22.4 * Math.sin((k * Math.PI) / 6)), top, { weight: 0, tint: true, lift: 1.8 })), ...upTo(12).map((k) => sheet("holo-metal", sector(20, 25, ((k + 0.2) * Math.PI) / 6, ((k + 0.8) * Math.PI) / 6, 3), top, { only: "mesh", lift: 1.76 })),
      sheet("holo-core", circle(5.4, 32), top, { weight: 0.5, tint: true, lift: 0.2 }), sheet("holo-light", circle(13.4, 40), top, { holes: [circle(11.6, 40)], weight: 0.3, tint: true, lift: 0.4 }), glass(14, 4.4, on(top, 0, 0, 0.6), "lens-coat"),
      // the one button on its side, and the socket behind
      pushed("holo-light", roundRect(8, 1.6, 0.8), 0.8, 0.2, facing.front(0, 9.5, 39), { weight: 0.4, tint: true }), pushed("holo-dark", roundRect(12, 3.4, 1.6), 1.4, 0.3, facing.back(0, 9.5, -38.8), { weight: 0.4 }), ...port("usb-c", facing.back(0, 9.5, -40.3)),
    ],
  };
};

export const hologramTable: Making = () => {
  const high = 750;
  const top = facing.top(0, high, 0);
  // rings of tiles, light and dark by turns, as on a round chessboard
  const rings = [150, 235, 320, 405];
  const tiles = rings.slice(0, -1).flatMap((inner, j) => upTo(24).map((k) => ({ bright: (k + j) % 2 === 0, points: sector(inner + 2, rings[j + 1] - 2, (k * Math.PI) / 12 + 0.006, ((k + 1) * Math.PI) / 12 - 0.006, 3) })));
  const flat = (bright: boolean, only: "mesh" | "drawing") => solid(bright ? "holo-tile" : "holo-glass", mergeGeometries(tiles.filter((tile) => tile.bright === bright).map(({ points }) => { const g = new THREE.ShapeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)))).toNonIndexed(); g.deleteAttribute("uv"); return g.translate(0, 0, 1.6); })), top, { only, weight: only === "mesh" ? 0 : 0.4, tint: true });
  return {
    pieces: quiet([
      // the foot, the waisted column with its slits of light, the drum of the table
      turned("holo-dark", [[300, 0], [310, 6], [310, 18], [296, 30], [210, 44], [150, 70]], place(), { weight: 1.6 }, 80, 30), turned("holo-light", [[311, 9], [313, 11], [313, 14], [311, 16]], place(), { weight: 0.4, tint: true }, 80, 28),
      turned("holo-metal", [[152, 60], [122, 130], [108, 240], [110, 380], [134, 500], [190, 580], [280, 622]], place(), { weight: 1.6 }, 72, 28), ...upTo(12).map((k) => solid("holo-light", new THREE.BoxGeometry(5, 210, 4), place(0, 0, 0, 0, 30 * k, 0).multiply(place(0, 300, 108.6)), { weight: 0.3, tint: true, plain: true })),
      turned("holo-dark", [[270, 616], [420, 640], [500, 664], [500, 700], [300, 700]], place(), { weight: 1.4 }, 88, 24), turned("holo-metal", [[496, 690], [540, 694], [550, 704], [550, 734], [544, 746], [530, 750], [462, 750], [452, 744]], place(), { weight: 2 }, 104, 26),
      // the light round the rim and under it
      turned("holo-light", [[550, 712], [551.6, 714], [551.6, 722], [550, 724]], place(), { weight: 0.5, tint: true }, 104, 26), turned("holo-light", [[506, 686], [512, 684], [518, 686], [512, 690]], place(), { only: "mesh" }, 80),
      ...upTo(8).map((k) => sheet("holo-dark", sector(478, 524, ((k + 0.12) * Math.PI) / 4, ((k + 0.88) * Math.PI) / 4, 8), top, { only: "mesh", lift: 0.4 })), ...upTo(2).flatMap((k) => { const at = place(0, 0, 0, 0, 180 * k, 0).multiply(facing.top(0, high, 501)); return [stud("holo-core", 9, 3, 1, at, { weight: 0.5, tint: true }, 28), ...[-40, 40].map((x) => stud("holo-light", 6, 2, 0.8, on(at, x, 3), { weight: 0.4, tint: true }, 24))]; }),
      // the board: a ring of light, the tiles, the lens in the middle
      sheet("holo-light", circle(456, 96), top, { holes: [circle(444, 96)], weight: 0.5, tint: true, lift: 0.8 }), sheet("holo-glass", circle(444, 80), top, { weight: 0.4, lift: 0.4 }), flat(true, "mesh"), flat(false, "mesh"), flat(true, "drawing"), ...rings.map((r) => sheet("holo-light", circle(r + 1, 88), top, { holes: [circle(r - 1, 88)], only: "mesh", tint: true, lift: 1.8 })),
      ...upTo(24).map((k) => sheet("holo-core", circle(3.4, 12, 424 * Math.cos(((k + 0.5) * Math.PI) / 12), 424 * Math.sin(((k + 0.5) * Math.PI) / 12)), top, { weight: 0, tint: true, lift: 1.4, only: "mesh" })),
      turned("holo-metal", [[118, 0], [118, 4], [110, 9], [94, 9], [84, 2]], place(0, high, 0), { weight: 1 }, 72, 28), turned("holo-light", [[82, 1], [82, 4], [74, 4], [74, 1]], place(0, high, 0), { weight: 0.4, tint: true }, 64, 24), sheet("holo-core", circle(54, 48), top, { weight: 0.5, tint: true, lift: 1 }), glass(73, 20, on(top, 0, 0, 2), "lens-coat"),
    ], 0.95, 0.35),
  };
};
