// The parts some laptops have beyond the plain ones (laptop.ts): their sockets down each side, a pointing stick between the letters, two blocks for hinges, the red
// lines of the buttons under the space bar and the small plates set into the deck. The same places serve the drawing (draw/laptop.ts).
import * as THREE from "three";
import type { Pack } from "../laptop-moving.ts";
import { box, type Box, cyl, disc, type Material, rbox } from "./kit.ts";
import type { LaptopKey } from "./laptop-keys.ts";

export type PortKind = "magsafe" | "usbc" | "usba" | "jack" | "hdmi" | "sd" | "card" | "dvi" | "vga" | "firewire" | "ethernet" | "minidp" | "displayport" | "floppy" | "optical" | "lock" | "connect" | "power" | "vent" | "switch";

export interface PortDetail {
  /** The height of its middle above the desk; left out: half way up the side. */
  y?: number;
  /** The colour of the tongue seen in a USB socket. */
  tongue?: Material;
  /** How far along the side a vent or a door runs. */
  long?: number;
}

/** A socket on a side: its kind, how far from the back edge its middle is, in millimetres, and what is its own about it. */
export type Port = readonly [PortKind, number, PortDetail?];

/** A socket's mouth: along the side, up, both in millimetres. */
const MOUTHS: Readonly<Record<Exclude<PortKind, "jack" | "power" | "vent" | "switch">, readonly [number, number]>> = {
  magsafe: [13, 3.4],
  usbc: [8.6, 3.1],
  usba: [13, 5.2],
  hdmi: [15, 5.2],
  sd: [24, 2.2],
  card: [36, 3.4],
  dvi: [30, 8],
  vga: [17, 8],
  firewire: [9, 5],
  ethernet: [12.5, 10],
  minidp: [8, 4.8],
  displayport: [17, 5.6],
  floppy: [92, 3.6],
  optical: [128, 3],
  lock: [3.5, 7],
  connect: [24, 4.2],
};

/** Every socket of both sides. `low` is how far the underside stands above the desk at `z`. */
export function sidePorts(m: Box, w: number, d: number, base: number, low: (z: number) => number, left: readonly Port[] = [], right: readonly Port[] = []) {
  for (const [face, ports] of [
    [-w / 2, left],
    [w / 2, right],
  ] as const)
    for (const [kind, from, detail = {}] of ports) {
      const z = -d / 2 + from;
      const middle = detail.y ?? (base + low(z)) / 2;
      const out = Math.sign(face);
      if (kind === "jack" || kind === "power") m.add("hole", disc(kind === "jack" ? 1.8 : 3, 14), [face + out * 0.06, middle, z], [0, out * 90, 0]);
      else if (kind === "vent") {
        const long = detail.long ?? 40;
        const slots = Math.max(3, Math.round(long / 10));
        for (let i = 0; i < slots; i++)
          for (const up of [-2.3, 2.3]) m.add("hole", box(1, 3.4, long / slots - 1.8), [face - out * 0.4, middle + up, z - long / 2 + (long / slots) * (i + 0.5)]);
      } else if (kind === "switch") {
        m.add("hole", rbox(1, 3.6, 8, 0.6, 1), [face - out * 0.4, middle, z]);
        m.add("button-green", rbox(1, 3, 3.4, 0.5, 1), [face - out * 0.2, middle, z - 1.8]);
      } else {
        const [along, up] = MOUTHS[kind];
        const tall = Math.max(1.2, Math.min(up, base - low(z) - 3));
        m.add("hole", rbox(1, tall, along, Math.min(tall, along) / 2 - 0.1, 2), [face - out * 0.4, middle, z]);
        if (kind === "vga") for (const at of [-12.5, 12.5]) m.add("steel", cyl(2.6, 1.4, 14), [face - out * 0.4, middle, z + at], [0, 0, 90]);
        if (detail.tongue) m.add(detail.tongue, rbox(1, tall * 0.34, along - 2.6, 0.3, 1), [face - out * 0.28, middle - tall * 0.16, z]);
      }
    }
}

/** A socket at the back: what it is and how far its middle is from the left corner. A door is a shut cover, from its left end and this long. */
export type RearPort = readonly ["dc" | "slots" | "jack" | "lock" | "ir", number] | readonly ["door", number, number];

