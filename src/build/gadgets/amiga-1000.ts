// The Amiga 1000 of 1985 and the two things that came with it: the case on its two walls, the keyboard that slides into the room under it, and the mouse. Three objects, each drawn on every side.
// The keyboard's face and underside are traced from photographs taken straight on (public domain); the case and the mouse are measured from slanted ones, and the case's back and sides from photographs that were only looked at.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { WIRES } from "../../moving.ts";
import { type CapLayout, type CapRow, capGeometry, caps } from "../caps.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { across, bar, cable, circle, facing, type Gadget, moveAll, type Piece, place, type Point, pushed, roundRect, shapeOf, sheet, skin, solid, stood, stud, trailing, turned } from "../solid.ts";
import { type Curls, layWire } from "../wire.ts";
import { pinJack, seam } from "./parts.ts";

type Frame = ReturnType<typeof place>;

/** A socket with a row of pins in a metal shell, `wide` across its plate, on a face. */
const shellSocket = (wide: number, at: Frame, plate = true): Piece[] => [
  ...(plate ? [sheet("steel", roundRect(wide, 12.6, 1.4, 2), at, { weight: 0.4 })] : []),
  sheet("plastic-char", [[-(wide - 14) / 2, 4.2], [(wide - 14) / 2, 4.2], [(wide - 17) / 2, -4.2], [-(wide - 17) / 2, -4.2]], at, { weight: plate ? 0 : 0.4, lift: 0.14 }),
  ...(plate ? [-1, 1].map((side) => stud("steel", 2.3, 1.6, 0.3, at.clone().multiply(place((side * (wide - 6.4)) / 2, 0, 0)), { weight: 0, only: "mesh" }, 6)) : []),
];

/** The case's size (Wikipedia), and how high the room under it is: nobody states that, so it is measured from photographs of the front and the back. */
const [W, D, H, ROOM] = [451, 330, 108, 33];

/**
 * The case: a low box on two walls that run back under its sides, with the room for the keyboard between them. Its front is in three parts over a narrow band, with the disk drive at the right; at the back, the sockets in a
 * row and the grille of the power supply, which reaches down to the table. The underside is plain: no photograph of it was found.
 */
