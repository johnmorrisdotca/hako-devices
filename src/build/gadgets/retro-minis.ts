// 2018 THEC64 Mini. Dimensions from the measured case at Minibots.
// Side and rear proportions from Strubbl's photographs. The 1982 keyboard
// supplies the row offsets and profiles. The moulded caps never split for presses.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { DeviceState } from "../../moving.ts";
import type { Lay } from "../placing.ts";
import { A500_PORTS, C64_PORTS } from "../../retro-minis-moving.ts";
import { caps, capsOf, type CapLayout, type CapRow } from "../caps.ts";
import { filleted } from "../forms.ts";
import { keyPlacements, type CapShape, type KeyLayout } from "../keys.ts";
import type { Material, Vec3 } from "../kit.ts";
import { AMIGA_500 } from "../shaped/amiga-500.ts";
import { BOTTOM_NAMES, dark, HOME_NAMES, keys } from "../shaped/amiga-parts.ts";
import { microMouth } from "./dualshock-controls.ts";
import { socketC } from "./usb-parts.ts";
import { cap, keyboard, PITCH } from "../shaped/commodore-parts.ts";
import { sweptSide } from "../shell.ts";
import { atDepth, bar, circle, facing, inset, pushed, type Gadget, type Piece, place, type Point, roundRect, sheet, skin as loft, solid, turned } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { button } from "./controllers.ts";
import { hdmiSocket, slats, usbSocket } from "./parts.ts";

const fine = { weight: 0, only: "mesh" } as const;
const skin = "ink-1";
const beige = { colour: "#685d50" };
const shade = "putty-shade";
const deck = place(0, 36.15, -25, -81.8);

// Fit the original rows to the mould's pitch. Use the cap's original lean
// on each row, with a smaller shoulder and shallower dish on the miniature.
function moulded(layout: KeyLayout, shape: CapShape, pitch: number, height: number, at: ReturnType<typeof place>, compact: boolean): Piece[] {
  const scale = pitch / PITCH;
  const gap = 0.55;
  const rows = layout.rows.map((row): CapRow & { shape: CapLayout["shape"] } => {
    const keys = keyPlacements({ ...layout, rows: [row] });
    const first = keys[0];
    const deep = first.h * scale;
    const [side, front, back] = shape.inset;
    return {
      y: first.y * scale, deep: deep + gap, from: (first.x - first.w / 2) / PITCH - gap / (2 * pitch),
      keys: keys.map(({ w }) => (w * scale + gap) / pitch), mat: first.material, marks: row.names,
      shape: {
        high: height + (row.rise ?? 0) * scale, side: side * scale, front: front * scale, back: back * scale,
        round: 0.55, lean: (deep - (front + back) * scale) * Math.tan((row.lean ?? 0) * Math.PI / 180),
        dish: first.w > 3 * PITCH ? -0.15 : 0.2,
      },
    };
  });
  const fixed: CapLayout = { unit: pitch, gap, across: 0, mat: shape.material, shape: rows[0].shape, rows, ...(compact ? {} : { legends: shape.legends }) };
  // Keep the dish and rounded shoulders on the loose console. At the scale
  // of a fitted pair the key outline still gives the taper and the row pitch.
  return caps(fixed, at, { weight: 0.42, tint: true, inner: 0.3 }).map((row, i) => {
    // a row and its writing, when it is the whole console
    if (!compact) return { ...row, group: row.mat };
    const tops = capsOf(fixed, rows[i]).map(({ x, y, w, d }) =>
      sheet(row.mat, roundRect(w - 0.6, d - 0.6, 0, 1), place(), { lift: rows[i].shape.high }).mesh.translate(x, y, 0));
    return { ...row, mesh: row.line ?? row.mesh, line: mergeGeometries(tops), group: row.mat };
  });
}