/** The sockets of the back face. A ThinkPad's power goes into a yellow ring. */
export function rearPorts(m: Box, w: number, d: number, base: number, low: (z: number) => number, rear: readonly RearPort[] = []) {
  const z = -d / 2;
  const middle = (base + low(z)) / 2;
  for (const [kind, from, long = 0] of rear) {
    const x = -w / 2 + from;
    if (kind === "jack") m.add("hole", disc(4, 16), [x, middle, z - 0.06], [0, 180, 0]);
    else if (kind === "ir") m.add("black-glass", rbox(34, 13, 1, 0.5, 1), [x, middle, z + 0.3]);
    else if (kind === "lock") m.add("hole", rbox(8, 2.6, 1, 0.4, 1), [x, middle - 5, z + 0.4]);
    else if (kind === "door") {
      const tall = base - low(z) - 5;
      for (const up of [-tall / 2, tall / 2]) m.add("hole", box(long, 0.6, 0.6), [x + long / 2, middle + up, z]);
      for (const at of [x, x + long]) m.add("hole", box(0.6, tall, 0.6), [at, middle, z]);
    } else if (kind === "dc") {
      m.add("button-yellow", disc(4.2, 18), [x, middle, z - 0.06], [0, 180, 0]);
      m.add("hole", disc(2.6, 14), [x, middle, z - 0.12], [0, 180, 0]);
    } else for (let i = 0; i < 5; i++) m.add("hole", rbox(5, 7, 1, 0.8, 1), [x + (i - 2) * 8, middle, z + 0.4]);
  }
}

/** A plate set into the deck or standing a little over it: its middle from the middle across and from the back edge, its size and its stand. */
export interface Plate {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  material: Material;
  r?: number;
}

/** Two blocks for hinges: how wide, how far their middles are in from the sides. */
export interface Hinges {
  w: number;
  inset: number;
  material: Material;
}

export function hinges(m: Box, w: number, d: number, base: number, h: Hinges) {
  for (const x of [-w / 2 + h.inset, w / 2 - h.inset]) m.add(h.material, cyl(4.4, h.w, 14), [x, base + 0.6, -d / 2 + 3], [0, 0, 90]);
}

/** Where the pointing stick stands: at the corner the letters g, h and b share. */
export function stickAt(keys: readonly (LaptopKey & { z: number })[]): readonly [number, number] | null {
  const g = keys.find((key) => key.name === "g");
  const h = keys.find((key) => key.name === "h");
  if (!g || !h) return null;
  const gap = h.x - h.w / 2 - (g.x + g.w / 2);
  return [(g.x + g.w / 2 + (h.x - h.w / 2)) / 2, g.z + g.d / 2 + gap / 2];
}

/** The stick's cap: a low dome in its colour in a well of its own. */
export function stick(m: Box, at: readonly [number, number], top: number, rise: number, material: Material) {
  m.add("hole", cyl(4.6, 0.6, 18), [at[0], top + rise * 0.5, at[1]]);
  m.add(material, cyl(3.9, 2.2, 18), [at[0], top + rise + 0.2, at[1]]);
  m.add(material, cyl(3, 0.8, 18), [at[0], top + rise + 1.6, at[1]]);
}

/** The outline of a base with a bay cut into its back for a battery pack. The shape's +y is the back of the laptop. */
export function bayShape(w: number, d: number, r: number, pack: Pack, seg = 6): THREE.Shape {
  const points: [number, number][] = [];
  [
    [1, 1, 0],
    [-1, 1, 90],
    [-1, -1, 180],
    [1, -1, 270],
  ].forEach(([sx, sy, start], i) => {
    for (let k = 0; k <= seg; k++) {
      const a = ((start + (90 * k) / seg) * Math.PI) / 180;
      points.push([sx * (w / 2 - r) + r * Math.cos(a), sy * (d / 2 - r) + r * Math.sin(a)]);
    }
    const [left, right] = [pack.x - pack.w / 2, pack.x + pack.w / 2];
    if (i === 0) points.push([right, d / 2], [right, d / 2 - pack.d], [left, d / 2 - pack.d], [left, d / 2]);
  });
  return new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
}
