// Commodore's console with a disc under its lid. Measured on public-domain photographs (Evan-Amos, on Wikimedia Commons), solved together on the size in Commodore's own service papers of July 1993: 311 by
// 212 by 81 mm. Plain geometry: no name, no mark and no printed word.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "../kit.ts";
import { across, atHeight, bar, circle, dots, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, shapeOf, skin, solid, type Solid, stud, surface, turned } from "../solid.ts";
import { pinJack, seam } from "./parts.ts";
import { earphones } from "../bore.ts";

const deg = (slope: number) => (Math.atan(slope) * 180) / Math.PI;
const FRONT = 106;
const BACK = -106.5;
/** The foot of the shell over the tray it stands on. */
const LEDGE = 20.5;
/** The deck is level to within a millimetre as far as the crease, and then falls to the front edge. */
const CREASE = 72.5;
const deck = (z: number) => 62.3 + ((z - BACK) / (CREASE - BACK)) * 0.7;
const SLOPE = 0.364;
/** The middle of the dome and of the disc's well under it. */
const DOME = { x: -73.5, z: -8 };
const LEFT = -155.5;
/** Where the lid ends and the right half begins. */
const SPLIT = 10.2;
const HALF = 11.6;
/** The cover over the slot for more: its upper edge, and how deep the case is cut away under it. */
const SEAM = 46.2;
const BAY = -97;