export function amiga1000(): Gadget {
  const front = (x: number, y: number, out = 0) => facing.front(x, y, D / 2 + out);
  const back = (x: number, y: number, out = 0) => facing.back(x, y, -D / 2 - out);
  const right = (z: number, y: number) => facing.right(W / 2, y, z);
  const left = (z: number, y: number) => facing.left(-W / 2, y, z);
  const line = (points: readonly Point[], at: Frame, width = 0.7) => seam(points, width, at, { weight: 0.3 });
  const box = (w: number, h: number): Point[] => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2]];
  // the grille: upright bars and cross bars over a dark opening
  const bars = mergeGeometries([
    ...Array.from({ length: 13 }, (_, i) => new THREE.BoxGeometry(2.6, 96, 1).translate(-42 + i * 7, 0, 0.5)),
    ...Array.from({ length: 11 }, (_, i) => new THREE.BoxGeometry(92, 2.8, 1).translate(0, -44 + i * 8.8, 0.5)),
  ]);
  const band = ROOM + 19;
  // the front piece, 19 mm deep, with the drive's openings right through it: the slot, the hollow for a finger across its middle, and the opening of the key that sends the disk out
  const [mid, DEEP] = [ROOM + (H - ROOM) / 2, 19];
  const opening: Point[] = [[102, 73], [128, 73], [128, 60], [172, 60], [172, 73], [196, 73], [196, 77], [172, 77], [172, 80], [128, 80], [128, 77], [102, 77]];
  const key: Point[] = [[176.5, 59.5], [193.5, 59.5], [193.5, 68.5], [176.5, 68.5]];
  const piece = new THREE.ExtrudeGeometry(shapeOf(roundRect(W, H - ROOM, 2.5, 2), [opening, key].map((hole) => hole.map(([x, y]): Point => [x, y - mid]))), { depth: DEEP, bevelEnabled: false });
  piece.deleteAttribute("uv");
  return {
    pieces: [
      // the two walls it stands on, the block of the power supply behind at the left and the housing of the mains socket beside it
      bar("console-cream", 12, ROOM, 300, 1, place(W / 2 - 9, ROOM / 2, 0), { weight: 1.2 }),
      bar("console-cream", 12, ROOM, 196, 1, place(-W / 2 + 9, ROOM / 2, 52), { weight: 1.2 }),
      bar("console-cream", 97, ROOM, 120, 1, place(-W / 2 + 48.5, ROOM / 2, -D / 2 + 60), { weight: 1.2 }),
      bar("console-cream", 50, ROOM - 5, 32, 1, place(-99, 5 + (ROOM - 5) / 2, -D / 2 + 16), { weight: 1 }),
      sheet("hole", roundRect(27, 19, 2, 2), back(-98.5, 19), { weight: 0.4 }),
      ...[-7, 0, 7].map((x) => sheet("steel", roundRect(1.6, 6, 0.3, 1), back(-98.5 + x, x ? 17.5 : 21.5, 0.08), { weight: 0, only: "mesh" })),
      bar("console-cream", W, H - ROOM, D - DEEP, 2.5, place(0, mid, -DEEP / 2), { weight: 1.8 }),
      // inside the drive's openings, in the mesh: the slot dark right up to the face, the floor of the hollow 8 mm in, and the dark gap round the key
      bar("hole", 94, 4, DEEP - 1, 0, place(149, 75, D / 2 - (DEEP + 1) / 2), { weight: 0, only: "mesh" }),
      bar("putty-shade", 43.8, 12.9, 11, 0, place(150, 66.5, D / 2 - DEEP + 5.5), { weight: 0, only: "mesh" }),
      bar("putty-shade", 43.8, 2.9, 11, 0, place(150, 78.5, D / 2 - DEEP + 5.5), { weight: 0, only: "mesh" }),
      bar("hole", 17, 9, DEEP - 1.5, 0, place(185, 64, D / 2 - (DEEP + 1.5) / 2), { weight: 0, only: "mesh" }),
      // the key that sends the disk out: how far it goes in is an estimate
      bar("console-cream", 14.2, 6.2, DEEP, 0.6, place(185, 64, D / 2 - DEEP / 2 + 0.3), { weight: 0.5, press: { names: ["eject"], travel: 3 } }),
      solid("console-cream", piece, place(0, mid, D / 2 - DEEP), { weight: 1.8, crease: 40, line: new THREE.BoxGeometry(W, H - ROOM, DEEP).translate(0, 0, DEEP / 2) }),
      // the same in the drawing, as three plain shapes: the hollow, the slot across it and the key
      sheet("putty-shade", [[128, 60], [172, 60], [172, 80], [128, 80]], front(0, 0), { weight: 0.4, only: "drawing" }),
      sheet("hole", roundRect(94, 4, 0.1, 1), front(149, 75, 0.1), { weight: 0, only: "drawing" }),
      // the front: three parts over a band, the hood over the slot, and the two raised plates at the left, drawn blank
      line([[-W / 2 + 1, band], [W / 2 - 1, band]], front(0, 0)),
      ...[-106.5, 73.5].map((x) => line([[x, ROOM + 0.5], [x, H - 1]], front(0, 0))),
      pushed("console-cream", roundRect(42, 7, 1, 2), 1.6, 0.5, front(150, 85), { weight: 0, only: "mesh" }, 1),
      pushed("key-chalk", roundRect(17, 15, 1, 2), 0.9, 0.3, front(-211, 84.5), { weight: 0.5 }, 1),
      pushed("key-chalk", roundRect(36, 13, 1, 2), 0.9, 0.3, front(-180, 84.5), { weight: 0.5 }, 1),
      // the two lamps in the band: power at the left, the drive's at the right
      sheet("led-ruby", roundRect(6.5, 1.6, 0.6, 2), front(-205, band - 4.5), { weight: 0 }),
      sheet("plastic-char", roundRect(6.5, 1.6, 0.6, 2), front(211, band - 4.5), { weight: 0 }),
      // the back: the panel with its sockets, left to right as seen from behind: keyboard, printer, disk drive, serial, two for sound, monitor, the round one for a television, video
      line(box(339, 66), back(51.5, 69)),
      sheet("plastic-char", roundRect(10.5, 9, 0.6, 1), back(210.8, 55), { weight: 0.4 }),
      sheet("hole", [[-3.8, -3.2], [3.8, -3.2], [3.8, 1.6], [1.6, 1.6], [1.6, 3.2], [-1.6, 3.2], [-1.6, 1.6], [-3.8, 1.6]], back(210.8, 55, 0.1), { weight: 0, only: "mesh" }),
      ...shellSocket(53, back(174, 55)),
      ...shellSocket(51, back(117, 55)),
      ...shellSocket(54, back(59.5, 55)),
      ...pinJack("button-scarlet", 4.3, 5, back(19.5, 55)),
      ...pinJack("plastic-white", 4.3, 5, back(-0.5, 55)),
      ...shellSocket(51, back(-39, 55)),
      stud("plastic-char", 7.6, 1.2, 0.3, back(-84.5, 55), { weight: 0.5 }, 24),
      sheet("hole", circle(5.6, 20), back(-84.5, 55, 1.3), { weight: 0, only: "mesh" }),
      ...pinJack("console-yellow", 4.3, 5, back(-111.5, 55)),
      sheet("hole", roundRect(94, 100, 1, 1), back(-167, 54), { weight: 0.5 }),
      solid("console-cream", bars, back(-167, 54, 0.1), { weight: 0, crease: 180, group: "grille" }),
      // the right side: a sunk strip with the two sockets for the mouse and a stick, and the cover of the connector behind them
      line(box(296, 19), right(-2, 52.5)),
      ...shellSocket(31, right(122, 52.5), false),
      ...shellSocket(31, right(85, 52.5), false),
      line(box(99, 22), right(-10.5, 52.5), 0.5),
      // the left side: the power switch
      sheet("hole", roundRect(17, 12, 1, 1), left(128, 52.5), { weight: 0.4 }),
      pushed("plastic-char", roundRect(14, 9.4, 0.8, 1), 1.6, 0.4, left(128, 52.5), { weight: 0.4 }, 1),
    ],
    prints: [{ id: "front", at: [-180, 84.5, D / 2 + 1], turn: [0, 0, 0], w: 32, h: 10 }],
  };
}

