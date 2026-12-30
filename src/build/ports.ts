import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { inside, mouth, phones } from "./bore.ts";
import { filling, posts } from "./ports-inside.ts";
import { type Box, disc, type Material, type Vec3 } from "./kit.ts";
import { atDepth, circle, inset, place, type Point, roundRect, skin, type Solid, solid } from "./solid.ts";
import type { SlabAdd } from "./tablets.ts";

export interface Opening {
  w: number;
  h: number;
  deep: number;
  shape?: "capsule" | "upper" | "lower" | "end" | "corner" | "round" | "eight" | "step" | "clip" | "d" | "clover" | "wedge";
  tongue?: readonly [width: number, height: number, offset: number, contacts: number];
  /** Pins or pin holes in each row of the face, top row first. */
  pins?: readonly number[];
  /** The pins stand in the socket; without it the face is an insert with a hole for each pin. */
  male?: true;
  /** The distance between the two screw posts beside the shell. */
  screws?: number;
  /** How far apart the two slots for a plug's latches are, middle to middle. */
  latch?: number;
  /** A row of contacts at the back of a card slot. */
  back?: number;
  /** The page a published figure of this row was taken from. A row without one is from memory of the standard or an estimate. */
  page?: string;
}

// Millimetres. A row with a `page` has its opening, or the figure that fixes it, from that page; the others, and most depths and tongue details, are estimates.
const WIKI = "https://en.wikipedia.org/wiki/";
const USB = `${WIKI}USB_hardware`;
const HDMI = `${WIKI}HDMI`;
const DSUB = "https://assets.rs-online.com/v1699677511/Datasheets/f5f1af0b4468962c281a9e76daedf86b.pdf";
const DVI = "https://www.milestek.com/media/descriptions/productspecs/MDC00008.pdf";
const MODULAR = `${WIKI}Modular_connector`;
const MINI_DIN = `${WIKI}Mini-DIN_connector`;
const DIN = `${WIKI}DIN_connector`;
const CARDS = `${WIKI}Comparison_of_memory_cards`;
const MAINS = `${WIKI}IEC_60320`;

