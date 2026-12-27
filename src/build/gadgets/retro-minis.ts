// 2018 THEC64 Mini. Dimensions from the measured case at Minibots.
// Side and rear proportions from Strubbl's photographs. The 1982 keyboard
// supplies the row offsets and profiles. The moulded caps never split for presses.
import type { DeviceState } from "../../moving.ts";
import type { Lay } from "../placing.ts";
import { C64_PORTS } from "../../retro-minis-moving.ts";
import { caps, type CapLayout, type CapRow } from "../caps.ts";
import { filleted } from "../forms.ts";
import { keyPlacements, type CapShape, type KeyLayout } from "../keys.ts";
import type { Material } from "../kit.ts";
import { cap, keyboard, PITCH } from "../shaped/commodore-parts.ts";
import { sweptSide } from "../shell.ts";
import { bar, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, solid, turned } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { button } from "./controllers.ts";
import { hdmiSocket, slats, usbSocket } from "./parts.ts";

const fine = { weight: 0, only: "mesh" } as const;
const skin = "putty";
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
      keys: keys.map(({ w }) => (w * scale + gap) / pitch), mat: first.material,
      shape: {
        high: height + (row.rise ?? 0) * scale, side: side * scale, front: front * scale, back: back * scale,
        round: 0.55, lean: (deep - (front + back) * scale) * Math.tan((row.lean ?? 0) * Math.PI / 180),
        dish: first.w > 3 * PITCH ? -0.15 : 0.2,
      },
    };
  });
  const fixed: CapLayout = { unit: pitch, gap, across: 0, mat: shape.material, shape: rows[0].shape, rows };
  // Keep the dish and rounded shoulders on the loose console. At the scale
  // of a fitted pair the key outline still gives the taper and the row pitch.
  return caps(fixed, at, { weight: 0.42, tint: true, inner: 0.3 }).map((row) => ({
    ...row, mesh: compact ? row.line ?? row.mesh : row.mesh, group: row.mat,
  }));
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
    solid(skin, cover(6), place(-0.45, 0, 0), { weight: 1.35, crease: 37, line: cover(2) }),
    solid(skin, tray(5), place(-0.45, 0, 0), { weight: 0.8, crease: 40, line: tray(2), plain: true }),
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
    ...colours.map((mat, i) => sheet(mat, roundRect(45 - Math.abs(2 - i), 0.74, 0, 1), band(-64, -40.35 + i * 0.9), { weight: 0, tint: true, lift: 0.19 })),
    sheet("pill-dusk", roundRect(13.2, 5.6, 2.8, 5), band(74, -38.55), { weight: 0.4, lift: 0.12 }),
    turned("led-ruby", [[0, 36.3], [1.45, 36.3], [1.35, 37], [0.9, 37.45], [0, 37.65]], place(77.5, 0, -38.55), { weight: 0.28, plain: true }, 16, 10),
  ];
}

function keys64(compact: boolean): Piece[] {
  const pitch = 9.45;
  const layout = keyboard({ down: 26, left: -184, bar: 2.46, functions: 154 }, "key-flint");
  const well: Point[] = [[-92, -16], [59.5, -16], [59.5, -35], [57.2, -35], [57.2, -54], [15, -54], [15, -63.5], [-70.6, -63.5], [-70.6, -54], [-94.5, -54], [-94.5, -35], [-92, -35]];
  const outline = plate(-97.7, -66.5, 97.7, -11.5, 1.2, 2);
  const holes = [well, plate(68.5, -54, 83.5, -16, 0.4, 1)];
  return [
    solid(skin, layer(outline, -0.3, 0.3, holes), deck, { weight: 0.5, line: layer(outline, -0.3, 0.3), plain: true }),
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
  const micro: Point[] = [[-3.6, 1], [-3.6, -0.4], [-3, -1], [3, -1], [3.6, -0.4], [3.6, 1]];
  return [
    solid(shade, layer(recess, -0.05, 0.35, [face]), panel, { weight: 0.5, plain: true }),
    sheet("plastic-umber", face, panel, { weight: 0.5, lift: 0.1 }),
    ...C64_PORTS.flatMap((z) => usbSocket(at(z).multiply(place(0, 0, 0.09, 0, 0, 180)), "plastic-white")),
    ...button("power", 0.65, "plastic-char", 3.9, 1.4, at(-34.3), { dome: 0.3, edge: 0.5, seg: 14 }).map((piece) => ({ ...piece, plain: true })),
    ...hdmiSocket(rear(44, 12.2).multiply(place(0, 0, 0, 0, 0, 180))),
    sheet("steel", micro, rear(64.6, 14.6), { weight: 0.4, lift: 0.08 }),
    sheet("hole", roundRect(6.4, 1.6, 0.35, 2), rear(64.6, 14.6), { weight: 0, lift: 0.12 }),
    bar("plastic-char", 5, 0.6, 0.2, 0, rear(64.6, 14.6).multiply(place(0, 0.2, 0.18)), fine),
  ];
}

export function theC64Mini(_lay?: Lay, state?: DeviceState): Gadget {
  return { pieces: [...breadbin(), ...stripes(), ...keys64(Object.values(state?.with ?? {}).some((key) => key !== "none")), ...sockets64()] };
}