function breadbin(): Piece[] {
  const seam = 13.4;
  const cover = (steps: number) => sweptSide(filleted([
    [-51, seam], [-47.8, 36.15, 5.4], [-25, 36.15, 13],
    [51, 25.25, 8.8], [51, seam],
  ], steps), 200, 1.35, steps, seam);
  const tray = (steps: number) => sweptSide(filleted([
    [-51, seam - 0.35], [-50.7, 0.7, 2.8], [51, 0.7, 7.5], [51, seam - 0.35],
  ], steps), 199.8, 1.15, steps);
  const feet = [-87.5, 87.5].flatMap((x) => [-41, 40].map((z) =>
    turned("rubber", [[0, 0], [4.7, 0], [5, 0.55], [5, 0.85], [0, 0.85]], place(x, 0, z), fine, 10)));
  const bottom = facing.bottom(0, 0.7, 0);
  return [
    solid(skin, cover(6), place(-0.45, 0, 0), { ...beige, weight: 1.35, crease: 37, line: cover(2) }),
    solid(skin, tray(5), place(-0.45, 0, 0), { ...beige, weight: 0.8, crease: 40, line: tray(2), plain: true }),
    bar(shade, 199.6, 0.45, 101.6, 0, place(-0.45, seam - 0.15, 0), { weight: 0.25, plain: true }),
    ...feet,
    slats("groove-deep", 11, 4, 2.05, 20, 0, facing.bottom(-51, 0.7, -16), fine),
    sheet("plastic-stone", roundRect(50, 50, 0.7, 1), bottom.clone().multiply(place(35, -1, 0)), fine),
  ];
}

function stripes(): Piece[] {
  const band = (x: number, z: number) => facing.top(x, 36.15, z);
  const colours: Material[] = ["rainbow-red", "rainbow-orange", "rainbow-yellow", "rainbow-green", "rainbow-sky"];
  const ribs = Array.from({ length: 6 }, (_, i): Piece => {
    const z = -43.8 + i * 2.1;
    return sheet(shade, roundRect(197, 0.7, 0, 1), band(0, z), { weight: 0.28, lift: 0.04, group: "grooves" });
  });
  return [
    ...ribs,
    ...[-1, 1].map((s) => slats(shade, 6, 2.1, 0.7, 2.7, 0, (s < 0 ? facing.left : facing.right)(s * 100 - 0.45, 33.5, -38.55), fine)),
    ...[6, 21, 36, 51].map((x) => slats("groove-deep", 6, 2.1, 0.65, 10.4, 0, band(x, -38.55).multiply(place(0, 0, 0, 0, 0, 90)), fine)),
    sheet("pill-dusk", roundRect(50, 5.6, 2.8, 5), band(-64, -38.55), { weight: 0.4, lift: 0.12 }),
    ...colours.map((mat, i) => sheet(mat, roundRect(45 - Math.abs(2 - i), 0.48, 0, 1), band(-64, -39.75 + i * 0.6), { weight: 0, tint: true, lift: 0.19 })),
    sheet("pill-dusk", roundRect(13.2, 5.6, 2.8, 5), band(74, -38.55), { weight: 0.4, lift: 0.12 }),
    turned("led-ruby", [[0, 36.3], [1.45, 36.3], [1.35, 37], [0.9, 37.45], [0, 37.65]], place(77.5, 0, -38.55), { weight: 0.28, plain: true, tint: true, colour: "#d3201c", line: sheet("led-ruby", circle(1.95, 10), place()).mesh.rotateX(-Math.PI / 2).translate(0, 37.6, 0) }, 16, 10),
  ];
}

function keys64(compact: boolean): Piece[] {
  const pitch = 9.45;
  const layout = keyboard({ down: 26, left: -184, bar: 2.46, functions: 154 }, "key-flint");
  const well: Point[] = [[-92, -16], [59.5, -16], [59.5, -35], [57.2, -35], [57.2, -54], [15, -54], [15, -63.5], [-70.6, -63.5], [-70.6, -54], [-94.5, -54], [-94.5, -35], [-92, -35]];
  const outline = plate(-97.7, -66.5, 97.7, -11.5, 1.2, 2);
  const holes = [well, plate(68.5, -54, 83.5, -16, 0.4, 1)];
  return [
    solid(skin, layer(outline, -0.3, 0.3, holes), deck, { ...beige, weight: 0.5, line: layer(outline, -0.3, 0.3), plain: true }),
    ...holes.map((hole) => sheet("umber-shade", hole, deck, { weight: 0, lift: 0.13 })),
    ...moulded(layout, cap("key-umber"), pitch, 3.75, deck.clone().multiply(place(0, 0, 0.13)), compact),
  ];
}

