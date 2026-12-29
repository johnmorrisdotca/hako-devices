import * as THREE from "three";
import type { DeviceState } from "../moving.ts";
import { phones } from "./bore.ts";
import { doorMesh, doorOf } from "./doors.ts";
import { plate } from "./gadgets/flat-shell.ts";
import { eased } from "./gadgets/pocket-parts.ts";
import { cyl, disc, rbox } from "./kit.ts";
import type { EdgePart, SlabBody, SocketSizes } from "./slab-body.ts";
import { atDepth, circle, type Point, skin, solid, surface } from "./solid.ts";
import type { SlabAdd, SlabBack } from "./tablets.ts";

type Size = { w: number; h: number; t: number };
type Side = "left" | "right" | "top" | "bottom";

const slot = (x: number, y: number, w: number, h: number, r = 0.3, seg = 2) =>
  plate(x - w / 2, y - h / 2, x + w / 2, y + h / 2, Math.min(r, Math.min(w, h) / 2 - 0.01), seg);

function face(add: SlabAdd, body: SlabBody, { w, h }: Size) {
  const [sw, sh, top, radius] = body.screen;
  const outline = (inset: number) => plate(-w / 2 + inset, inset, w / 2 - inset, h - inset, body.r - inset, 6);
  const glass = outline(0.68);
  const holes = [slot(0, h - top - sh / 2, sw, sh, radius, 6)];
  const { camera, speakers } = body.front;
  const bar = body.kickstand?.cameraBar;
  for (const [a, b, y, x = w / 2] of speakers ?? []) {
    holes.push(slot(x - w / 2, h - y, a, b, a / 2, 4));
  }
  if (bar) holes.push(slot(0, h - 9, 56, 5, 2.5, 5));
  const eyes = [...(camera ? [camera] : []), ...(body.kickstand?.sensors ?? [])];
  for (const [x, y, r] of eyes) {
    if (!bar) holes.push(circle(r, 14, x - w / 2, h - y));
    add("black-glass", disc(r, 14), [x - w / 2, h - y, -0.09]);
    add("alu-dark", disc(r * 0.46, 10), [x - w / 2, h - y, -0.08]);
  }
  if (bar) add("rubber", eased(slot(0, h - 9, 56, 5, 2.5, 5), -0.5, -0.15), [0, 0, 0]);
  add("front-glass", eased(glass, -0.55, 0, { holes }), [0, 0, 0]);
  add(body.shell, eased(outline(0), -0.55, 0, { front: 0.35, steps: 2, holes: [glass] }), [0, 0, 0]);
}

function edgeFrame(side: Side, { w, h }: Size, slope: number) {
  const outward = new THREE.Vector3(
    side === "left" ? -1 : side === "right" ? 1 : 0,
    side === "bottom" ? -1 : side === "top" ? 1 : 0, 0,
  );
  const across = new THREE.Vector3(-outward.y, outward.x, 0);
  const depth = new THREE.Vector3(0, 0, 1).addScaledVector(outward, slope);
  const origin = new THREE.Vector3(outward.x * w / 2, h / 2 + outward.y * h / 2, 0);
  origin.addScaledVector(outward, 0.55 * slope);
  return new THREE.Matrix4().makeBasis(across, depth, outward).setPosition(origin);
}

function sockets(add: SlabAdd, holes: Point[][], part: EdgePart, x: number, y: number, sizes: SocketSizes) {
  const [kind, , length] = part;
  if (kind === "jack") {
    add("hole", phones(disc((length ?? 3.5) / 2, 16)), [x, y, 0.01]);
    return;
  }
  if (kind === "grille") {
    for (let i = -2; i <= 2; i++) holes.push(slot(x, y + i * 1.15, length ?? 20, 0.6, 0.3, 1));
    return;
  }
  if (kind === "button") {
    holes.push(slot(x, y, (length ?? 8) + 0.55, 3.45, 0.5));
    return;
  }
  const size = sizes[kind];
  if (!size) return;
  const [w, h] = size;
  holes.push(slot(x, y, w, h, kind === "usb-c" ? h / 2 : 0.4, 3));
  if (kind === "surface-connect") {
    for (let i = -4; i <= 4; i++) add("gold", disc(0.38, 8), [x + i * 1.7, y, -0.78]);
  } else {
    const offset = kind === "usb-a" ? 1.15 : 0;
    add("alu-dark", rbox(w - 1.5, 0.65, 0.8, 0.3, 1), [x, y + offset, -0.7]);
  }
}