const U = 19.05;
const letters = (run: string) => [...run];

/** The 89 keys of the American keyboard, counted on a photograph from straight above: rows in units of 19.05 mm from the left of the main block, the pad three units further right. */
const KEY_ROWS: readonly CapRow[] = [
  { y: 2.5 * U, mat: "key-stone", keys: [1, -0.5, 1.25, 1.25, 1.25, 1.25, 1.25, -0.375, 1.25, 1.25, 1.25, 1.25, 1.25, -0.375, 1], names: ["escape", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "f10", "delete"] },
  { y: 1.5 * U, keys: [1.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, -1.25, 1, 1, 1], names: ["backquote", ...letters("1234567890"), "minus", "equal", "backslash", "backspace", "numpad7", "numpad8", "numpad9"] },
  { y: 0.5 * U, keys: [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, -1, 1, -1.25, 1, 1, 1], names: ["tab", ...letters("qwertyuiop"), "bracket-left", "bracket-right", "help", "numpad4", "numpad5", "numpad6"] },
  { y: -0.5 * U, keys: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75, 1, -1.25, 1, 1, 1], names: ["control", "caps-lock", ...letters("asdfghjkl"), "semicolon", "quote", "return", "arrow-up", "numpad1", "numpad2", "numpad3"] },
  { y: -1.5 * U, keys: [2.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75, 1, 1, -0.75, 2, 1], names: ["shift", ...letters("zxcvbnm"), "comma", "period", "slash", "shift-right", "arrow-left", "arrow-right", "numpad0", "numpad-decimal"] },
  { y: -2.5 * U, from: 1.25, keys: [1.25, 1.25, -7.5, 1.25, 1.25, -1, 1, -1.25, 1, 2], names: ["alt", "amiga", "amiga-right", "alt-right", "arrow-down", "numpad-subtract", "numpad-enter"] },
  { y: -2.5 * U, from: 3.75, keys: [7.5], shape: { high: 8, side: 2.2, front: 3.2, back: 2.4, dish: -0.7, round: 1.2 }, names: ["space"] },
  // the upright half of the return key, which is one key with the half beside it
  { y: 0, from: 13.75, keys: [1], deep: 2 * U, names: ["return"] },
];

