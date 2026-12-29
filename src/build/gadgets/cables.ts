import { Shape, ShapeGeometry, Vector2, Vector3 } from "three";
import { CABLE_ROWS, CABLE_WIRES, type CableEnd } from "../../cables-moving.ts";
import type { Making } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, cable, circle, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, trailing } from "../solid.ts";
import { layWire } from "../wire.ts";
import { OLDER_PLUGS, olderNose, type OlderPlug } from "./cable-plugs.ts";
import { layer } from "./flat-shell.ts";
import { small } from "./small-usb-plug.ts";
import { plugA, plugC, tub } from "./usb-parts.ts";

// Openings and stated depths in mm from the standard, not checked.
// The clearances, other depths, mouldings, walls and contact details are estimates.
// Opening width, height, depth, then grip width, height, length and relief length.
const heads = {
  "usb-a": [12.5, 5.1, 11, 15.6, 8, 23, 10],
  "usb-b": [8.45, 7.8, 11, 13, 12, 22, 11],
  "usb-c": [8.34, 2.56, 6.5, 11.6, 6, 17, 9],
  "micro-usb": [6.9, 1.85, 6, 11.6, 6.2, 16, 8],
  "mini-usb": [6.9, 3.1, 8, 11.6, 6.2, 16, 8],
  lightning: [6.8, 1.6, 6.7, 9.3, 5.2, 14, 8],
  "dock-30": [21.5, 2.4, 5, 26, 6.8, 17, 9],
  hdmi: [14, 4.55, 10, 19, 10, 25, 12],
  ethernet: [11.7, 8, 9, 13, 10, 14, 12],
  "firewire-400": [11, 5.5, 10, 16, 9, 22, 11],
} as const;

const fine = { weight: 0, only: "mesh" } as const;
const plain = { weight: 0.7, plain: true } as const;

function contacts(count: number, pitch: number, width: number, y: number, z: number, length: number, thick = 0.12): Piece[] {
  return Array.from({ length: count }, (_, i) =>
    bar("gold", width, thick, length, thick / 3, place((i - (count - 1) / 2) * pitch, y, z), fine, 1));
}

export function shell(outer: Point[], depth: number, wall: number): Piece[] {
  const inner = inset(outer, wall);
  return [
    solid("steel", tub(outer, inner, depth, depth - 0.5, 0, wall / 3), place(), plain),
    sheet("hole", inner, place(0, 0, depth), { only: "drawing", weight: 0 }),
    sheet("hole", inner, place(0, 0, 0.56), fine),
  ];
}

function network(w: number, h: number, depth: number): Piece[] {
  // The latch runs in the 6 by 1.5 mm notch below the contact block.
  const bottom = h / 2 - 1.35;
  const clip = filleted([
    [-depth, -bottom + 0.15, 0.12], [-depth, -bottom - 0.35, 0.12], [-5.7, -bottom - 1.35, 0.15],
    [-3.8, -bottom - 1.35, 0.12], [-3.8, -bottom - 0.88, 0.1], [5, -4.3, 0.15],
    [5, -3.8, 0.15], [-4.2, -bottom - 0.35, 0.1], [-5.8, -bottom - 0.35, 0.12],
  ], 2);
  return [
    bar("clear", w, h - 1.45, depth, 0.28, place(0, 0.625, depth / 2), plain, 2),
    pushed("clear", clip, 5.6, 0.12, place(-2.8, 0, 0, 0, 90), plain, 2),
    ...contacts(8, 1.02, 0.48, h / 2 - 0.06, depth / 2, depth - 0.5),
    ...Array.from({ length: 8 }, (_, i) => bar("gold", 0.48, 2.4, 0.3, 0.09,
      place((i - 3.5) * 1.02, h / 2 - 1.2, depth - 0.2), fine, 1)),
  ];
}

const ROUND_PLUGS: ReadonlySet<CableEnd> = new Set(["adb", "mini-din-8", "ps2", "s-video", "rca", "toslink"]);
const older = (kind: CableEnd): kind is Extract<CableEnd, OlderPlug> => kind in OLDER_PLUGS;
/** A moulding's width, height and length, and the length of the sleeve behind it. */
const grips = (kind: CableEnd) => (older(kind) ? OLDER_PLUGS[kind].slice(1) : heads[kind].slice(3)) as [number, number, number, number];