function edge(add: SlabAdd, body: SlabBody, size: Size, side: Side, sizes: SocketSizes) {
  const { w, h, t } = size;
  const length = side === "top" || side === "bottom" ? w : h;
  const limit = length / 2 - body.r;
  const transform = edgeFrame(side, size, body.kickstand?.taper ?? 0);
  const put: SlabAdd = (material, geometry, at) => add(material, geometry.translate(...at).applyMatrix4(transform), [0, 0, 0]);
  const holes: Point[][] = [];
  const parts = body[side] ?? [];
  const y = -t / 2;
  const along = (at: number) => side === "top" || side === "right" ? length / 2 - at : at - length / 2;
  for (const part of parts) sockets(put, holes, part, along(part[1]), y, sizes);
  const vents = body.kickstand?.vents;
  if (vents && side !== "bottom") {
    const span = vents === "slots" ? 3.8 : 24;
    const count = Math.floor((side === "top" ? limit * 2 : limit) / (span + 1.3));
    for (let i = 0; i < count; i++) {
      const x = along(body.r + 1 + span / 2 + i * (span + 1.3));
      if (parts.some(([kind, at, len]) => Math.abs(x - along(at)) < (span + (len ?? sizes[kind]?.[0] ?? 4)) / 2 + 0.7)) continue;
      holes.push(slot(x, -t + 2.05, span, 0.6, 0.3, 1));
    }
  }
  if (side === "bottom") {
    holes.push(slot(0, y, 32, 2.5, 0.6));
    for (let i = -2; i <= 2; i++) put("gold", disc(0.65, 10), [i * 4, y, -0.8]);
    for (const x of [-w * 0.36, w * 0.36]) holes.push(slot(x, y, 8, 2.6, 0.5));
  }
  const wall = plate(-limit, -t + 1.5, limit, -0.55);
  put(body.shell, eased(wall, -1.1, 0, { holes, ends: [false, true] }), [0, 0, 0]);
}

function back(add: SlabAdd, body: SlabBody, { w, h, t }: Size, inset: number, state: DeviceState | undefined) {
  const x = w / 2 - inset;
  const r = body.r - inset;
  const mid = h / 2;
  const top = plate(-x, mid + 0.25, x, h - inset, [0.45, r, r, 0.45], 5);
  const bottom = plate(-x, inset, x, mid - 0.25, [r, 0.45, 0.45, r], 5);
  const holes = (body.back.mics ?? []).map(([u, v, radius]) => circle(radius, 10, w / 2 - u, h - v));
  add(body.shell, eased(top, -t, -t + 1.25, { back: 0.45, steps: 2, holes }), [0, 0, 0]);
  const panel = eased(bottom, -t, -t + 1.25, { back: 0.45, front: 0.3, steps: 2 });
  const pieces = [solid(body.shell, panel)];
  for (const sign of [-1, 1]) {
    const axle = sign * (x - 24);
    add("alu-dark", cyl(0.7, 12, 12), [axle, mid, -t + 0.75], [0, 0, 90]);
    add(body.shell, rbox(12, 5, 0.9, 0.4, 1), [axle, mid - 3, -t + 1.95]);
    const pad = rbox(14, 3, 0.35, 0.16, 1).translate(sign * (x - 12), inset + 7, -t + 1.4);
    pieces.push(solid("rubber", pad));
  }
  const recess = plate(-x + 0.8, inset + 0.8, x - 0.8, mid - 0.8, r - 0.8, 5);
  const card = slot(x - 28, mid - 14, 13, 1.5, 0.45);
  add(body.shell, eased(recess, -t + 1.65, -t + 1.95, { holes: [card], ends: [true, false] }), [0, 0, 0]);
  add("hole", rbox(13, 1.5, 0.2, 0.08, 1), [x - 28, mid - 14, -t + 1.88]);
  return doorOf(body.key, "kickstand", state, {
    pieces,
    prints: [{ id: "back", at: [0, h / 4, -t - 0.05], turn: [0, 180, 0], w: w * 0.5, h: w * 0.1 }],
  });
}

export function surfaceHousing(body: SlabBody, state: DeviceState | undefined, sizes: SocketSizes): SlabBack {
  return (add, size, m, frame) => {
    const { w, h, t } = size;
    const slope = body.kickstand?.taper ?? 0;
    const ring = (z: number, extra = 0) => {
      const inset = (-z - 0.55) * slope + extra;
      return atDepth(plate(-w / 2 + inset, inset, w / 2 - inset, h - inset, body.r - inset, 6), z);
    };
    const rear = -t + 1.5;
    const lower = ring(rear);
    const upper = ring(-0.55);
    // The dark core forms the floor of each opening. The metal return closes the back edge.
    add("rubber", skin([ring(rear - 0.25, 1.1), ring(rear, 1.1), ring(-0.55, 1.1)]), [0, 0, 0]);
    add(body.shell, skin([ring(rear - 0.25, 1.1), ring(rear - 0.25, 0.25), lower, ring(rear, 1.1)], 35, [false, false]), [0, 0, 0]);
    for (let start = 0; start < lower.length; start += 7) {
      add(body.shell, surface([lower.slice(start, start + 7), upper.slice(start, start + 7)]), [0, 0, 0]);
    }
    for (const side of ["left", "right", "top", "bottom"] as const) edge(add, body, size, side, sizes);
    face(add, body, size);
    const inset = (t - 2.05) * slope + 0.25;
    const door = back(add, body, size, inset, state);
    m.within(frame, () => doorMesh(m, [door]));
  };
}