/** The outline of the dark well the main keys stand in, in units from its left and rows from its top. */
const WELL: readonly Point[] = [[0, 0], [1, 0], [1, 1], [1.5, 1], [1.5, 0], [7.75, 0], [7.75, 1], [8.125, 1], [8.125, 0], [14.375, 0], [14.375, 1], [14.75, 1], [14.75, 0], [15.75, 0], [15.75, 4], [16.25, 4], [16.25, 5], [15.75, 5], [15.75, 6], [14.75, 6], [14.75, 5], [13.75, 5], [13.75, 6], [1.25, 6], [1.25, 5], [0, 5]];

/** A telephone plug with four wires, its shoulder at z = 0 and its nose towards +Z: clear, with its catch on top. */
const phonePlug = (at: Frame): Piece[] =>
  moveAll(at, [bar("frosted", 7.7, 6.6, 12, 0.5, place(0, 0, 2), { weight: 0.6 }), bar("frosted", 3, 1.2, 9, 0.3, place(0, 3.9, 0.5), { weight: 0, only: "mesh" }), bar("putty", 5, 4.4, 3, 0.8, place(0, 0, -5.4), { weight: 0.4 })]);

/** The keyboard's cord is wound like a telephone's: curls 13 mm across (judged from photographs), with a straight piece at each end. */
const CURLS: Curls = { across: 13, pitch: 11, ends: 45 };

/**
 * The keyboard: 400 by 159 mm and 29 mm high (Computer History Museum), a thin wedge with 89 keys in two wells and a long tray behind them, drawn with its two legs folded in, as it is when it slides under the case. Its cord
 * unplugs at both ends and is wound like a telephone's: here it leaves the back edge a quarter of the way in from the left and lies behind with its plug, or runs to where `lay` says the plug is. A key goes down 4 mm (the
 * keyboard's own drawing, quoted by the Deskthority wiki).
 */
