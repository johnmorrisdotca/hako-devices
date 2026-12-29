// Every laptop with a keyboard: one builder, and a model is one row of numbers (laptop-models.ts). The lid stands open, every key is a cap of its own above the deck
// or a dark tray, and in the live view each key goes down. No marks. The screens are painted by the viewer (screens.ts).
import * as THREE from "three";
import type { DeviceState } from "../moving.ts";
import type { Pack } from "../laptop-moving.ts";
import { placeKeys } from "./key-caps.ts";
import { type Box, cyl, disc, type Material, plane, rbox, roundedSquare, slab } from "./kit.ts";
import { bayShape, type Hinges, hinges, type Plate, type Port, type RearPort, rearPorts, sidePorts, stick, stickAt } from "./laptop-features.ts";

export type { Port };
import { type KeyboardSize, type LaptopKey, laptopKeys } from "./laptop-keys.ts";
import { perforation } from "./macs.ts";
import { litScreen } from "./screens.ts";

export interface LaptopSpec {
  /** Width, depth and thickness shut, as published. */
  size: readonly [number, number, number];
  /** The corner of the plan. */
  radius: number;
  shell: Material;
  /** A palm rest of another material than the case: fabric, say. */
  deck?: Material;
  /** A wedge: how thick the base is at its front edge, where it thins towards the reader. */
  taper?: number;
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
    /** Keys with a colour or a height of their own, by name. */
    over?: Readonly<Partial<Record<string, { cap?: Material; rise?: number }>>>;
  };
  /** The trackpad, its gap from the front edge, how far its middle is off the laptop's, and a button bar under it on the older ones. Left out: none. */
  pad?: { w: number; d: number; gap?: number; x?: number; button?: boolean };
  /** A pointing stick among the letters, in this colour. */
  stick?: Material;
  /** Two blocks for hinges in place of the bar. */
  hinges?: Hinges;
  plates?: readonly Plate[];
  /** A speaker grille down each side of the keys. */
  speakers?: boolean;
  left?: readonly Port[];
  right?: readonly Port[];
  rear?: readonly RearPort[];
  /** A battery pack that slides out of a bay in the back. */
  pack?: Pack;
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
  const lift = s.taper === undefined ? 0 : base - s.taper;
  /** How far the underside stands above the desk at `z`. */
  const low = (z: number) => (lift * (z + d / 2)) / d;
  const pad = s.pad && { ...s.pad, x: s.pad.x ?? 0, z: d / 2 - s.pad.d / 2 - (s.pad.gap ?? 8) };
  return { w, d, h, low, lid, base, keys, board: { w: board.w, d: board.d, z: back + board.d / 2 }, L, sw, sh, sz: chin + sh / 2, frame, rise: s.keys.rise ?? 1.8, travel: s.keys.travel ?? 1.6, pad };
}

