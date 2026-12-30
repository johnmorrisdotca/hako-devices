// A phone or a tablet described as a row of numbers: what is on its front, its back and its edges, in millimetres, as it is held upright. One function reads every row, so a body is data and not new code.
// The rows are in iphone-bodies.ts and its neighbours; each says where its numbers came from. No marks.
import * as THREE from "three";
import type { DeviceState } from "../moving.ts";
import { cyl, disc, type Material, rbox, roundedSquare, type Vec3 } from "./kit.ts";
import { surfaceHousing } from "./surface-shell.ts";
import type { SlabAdd, SlabOptions } from "./tablets.ts";
import { drawFootKey, drawPad, drawRoundKey, drawWheel, type FootKey, type Moving, type Pad, type RoundKey, type Wheel } from "./wheel.ts";
import { inside, mouth, phones } from "./bore.ts";
import { drawCamera } from "./camera.ts";
import { drawPort, PORTS, type PortKind } from "./ports.ts";
import { printed } from "./gadgets/printed.ts";
import { SLAB_WORDS } from "./slab-words.ts";
import { place } from "./solid.ts";

/** A round thing: across, down and its radius. On the back, across runs from the left as seen from behind, with the slab upright. */
export type Spot = readonly [x: number, y: number, r: number];

/** A plateau on the back: from the left as seen from behind, from the top, its width and height, its corner radius, how far it rises, its material when it is not the shell's, and the black glass on its top when it has one: from the left as seen from behind, from the top, its width and its height, with round ends. */
export type Plateau = readonly [x: number, y: number, w: number, h: number, r: number, rise: number, material?: Material, glass?: readonly [x: number, y: number, w: number, h: number]];

/** A band of another material across the back: from the top, its height, its material, how far in from the sides it stops and its corner radius. */
export type BackPanel = readonly [y: number, h: number, material: Material, inset?: number, r?: number];

export type EdgeKind = "button" | "round" | "switch" | "tray" | "lightning" | "usb-c" | "dock-30" | "jack" | "micro-usb" | "grille" | "control" | "usb-a" | "mini-dp" | "micro-hdmi" | "surface-connect" | "firewire" | "cover";

/**
 * One thing on an edge: its kind, its middle measured along the edge, and its length (a round button's or a jack's, its width across). Down the left and right edges from the top; across the top and bottom
 * edges from the left as seen from the front. A socket's length is left out and comes from its kind.
 */
export type EdgePart = readonly [kind: EdgeKind, at: number, length?: number, name?: string];

/** A row of small round holes on an edge: where each one's middle is, and their radius. */
export type EdgeHoles = readonly [at: readonly number[], r: number];