export function amigaKeyboard(lay?: Lay): Gadget {
  const run = WIRES["amiga-1000-keyboard"];
  const [KW, KD, SLOPE] = [400, 159, 3.33];
  const LAYOUT: CapLayout = { unit: U, gap: 1.3, across: 20, mat: "key-chalk", shape: { high: 8, side: 2.7, front: 3.3, back: 1.6, dish: 0.8, lean: 0.6, round: 1.2 }, travel: 4, legends: "amiga", rows: KEY_ROWS };
  const side: readonly Point[] = [[77, 0], [79.5, 2.5], [79.5, 11.5], [77.5, 13.5], [-77.5, 22.5], [-79.5, 20.5], [-79.5, 2.5], [-77, 0]];
  const cut = side.map(([z, y]): Point => [z - Math.sign(z) * 6, y]);
  const body = skin([across(cut, -KW / 2), across(side, -KW / 2 + 6), across(side, KW / 2 - 6), across(cut, KW / 2)], 30);
  const deck = place(0, 18, 0, -90 + SLOPE, 0, 0);
  const keysAt = deck.clone().multiply(place(0, -5.7, 0));
  const inUnits = ([x, row]: Point): Point => [(x - 10) * U, (3 - row) * U];
  const under = (x: number, z: number) => facing.bottom(x, 0, z);
  const SOCKET: Vec3 = [-100, 13, -KD / 2];
  const plugAt = lay?.plug ?? place(96, 4.4, -150, 0, 68, 0);
  const nose = new THREE.Vector3(0, 0, 1).transformDirection(plugAt);
  return {
    pieces: moveAll(place(0, 1, 0), [
      solid("console-cream", body, place(), { weight: 1.7, crease: 24 }),
      seam([[-KW / 2 + 7, 7.4], [KW / 2 - 7, 7.4]], 0.7, facing.front(0, 0, KD / 2), { weight: 0.3 }),
      // the long tray behind the keys
      sheet("key-chalk", roundRect(238, 18.4, 1.2, 2), deck.clone().multiply(place(-37, 66.5, 0)), { weight: 0.5 }),
      sheet("plastic-char", WELL.map(inUnits), keysAt, { weight: 0.8 }),
      sheet("plastic-char", [[7, 2], [10, 2], [10, -3], [7, -3]].map(([x, y]): Point => [x * U, y * U]), keysAt, { weight: 0.8 }),
      ...caps(LAYOUT, keysAt),
      // behind: the socket its cord goes into
      sheet("hole", roundRect(10, 8.4, 0.6, 1), facing.back(SOCKET[0], SOCKET[1], SOCKET[2] - 0.05), { weight: 0.4 }),
      // underneath: four square pads, the two legs folded into their hollows, and four screws
      ...[-155, 155].flatMap((x) => [-43, 60].map((z) => bar("key-chalk", 18, 1, 18, 0.4, place(x, -0.5, z), { weight: 0.4 }))),
      ...[-165, 165].flatMap((x) => [sheet("hole", roundRect(51, 14, 1, 1), under(x, -66.5), { weight: 0.4 }), sheet("key-chalk", roundRect(34, 9, 3, 2), under(x - Math.sign(x) * 6, -66.5), { weight: 0, lift: 0.3, only: "mesh" })]),
      ...([[176, -41], [-131, -66], [122, 55], [-175, 52]] as const).map(([x, z]) => sheet("hole", circle(2.4, 12), under(x, z), { weight: 0, only: "mesh" })),
      // the cord, with a plug at each end
      ...trailing(phonePlug(place(SOCKET[0], SOCKET[1], SOCKET[2] + 6, 0, 0, 0))),
      cable("putty", layWire({ from: [SOCKET[0], SOCKET[1], SOCKET[2] - 8], out: [0, -1], to: new THREE.Vector3(0, 0, -7).applyMatrix4(plugAt).toArray(), into: [nose.x, nose.z], length: run.length, thick: run.thick, coil: lay?.coil ?? [0, -190] }), run.thick, CURLS),
      ...trailing(phonePlug(plugAt)),
    ]),
    prints: [{ id: "top", at: [160, 23.6, -66], turn: [-90 + SLOPE, 0, 0], w: 40, h: 12 }],
  };
}

/** A plug with nine pins in a metal shell behind a square grip, its shoulder at z = 0 and its nose towards +Z, and the round bead on its cord a little way behind it. */
const ninePinPlug = (at: Frame): Piece[] =>
  moveAll(at, [
    bar("putty", 31, 15.6, 30, 1.4, place(0, 0, -15), { weight: 0.9 }),
    pushed("steel", [[-8.4, 4.2], [8.4, 4.2], [7, -4.2], [-7, -4.2]], 5.8, 0.3, place(), { weight: 0.5 }, 1),
    bar("putty", 9, 8, 10, 2.4, place(0, 0, -35), { weight: 0.5 }),
    bar("putty", 3.8, 3.8, 15, 1.6, place(0, 0, -47), { weight: 0.5 }),
    bar("putty", 12, 12, 17, 4.5, place(0, 0, -62.5), { weight: 0.6 }, 3),
  ]);