export const PORTS = {
  phones: { w: 3.6, h: 3.6, deep: 14, page: `${WIKI}Phone_connector_(audio)` },
  audio: { w: 3.6, h: 3.6, deep: 14, page: `${WIKI}Phone_connector_(audio)` },
  "usb-a": { w: 12.5, h: 5.1, deep: 11, tongue: [11.2, 1.85, -0.95, 4], page: USB },
  "usb-b": { w: 8.45, h: 7.8, deep: 9, shape: "upper", tongue: [5.6, 3.2, 0, 2], page: USB },
  "usb-c": { w: 8.34, h: 2.56, deep: 6.5, shape: "capsule", tongue: [6.7, 0.7, 0, 12], page: USB },
  "mini-usb": { w: 6.9, h: 3.1, deep: 6, shape: "lower", tongue: [5.3, 0.8, 0.3, 5], page: USB },
  "micro-usb": { w: 6.9, h: 1.85, deep: 5, shape: "lower", tongue: [5.4, 0.55, 0.2, 5], page: USB },
  "micro-usb-3": { w: 12.3, h: 1.85, deep: 5, shape: "step", tongue: [5.4, 0.55, 0.2, 5] },
  "micro-usb-a": { w: 6.9, h: 1.85, deep: 5, tongue: [5.4, 0.55, 0.2, 5] },
  "micro-usb-ab": { w: 6.9, h: 1.85, deep: 5, tongue: [5.4, 0.55, 0.2, 5] },
  lightning: { w: 6.8, h: 1.6, deep: 6.7, shape: "capsule" },
  "dock-30": { w: 21.5, h: 2.4, deep: 5, tongue: [19.8, 0.65, 0, 30] },
  "firewire-400": { w: 11, h: 5.5, deep: 8, shape: "end", tongue: [7.6, 1.3, 0, 3] },
  "firewire-800": { w: 9.7, h: 5.6, deep: 8, tongue: [7.5, 1.4, 0, 5] },
  hdmi: { w: 14, h: 4.55, deep: 8, shape: "lower", tongue: [12, 0.95, 0, 10], page: HDMI },
  "mini-hdmi": { w: 10.5, h: 2.45, deep: 6, shape: "lower", tongue: [9, 0.6, 0, 10], page: HDMI },
  "micro-hdmi": { w: 6.4, h: 2.8, deep: 5, shape: "lower", tongue: [5.1, 0.6, 0, 10], page: HDMI },
  displayport: { w: 16.1, h: 4.8, deep: 8, shape: "corner", tongue: [13.5, 1, 0, 10] },
  "mini-dp": { w: 7.5, h: 4.6, deep: 6, shape: "lower", tongue: [6, 1, 0, 10] },
  ethernet: { w: 11.7, h: 8, deep: 9, shape: "clip", page: MODULAR },
  magsafe: { w: 16.5, h: 5.2, deep: 2, shape: "capsule" },
  sd: { w: 24.5, h: 2.4, deep: 12 },
  microsd: { w: 11.3, h: 1.2, deep: 7 },
  barrel: { w: 6.4, h: 6.4, deep: 9, shape: "round" },
  // D-shaped sockets and their posts
  "de-9": { w: 16.92, h: 8.36, deep: 6, shape: "d", pins: [5, 4], male: true, screws: 24.99, page: DSUB },
  "de-9-female": { w: 16.33, h: 7.9, deep: 6, shape: "d", pins: [5, 4], screws: 24.99, page: DSUB },
  vga: { w: 16.33, h: 7.9, deep: 6, shape: "d", pins: [5, 5, 5], screws: 24.99, page: DSUB },
  "da-15": { w: 24.66, h: 7.9, deep: 6, shape: "d", pins: [8, 7], screws: 33.32, page: DSUB },
  "db-19": { w: 30.6, h: 7.9, deep: 6, shape: "d", pins: [10, 9], screws: 40 },
  "db-25": { w: 38.38, h: 7.9, deep: 6, shape: "d", pins: [13, 12], screws: 47.04, page: DSUB },
  "db-25-male": { w: 38.96, h: 8.36, deep: 6, shape: "d", pins: [13, 12], male: true, screws: 47.04, page: DSUB },
  "centronics-36": { w: 47, h: 9, deep: 8, shape: "d", tongue: [39.5, 2.2, 0, 18], page: `${WIKI}Micro_ribbon_connector` },
  "scsi-50": { w: 60, h: 9, deep: 8, shape: "d", tongue: [54, 2.2, 0, 25] },
  "scsi-hd50": { w: 36, h: 5.6, deep: 6, shape: "d", pins: [25, 25], latch: 39.6, page: `${WIKI}SCSI_connector` },
  "hdi-30": { w: 17.5, h: 10, deep: 7, shape: "lower", pins: [10, 10, 10] },
  "dvi-i": { w: 28.7, h: 11.4, deep: 6, shape: "lower", pins: [8, 8, 8], screws: 33.32, page: DVI },
  "dvi-d": { w: 28.7, h: 11.4, deep: 6, shape: "lower", pins: [8, 8, 8], screws: 33.32, page: DVI },
  // these three are not pins and holes: flat contacts on a wafer of plastic, the Mini-DVI on two wafers
  "mini-dvi": { w: 16.5, h: 5.4, deep: 5, shape: "lower", tongue: [13.6, 0.7, 1.1, 8] },
  "micro-dvi": { w: 9.5, h: 4.6, deep: 5, shape: "lower", tongue: [8, 1, 0, 17] },
  "mini-vga": { w: 10.6, h: 4.2, deep: 5, shape: "lower", tongue: [8.6, 1.4, 0, 7] },
  "surface-connect": { w: 22, h: 4.2, deep: 3.5, shape: "capsule", back: 40 },
  adc: { w: 34, h: 10, deep: 7, shape: "lower", pins: [10, 10, 10] },
  "hdi-45": { w: 41, h: 8.6, deep: 6, shape: "lower", pins: [15, 15, 15] },
  aaui: { w: 14.5, h: 5.6, deep: 6, shape: "d", tongue: [10, 1.4, 0, 7], page: `${WIKI}Apple_Attachment_Unit_Interface` },
  esata: { w: 11.6, h: 4.6, deep: 6.6, tongue: [8.4, 1.2, 0, 7], page: `${WIKI}SATA` },
  scart: { w: 47.2, h: 16.5, deep: 10, shape: "wedge", page: "https://www.farnell.com/cad/28997.pdf" },
  // round sockets
  adb: { w: 9.5, h: 9.5, deep: 8, shape: "round", page: MINI_DIN },
  "s-video": { w: 9.5, h: 9.5, deep: 8, shape: "round", page: MINI_DIN },
  ps2: { w: 9.5, h: 9.5, deep: 8, shape: "round", page: MINI_DIN },
  "mini-din-8": { w: 9.5, h: 9.5, deep: 8, shape: "round", page: MINI_DIN },
  "mini-din-9": { w: 9.5, h: 9.5, deep: 8, shape: "round", page: MINI_DIN },
  geoport: { w: 9.5, h: 9.5, deep: 8, shape: "round", page: MINI_DIN },
  "din-5": { w: 13.2, h: 13.2, deep: 9, shape: "round", page: DIN },
  "din-6": { w: 13.2, h: 13.2, deep: 9, shape: "round", page: DIN },
  "din-7": { w: 13.2, h: 13.2, deep: 9, shape: "round", page: DIN },
  "din-8": { w: 13.2, h: 13.2, deep: 9, shape: "round", page: DIN },
  "din-13": { w: 13.2, h: 13.2, deep: 9, shape: "round", page: DIN },
  "din-14": { w: 13.2, h: 13.2, deep: 9, shape: "round", page: DIN },
  rca: { w: 8.3, h: 8.3, deep: 9, shape: "round", page: `${WIKI}RCA_connector` },
  // a network coaxial socket with its two studs: the sizes are estimates
  bnc: { w: 9.7, h: 9.7, deep: 9, shape: "round" },
  coax: { w: 6.6, h: 6.6, deep: 8, shape: "round", page: `${WIKI}F_connector` },
  "mini-toslink": { w: 3.6, h: 3.6, deep: 14, shape: "round" },
  toslink: { w: 6.6, h: 6.6, deep: 9, shape: "upper" },
  // telephone, lock and card slots
  "rj-11": { w: 9.85, h: 6.6, deep: 9, shape: "clip", page: MODULAR },
  kensington: { w: 7, h: 3, deep: 6, shape: "capsule", page: `${WIKI}Kensington_Security_Slot` },
  expresscard: { w: 34.2, h: 5.2, deep: 14, back: 20, page: `${WIKI}ExpressCard` },
  "pc-card": { w: 54.4, h: 5.2, deep: 14, back: 34, page: `${WIKI}PC_Card` },
  compactflash: { w: 43, h: 3.5, deep: 12, back: 25, page: CARDS },
  smartmedia: { w: 37.4, h: 1.2, deep: 12, back: 11, page: CARDS },
  "memory-stick": { w: 21.7, h: 2.9, deep: 12, back: 10, page: CARDS },
  "memory-stick-duo": { w: 20.2, h: 1.8, deep: 10, back: 10, page: CARDS },
  // mains, named for the inlet; c13 is the outlet that fed a monitor
  "mains-c6": { w: 17.6, h: 14.5, deep: 12, shape: "clover", page: MAINS },
  "mains-c8": { w: 17.6, h: 9, deep: 12, shape: "eight", page: MAINS },
  "mains-c14": { w: 27.4, h: 19.8, deep: 16, shape: "upper", page: MAINS },
  // makers' own, sizes estimated
  "mac-mini-dc": { w: 13, h: 7, deep: 9, shape: "capsule", pins: [4, 4] },
  "mains-c13": { w: 27.4, h: 19.8, deep: 16, shape: "upper" },
} as const satisfies Record<string, Opening>;

