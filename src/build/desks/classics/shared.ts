import { onFace, onFront, type Piece } from "../../desk.ts";
import { signed, type Setting } from "../../gadgets/printed.ts";
import type { Material } from "../../kit.ts";

export type Face = ReturnType<typeof onFace>;

export const BEIGE: Material = "plastic-beige";
export const PLATINUM: Material = "plastic-platinum";

/** A name printed on a front face that stands `front` out from the middle, in plain letters. */
export const named = (word: string, x: number, y: number, front: number, high = 6.5, material: Material = "plastic-char", setting: Setting = {}): Piece => signed(material, word, high, onFront(x, y, front + 0.2), { weight: 0.15, ...setting });

/** A row of upright ribs along a base, as most of the beige Macs have. */
export const ribs = (f: Face, y: number, w: number, h: number): Piece => f.mark("dark", 0, y, 1.4, h, { cols: Math.floor(w / 5), gap: 3.6 });

/** No photograph of this back was opened, so nothing is placed on it. */
export const plainBack = (): Piece[] => [];

export const slot35 = (f: Face, x: number, y: number): Piece[] => [f.mark("slot", x, y, 92, 4, { r: 1 }), f.round("dark", x + 52, y, 2.5)];
export const cdDoor = (f: Face, x: number, y: number, w = 134): Piece[] => [f.mark("shell", x, y, w, 26, { r: 2, mat: PLATINUM }), f.mark("dark", x, y - 8, w - 12, 1, { over: 1 }), f.round("key", x + w / 2 - 12, y - 8, 4, { over: 1 })];
export const power = (f: Face, x: number, y: number): Piece[] => [f.round("key", x, y, 9)];
