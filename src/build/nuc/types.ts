// What a NUC body is made of: the socket kinds and their openings, and the shapes of a row.
import type { Material } from "../kit.ts";

export type SocketKind = "usb-a" | "usb-blue" | "usb-amber" | "usb-c" | "hdmi" | "hdmi-mini" | "dp" | "dp-mini" | "rj45" | "vga" | "serial" | "audio" | "sd" | "ir" | "dc" | "dc-rect" | "iec" | "power" | "pill" | "led" | "lock" | "antenna";

/** Width and height of each socket's opening. */
export const SOCKET_SIZE: Readonly<Record<SocketKind, readonly [number, number]>> = {
  "usb-a": [13.4, 5.8],
  "usb-blue": [13.4, 5.8],
  "usb-amber": [13.4, 5.8],
  "usb-c": [8.6, 3.1],
  hdmi: [15, 5.6],
  "hdmi-mini": [10.5, 3.2],
  dp: [16, 5.4],
  "dp-mini": [7.4, 4.6],
  rj45: [12.4, 10],
  vga: [15.4, 8.2],
  serial: [15.4, 8.2],
  audio: [3.6, 3.6],
  sd: [24, 2.2],
  ir: [6, 6],
  dc: [8, 8],
  "dc-rect": [10, 6],
  iec: [18, 18],
  power: [9, 9],
  pill: [14, 6],
  led: [2, 2],
  lock: [7, 3.2],
  antenna: [6, 6],
};

/** [kind, across the face from its middle as you look at it, up from the body's underside (on the top: away from the viewer), turned on its side]. */
export type Socket = readonly [SocketKind, number, number, 1?];
export type FaceId = "front" | "back" | "left" | "right" | "top";
export type Faces<T> = Partial<Record<FaceId, readonly T[]>>;

export interface Plate {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  m: Material;
  raised?: number;
}

export interface Vent {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Cut slits, wider bars, or a field of holes the viewer paints. */
  kind: "slits" | "bars" | "mesh" | "hex";
  n?: number;
  m?: Material;
}

export interface NucBox {
  form: "box";
  size: readonly [number, number, number];
  shell: Material;
  corner?: number;
  edge?: number;
  /** Corners cut straight instead of round. */
  chamfer?: number;
  lid?: { h: number; m: Material; inset?: number; edge?: number; dots?: number };
  foot?: number;
  /** Stands upright on a low stand, this high. The size's height leaves it out. */
  stand?: { h: number };
  /** Cooling fins in place of a lid. */
  fins?: { n: number; h: number; along?: "x" | "z"; inset?: number };
  /** A strip of another colour round the body. */
  band?: { y: number; h: number; m: Material };
  sockets: Faces<Socket>;
  plates?: Faces<Plate>;
  vents?: Faces<Vent>;
}

export interface CardBody {
  form: "card";
  size: readonly [number, number, number];
}

export interface BladeBody {
  form: "blade";
  size: readonly [number, number, number];
  shroud?: Material;
  sockets: readonly Socket[];
}

export interface BoardBody {
  form: "board";
  size: readonly [number, number, number];
  pcb?: Material;
  /** The fan's height over the board; 0 for none. */
  blower: number;
  /** On a steel tray, with a heat plate up to its full height. */
  tray?: boolean;
  sockets: Faces<Socket>;
}

export interface LaptopBody {
  form: "laptop";
  size: readonly [number, number, number];
  shell: Material;
  screen: readonly [number, number];
  u: number;
}

export type NucBody = NucBox | CardBody | BladeBody | BoardBody | LaptopBody;