export interface SlabBody {
  key: string;
  shell: Material;
  /** The body's corner radius. */
  r: number;
  /** How far the back edge is rounded. */
  edge?: number;
  /** How far the front edge is rounded, where the front is domed more than a phone's glass. */
  roll?: number;
  /** Stands long side down: the top of the slab as it is held is on the left, seen from the front. */
  landscape?: boolean;
  /** The row's numbers are written as it stands, long side across: a tablet held wide. */
  wide?: boolean;
  kickstand?: {
    /** How far the metal sides slope in from the glass to the back. */
    taper: number;
    vents?: "channel" | "slots";
    cameraBar?: boolean;
    sensors?: readonly Spot[];
  };
  /** The plate in front of the picture, when it is not black glass: a white or coloured front, the plastic of an iPod's face. */
  face?: Material;
  /** An e-reader: the picture is on paper and not lit. */
  paper?: boolean;
  /** The line drawings show the front pale, as a white tablet is. */
  paleDrawing?: boolean;
  /** The picture: width, height, from the top of the slab to its top edge, its corner radius, and how far right of the middle it sits when it is not centred. */
  screen: readonly [w: number, h: number, top: number, r: number, across?: number];
  front: {
    /** A round home button: its middle from the top, its radius. */
    home?: readonly [y: number, r: number];
    /** An iPod's wheel. */
    wheel?: Wheel;
    /** Round keys on the face. */
    keys?: readonly RoundKey[];
    pad?: Pad;
    footKey?: FootKey;
    /** Patches of another material under the picture and the keys: from the left, from the top, width, height, corner radius. */
    patches?: readonly (readonly [x: number, y: number, w: number, h: number, r: number, material: Material])[];
    /** The dark cut in the top of the picture: its width, how far down it comes, its corner radius. */
    notch?: readonly [w: number, h: number, r: number];
    /** The dark island in the picture: its width, height and middle from the top. */
    island?: readonly [w: number, h: number, y: number];
    /** The camera: across from the left, down from the top, radius. */
    camera?: Spot;
    /** The slot of the earpiece: its width, height and middle from the top. */
    receiver?: readonly [w: number, h: number, y: number];
    /** A home key that is a rounded bar or square: its middle from the top, width, height and corner radius. */
    key?: readonly [y: number, w: number, h: number, r: number];
    /** More speaker slots on the face: width, height, middle from the top and, when not in the middle across, middle from the left. */
    speakers?: readonly (readonly [w: number, h: number, y: number, x?: number])[];
    /** Flat patches of another material on the face: from the left, from the top, its width, height, corner radius and material. */
    plates?: readonly (readonly [x: number, y: number, w: number, h: number, r: number, material: Material])[];
  };
  sensorDome?: boolean;
  back: {
    plateau?: Plateau;
    /** How far the lenses stand from the back, when they do. */
    rise?: number;
    /** Height of separate rings beside a raised plate. */
    separateRise?: number;
    lenses: readonly Spot[];
    flash?: readonly Spot[];
    /** A flash that is a pill: its middle across and down, its length down, its width. */
    flashPill?: readonly [x: number, y: number, length: number, width: number];
    lidar?: Spot;
    sensors?: readonly Spot[];
    /** Index of a lens with a rounded square window. */
    telephoto?: number;
    mics?: readonly Spot[];
    panels?: readonly BackPanel[];
    /** A fingerprint reader: a ring with the back's own surface in it. */
    reader?: Spot;
    /** Rounded windows on the back, or on its plateau: a speaker grille, a flash's frame. From the left as seen from behind, from the top, width, height, corner radius and material (a dark hole when none is given). */
    slots?: readonly (readonly [x: number, y: number, w: number, h: number, r: number, material?: Material])[];
    /** The round metal contacts for a keyboard or a dock. */
    contacts?: readonly Spot[];
    /** A patch of another material anywhere on the back: from the left as seen from behind, from the top, its width, height and corner radius. */
    patches?: readonly (readonly [x: number, y: number, w: number, h: number, r: number, material: Material])[];
  };
  left?: readonly EdgePart[];
  right?: readonly EdgePart[];
  top?: readonly EdgePart[];
  bottom?: readonly EdgePart[];
  topHoles?: EdgeHoles;
  bottomHoles?: EdgeHoles;
}

/** The opening of each kind of socket, from the standard it follows: its length along the edge and its width. */
export type SocketSizes = Readonly<Record<string, readonly [number, number]>>;
export const SOCKET_SIZE: SocketSizes = { lightning: [7.7, 1.6], "usb-c": [8.4, 2.6], "dock-30": [21.3, 2.4], "micro-usb": [7.4, 1.8], "usb-a": [12.5, 5], "mini-dp": [7.5, 4.6], "micro-hdmi": [6.4, 2.8], "surface-connect": [20, 2.4] };

const upright: Vec3 = [90, 0, 0];

/** How far an iPod's face goes down the side before its steel back starts. */
const WRAP = 2.5;

/** The slab's own coordinates for a point given as across and down, seen from the front with the slab upright. */
export const placer = (body: SlabBody, W: number, H: number) => (body.landscape ? (u: number, v: number): [number, number] => [v - H / 2, u] : (u: number, v: number): [number, number] => [u - W / 2, H - v]);

