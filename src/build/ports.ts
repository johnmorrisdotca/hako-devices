import * as THREE from "three";
import { inside, mouth, phones } from "./bore.ts";
import { type Box, disc, type Material, type Vec3 } from "./kit.ts";
import { atDepth, circle, inset, place, type Point, roundRect, skin, type Solid, solid } from "./solid.ts";
import type { SlabAdd } from "./tablets.ts";

interface Opening {
  w: number;
  h: number;
  deep: number;
  shape?: "capsule" | "upper" | "lower" | "end" | "corner" | "round" | "step" | "clip";
  tongue?: readonly [width: number, height: number, offset: number, contacts: number];
}

// Millimetres, from the standard, not checked. Estimates for unlisted depths,
// tongue details, the sound jacks and the smaller magnetic socket.
export const PORTS = {
  phones: { w: 3.6, h: 3.6, deep: 14 },
  audio: { w: 3.6, h: 3.6, deep: 14 },
  "usb-a": { w: 12.5, h: 5.1, deep: 11, tongue: [11.2, 1.85, -0.95, 4] },
  "usb-b": { w: 8.45, h: 7.8, deep: 9, shape: "upper", tongue: [5.6, 3.2, 0, 2] },
  "usb-c": { w: 8.94, h: 3.26, deep: 6.5, shape: "capsule", tongue: [6.7, 0.7, 0, 12] },
  "mini-usb": { w: 6.9, h: 3.1, deep: 6, shape: "lower", tongue: [5.3, 0.8, 0.3, 5] },
  "micro-usb": { w: 6.9, h: 1.85, deep: 5, shape: "lower", tongue: [5.4, 0.55, 0.2, 5] },
  "micro-usb-3": { w: 12.3, h: 1.85, deep: 5, shape: "step", tongue: [5.4, 0.55, 0.2, 5] },
  "micro-usb-a": { w: 6.9, h: 1.85, deep: 5, tongue: [5.4, 0.55, 0.2, 5] },
  "micro-usb-ab": { w: 6.9, h: 1.85, deep: 5, tongue: [5.4, 0.55, 0.2, 5] },
  lightning: { w: 6.8, h: 1.6, deep: 6.7, shape: "capsule" },
  "dock-30": { w: 21.5, h: 2.4, deep: 5, tongue: [19.8, 0.65, 0, 30] },
  "firewire-400": { w: 11, h: 5.5, deep: 8, shape: "end", tongue: [7.6, 1.3, 0, 3] },
  "firewire-800": { w: 9.7, h: 5.6, deep: 8, tongue: [7.5, 1.4, 0, 5] },
  hdmi: { w: 14, h: 4.55, deep: 8, shape: "lower", tongue: [12, 0.95, 0, 10] },
  "mini-hdmi": { w: 10.5, h: 2.45, deep: 6, shape: "lower", tongue: [9, 0.6, 0, 10] },
  "micro-hdmi": { w: 6.4, h: 2.8, deep: 5, shape: "lower", tongue: [5.1, 0.6, 0, 10] },
  displayport: { w: 16.1, h: 4.8, deep: 8, shape: "corner", tongue: [13.5, 1, 0, 10] },
  "mini-dp": { w: 7.5, h: 4.6, deep: 6, shape: "lower", tongue: [6, 1, 0, 10] },
  ethernet: { w: 11.7, h: 8, deep: 9, shape: "clip" },
  magsafe: { w: 16.5, h: 5.2, deep: 2, shape: "capsule" },
  sd: { w: 24.5, h: 2.4, deep: 12 },
  microsd: { w: 11.3, h: 1.2, deep: 7 },
  barrel: { w: 6.4, h: 6.4, deep: 9, shape: "round" },
} as const satisfies Record<string, Opening>;

export type PortKind = keyof typeof PORTS;

function outline({ w, h, shape }: Opening): Point[] {
  const x = w / 2;
  const y = h / 2;
  // Corner cuts and the step are estimates. The last four points bound the extra cut.
  const cut = h * 0.28;
  switch (shape) {
    case "round": return circle(x, 12);
    case "capsule": return roundRect(w, h, y, 3).filter((_, i) => i !== 7 && i !== 15);
    case "upper": return [[x, -y], [x, y - cut], [x - cut, y], [cut - x, y], [-x, y - cut], [-x, -y]];
    case "lower": return [[x, cut - y], [x, y], [-x, y], [-x, cut - y], [cut - x, -y], [x - cut, -y]];
    case "corner": return [[x, cut - y], [x, y], [-x, y], [-x, -y], [x - cut, -y]];
    case "end": return [[x, -y], [x, y], [cut - x, y], [-x, y - cut], [-x, cut - y], [cut - x, -y]];
    case "clip": return [[x, -y], [x, y], [-x, y], [-x, -y], [-3, -y], [-3, -y - 1.5], [3, -y - 1.5], [3, -y]];
    case "step": return [[x, -0.55], [x, y], [-x, y], [-x, -0.55], [-x, -y], [0.7, -y], [0.7, -0.55]];
    // square: each point of a rim is one more cut through the face round it
    default: return [[x, -y], [x, y], [-x, y], [-x, -y]];
  }
}

