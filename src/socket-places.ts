import type { Socket } from "./build/bore.ts";
import { CABLE_TAKES } from "./cables-moving.ts";
import type { Place, Plug, WireFacts } from "./moving.ts";
import type { Size } from "./parts.ts";
import { SOCKETS } from "./sockets.data.ts";

export type SocketRow = readonly [kind: Socket["kind"], x: number, y: number, z: number, ix: number, iy: number, iz: number];

// Estimated length and diameter of the cord from the fork to the plug.
export const EARPHONE_WIRES: Record<string, WireFacts> = {
  "wired-earphones": { length: 1100, lengthFrom: null, thick: 2.2, thickFrom: null },
};
export const EARPHONE_PLUGS: Record<string, Plug> = {
  "wired-earphones": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
};
export const SLEEVE_LENGTH = 21;

// The first kind that supplies a place wins, then the first socket of that kind.
const headphones = { name: "headphones", takes: ["wired-earphones"] };
const fittings: Partial<Record<Socket["kind"], { name: string; takes: readonly string[] }>> = {
  phones: headphones,
  audio: headphones,
  // a socket a cable fits has a place of its kind's name
  ...Object.fromEntries(Object.entries(CABLE_TAKES).map(([kind, takes]) => [kind, { name: kind, takes }])),
};

export const SOCKET_HOSTS = Object.keys(SOCKETS).filter((key) => SOCKETS[key].some(([kind]) => fittings[kind]));

function rest(x: number, z: number, ix: number, iz: number, size: Size | null | undefined): Place["rest"] {
  const flat = Math.hypot(ix, iz);
  let dx = flat ? -ix / flat : 0;
  let dz = flat ? -iz / flat : 0;
  // For an upright socket, lead the cord over the nearest edge of the device.
  if (!flat) {
    const side = (size?.[0] ?? 0) / 2 - Math.abs(x);
    const end = (size?.[1] ?? 0) / 2 - Math.abs(z);
    if (side < end) {
      dx = x < 0 ? -1 : 1;
      x += dx * Math.max(0, side);
    } else {
      dz = z < 0 ? -1 : 1;
      z += dz * Math.max(0, end);
    }
  }
  // Estimated clearances for the buds and the coil on the table.
  return {
    at: [x + 155 * dx, z + 155 * dz],
    turn: Math.atan2(dx, dz) * 180 / Math.PI,
    coil: [x + 68 * dx, z + 68 * dz],
  };
}

export function socketPlaces(key: string, size: Size | null | undefined, rows = SOCKETS[key]): Record<string, Place> {
  const places: Record<string, Place> = {};
  if (!rows?.length) return places;
  for (const [kind, fitting] of Object.entries(fittings)) {
    if (!fitting || places[fitting.name]) continue;
    const socket = rows.find(([k]) => k === kind);
    if (!socket) continue;
    const [, x, y, z, ix, iy, iz] = socket;
    const length = Math.hypot(ix, iy, iz);
    const flat = Math.hypot(ix, iz);
    places[fitting.name] = {
      takes: fitting.takes,
      at: [x, y, z],
      into: [ix / length, iy / length, iz / length],
      up: flat ? [-ix * iy / (flat * length), flat / length, -iz * iy / (flat * length)] : [0, 0, 1],
      rest: rest(x, z, ix, iz, size),
      sound: "plug",
    };
  }
  return places;
}