/** Where the picture sits on the slab, and its size as it stands. */
export function picturePlace(body: SlabBody, W: number, H: number) {
  const [sw, sh, top, , off = 0] = body.screen;
  const at = placer(body, W, H)(W / 2 + off, top + sh / 2);
  return { at, size: (body.landscape ? [sh, sw] : [sw, sh]) as [number, number] };
}

/** A flat rounded shape facing the front. */
const roundedFace = (w: number, h: number, r: number, seg = 6) => new THREE.ShapeGeometry(roundedSquare(w, h, Math.min(r, w / 2 - 0.01, h / 2 - 0.01), seg));

function drawFront(add: SlabAdd, body: SlabBody, W: number, H: number, moving?: Moving) {
  const at = placer(body, W, H);
  const across = (w: number, h: number): [number, number] => (body.landscape ? [h, w] : [w, h]);
  const { home, wheel, notch, island, camera, receiver, key, speakers, pad, footKey } = body.front;
  for (const [x, y, w, h, r, material] of body.front.patches ?? []) {
    const [cx, cy] = at(x + w / 2, y + h / 2);
    const [pw, ph] = across(w, h);
    add(material, roundedFace(pw, ph, Math.max(0.01, r), 16), [cx, cy, 0.06]);
  }
  if (pad) drawPad(add, ...at(W / 2, pad[0]), pad, moving);
  if (footKey) drawFootKey(add, ...at(W / 2, footKey[0]), footKey, moving);
  // the middle of a home button is the colour of the front
  const button: Material = body.face ?? "black-glass";
  if (wheel) {
    const [x, y] = at(W / 2, wheel[0]);
    drawWheel(add, x, y, wheel, moving);
  }
  for (const each of body.front.keys ?? []) {
    const [x, y] = at(each[0], each[1]);
    drawRoundKey(add, x, y, each, pad?.[4] ?? wheel?.[3] ?? "plastic-white", moving);
  }
  if (home) {
    const [x, y] = at(W / 2, home[0]);
    add("steel", disc(home[1], 28), [x, y, 0.16]);
    add(button, disc(home[1] - 0.4, 28), [x, y, 0.18]);
  }
  if (notch) {
    const [w, h] = across(notch[0], notch[1] + 2);
    const [x, y] = at(W / 2, body.screen[2] + notch[1] / 2 - 1);
    add("bezel", roundedFace(w, h, notch[2]), [x, y, 0.2]);
  }
  if (island) {
    const [w, h] = across(island[0], island[1]);
    const [x, y] = at(W / 2, island[2]);
    add("hole", roundedFace(w, h, island[1] / 2, 10), [x, y, 0.2]);
  }
  if (receiver) {
    const [w, h] = across(receiver[0], receiver[1]);
    const [x, y] = at(W / 2, receiver[2]);
    add("hole", roundedFace(w, h, receiver[1] / 2), [x, y, 0.22]);
  }
  if (key) {
    const [cx, cy] = at(W / 2, key[0]);
    const [w, h] = across(key[1], key[2]);
    add("steel", roundedFace(w, h, key[3], 8), [cx, cy, 0.16]);
    add(button, roundedFace(w - 0.9, h - 0.9, key[3] - 0.45, 8), [cx, cy, 0.18]);
  }
  (body.front.plates ?? []).forEach(([x, y, w, h, r, material], i) => {
    const [pw, ph] = across(w, h);
    add(material, roundedFace(pw, ph, r), [...at(x + w / 2, y + h / 2), 0.12 + i * 0.01]);
  });
  for (const [w, h, y, u = W / 2] of speakers ?? []) {
    const [pw, ph] = across(w, h);
    const [x, yy] = at(u, y);
    add("alu-dark", roundedFace(pw, ph, Math.min(w, h) / 2), [x, yy, 0.22]);
  }
  if (camera) {
    const [x, y] = at(camera[0], camera[1]);
    add("alu-dark", disc(camera[2], 14), [x, y, 0.23]);
    add("black-glass", disc(camera[2] * 0.6, 12), [x, y, 0.24]);
  }
}