/** A laptop's mesh. With a state that is live or has keys pressed, every key is a part of its own. */
export function laptop(m: Box, s: LaptopSpec, state?: DeviceState) {
  const { w, d, low, lid, base, keys, board, L, sw, sh, sz, frame, rise, travel, pad } = laptopPlan(s);
  const edge = Math.min(3.2, base * 0.24);
  // over a bay the deck is a plate of its own
  const tall = s.pack ? base - 3 : base;
  const body = slab(s.pack ? bayShape(w, d, s.radius, s.pack) : roundedSquare(w, d, s.radius, 8), tall, s.pack ? Math.min(edge, 2) : edge, { curve: 8, bevelSeg: s.pack ? 2 : 3 });
  if (s.taper !== undefined) {
    const at = body.getAttribute("position");
    for (let i = 0; i < at.count; i++) at.setY(i, tall - (tall - at.getY(i)) * (1 - low(at.getZ(i)) / tall));
  }
  m.add(s.shell, body, [0, 0, 0]);
  if (s.pack) m.add(s.shell, slab(roundedSquare(w, d, s.radius, 5), 3.2, 1.2, { curve: 5, bevelSeg: 1 }), [0, base - 3.2, 0]);
  for (const [x, z] of [
    [-w / 2 + 24, -d / 2 + 22],
    [w / 2 - 24, -d / 2 + 22],
    [-w / 2 + 24, d / 2 - 22],
    [w / 2 - 24, d / 2 - 22],
  ])
    if (!s.pack || z > 0 || Math.abs(x - s.pack.x) > s.pack.w / 2 + 5) m.add("rubber", cyl(5, 1, 14), [x, low(z) - 0.3, z]);
  const top = base;
  const well = s.keys.well;
  if (s.deck) m.add(s.deck, rbox(w - 4, 0.12, d - 4, s.radius - 1.5, 2), [0, top, 0]);
  if (well === "tray") m.add("hole", rbox(board.w + 4, 0.3, board.d + 4, 3, 1), [0, top + 0.02, board.z]);
  if (well === "recess") {
    m.add("hole", rbox(board.w + 7, 0.2, board.d + 7, 5, 2), [0, top + 0.02, board.z]);
    m.add(s.deck ?? s.shell, rbox(board.w + 5.8, 0.24, board.d + 5.8, 4.5, 2), [0, top + 0.04, board.z]);
  }
  for (const key of keys) if (key.strip) m.add("black-glass", rbox(key.w, 0.4, key.d, 1.5, 1), [key.x, top + 0.2, key.z]);
  const legends = s.keys.layout === "pc" ? "pc" : s.keys.layout.startsWith("surface") ? "surface" : s.keys.layout.startsWith("thinkpad") ? "thinkpad" : "mac";
  placeKeys(m, keys, new THREE.Matrix4().makeTranslation(0, top + 0.22, 0), { rise, travel, cap: s.keys.cap ?? "plastic-charcoal", ...(well === "tray" ? {} : { around: "hole" }), ...(s.keys.over ? { over: s.keys.over } : {}), legends }, state);
  const nub = s.stick && stickAt(keys);
  if (s.stick && nub) stick(m, nub, top, rise, s.stick);
  // the red line along the front of the left and right buttons
  if (s.stick)
    for (const key of keys)
      if (key.below && key.name !== "click-middle") m.add("button-red", rbox(key.w - 2, 0.5, 1.2, 0.3, 1), [key.x, top + 0.4, key.z + key.d / 2 + 0.7]);
  for (const plate of s.plates ?? []) m.add(plate.material, rbox(plate.w, plate.h, plate.d, plate.r ?? 1.5, 2), [plate.x, top + plate.h / 2, -d / 2 + plate.z]);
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
  if (pad) {
    m.add("hole", rbox(pad.w + 1.2, 0.2, pad.d + 1.2, 5, 2), [pad.x, top + 0.02, pad.z]);
    m.add(s.deck ? "plastic-dove-grey" : s.shell, rbox(pad.w, 0.3, pad.d, 4.5, 2), [pad.x, top + 0.06, pad.z]);
    if (pad.button) m.add("hole", plane(pad.w, 0.8), [pad.x, top + 0.23, pad.z + pad.d / 2 - 13], [-90, 0, 0]);
  }
  const lip = base - low(d / 2);
  m.add("hole", rbox(48, Math.min(3, lip * 0.3), 2, Math.min(1, lip * 0.14), 2), [0, base - Math.min(1.6, lip * 0.16), d / 2 - 0.5]);
  sidePorts(m, w, d, base, low, s.left, s.right);
  rearPorts(m, w, d, base, low, s.rear);
  // the lid, drawn closed and turned open about the hinge
  m.lidFrame = frame;
  m.lidLength = L;
  m.add(s.shell, slab(roundedSquare(w, L, s.radius, 8), lid, Math.min(1.5, lid / 3), { curve: 8, bevelSeg: 3 }), [0, 0, L / 2], [0, 0, 0], { frame });
  // the front of the lid, its corners rounded with the lid's own and kept off the rounded edge, so that nothing overhangs
  const rim = Math.max(1.2, Math.min(1.5, lid / 3));
  m.add(s.frame ?? "bezel", slab(roundedSquare(w - 2 * rim, L - 2 * rim, Math.max(1, s.radius - rim), 8), 0.6, 0.15, { curve: 8, bevelSeg: 1 }), [0, -0.5, L / 2], [0, 0, 0], { frame });
  // the outside of the lid, upright to someone behind it
  m.printFace("lid", [0, lid + 0.04, L / 2], [90, 180, 0], 120, 24, frame);
  if (s.hinges) hinges(m, w, d, base, s.hinges);
  else m.add("plastic-black", cyl(Math.min(4, base * 0.4), w - 60, 16), [0, 0.2, 2], [0, 0, 90], { frame });
  litScreen(m, [0, -0.8, sz], [90, 0, 0], sw, sh, { frame, radius: s.notch ? 5 : 0 });
  m.lidScreen = { w: sw, h: sh, z: sz };
  const high = sz + sh / 2;
  if (s.notch) m.add("bezel", rbox(s.notch, 0.4, 6.4, 2.6, 2), [0, -1, high - 2.6], [0, 0, 0], { frame });
  m.add("black-glass", disc(1.1, 12), [0, -1.25, s.notch ? high - 2.6 : (high + L) / 2], [90, 0, 0], { frame });
  return m;
}