/** A socket faces +Z. Its frame sits on the face, with the plug travelling towards -Z. */
export function port(kind: PortKind, at = place(), colour: Material = "plastic-black", slim = false): Solid[] {
  if (kind === "phones" || kind === "audio") return [solid("hole", phones(disc(1.8, 18), kind), at)];
  const row: Opening = kind === "magsafe" && slim ? { ...PORTS.magsafe, w: 16, h: 4 } : PORTS[kind];
  const { w, h, deep, tongue } = row;
  const rim = outline(row);
  const fan = new THREE.BufferGeometry();
  fan.setAttribute("position", new THREE.Float32BufferAttribute(
    rim.flatMap(([x, y], i) => [0, 0, 0, x, y, 0, ...rim[(i + 1) % rim.length], 0]), 3,
  ));
  fan.computeVertexNormals();
  fan.userData.port = kind;
  fan.userData.width = w;
  // which points of the drawn outline the first face has: its own up is found from them however it is turned
  fan.userData.rim = [...rim[0], ...rim[1]];
  const pieces = [solid("hole", mouth(fan, deep), at, { plain: true, weight: 0.4 })];
  const add = (mat: Material, mesh: THREE.BufferGeometry) => pieces.push(solid(mat, inside(mesh), at, { only: "mesh" }));
  // Estimated setbacks, edge radii and contact dimensions.
  const insert = (mat: Material, points: Point[], front: number, bevel: number) =>
    add(mat, skin([atDepth(points, -deep), atDepth(points, front - bevel), atDepth(inset(points, bevel), front)], 65, [false, true]));
  const gold: number[] = [];
  const contacts = (count: number, pitch: number, y: number, start: number, end: number, x = 0, slope = 0, below = false) => {
    const half = pitch * 0.29;
    for (let i = 0; i < count; i++) {
      const middle = x + (i - (count - 1) / 2) * pitch;
      const a = [middle - half, y, -start];
      const b = [middle + half, y, -start];
      const c = [middle + half, y + slope, -end];
      const d = [middle - half, y + slope, -end];
      if (below) gold.push(...a, ...c, ...b, ...a, ...d, ...c);
      else gold.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
  };
  if (tongue) {
    const [width, height, offset, count] = tongue;
    const tab = (x: number, span: number, pins: number) => {
      const points = roundRect(span, height, 0.12, 1).map(([u, v]): Point => [u + x, v + offset]);
      insert(colour, points, -0.8, 0.08);
      const pitch = span / (pins + 0.5);
      const usb3 = kind === "usb-a" && (colour === "usb-blue" || colour === "connector-usb3" || colour === "console-blue" || colour === "usb-amber");
      contacts(pins, pitch, offset + height / 2 + 0.02, 1, usb3 ? 5 : deep - 0.3, x);
      if (usb3) contacts(5, span / 5.5, offset + height / 2 + 0.02, 5.4, 10.7);
      if (kind === "usb-c" || kind === "usb-b" || kind.startsWith("firewire") || kind.includes("hdmi") || kind.endsWith("port") || kind === "mini-dp") {
        const lower = kind === "firewire-800" || kind.includes("hdmi") ? pins - 1 : pins;
        contacts(lower, pitch, offset - height / 2 - 0.02, 1, deep - 0.3, x, 0, true);
      }
    };
    tab(kind === "micro-usb-3" ? -2.7 : 0, width, count);
    if (kind === "micro-usb-3") tab(3.3, 4.6, 5);
  } else if (kind === "ethernet") {
    contacts(8, 1.02, h / 2 - 0.06, 1.4, 8.8, 0, -2.6, true);
  } else if (kind === "lightning") {
    contacts(8, 0.65, -h / 2 + 0.06, 1.2, 6.3);
  } else if (kind === "sd" || kind === "microsd") {
    contacts(kind === "sd" ? 9 : 8, w / 11, h / 2 - 0.07, deep * 0.45, deep - 0.2, 0, 0, true);
  } else if (kind === "barrel") {
    insert("steel", circle(1.05, 8), -0.65, 0.18);
  } else if (kind === "magsafe") {
    for (let i = -2; i <= 2; i++) insert("gold", circle(i ? 0.77 : 0.56, 8, i * 2.6), -0.4, 0.12);
  }
  if (gold.length) {
    const mesh = new THREE.BufferGeometry();
    mesh.setAttribute("position", new THREE.Float32BufferAttribute(gold, 3));
    mesh.computeVertexNormals();
    add("gold", mesh);
  }
  return pieces;
}

export function drawPort(target: Box | SlabAdd, kind: PortKind, at: Vec3, turn: Vec3 = [0, 0, 0], colour?: Material, slim = false) {
  const add = typeof target === "function" ? target : target.add.bind(target);
  for (const piece of port(kind, place(), colour, slim)) add(piece.mat, piece.mesh, at, turn);
}
