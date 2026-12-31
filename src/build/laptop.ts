// Every laptop with a keyboard: one builder, and a model is one row of numbers (laptop-models.ts). The lid stands open, every key is a cap of its own above the deck
// or a dark tray, and in the live view each key goes down. No marks. The screens are painted by the viewer (screens.ts).
import * as THREE from "three";
import type { DeviceState } from "../moving.ts";
import type { Pack } from "../laptop-moving.ts";
import { placeKeys } from "./key-caps.ts";
import { box, type Box, type Vec3, cyl, disc, holes, lathe, type Material, plane, rbox, roundedSquare, slab } from "./kit.ts";
import { printed } from "./gadgets/printed.ts";
import { place } from "./solid.ts";
import { bayShape, type Hinges, hinges, type Plate, type Port, type RearPort, rearPorts, sidePorts, stick, stickAt } from "./laptop-features.ts";

export type { Port };
import { type KeyboardSize, type LaptopKey, laptopKeys } from "./laptop-keys.ts";
import { type Outline, outlineShape } from "./laptop-outline.ts";
import type { LegendSet } from "./legends.ts";
import { perforation } from "./macs.ts";
import { litScreen } from "./screens.ts";

// a square plate with its corners rounded all the way is a round key or knob
const roundPlate = ({ w, d, h, r = 0 }: Plate) => (w === d && r * 2 >= w ? cyl(w / 2, h, 20) : undefined);

export interface LaptopSpec {
  /** Width, depth and thickness shut, as published. */
  size: readonly [number, number, number];
  /** The corner of the plan. */
  radius: number;
  /** The base and the lid traced from a photograph, in place of the rounded rectangle. */
  outline?: { base: Outline; lid: Outline };
  shell: Material;
  /** A palm rest of another material than the case: fabric, say. */
  deck?: Material;
  /** A wedge: how thick the base is at its front edge, where it thins towards the reader. */
  taper?: number;
  /** The lid is a part of its own in the file, on its hinge, for `foldLid` (src/turning.ts). */
  folds?: boolean;
  /** How thick the lid is, and how far it stands open from shut, in degrees. */
  lid?: number;
  open?: number;
  keys: KeyboardSize & {
    /** From the back edge of the base to the back edge of the keyboard. */
    top: number;
    /** A black tray under the whole keyboard, a shallow recess the colour of the deck, or each key in a hole of its own. */
    well: "tray" | "recess" | "holes";
    cap?: Material;
    /** What shows in the gaps round the caps, where it is not black. */
    shade?: Material;
    /** How high a cap stands and how far it goes down. */
    rise?: number;
    travel?: number;
    /** Keys with a colour or a height of their own, by name. */
    over?: Readonly<Partial<Record<string, { cap?: Material; rise?: number }>>>;
    /** Whose words are written on the caps, where the layout does not say. */
    legends?: LegendSet;
  };
  /** The trackpad, its gap from the front edge, how far its middle is off the laptop's, and a button bar under it on the older ones. Left out: none. */
  pad?: { w: number; d: number; gap?: number; x?: number; button?: boolean; mat?: Material };
  /** Where the lid turns, from the back edge, and how far it reaches from there. Left out: at the back, over the whole depth. */
  hinge?: readonly [number, number];
  /** A trackball on the middle line: from the back edge, its radius and the dark gap round its ring and round itself. */
  ball?: { z: number; r: number; gap?: number };
  /** A dark gap this wide round each button of another shape, so that it stands out of the deck. */
  buttonGap?: number;
  /** A hinge of round barrels side by side: their radius, each one's left and right end, how high above the deck their middles are and how many slots for the speaker the middle one has. */
  barrels?: { r: number; lift?: number; parts: readonly (readonly [number, number])[]; slots?: number; material?: Material };
  /** A hinge of links across the whole width that curl up to the lid, a ridge each: how many, how deep each is and how far the hindmost stands above the deck. */
  fulcrum?: { n: number; pitch: number; lift: number };
  /** A raised panel on the back of the lid from the hinge, deeper in the middle than at its ends. */
  lidPanel?: { w: number; ends: number; middle: number };
  /** Ribs down the back of the lid, from the panel to near the front: the width they are spread over and how many. */
  grooves?: { w: number; n: number };
  /** A lid narrower than the base. */
  lidWidth?: number;
  /** Plates standing on the inside of the lid: across from the middle, up from the hinge, width, height, how far they stand out and their material. */
  lidPlates?: readonly Plate[];
  /** A block of small speaker holes on the inside of the lid: how many across and up, and how high above the hinge the block's middle is, standing out this far. */
  lidHoles?: readonly { x?: number; cols: number; rows: number; z: number; h: number }[];
  /** No camera in the frame above the picture. */
  bare?: boolean;
  /** The lid shuts with a sliding catch at the middle of its top edge, with a rubber strip each side. */
  slide?: boolean;
  /** How far in from the edge the palm rest's own material starts. */
  rim?: number;
  /** The lid shuts with a hook and has no camera: the hook's slot in the top of the frame and a pad at each corner. */
  latch?: boolean;
  /** The back of the lid, where it is not the shell's own material. */
  lidTop?: Material;
  /** A hinge across the middle of the screen's back: how far up the lid it is, as a share of its height. */
  lidSeam?: number;
  /** The bar of the hinge, where it is not black. */
  bar?: Material;
  /** The button at the front that lets the lid go, in place of the dip for a finger: its middle and length. */
  catch?: readonly [number, number];
  /** A slot for discs in the front: its middle and length. */
  slot?: readonly [number, number];
  /** Patches of speaker holes in the deck: the middle across and from the back edge, width and depth, oval or not. */
  grilles?: readonly { x: number; z: number; w: number; d: number; oval?: boolean }[];
  /** A round power button on the deck: across, from the back edge, its radius and material. */
  button?: readonly [number, number, number, Material];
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
  /** Words printed on it in plain letters: on the deck (measured from the back edge), on the outside of the lid or under the picture (measured up from the hinge), across from the middle. Under the picture, 0 is the middle of the margin. */
  words?: readonly (readonly [on: "deck" | "lid" | "chin", word: string, x: number, at: number, high: number, material: Material, turn?: number])[];
  /** A word in the middle of the frame over the picture. */
  top?: string;
  /** The front of the lid around the picture: black glass, or the shell's own frame on the older ones. */
  frame?: Material;
}

