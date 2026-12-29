// The plugs of the older cords, each built from its socket's own row and pinout, so that the two cannot disagree: seen into the plug, its pins stand mirrored from
// the socket's holes. The clearances, depths and mouldings are estimates.
import * as THREE from "three";
import { analogue, bladeAt, box, contacts, roundKind, slots } from "../ports-pins.ts";
import { outline, PORTS, type Opening } from "../ports.ts";
import { bar, circle, inset, type Piece, place, type Point, pushed, solid } from "../solid.ts";
import { shell } from "./cables.ts";

/** How deep each nose goes, then its moulding's width, height and length and the length of the sleeve behind it. */
export const OLDER_PLUGS = {
  "db-25": [5.6, 54, 15, 38, 14],
  "scsi-50": [7, 68, 17, 30, 16],
  "centronics-36": [7, 55, 17, 30, 16],
  vga: [5.6, 31, 15, 36, 14],
  "dvi-d": [5.6, 40, 18, 36, 14],
  "dvi-i": [5.6, 40, 18, 36, 14],
  adb: [6, 14, 14, 24, 12],
  "mini-din-8": [6, 14, 14, 24, 12],
  ps2: [6, 14, 14, 24, 12],
  "s-video": [6, 14, 14, 24, 12],
  rca: [8, 11, 11, 22, 12],
  scart: [9, 52, 22, 34, 16],
  toslink: [7, 10, 10, 20, 10],
  // the plugs of the other sockets with holes, which no cord here has yet
  "de-9-female": [5.6, 31, 15, 36, 14],
  "da-15": [5.6, 41, 15, 36, 14],
  "db-19": [5.6, 47, 15, 36, 14],
  "scsi-hd50": [5.6, 46, 14, 30, 14],
  "hdi-30": [5.6, 23, 15, 28, 12],
  "hdi-45": [5.6, 49, 14, 30, 14],
  adc: [5.6, 42, 16, 34, 16],
  "mac-mini-dc": [7, 18, 12, 24, 12],
  "mini-din-9": [6, 14, 14, 24, 12],
  geoport: [6, 14, 14, 24, 12],
  "din-5": [8, 17, 17, 26, 14],
  "din-6": [8, 17, 17, 26, 14],
  "din-7": [8, 17, 17, 26, 14],
  "din-8": [8, 17, 17, 26, 14],
  "din-13": [8, 17, 17, 26, 14],
  "din-14": [8, 17, 17, 26, 14],
  "mains-c14": [15, 31, 24, 22, 16],
  "mains-c13": [15, 31, 24, 22, 16],
} as const;
export type OlderPlug = keyof typeof OLDER_PLUGS;

