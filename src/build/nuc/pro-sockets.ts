// The sockets the Pro kits share: the Tiger Lake kits, the Wall Street kits and the ASUS years all take their rows from these.
import type { Faces, Socket } from "./types.ts";

export const proFront = (y: number): readonly Socket[] => [
  ["usb-blue", -34, y],
  ["usb-blue", -14, y],
  ["audio", 8, y],
  ["pill", 40, y],
];
export const proBack = (y: number): readonly Socket[] => [
  ["dc", -47, y],
  ["hdmi", -29, y - 3],
  ["usb-c", -29, y + 4],
  ["rj45", -9, y],
  ["usb-blue", 9, y + 3.6],
  ["usb-a", 9, y - 3.6],
  ["usb-c", 30, y + 4],
  ["hdmi", 30, y - 3],
];

export function tigerSockets(y: number): Faces<Socket> {
  return { front: proFront(y), back: proBack(y), left: [["lock", 44, y - 8]] };
}

export function tigerBack(y: number): readonly Socket[] {
  return proBack(y);
}