export type PortKind = keyof typeof PORTS;

/** The rim of a socket, which its plug follows. */
export function outline({ w, h, shape }: Opening, sides: number): Point[] {
  const x = w / 2;
  const y = h / 2;
  // Corner cuts and the step are estimates. The last four points bound the extra cut.
  const cut = h * 0.28;
  switch (shape) {
    case "round": return circle(x, sides);
    // two round ends and a shallow waist: the right half from the waist's foot, then the left from its head
    case "eight": return [-1, 1].flatMap((side): Point[] => [
      [0, side * y * 0.68],
      ...[0, 45, 90, 135, 180].map((turn): Point => {
        const a = ((turn - 90 * -side) * Math.PI) / 180;
        return [-side * (x - y) + y * Math.cos(a), y * Math.sin(a)];
      }),
    ]);
    case "capsule": return roundRect(w, h, y, 3).filter((_, i) => i !== 7 && i !== 15);
    case "upper": return [[x, -y], [x, y - cut], [x - cut, y], [cut - x, y], [-x, y - cut], [-x, -y]];
    case "lower": return [[x, cut - y], [x, y], [-x, y], [-x, cut - y], [cut - x, -y], [x - cut, -y]];
    case "corner": return [[x, cut - y], [x, y], [-x, y], [-x, -y], [x - cut, -y]];
    case "end": return [[x, -y], [x, y], [cut - x, y], [-x, y - cut], [-x, cut - y], [cut - x, -y]];
    case "clip": {
      const latch = Math.min(3, w * 0.27);
      return [[x, -y], [x, y], [-x, y], [-x, -y], [-latch, -y], [-latch, -y - 1.5], [latch, -y - 1.5], [latch, -y]];
    }
    case "d": return [[x - h * 0.24, -y], [x, y], [-x, y], [h * 0.24 - x, -y]];
    // one end only is slanted
    case "wedge": return [[x, -y], [x, y], [-x, y], [h * 0.22 - x, -y]];
    case "clover": return [
      [x * 0.7, -y], [x, -y * 0.6], [x, -y * 0.15], [x * 0.45, y * 0.85], [x * 0.15, y],
      [-x * 0.15, y], [-x * 0.45, y * 0.85], [-x, -y * 0.15], [-x, -y * 0.6], [-x * 0.7, -y],
    ];
    case "step": return [[x, -0.55], [x, y], [-x, y], [-x, -0.55], [-x, -y], [0.7, -y], [0.7, -0.55]];
    // square: each point of a rim is one more cut through the face round it
    default: return [[x, -y], [x, y], [-x, y], [-x, -y]];
  }
}

