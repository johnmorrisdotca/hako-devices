// The plugs of the older cords, each built from its socket's own row, so that the two cannot disagree in size. The clearances, depths and mouldings are estimates.
import * as THREE from "three";
import { ROUND, rows } from "../ports-inside.ts";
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
  adb: [6, 14, 14, 24, 12],
  "mini-din-8": [6, 14, 14, 24, 12],
  ps2: [6, 14, 14, 24, 12],
  "s-video": [6, 14, 14, 24, 12],
  rca: [8, 11, 11, 22, 12],
  scart: [9, 52, 22, 34, 16],
  toslink: [7, 10, 10, 20, 10],
  "mains-c14": [15, 31, 24, 22, 16],
  "mains-c13": [15, 31, 24, 22, 16],
} as const;
export type OlderPlug = keyof typeof OLDER_PLUGS;

const fine = { weight: 0, only: "mesh" } as const;
const plain = { weight: 0.7, plain: true } as const;
/** A square pin, or a blade, along the way the plug goes. */
const pin = (x: number, y: number, from: number, to: number, w: number, h = w): Piece =>
  solid("gold", new THREE.BoxGeometry(w, h, to - from).toNonIndexed(), place(x, y, (from + to) / 2), fine);

export function olderNose(kind: OlderPlug): Piece[] {
  const row: Opening = PORTS[kind];
  const [depth] = OLDER_PLUGS[kind];
  const [x, y] = [row.w / 2 - 0.1, row.h / 2 - 0.1];
  const rim = row.shape === "round" ? circle(x, 24) : inset(outline(row, 24), 0.1);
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
  if (kind === "rca") return [...shell(rim, depth, 0.4), solid("gold", new THREE.CylinderGeometry(1.55, 1.55, depth + 1, 16).rotateX(Math.PI / 2), place(0, 0, (depth + 1) / 2), fine)];
  const places = ROUND[kind];
  if (places) return [
    ...shell(rim, depth, 0.35),
    pushed("plastic-black", circle(x - 0.5, 24), depth - 3, 0.2, place(), fine, 1),
    // seen into the plug, its pins stand mirrored from the socket's holes
    ...places.map(([u, v]) => pin(-u * row.w / 2, v * row.w / 2, depth - 3, depth - 0.8, 0.6)),
  ];
  const along: Point[] = row.pins ? rows(row.pins, row.w, row.h).map(([u, v]): Point => [-u * 0.96, v]) : [];
  const tongue = row.tongue;
  return [
    ...shell(rim, depth, 0.35),
    ...along.map(([u, v]) => pin(u, v, 0.6, depth - 1, 0.55)),
    // the two rows of leaves that close on a ribbon socket's tongue
    ...(tongue ? [-1, 1].flatMap((side) => Array.from({ length: tongue[3] }, (_, i) =>
      pin((i - (tongue[3] - 1) / 2) * (tongue[0] / tongue[3]), tongue[2] + side * (tongue[1] / 2 + 0.3), 0.6, depth - 1, 0.9, 0.25))) : []),
    // a SCART plug: its block of insulator and on it the two rows of its 21 contacts
    ...(row.pins || tongue ? [] : [
      bar("plastic-black", x * 1.6, y * 0.9, 2, 0.2, place(0, 0, 1.6), fine, 1),
      ...[-1.8, 1.8].flatMap((v) => Array.from({ length: v > 0 ? 11 : 10 }, (_, i) => pin((i - (v > 0 ? 5 : 4.5)) * 3.7, v, 2.4, 3, 1.4, 2))),
    ]),
  ];
}
