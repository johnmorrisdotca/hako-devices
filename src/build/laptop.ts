// Every laptop with a keyboard: one builder, and a model is one row of numbers (laptop-models.ts). The lid stands open, every key is a cap of its own above the deck
// or a dark tray, and in the live view each key goes down. No marks. The screens are painted by the viewer (screens.ts).
import * as THREE from "three";
import type { DeviceState } from "../moving.ts";
import { type Box, cyl, disc, type Material, plane, rbox, roundedSquare, slab } from "./kit.ts";
import { type KeyboardSize, type LaptopKey, laptopKeys } from "./laptop-keys.ts";
import { perforation } from "./macs.ts";
import { litScreen } from "./screens.ts";

/** A socket on a side: its kind and how far from the back edge its middle is, in millimetres. */
export type Port = readonly [PortKind, number];
export type PortKind = "magsafe" | "usbc" | "usba" | "jack" | "hdmi" | "sd" | "card" | "dvi" | "vga" | "firewire" | "ethernet" | "minidp" | "optical" | "lock" | "power";

/** A socket's mouth: along the side, up, both in millimetres. */
const MOUTHS: Readonly<Record<Exclude<PortKind, "jack" | "power">, readonly [number, number]>> = {
  magsafe: [13, 3.4],
  usbc: [8.6, 3.1],
  usba: [13, 5.2],
  hdmi: [15, 5.2],
  sd: [24, 2.2],
  card: [36, 3.4],
  dvi: [30, 8],
  vga: [24, 8],
  firewire: [9, 5],
  ethernet: [12.5, 10],
  minidp: [8, 4.8],
  optical: [128, 3],
  lock: [3.5, 7],
};

export interface LaptopSpec {
  /** Width, depth and thickness shut, as published. */
  size: readonly [number, number, number];
  /** The corner of the plan. */
  radius: number;
  shell: Material;
  /** How thick the lid is, and how far it stands open from shut, in degrees. */
  lid?: number;
  open?: number;
  keys: KeyboardSize & {
    /** From the back edge of the base to the back edge of the keyboard. */
    top: number;
    /** A black tray under the whole keyboard, a shallow recess the colour of the deck, or each key in a hole of its own. */
    well: "tray" | "recess" | "holes";
    cap?: Material;
    /** How high a cap stands and how far it goes down. */
    rise?: number;
    travel?: number;
  };
  /** The trackpad, its gap from the front edge, and a button bar under it on the older ones. */
  pad: { w: number; d: number; gap?: number; button?: boolean };
  /** A speaker grille down each side of the keys. */
  speakers?: boolean;
  left?: readonly Port[];
  right?: readonly Port[];
  /** The picture, and from the hinge to its lower edge. Left out: the margin above it is the margin beside it. */
  screen: readonly [number, number];
  chin?: number;
  /** The width of the notch for the camera. Left out: the camera sits in the frame above the picture. */
  notch?: number;
  /** The front of the lid around the picture: black glass, or the shell's own frame on the older ones. */
  frame?: Material;
}

/** Where everything on a laptop is, for its mesh and its drawing. */
export function laptopPlan(s: LaptopSpec) {
  const [w, d, h] = s.size;
  const lid = s.lid ?? 4;
  const base = h - lid;
  const board = laptopKeys(s.keys);
  const back = -d / 2 + s.keys.top;
  const keys: (LaptopKey & { z: number })[] = board.keys.map((key) => ({ ...key, z: back + key.z }));
  const L = d - 3;
  const [sw, sh] = s.screen;
  const chin = s.chin ?? Math.max(6, L - sh - (w - sw) / 2);
  const open = s.open ?? 112;
  const frame = new THREE.Matrix4()
    .makeTranslation(0, base + 0.4, -d / 2 + 3)
    .multiply(new THREE.Matrix4().makeRotationX((-open * Math.PI) / 180));
  return { w, d, h, lid, base, keys, board: { w: board.w, d: board.d, z: back + board.d / 2 }, L, sw, sh, sz: chin + sh / 2, frame, rise: s.keys.rise ?? 1.8, travel: s.keys.travel ?? 1.6, pad: { ...s.pad, z: d / 2 - s.pad.d / 2 - (s.pad.gap ?? 8) } };
}