function nose(kind: CableEnd, light: boolean): Piece[] {
  if (older(kind)) return olderNose(kind);
  const [opening, height, depth] = heads[kind];
  const [w, h] = [opening - 0.2, height - 0.2];
  const [x, y] = [w / 2, h / 2];
  // turned over: its block goes into the half of the socket that the socket's own tongue leaves free
  if (kind === "usb-a") return moveAll(place(0, 0, 0, 0, 0, 180), plugA(place(), { size: [w, h], long: depth, tongue: light ? "plastic-white" : "plastic-black" }));
  if (kind === "usb-c") return [
    ...plugC(place(), depth, [w, h]),
    ...[-1, 1].flatMap(side => [
      bar("plastic-black", 6.5, 0.8, 5.4, 0.14, place(0, side * 0.76, 3.2), fine, 1),
      ...contacts(12, 0.5, 0.26, side * 0.34, 3, 3.8),
    ]),
  ];
  if (kind === "ethernet") return network(w, h, depth);
  if (kind === "lightning") {
    const blade = roundRect(w, h - 0.08, y - 0.05, 6);
    return [
      pushed("steel", blade, depth, 0.12, place(), plain, 2),
      bar("plastic-white", 5.3, h - 0.05, 3.8, 0.3, place(0, 0, 3.7), fine, 1),
      ...[-1, 1].flatMap(side => contacts(8, 0.63, 0.39, side * (y - 0.02), 3.7, 3.2, 0.04)),
    ];
  }
  if (kind === "usb-b") {
    const outer = filleted([[-x, -y, 0.4], [x, -y, 0.4], [x, y - 1.5, 0.4], [x - 1.5, y, 0.4],
      [1.5 - x, y, 0.4], [-x, y - 1.5, 0.4]], 2);
    const gap = roundRect(5.9, 3.5, 0.28, 2);
    return [
      ...shell(outer, depth, 0.3),
      solid("plastic-black", layer(inset(outer, 0.3), 0.6, depth - 0.8, [gap], [0, 0.1]), place(), fine),
      ...[-1, 1].flatMap(side => contacts(2, 2.5, 0.8, side * 1.71, 5.5, 8)),
    ];
  }
  if (kind === "dock-30") {
    return [
      ...shell(roundRect(w, h, 0.45, 2), depth, 0.2),
      bar("plastic-white", 19.6, 0.4, 4.3, 0.1, place(0, -0.69, 2.15), fine, 1),
      ...contacts(30, 0.65, 0.34, -0.46, 2.5, 3.4),
      ...[-1, 1].map(side => bar("steel", 0.36, 0.68, 2.4, 0.12, place(side * (x - 0.2), 0, 3.1), fine, 1)),
    ];
  }
  if (kind === "firewire-400") {
    const outer = filleted([[-x, -y, 0.4], [x - 2, -y, 0.4], [x, -0.6, 0.4],
      [x, 0.6, 0.4], [x - 2, y, 0.4], [-x, y, 0.4]], 2);
    return [
      ...shell(outer, depth, 0.3),
      ...[-1, 1].flatMap(side => [
        bar("plastic-black", 7.6, 1.1, 9, 0.18, place(-0.8, side * 1.85, 4.5), fine, 1),
        ...contacts(3, 2.25, 0.8, side * 1.27, 5, 7),
      ]),
    ];
  }
  const hdmi = kind === "hdmi";
  const cut = hdmi ? 1.6 : kind === "mini-usb" ? 1.1 : 0.52;
  const r = hdmi ? 0.35 : 0.24;
  const outer = filleted([[-x, -y + cut, r], [cut - x, -y, r], [x - cut, -y, r],
    [x, -y + cut, r], [x, y, r], [-x, y, r]], 2);
  if (!hdmi) {
    const micro = kind === "micro-usb";
    return small(place(), micro, {
      outer, wall: 0.18, lip: 0.06,
      tongue: { mat: "plastic-black", height: micro ? 0.42 : 0.68, centre: micro ? -0.38 : -0.88, depth: depth - 0.5 },
      contacts: { mat: "gold", height: micro ? -0.18 : -0.55, length: 3.5, centre: depth - 2.3 },
    });
  }
  return [
    ...shell(outer, depth, 0.25),
    ...[-1, 1].flatMap(side => [
      bar("plastic-black", 10.7, 1.1, 9.2, 0.14, place(0, side * 1.4, 4.6), fine, 1),
      ...contacts(side === 1 ? 10 : 9, 1, 0.45, side * 0.82, 5, 7.4),
    ]),
  ];
}