const fine = { weight: 0, only: "mesh" } as const;
const plain = { weight: 0.7, plain: true } as const;
/** A square pin, or a blade, along the way the plug goes. */
const pin = (x: number, y: number, from: number, to: number, w: number, h = w): Piece => {
  const made = solid("gold", new THREE.BoxGeometry(w, h, to - from).toNonIndexed(), place(x, y, (from + to) / 2), fine);
  made.mesh.userData.pin = true;
  return made;
};
/** A thin round pin with its end closed. */
const round = (x: number, y: number, from: number, to: number, radius: number): Piece => {
  const made = solid("gold", new THREE.CylinderGeometry(radius, radius, to - from, 8).rotateX(Math.PI / 2).toNonIndexed(), place(x, y, (from + to) / 2), fine);
  made.mesh.userData.pin = true;
  return made;
};
/** A plastic key or blade that goes into its slot, a little smaller than the slot. */
function tongueOf(slot: readonly Point[], material: "plastic-black" | "gold", from: number, to: number): Piece {
  const [xs, ys] = [slot.map(([u]) => u), slot.map(([, v]) => v)];
  const [w, h] = [Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
  const made = solid(material, new THREE.BoxGeometry(w - 0.2, h - 0.2, to - from).toNonIndexed(), place(-(Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2, (from + to) / 2), fine);
  made.mesh.userData.key = true;
  return made;
}
/** The two thumbscrews of a D-shaped plug: each thread beside the shell and its knurled head behind the moulding. */
function screws(apart: number, grip: number): Piece[] {
  return [-1, 1].flatMap((side) => {
    const parts = [
      solid("steel", new THREE.CylinderGeometry(1.3, 1.3, 3.5, 6).rotateX(Math.PI / 2).toNonIndexed(), place((side * apart) / 2, 0, 1.75), fine),
      solid("steel", new THREE.CylinderGeometry(2.4, 2.4, 6, 12).rotateX(Math.PI / 2).toNonIndexed(), place((side * apart) / 2, 0, -grip - 3), plain),
    ];
    // beside the socket's shell, not in it
    for (const part of parts) part.mesh.userData.screw = true;
    return parts;
  });
}

export function olderNose(kind: OlderPlug): Piece[] {
  const row: Opening = PORTS[kind];
  const [depth, , , grip] = OLDER_PLUGS[kind];
  const [x, y] = [row.w / 2 - 0.1, row.h / 2 - 0.1];
  // seen into the plug, the socket's rim is turned about too, which shows on the one with a single slanted end
  const rim = row.shape === "round" ? circle(x, 24) : inset(outline(row, 24), 0.1).map(([u, v]): Point => [-u, v]).reverse();
  if (kind === "mains-c14") return [
    // the lead's own connector: a black block with a slot for each blade of the inlet
    pushed("matte-black", rim, depth, 0.4, place(), plain, 2),
    ...([[-7, -2], [0, 2], [7, -2]] as const).map(([u, v]) => solid("hole", new THREE.PlaneGeometry(2.2, 5.6), place(u, v, depth + 0.02), fine)),
  ];
  if (kind === "mains-c13") return [
    ...shell(rim, depth, 1),
    ...([[-7, -2], [0, 2], [7, -2]] as const).map(([u, v]) => pin(u, v, 0.6, depth - 1.5, 0.8, 4.5)),
  ];
  if (kind === "toslink") return [
    pushed("plastic-black", rim, depth, 0.3, place(), plain, 2),
    solid("clear", new THREE.CylinderGeometry(1.1, 1.1, 0.6, 16).rotateX(Math.PI / 2), place(0, 0, depth + 0.3), fine),
  ];
  if (kind === "rca") return [...shell(rim, depth, 0.4), solid("gold", new THREE.CylinderGeometry(1.55, 1.55, depth + 1, 12).rotateX(Math.PI / 2), place(0, 0, (depth + 1) / 2), fine)];
  const found = contacts(kind, row);
  const mirrored = (found?.places ?? []).map(([u, v]): Point => [-u, v]);
  const turned = roundKind(kind);
  if (turned) {
    // a thin shell open at the front, and set back inside it the plastic body with its pins; on a mini-DIN the plastic key too.
    // The shell goes into the gap between the socket's shell and its core
    const mini = turned === "mini";
    const inner = mini ? 0.91 * (row.w / 2) - 0.13 : row.w / 2 - 0.6;
    const notch = (turn: number, w: number, h: number) =>
      bar("hole", w, h, 1.6, 0, place((inner - h / 2) * Math.cos(turn * Math.PI / 180), (inner - h / 2) * Math.sin(turn * Math.PI / 180), depth - 0.75, 0, 0, turn - 90), fine, 1);
    return [
      ...shell(circle(inner, 24), depth, mini ? 0.35 : 0.25),
      // duller than the key, which would not show against it
      pushed("rubber", circle(inner - (mini ? 0.4 : 0.3), 24), depth - 3.2, 0.2, place(), fine, 1),
      ...mirrored.map(([u, v]) => round(u, v, depth - 3.2, depth - 0.6, mini ? 0.38 : 0.65)),
      ...slots(kind, row).map((slot) => tongueOf(slot, "plastic-black", depth - 3.2, depth - 0.6)),
      // the notches in the shell's rim: three on a mini-DIN, the one the key goes into at the foot of a DIN
      ...(mini ? [60, 180, 300].map((turn) => notch(turn, 0.6, 0.35)) : [notch(270, 0.22 * row.w / 2, 0.5)]),
    ];
  }
  const tongue = row.tongue;
  const dvi = kind === "dvi-i" || kind === "dvi-d" || kind === "adc";
  return [
    ...shell(rim, depth, 0.35),
    // the block of insulator the pins stand in
    ...(row.pins || dvi ? [pushed("plastic-black", inset(rim, 0.6), depth - 3.4, 0.2, place(), fine, 1)] : []),
    ...mirrored.map(([u, v]) => (dvi ? pin(u, v, depth - 3.4, depth - 0.4, 0.5, 0.8) : round(u, v, depth - 3.4, depth - 0.4, kind === "vga" ? 0.36 : Math.min(0.46, (found?.hole ?? 0.6) * 0.75)))),
    // the flat blade of a DVI, and on the DVI-I the four pins round it
    ...(dvi ? [[4.4, 0.8], ...(kind === "dvi-d" ? [] : [[0.8, 4.4]])].map(([w, h]) => tongueOf(box(bladeAt(kind, row.w), 0, w, h), "gold", depth - 3.4, depth - 0.4)) : []),
    ...analogue(kind).map(([u, v]) => pin(-u, v, depth - 3.4, depth - 0.4, 0.7)),
    ...(row.screws ? screws(row.screws, grip) : []),
    // the two rows of leaves that close on a ribbon socket's tongue
    ...(tongue ? [-1, 1].flatMap((side) => Array.from({ length: tongue[3] }, (_, i) =>
      pin((i - (tongue[3] - 1) / 2) * (tongue[0] / tongue[3]), tongue[2] + side * (tongue[1] / 2 + 0.3), 0.6, depth - 1, 0.9, 0.25))) : []),
    // a SCART plug: its block of insulator, slanted at one end like the socket, and on it a contact for each of the socket's slots
    ...(kind === "scart" ? [
      bar("plastic-black", x * 1.5, y * 0.9, 2, 0.2, place(0, 0, 1.6), fine, 1),
      ...slots(kind, row).map((slot) => tongueOf(slot, "gold", 2.4, depth - 2)),
    ] : []),
  ];
}