/** The sensor dome under a watch. */
function drawSensor(add: SlabAdd, x: number, y: number, z: number, r: number, stand: number) {
  const height = Math.max(0.3, stand);
  add("steel", cyl(r, height, 28), [x, y, z - height / 2 + 0.02], upright);
  add("black-glass", disc(r - Math.min(0.9, r * 0.14), 24), [x, y, z - height - 0.002], [0, 180, 0]);
  add("alu-dark", disc(r * 0.34, 14), [x, y, z - height - 0.012], [0, 180, 0]);
}

function drawBack(add: SlabAdd, body: SlabBody, W: number, H: number, t: number) {
  const at = placer(body, W, H);
  const fromBehind = (x: number, y: number) => at(W - x, y);
  const across = (w: number, h: number): [number, number] => (body.landscape ? [h, w] : [w, h]);
  const { rise, lenses, panels, reader, slots, contacts, patches } = body.back;
  let face = -t;
  for (const [y, h, material, inset, r] of panels ?? []) {
    const [cx, cy] = at(W / 2, y + h / 2);
    const [pw, ph] = across(W - 2 * (inset ?? Math.min(body.edge ?? 0.6, 1.5)), h);
    add(material, roundedFace(pw, ph, r ?? 0.01, r ? 8 : 1), [cx, cy, face - 0.04], [0, 180, 0]);
  }
  // what lies flat on the back lies over its bands, not under them
  if (panels?.length) face = -t - 0.045;
  for (const [x, y, w, h, r, material] of patches ?? []) {
    const [cx, cy] = fromBehind(x + w / 2, y + h / 2);
    const [pw, ph] = across(w, h);
    add(material, roundedFace(pw, ph, Math.max(0.01, r), 8), [cx, cy, face - 0.05], [0, 180, 0]);
  }
  if (body.sensorDome) {
    for (const [x, y, r] of lenses) drawSensor(add, ...fromBehind(x, y), face, r, rise ?? 0.45);
    return undefined;
  }
  const surface = drawCamera(add, body.back, body.shell, -t, fromBehind, body.landscape, body.edge ?? Math.min(1, t / 3));
  for (const [x, y, w, h, r, material = "hole"] of slots ?? []) {
    const [cx, cy] = fromBehind(x + w / 2, y + h / 2);
    const [pw, ph] = across(w, h);
    add(material, roundedFace(pw, ph, r), [cx, cy, surface(x + w / 2, y + h / 2) - 0.015], [0, 180, 0]);
  }
  if (reader) {
    const [cx, cy] = fromBehind(reader[0], reader[1]);
    add("alu-dark", disc(reader[2], 24), [cx, cy, surface(reader[0], reader[1]) - 0.05], [0, 180, 0]);
    add("steel", disc(reader[2] * 0.82, 24), [cx, cy, surface(reader[0], reader[1]) - 0.06], [0, 180, 0]);
    add("alu-dark", disc(reader[2] * 0.68, 24), [cx, cy, surface(reader[0], reader[1]) - 0.07], [0, 180, 0]);
  }
  for (const [x, y, r] of contacts ?? []) {
    const [cx, cy] = fromBehind(x, y);
    add("alu-dark", disc(r, 16), [cx, cy, surface(x, y) - 0.06], [0, 180, 0]);
    add("steel", disc(r * 0.7, 16), [cx, cy, surface(x, y) - 0.07], [0, 180, 0]);
  }
  return surface;
}

const BUTTON_OUT = 0.45;
/** How far a side key goes in when it is pressed, an estimate: no maker states it. */
const KEY_TRAVEL = 0.35;
/** A key this long or longer is the volume rocker, two keys in one; a shorter one is the power key. */
const ROCKER = 16;