/** A socket faces +Z. Its frame sits on the face, with the plug travelling towards -Z. */
/** `sides` under 24 is for a device that would pass its size limit: coarser rings and flat inserts. */
export function port(kind: PortKind, at = place(), colour: Material = "plastic-black", slim = false, sides = 24): Solid[] {
  if (kind === "phones" || kind === "audio") return [solid("hole", phones(disc(1.8, 18), kind), at)];
  const row: Opening = kind === "magsafe" && slim ? { ...PORTS.magsafe, w: 16, h: 4 } : PORTS[kind];
  // `slim` also leaves out the screw posts, on a machine whose socket has none
  const { w, h, deep, tongue } = row;
  const rim = outline(row, sides);
  const fan = new THREE.BufferGeometry();
  fan.setAttribute("position", new THREE.Float32BufferAttribute(
    rim.flatMap(([x, y], i) => [0, 0, 0, x, y, 0, ...rim[(i + 1) % rim.length], 0]), 3,
  ));
  fan.computeVertexNormals();
  fan.userData.port = kind;
  // a small computer socket is a dark hole with only a hint of its metal, and the small mains inlet is plastic inside
  const shaded = /hdmi|usb|ethernet|rj-11|displayport|mini-dp/.test(kind);
  fan.userData.lip = kind === "mains-c8" ? "plastic-black" : shaded ? "port-metal" : "steel";
  // the walls under the rim: matte where the socket is a dark hole in a photograph, so no light shines back out
  fan.userData.wall = shaded || kind === "mains-c8" ? "hole" : "plastic-gloss";
  const metal: Material = shaded ? "port-metal" : "gold";
  fan.userData.width = w;
  // a round socket is shaded as round
  if (row.shape === "round") fan.userData.smooth = true;
  // which points of the drawn outline the first face has: its own up is found from them however it is turned
  fan.userData.rim = [...rim[0], ...rim[1]];
  const pieces = [solid("hole", mouth(fan, deep), at, { plain: true, weight: 0.4 })];
  const add = (mat: Material, mesh: THREE.BufferGeometry) => pieces.push(solid(mat, inside(mesh), at, { only: "mesh" }));
  // Estimated setbacks, edge radii and contact dimensions.
  const insert = (mat: Material, points: Point[], front: number, bevel: number) =>
    add(mat, sides < 24
      ? new THREE.ShapeGeometry(new THREE.Shape(points.map(([u, v]) => new THREE.Vector2(u, v)))).translate(0, 0, front).toNonIndexed()
      : skin([atDepth(points, -deep), atDepth(points, front - bevel), atDepth(inset(points, bevel), front)], 65, [false, true]));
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
    const flat = kind === "mini-dvi" || kind === "micro-dvi" || kind === "mini-vga";
    const tab = (x: number, span: number, pins: number, offset = tongue[2]) => {
      const points = roundRect(span, height, 0.12, 1).map(([u, v]): Point => [u + x, v + offset]);
      insert(colour, points, -0.8, 0.08);
      const pitch = span / (pins + 0.5);
      const usb3 = kind === "usb-a" && (colour === "usb-blue" || colour === "connector-usb3" || colour === "console-blue" || colour === "usb-amber");
      contacts(pins, pitch, offset + height / 2 + 0.02, 1, usb3 ? 5 : deep - 0.3, x);
      if (usb3) contacts(5, span / 5.5, offset + height / 2 + 0.02, 5.4, 10.7);
      if (kind === "usb-c" || kind === "usb-b" || kind.startsWith("firewire") || kind.includes("hdmi") || kind.endsWith("port") || kind === "mini-dp" || kind.startsWith("scsi") || kind === "centronics-36" || kind === "aaui" || flat) {
        const lower = kind === "firewire-800" || kind.includes("hdmi") ? pins - 1 : pins;
        contacts(lower, pitch, offset - height / 2 - 0.02, 1, deep - 0.3, x, 0, true);
      }
    };
    // a small plug's contacts run out to the front of the tongue, where their ends show
    const wafers = kind === "mini-dvi" ? [offset, -offset] : [offset];
    if (kind.startsWith("micro-usb") || kind === "mini-usb" || flat) for (const level of wafers) for (let i = 0; i < count; i++) {
      const [u, half, tall] = [(i - (count - 1) / 2) * (width / (count + 0.5)) - (kind === "micro-usb-3" ? 2.7 : 0), (width / (count + 0.5)) * 0.28, height * 0.35];
      gold.push(u - half, level - tall, -0.78, u + half, level - tall, -0.78, u + half, level + tall, -0.78, u - half, level - tall, -0.78, u + half, level + tall, -0.78, u - half, level + tall, -0.78);
    }
    for (const level of wafers) tab(kind === "micro-usb-3" ? -2.7 : 0, width, count, level);
    if (kind === "micro-usb-3") {
      tab(3.3, 4.6, 5);
      for (let i = -2; i <= 2; i++) {
        const [u, half, tall] = [3.3 + i * (4.6 / 5.5), (4.6 / 5.5) * 0.28, height * 0.35];
        gold.push(u - half, offset - tall, -0.78, u + half, offset - tall, -0.78, u + half, offset + tall, -0.78, u - half, offset - tall, -0.78, u + half, offset + tall, -0.78, u - half, offset + tall, -0.78);
      }
    }
  } else if (kind === "ethernet" || kind === "rj-11") {
    // a spring is seen from above and from below
    for (const below of [true, false]) contacts(kind === "ethernet" ? 8 : 4, 1.02, h / 2 - (below ? 1.21 : 1.2), 1.4, deep - 0.2, 0, -3.3, below);
  } else if (kind === "lightning") {
    contacts(8, 0.65, -h / 2 + 0.06, 1.2, 6.3);
  } else if (kind === "sd" || kind === "microsd") {
    contacts(kind === "sd" ? 9 : 8, w / 11, h / 2 - 0.07, deep * 0.45, deep - 0.2, 0, 0, true);
  } else if (kind === "barrel") {
    insert("steel", circle(1.05, 16), -0.65, 0.18);
  } else if (kind === "magsafe") {
    for (let i = -2; i <= 2; i++) insert("gold", circle(i ? 0.77 : 0.56, 8, i * 2.6), -0.4, 0.12);
  }
  if (row.back) contacts(row.back, (w - 2) / (row.back + 0.5), -h / 2 + 0.06, Math.max(1, deep - 4), deep - 0.3);
  filling(kind, row, colour, { insert, add }, sides);
  // a post stands clear of the shell, however little room the two published widths leave
  if (row.screws && !slim) pieces.push(...posts(row.screws, Math.min(2.4, (row.screws - w) / 2 - 0.35)).map(([mat, mesh]) => solid(mat, inside(mesh), at, { only: "mesh" })));
  if (row.latch) for (const side of [-0.5, 0.5]) {
    const slot = new THREE.ShapeGeometry(new THREE.Shape(roundRect(1.3, 3.6, 0.6, 3).map(([u, v]) => new THREE.Vector2(u + side * row.latch!, v)))).toNonIndexed();
    pieces.push(solid("hole", mouth(slot, 3), at, { plain: true, weight: 0.4 }));
  }
  if (gold.length) {
    const mesh = new THREE.BufferGeometry();
    mesh.setAttribute("position", new THREE.Float32BufferAttribute(gold, 3));
    mesh.computeVertexNormals();
    add(metal, mesh);
  }
  // the bent nose of each network spring, which is what shows from the front
  const springs = kind === "ethernet" ? 8 : kind === "rj-11" ? 4 : 0;
  if (springs) add(metal, mergeGeometries(Array.from({ length: springs }, (_, i) =>
    new THREE.PlaneGeometry(0.6, 1.1).translate((i - (springs - 1) / 2) * 1.02, h / 2 - 1.75, -1.4))));
  return pieces;
}

export function drawPort(target: Box | SlabAdd, kind: PortKind, at: Vec3, turn: Vec3 = [0, 0, 0], colour?: Material, slim = false, sides?: number) {
  const add = typeof target === "function" ? target : target.add.bind(target);
  for (const piece of port(kind, place(), colour, slim, sides)) add(piece.mat, piece.mesh, at, turn);
}