function sockets64(): Piece[] {
  const panel = facing.right(99.6, 12.15, -15.7);
  const recess = roundRect(58, 15.8, 2.5, 3);
  const face = roundRect(55, 12.8, 1.8, 3);
  const at = (z: number) => facing.right(99.76, 12.8, z);
  const rear = (x: number, y: number) => facing.back(x - 0.45, y, -51);
  // The power inlet sits just above the seam, with its tongue below the contacts.
  const micro = rear(64.6, 14.6).multiply(place(0, 0, 0, 0, 0, 180));
  return [
    solid(shade, layer(recess, -0.05, 0.35, [face]), panel, { weight: 0.5, plain: true }),
    sheet("plastic-umber", face, panel, { weight: 0.5, lift: 0.1 }),
    ...C64_PORTS.flatMap((z) => usbSocket(at(z).multiply(place(0, 0, 0.09, 0, 0, 180)), "plastic-white")),
    ...button("power", 0.65, "plastic-char", 3.9, 1.4, at(-34.3), { dome: 0.3, edge: 0.5, seg: 14 }).map((piece) => ({ ...piece, plain: true })),
    ...hdmiSocket(rear(44, 12.2).multiply(place(0, 0, 0, 0, 0, 180))),
    sheet("steel", inset(microMouth, -0.22), micro, { weight: 0.4, lift: 0.08 }),
    sheet("hole", microMouth, micro, { weight: 0, lift: 0.15 }),
    bar("plastic-char", 5.5, 0.45, 0.2, 0, micro.clone().multiply(place(0, 0.43, 0.22)), fine),
    ...[-2, -1, 0, 1, 2].map((x) => bar("pad-gold", 0.42, 0.09, 0.12, 0, micro.clone().multiply(place(x, 0.17, 0.24)), fine)),
  ];
}

export function theC64Mini(_lay?: Lay, state?: DeviceState): Gadget {
  return { pieces: [...breadbin(), ...stripes(), ...keys64(Object.values(state?.with ?? {}).some((key) => key !== "none")), ...sockets64()] };
}
// THEA500 Mini. The ComputerBase case measures 210 by 145 mm. The other
// dimensions are estimates from the side and back, with the kit's USB-A
// sockets as a second scale. The 1987 layout supplies the key groupings.
const slope500 = place(0, 28.2, -8.4, -76.2);
const cream = "plastic-stone";

function wedge(compact: boolean): Piece[] {
  const lower = (steps: number) => sweptSide(filleted([
    [-72.5, 13], [-72.5, 8.5, 0.55], [-69, 2.3, 2.3], [69, 2.3, 1], [72, 5.5, 1],
    [2.5, 22.2], [-1.5, 13],
  ], steps), 204, 1.4, steps);
  const upper = (steps: number) => sweptSide(filleted([
    [-72.5, 13.3], [-72.5, 18.4, 0.9], [-9.3, 18.4],
    [-7, 31.9, 1], [2.5, 25.5, 0.65], [72.5, 8.23, 2],
    [72.5, 5.6, 1], [2.5, 22.3], [-1.5, 13.3],
  ], steps), 210, 1.2, steps);
  const hood = (steps: number) => sweptSide(filleted([
    [-70, 18.2], [-70, 24.3], [-58, 29.5, 0.8], [-7.4, 31.9, 0.65], [-7.4, 18.2],
  ], steps), 204.5, 0.8, steps);
  return [
    solid(cream, hood(compact ? 1 : 3), place(), { weight: 0.85, plain: true, tint: true, crease: 32, line: hood(1) }),
    solid(cream, lower(compact ? 2 : 3), place(), { weight: 0.9, plain: true, tint: true, line: lower(2) }),
    solid(cream, upper(compact ? 2 : 4), place(), { weight: 1.3, plain: true, tint: true, crease: 35, line: upper(2) }),
    ...[-92, 92].flatMap((x) => [-62, 62].map((z) =>
      turned("key-chalk", [[0, 0], [4.9, 0], [5.5, 0.8], [5.5, 2.5], [0, 2.5]], place(x, 0, z), fine, 10))),
    ...[-62, -31, 0, 31, 62].flatMap((x) => [-53, -31, -9].map((z) =>
      slats(shade, 8, 2.1, 1, 20.5, 0, facing.bottom(x, 2.3, z).multiply(place(0, 0, 0, 0, 0, 90)), fine))),
    sheet("alu-dark", circle(2.3, 12), facing.bottom(0, 2.3, -64), fine),
    sheet("plastic-stone", roundRect(50, 40, 1, 1), facing.bottom(0, 2.3, 45), fine),
  ];
}