function head(kind: CableEnd, colour: Material, thick: number): Piece[] {
  const light = colour === "plastic-white";
  const pieces = nose(kind, light);
  if (kind === "mini-usb" || kind === "micro-usb") return pieces;
  const [width, height, grip, relief] = grips(kind);
  const mould = light || kind === "ethernet" ? colour : "plastic-black";
  const r = thick / 2;
  const sleeve = [[r, -relief], [r + 0.25, -relief + 0.15], [r + 0.4, -relief + 0.5],
    [r + 0.8, -1.2], [r + 1, -0.9], [r + 1, 0]];
  // a round plug has a round moulding with a raised arrow on top and a ribbed strain relief
  if (ROUND_PLUGS.has(kind)) {
    const radius = Math.min(width, height) / 2;
    const ribbed: readonly (readonly [number, number])[] = [[r, -relief], ...Array.from({ length: 4 }, (_, i): [number, number][] => {
      const at = -relief + relief * (0.15 + i * 0.21);
      const out = r + 0.7 + i * 0.25;
      return [[r + 0.3 + i * 0.25, at - 1], [out, at - 0.6], [out, at + 0.6], [r + 0.3 + i * 0.25, at + 1]];
    }).flat(), [radius - 1, 0]];
    return [
      ...pieces,
      solid(mould, skin([[radius - 0.8, -grip], [radius, -grip + 0.8], [radius, -0.8], [radius - 0.8, 0]].map(([each, z]) => atDepth(circle(each, 24), z)), 40), place(), plain),
      solid(mould, new ShapeGeometry(new Shape([[-2, -2], [2, -2], [0, 2]].map(([u, v]) => new Vector2(u, v)))).toNonIndexed(), place(0, radius + 0.05, -grip / 2, -90, 0, 0), { weight: 0.5 }),
      solid(colour, skin(ribbed.map(([each, z]) => atDepth(circle(each, 12), z)), 20), place(0, 0, -grip), plain),
    ];
  }
  return [
    ...pieces,
    bar(mould, width, height, grip, Math.min(1.8, height / 3), place(0, 0, -grip / 2), plain, 2),
    solid(colour, skin(sleeve.map(([radius, z]) => atDepth(circle(radius, 12), z)), 40), place(0, 0, -grip), plain),
  ];
}

function lead(row: (typeof CABLE_ROWS)[number], first: CableEnd, second: CableEnd, lay?: Lay) {
  const [key, , , , , , colour] = row;
  const { length, thick } = CABLE_WIRES[key];
  // Estimated spacing on the table, with the coil behind the two grips.
  const a = lay ? lay.plug ?? place() : place(-64, grips(first)[1] / 2, 66);
  const b = place(64, grips(second)[1] / 2, 66);
  const end = (kind: CableEnd) => -grips(kind)[2] - grips(kind)[3];
  const from = new Vector3(0, 0, end(first)).applyMatrix4(a).toArray();
  const to = new Vector3(0, 0, end(second)).applyMatrix4(b).toArray();
  const way = new Vector3().setFromMatrixPosition(a);
  const wire = layWire({
    from, out: [from[0] - way.x, from[2] - way.z], to, into: [0, 1],
    coil: lay?.coil ?? [0, -30], radius: length > 1000 ? 50 : 42, length, thick,
  });
  return { frameWire: !lay, pieces: [
    ...moveAll(a, head(first, colour, thick)),
    { ...cable(colour, wire, thick), sides: 10 },
    ...trailing(moveAll(b, head(second, colour, thick))),
  ] };
}

export const CABLES: Readonly<Record<string, Making>> = Object.fromEntries(
  CABLE_ROWS.map(row => [row[0], (lay?: Lay) => lead(row, row[2], row[3], lay)]),
);
export const CABLE_OBJECTS: Readonly<Record<string, Making>> = Object.fromEntries(
  CABLE_ROWS.filter(row => row[2] !== row[3]).map(row => [`${row[0]}-${row[3]}`, (lay?: Lay) => lead(row, row[3], row[2], lay)]),
);