/**
 * The mouse: 70 by 108 mm and 35 mm high (Computer History Museum), a square body with rounded corners. Its top is one flat face for two thirds of its length, with a narrow slope down each long side and a short fall to the
 * hand; its two keys lie in a hollow at the cord's end, each a little hollow itself. Its cord of 1140 mm (the same record) leaves through a ribbed sleeve and lies behind in a coil with its plug, or runs to where `lay` says the
 * plug is. How far a key goes down is an estimate. The underside is plain: no photograph of it was found.
 */
export function amigaMouse(lay?: Lay): Gadget {
  const run = WIRES["amiga-1000-mouse"];
  const [MW, MD, PART, TOP] = [70, 108, 10.5, 34.3];
  // the upper shell, cut across: its wall, the slope down the side, the top, and the hollow the keys lie in where there is one
  const cut = ([z, half, top, sunk]: readonly number[]): Vec3[] => {
    const well = Math.min(27, half - 6);
    return ([[-half, PART], [-half, top - 4], [-half + 5, top], [-well, top], [-well, top - sunk], [well, top - sunk], [well, top], [half - 5, top], [half, top - 4], [half, PART]] as const).map(([x, y]): Vec3 => [x, y, z]);
  };
  const cuts = [[-54, 28, TOP - 1.5, 0], [-52.6, 32.2, TOP - 0.5, 0], [-50.5, 34.1, TOP, 0], [-47.01, 35, TOP, 0], [-47, 35, TOP, 2.2], [-17, 35, TOP, 2.2], [-16.99, 35, TOP, 0], [18, 35, TOP, 0], [47, 35, 19.6, 0], [50.5, 34.1, 17.8, 0], [52.6, 32.2, 16.7, 0], [54, 28, 16, 0]];
  const plugAt = lay?.plug ?? place(78, 8.6, -128, 0, 64, 0);
  const nose = new THREE.Vector3(0, 0, 1).transformDirection(plugAt);
  return {
    pieces: [
      stood("console-cream", roundRect(MW, MD, 7, 4), 8.8, 1, place(0, 0.8, 0), { weight: 1.5 }),
      stood("hole", roundRect(MW - 2.4, MD - 2.4, 6, 4), 1.3, 0, place(0, 9.4, 0), { weight: 0 }),
      solid("console-cream", skin(cuts.map(cut), 20), place(), { weight: 1.5, crease: 20 }),
      ...[-1, 1].map((side) =>
        solid("key-chalk", capGeometry(23, 26, { high: 2.9, side: 0.7, front: 0.7, back: 0.7, dish: 0.8, round: 1.4 }), facing.top(side * 13, TOP - 2.2, -32), { weight: 0.6, tops: 0.4, crease: 180, press: { names: [side < 0 ? "left" : "right"], travel: 1 } }),
      ),
      // the ribbed sleeve its cord leaves through
      turned("putty", [[4.6, 0], [4.6, 1.6], [3.4, 1.8], [3.4, 3], [4.3, 3.2], [4.3, 4.6], [3.2, 4.8], [3.2, 6], [4, 6.2], [4, 7.6], [3, 7.8], [3, 9], [0.01, 9]], place(0, 6.4, -MD / 2, -90, 0, 0), { weight: 0.5 }, 14, 10),
      cable("putty", layWire({ from: [0, 6.4, -MD / 2 - 9], out: [0, -1], to: new THREE.Vector3(0, 0, -71).applyMatrix4(plugAt).toArray(), into: [nose.x, nose.z], length: run.length, thick: run.thick, coil: lay?.coil ?? [-56, -140] }), run.thick),
      ...trailing(ninePinPlug(plugAt)),
    ],
    prints: [{ id: "top", at: [0, TOP + 0.1, 2], turn: [-90, 0, 0], w: 30, h: 12 }],
  };
}