function vents500(compact: boolean): Piece[] {
  const deck = place(0, 30.4, -39, -92.7);
  const comb = place(0, 26.9, -64, -113.4);
  // A stroke per gap keeps the fine comb legible even when the deck
  // is almost edge-on. At the fitted scale, show every fourth gap.
  const gaps = compact ? 22 : 86;
  const lines = Array.from({ length: gaps }, (_, i): Vec3[] => {
    const x = (i - (gaps - 1) / 2) * 197 / gaps;
    return [[x, -6.5, 0.14], [x, 6.5, 0.14]];
  });
  return [
    slats(shade, 86, 2.29, 0.92, 13, 0, comb, { weight: 0, pen: { lines, thick: 0.8 }, colour: "#8fa1b8" }),
    ...(compact ? [] : [slats(shade, 86, 2.29, 0.92, 5.8, 0, facing.back(0, 21.3, -70), fine)]),
    ...Array.from({ length: 10 }, (_, i) => sheet(shade, roundRect(197, 1.1, 0, 1),
      deck.clone().multiply(place(0, 14.3 - i * 2.5, 0)), { lift: 0.09, weight: 0.35, group: "vents",
        pen: { lines: [[[-98.5, 0, 0.09], [98.5, 0, 0.09]]], thick: 0.65 }, colour: "#8fa1b8" })),
    ...Array.from({ length: compact ? 0 : 9 }, (_, i) =>
      slats("groove-deep", 10, 2.5, 0.7, 12.7, 0, deck.clone().multiply(place(-91 + i * 15.6, 3.05, 0.1, 0, 0, 90)), fine)),
  ];
}

// The upper right of the letter block takes one moulded Return cap.
// Its lower leg extends three quarters of a key farther to the left.
function returnCap(at: ReturnType<typeof place>, compact: boolean): Piece {
  const corners: Point[] = [[13, -50.9], [32, -50.9], [32, -34.45], [19.4, -34.45], [19.4, -42.95], [13, -42.95]];
  const outline = compact ? corners : filleted(corners.map(([x, y]) => [x, y, 0.55]), 1);
  const top = inset(outline, 1.25);
  const face = sheet("key-pebble", top, place(), { lift: 4.5 }).mesh;
  const mesh = loft([atDepth(outline, 0), ...(compact ? [] : [atDepth(inset(outline, 0.9), 4)]), atDepth(top, 4.5)]);
  return solid("key-pebble", mesh, at, { group: "key-pebble", plain: true, tint: true, weight: 0.42, line: face });
}