function drawEdges(add: SlabAdd, body: SlabBody, W: number, H: number, t: number, moving?: Moving) {
  const at = placer(body, W, H);
  // which way out of the slab an edge looks, as the slab stands
  const outward = (side: "left" | "right" | "top" | "bottom"): [number, number] => {
    const standingUp: Record<string, [number, number]> = { left: [-1, 0], right: [1, 0], top: [0, 1], bottom: [0, -1] };
    const lying: Record<string, [number, number]> = { left: [0, -1], right: [0, 1], top: [-1, 0], bottom: [1, 0] };
    return (body.landscape ? lying : standingUp)[side];
  };
  const part = (side: "left" | "right" | "top" | "bottom", [kind, along, length, name]: EdgePart) => {
    if (body.kickstand && kind !== "button") return;
    const vertical = side === "left" || side === "right";
    const [u, v] = at(vertical ? (side === "left" ? 0 : W) : along, vertical ? along : side === "top" ? 0 : H);
    const [ox, oy] = outward(side);
    const slope = body.kickstand?.taper ?? 0;
    const inset = slope * (t / 2 - 0.55);
    const [x, y, z] = [u - ox * inset, v - oy * inset, -t / 2];
    // the length runs along the edge, and the edge runs up the slab or across it as the slab stands
    const alongY = ox !== 0;
    const socket = kind === "firewire" ? "firewire-400" : kind;
    // a round face looking out of the edge
    const facing: Vec3 = alongY ? [0, ox * 90, 0] : [-oy * 90, 0, 0];
    if (kind === "jack") {
      add("hole", phones(disc((length ?? 3.5) / 2, 14)), [x + ox * 0.03, y + oy * 0.03, -t / 2], facing);
      return;
    }
    if (kind === "round") {
      const r = (length ?? 4.8) / 2;
      const axis: Vec3 = alongY ? [0, 0, 90] : [0, 0, 0];
      add(body.shell, cyl(r, BUTTON_OUT * 2, 16), [x, y, -t / 2], axis);
      return;
    }
    if (kind === "cover") {
      // a lid of the face's own plastic lying flush over a socket
      const size = length ?? 13;
      add("alu-dark", rbox(alongY ? 0.08 : size, alongY ? size : 0.08, 7, 0.03, 1), [x, y, -t / 2]);
      add(body.face ?? body.shell, rbox(alongY ? 0.16 : size - 0.6, alongY ? size - 0.6 : 0.16, 6.4, 0.06, 1), [x, y, -t / 2]);
      return;
    }
    // the mouth of a socket of another shape than round, looking out of the edge: `run` along the edge and `wide` across it
    const opening = (run: number, wide: number, r: number, deep: number) => add("hole", mouth(roundedFace(alongY ? wide : run, alongY ? run : wide, r), deep), [x + ox * 0.03, y + oy * 0.03, -t / 2], facing);
    if (socket in PORTS) {
      const turn: Vec3 = alongY ? [0, ox * 90, ox * 90] : [-oy * 90, 0, oy > 0 ? 180 : 0];
      drawPort(add, socket as PortKind, [x + ox * 0.03, y + oy * 0.03, -t / 2], turn);
      return;
    }
    if (kind === "surface-connect") {
      opening(20, Math.min(2.4, t - 0.8), 1.2, 3);
      return;
    }
    if (kind === "grille") {
      add("hole", rbox(alongY ? 0.1 : length ?? 8, alongY ? length ?? 8 : 0.1, 1.1, 0.04, 1), [x, y, -t / 2]);
      return;
    }
    const size = length ?? 8;
    if (name === "hold") {
      // a knob in a slot that slides towards the middle of the edge and shows orange behind it
      const long = vertical ? H : W;
      const sign = along < long / 2 ? 1 : -1;
      const [x0, y0] = at(vertical ? (side === "left" ? 0 : W) : 0, vertical ? 0 : side === "top" ? 0 : H);
      const [x1, y1] = at(vertical ? (side === "left" ? 0 : W) : 1, vertical ? 1 : side === "top" ? 0 : H);
      const [ux, uy] = [(x1 - x0) * sign, (y1 - y0) * sign];
      const knob = size * 0.55;
      const travel = size - knob - 0.2;
      const across = Math.min(t - 1.4, 2.4);
      const box = (run: number, thick: number, wide: number) => rbox(alongY ? thick : run, alongY ? run : thick, wide, Math.min(0.2, thick / 2.2), 1);
      // across the edge at `shift` along it, `sunk` below its surface
      const place = (shift: number, sunk = 0): Vec3 => [x + ux * shift - ox * sunk, y + uy * shift - oy * sunk, -t / 2];
      // a slot cut into the edge, the orange on its floor, the knob standing up out of it
      const SLOT = 1.6;
      opening(size, across, 0.5, SLOT);
      add("shell-orange", inside(box(travel, 0.1, across - 0.5)), place(-(size - travel) / 2 + 0.1, SLOT - 0.08));
      const geometry = box(knob, SLOT + 0.35, across - 0.3);
      const low = (SLOT - 0.35) / 2 - 0.05;
      if (!moving) {
        add("steel", inside(geometry), place(-travel / 2, low));
        return;
      }
      const down = moving.state.pressed?.includes("hold");
      const out = new THREE.Vector3(-ux, -uy, 0).applyMatrix4(new THREE.Matrix4().extractRotation(moving.frame));
      moving.written.push({ names: ["hold"], travel, mat: "steel", tris: (geometry.index ?? geometry.getAttribute("position")).count / 3, dir: out.toArray().map((v) => Math.round(v * 1000) / 1000), ...(down ? { down: ["hold"] } : {}) });
      moving.m.rests(geometry, moving.frame.clone().multiply(new THREE.Matrix4().makeTranslation(...place(-travel / 2, low))));
      moving.m.add("steel", geometry, place(down ? travel / 2 : -travel / 2, low), [0, 0, 0], { node: moving.node, frame: moving.frame });
      return;
    }
    const flush = kind === "tray" || kind === "control";
    const thick = flush ? 0.08 : BUTTON_OUT * 2;
    const across = flush ? Math.min(t - 1.2, 3.4) : Math.min(t - 1.4, kind === "switch" ? 1.6 : 2.9);
    const dims: Vec3 = alongY ? [thick, size, across] : [size, thick, across];
    const tilt = Math.atan(slope);
    const turn: Vec3 = [-oy * tilt * 180 / Math.PI, ox * tilt * 180 / Math.PI, 0];
    if (moving && kind === "button") {
      // the key as a part of its own, a rocker as its two halves
      const called = name ?? (size >= ROCKER ? "volume" : "power");
      // the way out of the edge, and the way along it from its start
      const direction = new THREE.Vector3(ox, oy, -slope).normalize();
      const out = direction.clone().applyMatrix4(new THREE.Matrix4().extractRotation(moving.frame));
      const [x0, y0] = at(vertical ? (side === "left" ? 0 : W) : 0, vertical ? 0 : side === "top" ? 0 : H);
      const [x1, y1] = at(vertical ? (side === "left" ? 0 : W) : 1, vertical ? 1 : side === "top" ? 0 : H);
      for (const [key, shift, long] of called === "volume" ? ([["volume-up", -size / 4, size / 2 - 0.1], ["volume-down", size / 4, size / 2 - 0.1]] as const) : ([[called, 0, size]] as const)) {
        const geometry = rbox(alongY ? thick : long, alongY ? long : thick, across, Math.min(0.35, thick / 2.2), 1);
        if (slope) geometry.rotateX(-oy * tilt).rotateY(ox * tilt);
        const down = moving.state.pressed?.includes(key);
        const place = new THREE.Vector3(x + (x1 - x0) * shift, y + (y1 - y0) * shift, z);
        const to = down ? place.clone().addScaledVector(direction, -KEY_TRAVEL) : place;
        moving.written.push({ names: [key], travel: KEY_TRAVEL, mat: body.shell, tris: (geometry.index ?? geometry.getAttribute("position")).count / 3, dir: out.toArray().map((v) => Math.round(v * 1000) / 1000), ...(down ? { down: [key] } : {}) });
        moving.m.rests(geometry, moving.frame.clone().multiply(new THREE.Matrix4().makeTranslation(place.x, place.y, place.z)));
        moving.m.add(body.shell, geometry, to.toArray(), [0, 0, 0], { node: moving.node, frame: moving.frame });
      }
      return;
    }
    add(flush ? (kind === "control" ? "black-glass" : "alu-dark") : body.shell, rbox(dims[0], dims[1], dims[2], Math.min(0.35, thick / 2.2), 1), [x, y, z], turn);
  };
  for (const side of ["left", "right", "top", "bottom"] as const) for (const item of body[side] ?? []) part(side, item);
  const holes = (side: "top" | "bottom", row: EdgeHoles | undefined) => {
    if (!row) return;
    const [ox, oy] = outward(side);
    const facing: Vec3 = ox !== 0 ? [0, ox * 90, 0] : [-oy * 90, 0, 0];
    for (const along of row[0]) {
      const [x, y] = at(along, side === "top" ? 0 : H);
      add("hole", disc(row[1], 8), [x + ox * 0.02, y + oy * 0.02, -t / 2], facing);
    }
  };
  holes("top", body.topHoles);
  holes("bottom", body.bottomHoles);
}