/** How high a link of a fulcrum hinge stands above the deck: the hindmost most. */
export const linkHeight = ({ n, lift }: NonNullable<LaptopSpec["fulcrum"]>, i: number) => 0.6 + (lift - 0.6) * (1 - i / n) ** 1.5;

/** Where everything on a laptop is, for its mesh and its drawing. */
export function laptopPlan(s: LaptopSpec) {
  const [w, d, h] = s.size;
  const lid = s.lid ?? 4;
  const base = h - lid;
  const board = laptopKeys(s.keys);
  const back = -d / 2 + s.keys.top;
  const keys: (LaptopKey & { z: number })[] = board.keys.map((key) => ({ ...key, z: back + key.z }));
  const [axis, L] = s.hinge ?? [3, d - 3];
  const [sw, sh] = s.screen;
  const chin = s.chin ?? Math.max(6, L - sh - (w - sw) / 2);
  const open = s.open ?? 112;
  const frame = new THREE.Matrix4()
    .makeTranslation(0, base + 0.4 + (s.fulcrum?.lift ?? 0), -d / 2 + axis)
    .multiply(new THREE.Matrix4().makeRotationX((-open * Math.PI) / 180));
  const lift = s.taper === undefined ? 0 : base - s.taper;
  /** How far the underside stands above the desk at `z`. */
  const low = (z: number) => (lift * (z + d / 2)) / d;
  const pad = s.pad && { ...s.pad, x: s.pad.x ?? 0, z: d / 2 - s.pad.d / 2 - (s.pad.gap ?? 8) };
  return { w, d, h, low, lid, base, keys, board: { w: board.w, d: board.d, z: back + board.d / 2 }, axis, L, sw, sh, sz: chin + sh / 2, frame, rise: s.keys.rise ?? 1.8, travel: s.keys.travel ?? 1.6, pad };
}