/** A cap `w` by `d` and `h` high, standing on y = 0: a rounded plan, its sides leaning in to a flat top. */
function keyCap(w: number, d: number, h: number, r: number): THREE.BufferGeometry {
  const ring = (inset: number, y: number) => {
    const points: number[][] = [];
    const radius = Math.max(0.3, Math.min(r, w / 2, d / 2) - inset);
    const hw = w / 2 - inset - radius;
    const hd = d / 2 - inset - radius;
    for (const [sx, sz, from] of [
      [1, 1, 0],
      [-1, 1, 90],
      [-1, -1, 180],
      [1, -1, 270],
    ])
      for (let k = 0; k <= 2; k++) {
        const a = ((from + 45 * k) * Math.PI) / 180;
        points.push([sx * hw + radius * Math.cos(a), y, sz * hd + radius * Math.sin(a)]);
      }
    return points;
  };
  const low = ring(0, 0);
  const high = ring(Math.min(0.55, h * 0.45), h);
  const at: number[] = [];
  const n = low.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    at.push(...low[i], ...high[j], ...low[j], ...low[i], ...high[i], ...high[j]);
    if (i > 0 && i < n - 1) at.push(...high[0], ...high[i + 1], ...high[i]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  g.computeVertexNormals();
  return g;
}

/** A laptop's mesh. With a state that is live or has keys pressed, every key is a part of its own. */
export function laptop(m: Box, s: LaptopSpec, state?: DeviceState) {
  const { w, d, lid, base, keys, board, L, sw, sh, sz, frame, rise, travel, pad } = laptopPlan(s);
  const edge = Math.min(3.2, base * 0.24);
  m.add(s.shell, slab(roundedSquare(w, d, s.radius, 8), base, edge, { curve: 8, bevelSeg: 3 }), [0, 0, 0]);
  for (const [x, z] of [
    [-w / 2 + 24, -d / 2 + 22],
    [w / 2 - 24, -d / 2 + 22],
    [-w / 2 + 24, d / 2 - 22],
    [w / 2 - 24, d / 2 - 22],
  ])
    m.add("rubber", cyl(5, 1, 14), [x, -0.3, z]);
  const top = base;
  const well = s.keys.well;
  if (well === "tray") m.add("hole", rbox(board.w + 4, 0.3, board.d + 4, 3, 1), [0, top + 0.02, board.z]);
  if (well === "recess") {
    m.add("hole", rbox(board.w + 7, 0.2, board.d + 7, 5, 2), [0, top + 0.02, board.z]);
    m.add(s.shell, rbox(board.w + 5.8, 0.24, board.d + 5.8, 4.5, 2), [0, top + 0.04, board.z]);
  }
  const cap = s.keys.cap ?? "key";
  const moving = state?.live || state?.pressed;
  const written: object[] = [];
  let node: string | undefined;
  for (const key of keys) {
    if (key.strip) {
      m.add("black-glass", rbox(key.w, 0.4, key.d, 1.5, 1), [key.x, top + 0.2, key.z]);
      continue;
    }
    // the dark gap a cap stands in
    if (well !== "tray") m.add("hole", plane(key.w + 1.1, key.d + 1.1), [key.x, top + 0.22, key.z], [-90, 0, 0]);
    const shape = keyCap(key.w, key.d, rise, 1.8);
    const up = new THREE.Matrix4().makeTranslation(key.x, top + 0.22, key.z);
    if (!moving) {
      m.add(cap, shape, [0, 0, 0], [0, 0, 0], { frame: up });
      continue;
    }
    node ??= m.node("press", [0, 0, 0], { extras: { press: written } });
    const down = state.pressed?.includes(key.name);
    written.push({ names: [key.name], travel, mat: cap, tris: shape.getAttribute("position").count / 3, dir: m.turned([0, 1, 0]), ...(down ? { down: [key.name] } : {}) });
    m.add(cap, shape, [0, 0, 0], [0, 0, 0], { node, frame: down ? new THREE.Matrix4().makeTranslation(key.x, top + 0.22 - travel, key.z) : up });
    m.rests(shape, up);
  }
  if (s.speakers) {
    const gap = w / 2 - (board.w + 6) / 2;
    if (gap > 12)
      for (const [name, x] of [
        ["speakl", -w / 2 + gap / 2 + 1],
        ["speakr", w / 2 - gap / 2 - 1],
      ] as const)
        perforation(m, name, [x, top + 0.04, board.z], [-90, 0, 0], gap - 7, board.d - 4, 8, 66, 64, s.shell);
  }
  // the trackpad, a hair lower than the deck, and the notch for a finger at the front
  m.add("hole", rbox(pad.w + 1.2, 0.2, pad.d + 1.2, 5, 2), [0, top + 0.02, pad.z]);
  m.add(s.shell, rbox(pad.w, 0.3, pad.d, 4.5, 2), [0, top + 0.06, pad.z]);
  if (pad.button) m.add("hole", plane(pad.w, 0.8), [0, top + 0.23, pad.z + pad.d / 2 - 13], [-90, 0, 0]);
  m.add("hole", rbox(48, Math.min(3, base * 0.3), 2, 1, 2), [0, base - Math.min(1.6, base * 0.16), d / 2 - 0.5]);
  for (const [face, ports] of [
    [-w / 2, s.left],
    [w / 2, s.right],
  ] as const)
    for (const [kind, from] of ports ?? []) {
      const z = -d / 2 + from;
      if (kind === "jack" || kind === "power") m.add("hole", disc(kind === "jack" ? 1.8 : 3, 14), [face + Math.sign(face) * 0.06, base / 2, z], [0, Math.sign(face) * 90, 0]);
      else {
        const [along, up] = MOUTHS[kind];
        const tall = Math.min(up, base - 3);
        m.add("hole", rbox(1, tall, along, Math.min(tall, along) / 2 - 0.1, 2), [face - Math.sign(face) * 0.4, base / 2, z]);
      }
    }
  // the lid, drawn closed and turned open about the hinge
  m.lidFrame = frame;
  m.lidLength = L;
  m.add(s.shell, slab(roundedSquare(w, L, s.radius, 8), lid, Math.min(1.5, lid / 3), { curve: 8, bevelSeg: 3 }), [0, 0, L / 2], [0, 0, 0], { frame });
  m.add(s.frame ?? "bezel", rbox(w - 2.4, 0.6, L - 2.4, Math.max(1, s.radius - 1.2), 2), [0, -0.2, L / 2], [0, 0, 0], { frame });
  // the outside of the lid, upright to someone behind it
  m.printFace("lid", [0, lid + 0.04, L / 2], [90, 180, 0], 120, 24, frame);
  m.add("plastic-black", cyl(Math.min(4, base * 0.4), w - 60, 16), [0, 0.2, 2], [0, 0, 90], { frame });
  litScreen(m, [0, -0.8, sz], [90, 0, 0], sw, sh, { frame, radius: s.notch ? 5 : 0 });
  m.lidScreen = { w: sw, h: sh, z: sz };
  const high = sz + sh / 2;
  if (s.notch) m.add("bezel", rbox(s.notch, 0.4, 6.4, 2.6, 2), [0, -1, high - 2.6], [0, 0, 0], { frame });
  m.add("hole", disc(1.1, 12), [0, -1.25, s.notch ? high - 2.6 : (high + L) / 2], [90, 0, 0], { frame });
  return m;
}