function drawWords(add: SlabAdd, body: SlabBody, W: number, H: number, t: number, surface?: ReturnType<typeof drawCamera>) {
  const at = placer(body, W, H);
  for (const [face, word, x, y, high, material, turn = 0, wide] of SLAB_WORDS[body.key] ?? []) {
    const back = face === "back";
    const framed = word.startsWith("[");
    const inks = printed(material, framed ? word.slice(1, -1) : word, high, place(), { turn, wide, framed });
    const [px, py] = at(back ? W - x : x, y);
    const where: Vec3 = face === "top" ? [px, py + 0.08, -t / 2] : [px, py, back ? (surface?.(x, y) ?? -t) - 0.08 : 0.2];
    const facing: Vec3 = face === "top" ? [-90, 0, 0] : [0, back ? 180 : 0, 0];
    for (const ink of inks) add(material, ink.mesh.clone().applyMatrix4(ink.at), where, facing);
  }
}

/** The slab's options for a row: its size comes from the catalogue, as it stands. */
export function slabOptions(body: SlabBody, standing: readonly [number, number, number], kind: "phone" | "desktop", state?: DeviceState): SlabOptions {
  const [sw, sh, t] = standing;
  const [W, H] = body.landscape ? [sh, sw] : [sw, sh];
  const { at, size } = picturePlace(body, W, H);
  return {
    w: sw,
    h: sh,
    t,
    r: body.r,
    shell: body.shell,
    edge: body.edge,
    ...(body.roll === undefined ? {} : { roll: body.roll }),
    ...(body.face && body.front.wheel ? { wrap: WRAP } : {}),
    screen: size,
    screenAt: at,
    glassR: body.screen[3],
    front: body.face ?? "front-glass",
    kind: body.paper ? "paper" : kind,
    ...(body.kickstand ? { housing: surfaceHousing(body, state, SOCKET_SIZE), lean: 0 } : {}),
    ...(kind === "phone" ? { lean: 16 } : {}),
    back: (add, _facts, m, frame) => {
      const keys = Boolean(body.front.wheel || body.front.keys || body.front.pad || body.front.footKey) || [...(body.left ?? []), ...(body.right ?? []), ...(body.top ?? []), ...(body.bottom ?? [])].some(([kind, , , name]) => kind === "button" || name === "hold");
      const written: Record<string, unknown>[] = [];
      const moving = keys && state && (state.live || state.pressed) ? { m, frame, state, node: m.node("press", [0, 0, 0], { extras: { press: written } }), written } : undefined;
      if (!body.kickstand) drawFront(add, body, W, H, moving);
      const surface = drawBack(add, body, W, H, t);
      drawEdges(add, body, W, H, t, moving);
      drawWords(add, body, W, H, t, surface);
      if (!body.kickstand) m.printFace("back", [0, sh / 2, -t - 0.05], [0, 180, 0], sw * 0.5, sw * 0.1, frame);
    },
  };
}