/** A laptop's mesh. With a state that is live or has keys pressed, every key is a part of its own. */
export function laptop(m: Box, s: LaptopSpec, state?: DeviceState) {
  const { w, d, low, lid, base, keys, board, axis, L, sw, sh, sz, frame, rise, travel, pad } = laptopPlan(s);
  const edge = Math.min(3.2, base * 0.24);
  // over a bay the deck is a plate of its own
  const tall = s.pack ? base - 3 : base;
  const plan = s.outline ? outlineShape(s.outline.base, w, d) : roundedSquare(w, d, s.radius, 8);
  const body = slab(s.pack ? bayShape(w, d, s.radius, s.pack) : plan, tall, s.pack ? Math.min(edge, 2) : edge, { curve: 8, bevelSeg: s.pack ? 2 : 3 });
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
  const rim = s.rim ?? 2;
  if (s.deck) m.add(s.deck, rbox(w - 2 * rim, 0.12, d - 2 * rim, s.radius - 1.5, 2), [0, top, 0]);
  if (well === "tray") m.add("hole", rbox(board.w + 4, 0.3, board.d + 4, 3, 1), [0, top + 0.02, board.z]);
  if (well === "recess") {
    m.add(s.keys.shade ?? "hole", rbox(board.w + 7, 0.2, board.d + 7, 5, 2), [0, top + 0.02, board.z]);
    m.add(s.deck ?? s.shell, rbox(board.w + 5.8, 0.24, board.d + 5.8, 4.5, 2), [0, top + 0.04, board.z]);
  }
  for (const key of keys) {
    if (key.blank) m.add(s.keys.cap ?? "plastic-charcoal", rbox(key.w, rise * 0.6, key.d, 1, 1), [key.x, top + 0.2 + rise * 0.3, key.z]);
    else if (key.strip) m.add("black-glass", rbox(key.w, 0.4, key.d, 1.5, 1), [key.x, top + 0.2, key.z]);
  }
  const legends = s.keys.legends ?? (s.keys.layout === "pc" ? "pc" : s.keys.layout.startsWith("surface") ? "surface" : s.keys.layout.startsWith("thinkpad") ? "thinkpad" : "mac");
  placeKeys(m, keys, new THREE.Matrix4().makeTranslation(0, top + 0.22, 0), { rise, travel, cap: s.keys.cap ?? "plastic-charcoal", ...(well === "tray" ? {} : { around: s.keys.shade ?? "hole" }), ...(s.keys.over ? { over: s.keys.over } : {}), legends }, state);
  const nub = s.stick && stickAt(keys);
  if (s.stick && nub) stick(m, nub, top, rise, s.stick);
  // the red line along the front of the left and right buttons
  if (s.stick)
    for (const key of keys)
      if (key.below && key.name !== "click-middle") m.add("button-red", rbox(key.w - 2, 0.5, 1.2, 0.3, 1), [key.x, top + 0.4, key.z + key.d / 2 + 0.7]);
  for (const plate of s.plates ?? []) m.add(plate.material, roundPlate(plate) ?? rbox(plate.w, plate.h, plate.d, plate.r ?? 1.5, 2), [plate.x, top + plate.h / 2, -d / 2 + plate.z]);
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
    m.add(pad.mat ?? (s.deck ? "plastic-dove-grey" : s.shell), rbox(pad.w, 0.3, pad.d, 4.5, 2), [pad.x, top + 0.06, pad.z]);
    if (pad.button) m.add("hole", plane(pad.w, 0.8), [pad.x, top + 0.23, pad.z + pad.d / 2 - 13], [-90, 0, 0]);
  }
  const gap = s.buttonGap;
  if (gap)
    for (const key of keys)
      if (key.outline) m.add("hole", slab(new THREE.Shape(key.outline.map(([x, z]) => new THREE.Vector2(x * (1 + (2 * gap) / key.w), -z * (1 + (2 * gap) / key.d)))), 0.5, 0), [key.x, top, key.z]);
  if (s.ball) {
    const { z, r, gap: round = 0.8 } = s.ball;
    const at = -d / 2 + z;
    m.add("hole", cyl(r * 1.38 + round, 0.4, 32), [0, top + 0.1, at]);
    m.add(s.shell, cyl(r * 1.38, 3, 32, r * 1.3), [0, top + 1.5, at]);
    m.add("hole", cyl(r + round, 0.4, 32), [0, top + 3, at]);
    const dome = lathe(Array.from({ length: 7 }, (_, i): [number, number] => [r * Math.cos((i * Math.PI) / 12), r * 0.75 * Math.sin((i * Math.PI) / 12)]), 28);
    m.add("plastic-grey", dome, [0, top + 2.9, at]);
  }
  if (s.barrels) {
    const { r, parts, slots = 0, material = s.shell, lift = 0.6 } = s.barrels;
    for (const [from, to] of parts) m.add(material, cyl(r, to - from - 0.8, 24), [(from + to) / 2, base + lift, -d / 2 + axis], [0, 0, 90]);
    for (let i = 0; i < slots; i++) m.add("hole", box(1.5, 0.6, r * 0.9), [(i - (slots - 1) / 2) * 3, base + lift + r * 0.72, -d / 2 + axis + r * 0.72], [45, 0, 0]);
  }
  if (s.fulcrum) {
    const { n, pitch } = s.fulcrum;
    for (let i = 0; i < n; i++) {
      const high = linkHeight(s.fulcrum, i);
      const z = -d / 2 + pitch * (i + 0.5);
      m.add("hole", box(w - 1, 0.1, pitch), [0, top + 0.05, z]);
      m.add(s.shell, rbox(w, high + 1, pitch - 0.9, Math.min(1.6, (high + 1) / 2), 3), [0, top + (high - 1) / 2, z]);
      // the joints down each end, fanned out about the screen's root
      for (const x of [-w / 2, w / 2]) m.add("hole", box(0.5, base - 2.4, 0.8), [x, base / 2, -d / 2 + pitch * (i + 1) + (n - i) * 0.5], [(n - i) * 4, 0, 0]);
    }
  }
  const lip = base - low(d / 2);
  if (s.catch) {
    const [x, long] = s.catch;
    m.add("hole", rbox(long + 3, 6, 1.6, 2.4, 2), [x, base - lip * 0.45, d / 2 - 0.6]);
    m.add("steel", rbox(long, 3.6, 1.8, 1.6, 2), [x, base - lip * 0.45, d / 2 - 0.45]);
  } else m.add("hole", rbox(48, Math.min(3, lip * 0.3), 2, Math.min(1, lip * 0.14), 2), [0, base - Math.min(1.6, lip * 0.16), d / 2 - 0.5]);
  if (s.slot) m.add("hole", rbox(s.slot[1], 2.6, 1.6, 1, 2), [s.slot[0], base - lip * 0.45, d / 2 - 0.65]);
  for (const g of s.grilles ?? [])
    holes(m, { at: [g.x, top + (s.deck ? 0.09 : 0.04), -d / 2 + g.z], turn: [-90, 0, 0], cols: Math.round(g.w / 2.6), rows: Math.round(g.d / 2.6), pitch: [2.6, 2.6], r: 0.75, seg: 6, ...(g.oval ? { keep: (x: number, y: number) => (x / (g.w / 2)) ** 2 + (y / (g.d / 2)) ** 2 <= 1 } : {}) });
  if (s.button) {
    const [x, z, r, mat] = s.button;
    m.add("hole", cyl(r + 0.7, 0.4, 24), [x, top + 0.1, -d / 2 + z]);
    m.add(mat, cyl(r, 1.4, 24), [x, top + 0.6, -d / 2 + z]);
  }
  sidePorts(m, w, d, base, low, s.left, s.right);
  rearPorts(m, w, d, base, low, s.rear);
  // the lid, drawn closed and turned open about the hinge
  m.lidFrame = frame;
  m.lidLength = L;
  if (s.folds) m.lidNode = m.node("lid", new THREE.Vector3().setFromMatrixPosition(frame).toArray() as Vec3);
  const lw = s.lidWidth ?? w;
  const lidShape = (grow: number, r: number) => (s.outline ? outlineShape(s.outline.lid, lw - grow, L - grow) : roundedSquare(lw - grow, L - grow, r, 8));
  m.add(s.shell, slab(lidShape(0, s.radius), lid, Math.min(1.5, lid / 3), { curve: 8, bevelSeg: 3 }), [0, 0, L / 2], [0, 0, 0], { frame });
  // the front of the lid, its corners rounded with the lid's own and kept off the rounded edge, so that nothing overhangs
  const inset = Math.max(1.2, Math.min(1.5, lid / 3));
  m.add(s.frame ?? "bezel", slab(lidShape(2 * inset, Math.max(1, s.radius - inset)), 0.6, 0.15, { curve: 8, bevelSeg: 1 }), [0, -0.5, L / 2], [0, 0, 0], { frame });
  // the outside of the lid, upright to someone behind it
  m.printFace("lid", [0, lid + 0.04, L / 2], [90, 180, 0], 120, 24, frame);
  if (s.hinges) hinges(m, w, d, base, s.hinges);
  else if (!s.fulcrum) m.add(s.bar ?? "plastic-black", cyl(Math.min(4, base * 0.4), w - 60, 16), [0, 0.2, 2], [0, 0, 90], { frame });
  litScreen(m, [0, -0.8, sz], [90, 0, 0], sw, sh, { frame, radius: s.notch ? 5 : 0 });
  m.lidScreen = { w: sw, h: sh, z: sz };
  const high = sz + sh / 2;
  if (s.notch) m.add("bezel", rbox(s.notch, 0.4, 6.4, 2.6, 2), [0, -1, high - 2.6], [0, 0, 0], { frame });
  if (s.lidTop) m.add(s.lidTop, rbox(lw - 5, 0.06, L - 5, 0.03, 1), [0, lid, L / 2], [0, 0, 0], { frame });
  if (s.lidSeam) m.add("case-black", rbox(lw - 3, 0.1, 1.6, 0.04, 1), [0, lid + 0.02, L * s.lidSeam], [0, 0, 0], { frame });
  if (s.latch) {
    m.add("hole", rbox(14, 0.4, 2.4, 0.2, 1), [0, -0.5, L - 3.4], [0, 0, 0], { frame });
    // inside the corner's curve, however wide it is
    const pad2 = Math.max(7, (s.outline?.lid.front ?? s.radius) * 0.3 + 5);
    for (const x of [-lw / 2 + pad2, lw / 2 - pad2]) m.add("band-grey", cyl(2.2, 0.8, 16), [x, -0.45, L - pad2 - (s.outline?.lid.bow ?? 0)], [0, 0, 0], { frame });
  } else if (!s.slide && !s.bare) m.add("black-glass", disc(1.1, 12), [0, -1.25, s.notch ? high - 2.6 : (high + L) / 2], [90, 0, 0], { frame });
  for (const plate of s.lidPlates ?? []) m.add(plate.material, roundPlate(plate) ?? rbox(plate.w, plate.h, plate.d, plate.r ?? Math.min(0.4, plate.h / 3), 1), [plate.x, -0.5 - plate.h / 2, plate.z], [0, 0, 0], { frame });
  for (const { x = 0, cols, rows, z, h } of s.lidHoles ?? [])
    for (let i = 0; i < cols; i++)
      for (let k = 0; k < rows; k++) m.add("hole", disc(1.1, 8), [x + (i - (cols - 1) / 2) * 4.2, -0.55 - h, z + (k - (rows - 1) / 2) * 4.2], [90, 0, 0], { frame });
  if (s.slide) {
    m.add(s.shell, rbox(24, 7, 8, 1, 2), [0, 2.6, L - 2], [0, 0, 0], { frame });
    for (let i = -2; i <= 2; i++) m.add("hole", box(1, 0.4, 5), [i * 3.4, -0.95, L - 2], [0, 0, 0], { frame });
    for (const x of [-72, 72]) m.add("rubber", rbox(112, 1.2, 4, 0.6, 1), [x, -0.7, L - 5], [0, 0, 0], { frame });
  }
  const edge2 = (x: number) => (s.lidPanel ? s.lidPanel.ends + (s.lidPanel.middle - s.lidPanel.ends) * Math.max(0, 1 - ((2 * x) / s.lidPanel.w) ** 2) : 0);
  if (s.lidPanel) {
    const half = s.lidPanel.w / 2;
    // the shape's y runs towards the back of the base, against the lid's own z
    const outline = [new THREE.Vector2(-half, -2), new THREE.Vector2(half, -2), ...Array.from({ length: 13 }, (_, i) => new THREE.Vector2(half - (i * half) / 6, -edge2(half - (i * half) / 6)))];
    m.add(s.shell, slab(new THREE.Shape(outline), 1.4, 0.5, { bevelSeg: 1 }), [0, lid - 0.4, 0], [0, 0, 0], { frame });
  }
  if (s.grooves) {
    const { w: across, n } = s.grooves;
    for (let i = 0; i < n; i++) {
      const x = -across / 2 + (across * i) / (n - 1);
      const from = edge2(x) + 6;
      m.add("plastic-stone-grey", box(1.4, 0.5, L - 14 - from), [x, lid + 0.15, (from + L - 14) / 2], [0, 0, 0], { frame });
    }
  }
  const over: NonNullable<LaptopSpec["words"]> = s.top ? [["chin", s.top, 0, (sz + sh / 2 + L) / 2, 3, "plastic-white"]] : [];
  for (const [on, word, x, at, high, material, turn = 0] of [...(s.words ?? []), ...over])
    for (const ink of printed(material, word, high, place(), { turn })) {
      const geometry = ink.mesh.clone().applyMatrix4(ink.at);
      if (on === "deck") m.add(material, geometry, [x, top + 0.14, -d / 2 + at], [-90, 0, 0]);
      else {
        // a name on a plate under the picture stands on the plate's own face
        const under = on === "chin" ? s.lidPlates?.find((plate) => Math.abs(x - plate.x) <= plate.w / 2 && Math.abs(at - plate.z) <= plate.d / 2) : undefined;
        m.add(material, geometry, [x, on === "lid" ? lid + 0.05 : under ? -0.55 - under.h : -0.85, at || (sz - sh / 2) / 2], on === "lid" ? [90, 180, 0] : [90, 0, 0], { frame });
      }
    }
  if (s.folds) hinged(m, s.open ?? 112);
  return m;
}

/** Writes beside the lid, its picture and its print how they turn together about the hinge. */
function hinged(m: Box, open: number) {
  const pivot = m.nodes.get("lid")?.at ?? [0, 0, 0];
  const axis = m.turned([1, 0, 0]);
  for (const [name, node] of m.nodes) {
    if (name !== "lid" && name !== "print-lid" && !name.startsWith("screen-")) continue;
    const arm = node.at.map((each, i) => Math.round((each - pivot[i]) * 1000) / 1e6);
    node.extras = { ...node.extras, turn: { name: "lid", axis, arm, shut: Math.round(((open * Math.PI) / 180) * 1e6) / 1e6 } };
  }
}