function keys500(compact: boolean): Piece[] {
  const original = AMIGA_500.pieces.find((piece) => piece.is === "keys");
  if (!original) throw new Error("Missing Amiga keyboard");
  const rows = original.layout.rows;
  const left = -222.5;
  const layout: KeyLayout = {
    ...original.layout,
    rows: [
      ...rows.slice(0, 8), rows[10], keys(left, 2, 2.25, Array(11).fill(1), { names: HOME_NAMES.slice(0, 11) }),
      keys(left, 3, 0, [2.75], { ...dark, names: ["shift"] }), keys(left, 3, 2.75, Array(10).fill(1), { names: BOTTOM_NAMES.slice(1) }), ...rows.slice(14),
    ],
  };
  const wells = [
    plate(-99.8, -21.2, -90.4, -11.2), plate(-88, -21.2, -34.2, -11.2),
    plate(-31, -21.2, 23, -11.2), plate(-99.8, -60, 32.5, -25.1),
    plate(-93.3, -68.6, 15.5, -60), plate(36.3, -34.2, 62.4, -25.1),
    plate(44.7, -51, 54, -42.3), plate(36.3, -60, 62.4, -51), plate(64.7, -68.6, 99.4, -25.1),
  ];
  const at = slope500.clone().multiply(place(0, 0, 0.19));
  return [
    ...wells.map((outline) => sheet(shade, outline, at, { weight: 0, lift: 0.05, only: "mesh" })),
    ...moulded(layout, cap("key-chalk", "amiga"), 8.5, 4.35, at, compact).map((row) => ({ ...row, plain: true })),
    returnCap(at, compact),
    ...(["led-ruby", "led-green"] as const).map((mat, i) => sheet(mat, roundRect(7.1, 1.25, 0, 1),
      at.clone().multiply(place(92, -15.6 - i * 3.9, 0)), { weight: 0.35, lift: 0.12, tint: true })),
  ];
}

function connections(compact: boolean): Piece[] {
  const back = (x: number, y: number) => facing.back(x, y, -73.2);
  const side = (z: number, y: number) => facing.right(105, y, z);
  const panel = plate(-62, -7.7, 62, 4.5, [4, 4, 0.6, 0.6], compact ? 1 : 2);
  // The USB-C opening drops from the seam into the lower half of the panel.
  const cutout = plate(-40.35, -4.55, -30.65, 0.12, [0.7, 0, 0, 0.7], 2);
  const thumb = side(-32, 18.4);
  const lip = filleted([[-21.25, -3.5], [21.25, -3.5], [21.25, 0.1], [6.5, 0.1, 0.5],
    [6.5, -2.8, 0.6], [-6.5, -2.8, 0.6], [-6.5, 0.1, 0.5], [-21.25, 0.1]], 1);
  return [
    solid(cream, layer(panel, 0, 0.8, [cutout], [0, compact ? 0 : 0.2]), facing.back(0, 13, -72.5), { weight: 0.55, plain: true, tint: true }),
    ...A500_PORTS.flatMap((x) => usbSocket(back(x, 13), "key-chalk")),
    ...hdmiSocket(back(14, 11.8)), ...socketC(facing.back(35.5, 10.6, -72.53)),
    ...button("power", 0.7, cream, 4.25, 1.25, facing.back(53.5, 13, -73.3), { dome: 0.35, edge: 0.45, seg: compact ? 8 : 14 }).map((piece) => ({ ...piece, plain: true, tint: true })),
    // The moulded disk mouth and eject nub have no moving mechanism.
    sheet("hole", roundRect(42.5, 2.65, 0, 1), facing.right(102.25, 20.9, -32), { lift: 0.15, weight: 0.5 }),
    sheet("putty", roundRect(15.2, 8.5, 0.5, 1), facing.right(102.25, 26.6, -32), { ...fine, lift: 0.09 }),
    sheet("putty", roundRect(13, 2.8, 0.4, 1), side(-32, 17.05), { ...fine, lift: 0.06 }),
    pushed(cream, lip, 0.85, compact ? 0 : 0.2, thumb, { weight: 0.35, tint: true, plain: true }, 1),
    sheet("hole", roundRect(8.5, 3.6, 0.8, 1), side(-50, 14.2), { lift: 0.12, weight: 0.35 }),
    pushed(cream, roundRect(7.3, 2.4, 0.4, 2), 1.7, 0.3, side(-50, 14.2), { weight: 0.55, plain: true, tint: true }, 1),
  ];
}

export function theA500Mini(_lay?: Lay, state?: DeviceState): Gadget {
  const compact = Object.values(state?.with ?? {}).some((key) => key !== "none");
  return { pieces: [...wedge(compact), ...vents500(compact), ...keys500(compact), ...connections(compact)] };
}