/** The console of 1993: a lid with a round dome and a dark window over the disc on the left, ten grooves and a hollow with the controls on the right, on a narrower tray. The lid is a group of its own; its hinge is in gadget-rows.ts. */
export function amigaCd32(): Gadget {
  const shell: Material = "console-iron";
  const under: Material = "console-iron-deep";
  const slab = (mat: Material, x0: number, x1: number, profile: readonly Point[], ease: number, more: Parameters<typeof solid>[3] = {}): Solid =>
    solid(mat, skin([across(inset(profile, ease), x0), across(profile, x0 + ease), across(profile, x1 - ease), across(inset(profile, ease), x1)], 30), place(), { line: skin([across(profile, x0), across(profile, x1)], 20), weight: 1.4, crease: 20, ...more });
  /** A place on the sloping front, `back` mm behind the front edge, turned to face out of it. */
  const onFront = (x: number, z: number, high = 0) => place(x, 50.8 + (FRONT - z) * SLOPE, z, -90 + deg(SLOPE), 0, 0).multiply(place(0, 0, high));

  // the right half, from its foot in front over the hollow, the crease and the grooves to the back
  const hollow: Point[] = [[95.7, 54.6], [92.6, 53.2], [88.6, 52.8], [84.4, 53.8], [80.4, 56.6], [76.6, 61.5]];
  const grooves = Array.from({ length: 10 }, (_, i) => 21.9 - i * 6.27).flatMap((z): Point[] => [[z, deck(z)], [z - 0.4, deck(z) - 2.8], [z - 2.6, deck(z) - 2.8], [z - 3, deck(z)]]);
  const right: Point[] = [[BACK, LEDGE], [FRONT, LEDGE], [FRONT, 50], [105.2, 51.1], ...hollow, [CREASE, deck(CREASE)], ...grooves, [-105.7, 62.3], [BACK, 61.5]];
  const plain = right.filter(([z]) => z > 22 || z < -40);

  /** The same with the step the cover fills. */
  const cut: Point[] = [[BAY, LEDGE], ...right.slice(1, -1), [BACK, 61.5], [BACK, SEAM], [BAY, SEAM]];

  // the left half under the lid, with the round well for the disc
  const table = 55.8;
  const WELL = 71;
  const wellAt = circle(WELL, 48, DOME.x, -DOME.z);
  const rim = new THREE.ExtrudeGeometry(shapeOf([[LEFT, -CREASE], [HALF, -CREASE], [HALF, -BACK], [LEFT, -BACK]], [wellAt]), { depth: table - 47.6, bevelEnabled: false });
  rim.deleteAttribute("uv");
  const foot: Point[] = [[BACK, LEDGE], [99, LEDGE], [99, 45.8], [CREASE, table], [CREASE, 47.8], [BACK, 47.8]];
  const closed: Point[] = [[BACK, LEDGE], [FRONT, LEDGE], [FRONT, 44], [CREASE, table], [BACK, table]];
  const grip: Point[] = [[LEFT, LEDGE], [HALF, LEDGE], [HALF, 44], [-21, 44], [-22.4, 38], [-25, 34.4], [-29, 33.2], [-119, 33.2], [-123, 34.4], [-125.4, 38], [-126.4, 44], [LEFT, 44]];
  const onTop = (x: number, z: number, y: number) => facing.top(x, y, z);
  const inside: Piece[] = [
    solid(shell, rim, facing.top(0, 47.6, 0), { weight: 0, only: "mesh" }),
    sheet(under, circle(WELL - 0.2, 40), onTop(DOME.x, DOME.z, 47.8), { weight: 0, only: "mesh" }),
    // the steel plate over the sledge, the slot in it with the lens, and the hub
    bar("alu-dark", 30, 1.6, 62, 0.4, place(DOME.x + 11, 48.6, 41), { weight: 0, only: "mesh" }),
    sheet("hole", roundRect(9, 44, 4.4, 4), onTop(DOME.x + 3, 40.5, 49.45), { weight: 0, only: "mesh" }),
    turned("plastic-char", [[4.4, 48.6], [4.4, 50.6], [2.4, 50.6]], place(DOME.x + 3, 0, 26), { weight: 0, only: "mesh" }, 18),
    turned("rainbow-blue", [[2.2, 50.6], [1.6, 51.2], [0.001, 51.4]], place(DOME.x + 3, 0, 26), { weight: 0, only: "mesh" }, 14),
    turned("alu-dark", [[17, 47.8], [17, 49.6], [15.4, 50.4], [11, 50.4]], place(DOME.x, 0, DOME.z), { weight: 0, only: "mesh" }, 32),
    turned("plastic-gloss", [[11, 47.8], [11, 50.6], [7.4, 51.4], [7.2, 53.4], [5, 56], [0.001, 57.2]], place(DOME.x, 0, DOME.z), { weight: 0, only: "mesh" }, 28),
  ];

  // the lid: a plate that follows the deck and its slope, the dome, the window in it
  const lidSide: Point[] = [[BACK, table + 0.4], [CREASE, table + 0.6], [FRONT, 44.6], [FRONT, 50], [105.2, 51.1], [CREASE, deck(CREASE)], [-105.7, 62.3], [BACK, 61.5]];
  const RISE = 261.7;
  const cap = (r: number) => 81 - (RISE - Math.sqrt(RISE * RISE - r * r));
  const domed = (x: number, z: number, high: number): Vec3 => [DOME.x + x, cap(Math.hypot(x, z)) + high, DOME.z + z];
  const strip = (count: number, reach: number, edges: readonly ((x: number) => number)[], high: number) =>
    surface(edges.map((edge) => Array.from({ length: count + 1 }, (_, i) => domed(-reach + (2 * reach * i) / count, edge(-reach + (2 * reach * i) / count), high))).reverse(), 50);
  const upper = (x: number) => 20.2 + 3.8 * (x / 66) ** 2 + (Math.max(0, Math.abs(x) - 62.4) / 4) ** 2 * 5;
  const lower = (x: number) => Math.max(upper(x) + 0.4, Math.sqrt(72.4 ** 2 - x * x) - (Math.max(0, Math.abs(x) - 62.4) / 4) ** 2 * 2);
  const between = (t: number) => (x: number) => upper(x) * (1 - t) + lower(x) * t;
  const bow = (by: number) => (x: number) => -27.4 + 3.9 * (x / 70) ** 2 + by;
  const lid: Piece[] = ([
    slab(shell, LEFT, SPLIT, lidSide, 0.8),
    sheet(shell, [[-132, 100.4], [-130, 99.4], [-13, 99.4], [-11, 100.4], [-11, 106], [-132, 106]], onTop(0, 0, 62.4), { weight: 0.4, lift: 0.3 }),
    seam([[-132, 106], [-131.4, 100.6], [-129, 99.4], [-14, 99.4], [-11.6, 100.6], [-11, 106]], 0.6, onTop(0, 0, 62.7), { weight: 0, only: "mesh" }),
    turned(shell, [[78, 62.4], [77.3, 64], [75.7, 69.2], [75, 70.3], ...[74.2, 62, 48, 34, 18, 0.001].map((r): Point => [r, cap(r)])], place(DOME.x, 0, DOME.z), { weight: 1 }, 72, 40),
    solid("hole", strip(24, 70, [bow(-0.3), bow(0.3)], 0.12), place(), { weight: 0.3 }),
    solid("plastic-gloss", strip(28, 66.4, [upper, between(0.34), between(0.67), lower], 0.2), place(), { weight: 0.7, line: strip(16, 66.4, [upper, lower], 0.2) }),
    // its underside: the ring round the dome's hollow and the clamp that holds the disc
    sheet(under, circle(74, 40, DOME.x, DOME.z), facing.bottom(0, table + 0.4, 0), { weight: 0, only: "mesh" }),
    sheet("alu-dark", circle(20, 32, DOME.x, DOME.z), facing.bottom(0, table + 0.4, 0), { weight: 0, lift: 0.12, only: "mesh" }),
    sheet("hole", circle(14.6, 28, DOME.x, DOME.z), facing.bottom(0, table + 0.4, 0), { weight: 0, lift: 0.18, only: "mesh" }),
    ...[-102.4, -87.6].map((z, i) => stud("plastic-char", 2.3 - i * 0.5, 0.4, 0.1, facing.left(LEFT, 58.8, z), { weight: 0, only: "mesh" }, 14)),
  ] as Solid[]).map((piece) => ({ ...piece, group: "lid" }));

  // the hollow in front: the reset button, two lamps, the loudness slide, the headphones' socket
  const stadium = (w: number, h: number) => roundRect(w, h, h / 2, 8);
  const RESET = { names: ["reset"], travel: 1.5 };
  const button = onFront(33.2, 86);
  const lines = mergeGeometries(Array.from({ length: 10 }, (_, i) => new THREE.PlaneGeometry(2 * Math.sqrt(9.6 ** 2 - (i * 1.65 - 7.4) ** 2), 0.5).translate(0, i * 1.65 - 7.4, 1.06).toNonIndexed()));
  lines.deleteAttribute("uv");
  const controls: Piece[] = [
    pushed("hole", stadium(33.4, 21.6), 6, 0, button.clone().multiply(place(0, 0, -5.8)), { weight: 0.4, only: "mesh" }),
    pushed(shell, stadium(31.6, 19.8), 7, 0.8, button.clone().multiply(place(0, 0, -6)), { weight: 0.9, press: RESET }, 2),
    solid("hole", lines, button, { weight: 0, only: "mesh", press: RESET }),
    ...[81.4, 91].map((z) => bar("console-slate", 15.2, 1.4, 2.2, 0.2, place(72, z < 86 ? 57 : 54.2, z, z < 86 ? 36 : 4, 0, 0), { weight: 0.4 })),
    bar(shell, 25.2, 2, 9.6, 0.2, place(99.9, 53.4, 86, 14, 0, 0), { weight: 0.5 }),
    sheet("hole", roundRect(22, 3.8, 0.4, 1), place(99.9, 54.4, 86, -90 + 14, 0, 0), { weight: 0.3, lift: 0.08 }),
    bar(shell, 3.2, 3.4, 16, 0.6, place(100.6, 55.8, 86.4, 14, 0, 0), { weight: 0.7 }),
    turned("hole", [[4.6, 0], [4.6, 0.7], [3.4, 0.8]], place(137.6, 53.2, 86.4, 14, 0, 0), { weight: 0.5 }, 24, 14),
    turned("console-disc", [[3, 0], [3, 1.4], [2.1, 1.5]], place(137.6, 53.2, 86.4, 14, 0, 0), { weight: 0.3 }, 20, 12),
    earphones(sheet("hole", circle(1.9, 14), place(137.6, 54.75, 86.4, -90 + 14, 0, 0), { weight: 0 })),
    // the thin edge of the plate that carries the name, which stays plain
    seam([[-54, -13.4], [54, -13.4], [54, 13.4], [-54, 13.4], [-54, -13.4]], 0.5, onTop(83.9, 40.9, deck(41)), { weight: 0.3 }),
  ];

  // behind, as seen from there: the cover over the slot for more, the switch, the socket for the current, the aerial's, S-video, the three for picture and sound
  const behind = facing.back(0, 0, BACK);
  const arch = Array.from({ length: 9 }, (_, i): Point => [-75.2 + 6.2 * Math.cos(Math.PI - (Math.PI * i) / 8), 51.8 + 6.2 * Math.sin((Math.PI * i) / 8)]);
  const at = (x: number, y: number, z = 0) => behind.clone().multiply(place(x, y, z));
  const plastic = { weight: 0, only: "mesh", group: "cover" } as const;
  const cover: Piece[] = [
    pushed(shell, [[-155.5, LEDGE], [-146, LEDGE], [-144.8, 0], [-HALF + 1.4, 0], [-HALF + 1.4, SEAM - 0.4], [-155.5, SEAM - 0.4]], 2.4, 0, at(0, 0, -2.4), plastic),
    bar(shell, 2.4, SEAM - LEDGE - 0.4, 7, 0, place(154.3, (SEAM + LEDGE) / 2 - 0.2, -100.6), plastic),
    bar(shell, 134.6, 2, 7, 0, place(77.6, 1, -100.6), plastic),
  ];
  /** The connector for more is under that cover, a group of its own: the dark bay with the steel shield, and the edge of the board with its gold strips. */
  const slot: Piece[] = [
    sheet("hole", [[-142, 4], [-13, 4], [-13, 44], [-142, 44]], facing.back(0, 0, BAY), { weight: 0, only: "mesh" }),
    bar("steel", 118, 14, 2, 0.3, place(73, 22, BAY - 1.6, 20, 0, 0), { weight: 0, only: "mesh" }),
    ...[[42.7, 69], [101.2, 53]].flatMap(([x, w]): Piece[] => [
      bar("pad-green", w, 1.6, 6.4, 0, place(x, 9, BAY - 3.2), { weight: 0, only: "mesh" }),
      ...[-1, 1].map((s) => bar("console-gold", w - 1, 0.1, 5, 0, place(x, 9 + s * 0.86, BAY - 3.6), { weight: 0, only: "mesh" })),
    ]),
  ];
  const back: Piece[] = [
    seam([[-155, SEAM], [-81.4, SEAM], ...arch, [-69, SEAM], [-10, SEAM], [-9.6, 0.6]], 0.7, behind, { weight: 0, only: "mesh" }),
    stud("steel", 3.6, 0.8, 0.4, at(-75.2, 51.8), { weight: 0, only: "mesh" }, 16),
    ...[0, 90].map((turn) => sheet("hole", roundRect(4, 0.8, 0, 1), at(-75.2, 51.8, 0.8).multiply(place(0, 0, 0, 0, 0, turn)), { weight: 0, only: "mesh" })),
    ...cover,
    ...slot,
    seam([[-9.6, 15], [142, 15]], 0.7, behind, { weight: 0, only: "mesh" }),
    seam([[-10, 55.6], [155, 55.6]], 0.9, behind, { weight: 0, only: "mesh" }),
    ...[11.5, 31, 51.5, 90.8, 112, 131.3].map((x) => seam([[x, 55.6], [x, 61]], 0.6, behind, { weight: 0, only: "mesh" })),
    stud("hole", 2.9, 0.3, 0.1, at(145.7, 44.3), { weight: 0, only: "mesh" }, 14),
    sheet("hole", roundRect(14.7, 13.4, 0.6, 2), at(4.2, 13.3), { weight: 0, only: "mesh" }),
    bar("plastic-gloss", 13, 11.6, 3, 0.4, at(4.2, 13.3, 0.4).multiply(place(0, 0, 0, 9, 0, 0)), { weight: 0, only: "mesh" }),
    stud("alu-dark", 11, 0.5, 0.2, at(26, 16.6), { weight: 0, only: "mesh" }, 28),
    stud("hole", 8.6, 0.6, 0.1, at(26, 16.6), { weight: 0, only: "mesh" }, 24),
    dots("alu-dark", 0.9, [[45, 135, 225, 315].map((a): Point => [4.6 * Math.cos((a * Math.PI) / 180), 4.6 * Math.sin((a * Math.PI) / 180)])], at(26, 16.6, 0.7), { only: "mesh" }),
    sheet("hole", roundRect(25, 12.2, 6, 5), at(63.8, 14.7), { weight: 0, only: "mesh" }),
    ...pinJack("console-brown", 4.6, 1.2, at(69.1, 14.5, 0.1)),
    stud("hole", 7.4, 0.4, 0.1, at(90, 14.1), { weight: 0, only: "mesh" }, 22),
    turned("plastic-char", [[5.6, 0], [5.6, 0.8], [5.4, 0.8]], at(90, 14.1).multiply(place(0, 0, 0, 90, 0, 0)), { weight: 0, only: "mesh" }, 20),
    dots("hole", 0.7, [[[-2.6, 1.6], [2.6, 1.6]], [[-1.8, -2.2], [1.8, -2.2]]], at(90, 14.1, 0.9), { only: "mesh" }),
    sheet("alu-dark", roundRect(38.4, 13.2, 6.4, 5), at(120.8, 14.9), { weight: 0, only: "mesh" }),
    ...(["console-yellow", "button-scarlet", "plastic-white"] as const).flatMap((colour, i): Piece[] => [stud("steel", 5.6, 6, 0.6, at([107.1, 120.8, 133.9][i], 16), { weight: 0, only: "mesh" }, 22), ...pinJack(colour, 3.8, 0.4, at([107.1, 120.8, 133.9][i], 16, 6)).map((piece): Piece => (piece.is === "solid" ? { ...piece, only: "mesh" } : piece))]),
  ];

  // the left side: two sockets for controllers and a round one, in the tray under the edge of the shell
  const side = (z: number, y: number, x = 0) => facing.left(-145.6, y, z).multiply(place(0, 0, x));
  const dee = (w: number, h: number): Point[] => [[-w / 2 + 1.2, -h / 2], [w / 2 - 1.2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  const sockets: Piece[] = [
    ...[-66, -34].flatMap((z): Piece[] => [
      sheet("hole", roundRect(23, 12.6, 2, 3), side(z, 14.4), { weight: 0, only: "mesh", lift: 0.5 }),
      sheet("alu", roundRect(22, 11.4, 2, 3), side(z, 14.4), { weight: 0, only: "mesh", lift: 0.56 }),
      pushed("steel", dee(18.6, 9.4), 2.4, 0.4, side(z, 14.6), { weight: 0, only: "mesh" }, 1),
      sheet("hole", dee(16.6, 7.4), side(z, 14.6, 2.45), { weight: 0, only: "mesh" }),
      dots("console-gold", 0.75, [Array.from({ length: 5 }, (_, i): Point => [(i - 2) * 2.76, 1.4]), Array.from({ length: 4 }, (_, i): Point => [(i - 1.5) * 2.76, -1.4])], side(z, 14.6, 2.55), { only: "mesh" }),
    ]),
    sheet("hole", roundRect(12, 13, 5, 5), side(0, 14.2), { weight: 0, only: "mesh", lift: 0.5 }),
    turned("steel", [[5.6, 0], [5.6, 0.9], [4.7, 0.9]], side(0, 14.8).multiply(place(0, 0, 0, 90, 0, 0)), { weight: 0, only: "mesh" }, 20),
    turned("plastic-char", [[4.8, 0], [4.8, 1], [4.6, 1]], side(0, 14.8).multiply(place(0, 0, 0, 90, 0, 0)), { weight: 0, only: "mesh" }, 20),
    dots("hole", 0.6, [[[-2.6, 1.4], [0, 2.4], [2.6, 1.4]], [[-1.6, -2], [1.6, -2]]], side(0, 14.8, 1.05), { only: "mesh" }),
  ];

  // underneath: four feet, the hollows for hanging it up, the slots under the front edge and the plain labels
  const below = (x: number, z: number, y = 0) => facing.bottom(x, y, z);
  const key = (x: number, z: number, long: number): Piece => sheet("hole", roundRect(6.6, long, 3.2, 4), below(x, z), { weight: 0, only: "mesh" });
  const bottom: Piece[] = [
    sheet("console-slate", [[-142, 90], [142, 90], [142, -97], [9.4, -97], [9.4, -104], [-142, -104]].map(([x, z]): Point => [x, z]).reverse(), below(0, 0), { weight: 0, lift: 0.02, only: "mesh" }),
    ...[126, -126.7].flatMap((x): Piece[] => [stud("console-coal", 4.8, 0.8, 0.3, below(x, -60), { weight: 0, only: "mesh" }, 20), key(x, 68, 12), stud("console-coal", 9.8, 0.8, 0.3, below(x, 63.3), { weight: 0, only: "mesh" }, 28)]),
    sheet("console-coal", circle(9.8, 28), below(0, -59.4), { weight: 0, only: "mesh" }),
    sheet("alu-dark", circle(5.8, 22), below(0, -59.4), { weight: 0, lift: 0.12, only: "mesh" }),
    sheet("alu-dark", roundRect(6.6, 16, 3.2, 4), below(0, -51), { weight: 0, lift: 0.12, only: "mesh" }),
    ...[96, 64.4, 32.6, -31.3, -63, -95].map((x) => sheet("hole", roundRect(10, 2.8, 1.4, 3), below(x, 100, LEDGE), { weight: 0, only: "mesh" })),
    ...[127, 0, -127].map((x) => sheet("steel", circle(2.7, 16), below(x, 100, LEDGE), { weight: 0, only: "mesh" })),
    sheet("console-pale", roundRect(49.6, 50, 1.4, 2), below(0, 1), { weight: 0, only: "mesh" }),
    sheet("hole", roundRect(55.6, 28, 2.6, 3), below(0, 41), { weight: 0, only: "mesh" }),
    sheet("console-yellow", roundRect(49, 21.6, 0.4, 1), below(0, 41), { weight: 0, lift: 0.12, only: "mesh" }),
    sheet("console-slate", [[10.4, -105.6], [143, -105.6], [143, -97.6], [10.4, -97.6]], below(0, 0), { weight: 0, only: "mesh", group: "cover" }),
    seam([[9.6, -105], [9.6, -97], [145, -97]], 0.6, facing.bottom(0, -0.06, 0), { weight: 0, only: "mesh" }),
  ];
  const tray = (y: number, by: number): Vec3[] => atHeight([[-146 + by, -94 + by], [146 - by, -94 + by], [146 - by, -BAY], [9.4, -BAY], [9.4, -BACK - 0.1 - by * 0.2], [-146 + by, -BACK - 0.1 - by * 0.2]], y);

  const pieces: Piece[] = [
    solid(shell, skin([tray(0, 2.6), tray(1.2, 1.4), tray(LEDGE + 0.2, 0)], 30), place(), { weight: 1.2, line: skin([tray(0, 1.4), tray(LEDGE, 0)].map((ring) => [...ring.slice(0, 2), [ring[1][0], ring[1][1], BACK] as Vec3, ring[5]]), 20) }),
    solid(shell, skin([across(foot, LEFT + 0.05), across(foot, HALF)], 20), place(), { weight: 0, only: "mesh" }),
    pushed(shell, grip, 7, 0.5, place(0, 0, FRONT - 7), { weight: 0, only: "mesh" }, 1),
    slab(shell, LEFT, HALF, closed, 0, { only: "drawing" }),
    sheet("hole", [[-126.4, 44], [-125.4, 38], [-123, 34.4], [-119, 33.2], [-29, 33.2], [-25, 34.4], [-22.4, 38], [-21, 44]], facing.front(0, 0, FRONT), { weight: 0.5, only: "drawing" }),
    ...inside,
    solid(shell, skin([across(cut, HALF), across(cut, 154.7), across(inset(cut, 0.8), 155.5)], 30), place(), { weight: 0, only: "mesh" }),
    slab(shell, HALF, 155.5, plain, 0, { only: "drawing" }),
    ...Array.from({ length: 10 }, (_, i) => sheet("hole", [[HALF + 1, i * 6.27 - 21.9], [155.5, i * 6.27 - 21.9], [155.5, i * 6.27 - 18.9], [HALF + 1, i * 6.27 - 18.9]], onTop(0, 0, deck(0)), { weight: 0.3, only: "drawing", group: "grooves" })),
    ...Array.from({ length: 10 }, (_, i) => sheet("hole", [[HALF, i * 6.27 - 21.5], [155, i * 6.27 - 21.5], [155, i * 6.27 - 19.3], [HALF, i * 6.27 - 19.3]], onTop(0, 0, deck(0) - 2.8), { weight: 0, only: "mesh" })),
    ...controls,
    ...lid,
    ...back,
    ...sockets,
    ...bottom,
  ];
  return { pieces };
}
