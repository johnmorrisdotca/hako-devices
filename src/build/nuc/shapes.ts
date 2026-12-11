// The looks that repeat across the NUC rows: one call for one size, its lid, its vents and its sockets.
import type { Material } from "../kit.ts";
import type { Faces, NucBox, Plate, Socket, Vent } from "./types.ts";

// the looks that repeat
export const GLOSS = { h: 4, m: "plastic-gloss", edge: 1.2 } as const;
const MATTE = { h: 2.4, m: "plastic-black", inset: 1.4, edge: 0.6 } as const;
export const side = (H: number, n = 16): Vent => ({ x: 0, y: H / 2 + 2, w: 70, h: Math.max(8, H * 0.42), kind: "slits", n });
export const meshSide = (H: number): Vent => ({ x: 0, y: H / 2, w: 84, h: H - 16, kind: "mesh", n: 34 });
export const teeth = (y: number, n = 16, w = 96): Vent => ({ x: 0, y, w, h: 5.6, kind: "bars", n });

/** A row of the long-lived small box: one call for one size and its sockets. */
export const small = (W: number, D: number, H: number, shell: Material, lid: NucBox["lid"], sockets: Faces<Socket>, more: Partial<NucBox> = {}): NucBox => ({ form: "box", size: [W, D, H], shell, lid, sockets, corner: 7, ...more });

// dark grey with the same lid: Kaby Lake to Comet Lake
export const grey = (W: number, D: number, H: number, sockets: Faces<Socket>, win = 72): NucBox =>
  small(W, D, H, "plastic-grey", GLOSS, sockets, {
    vents: { left: [side(H)], right: [side(H)], back: [teeth(H - 11, 14, 88)] },
    plates: { front: [{ x: 0, y: H * 0.44, w: win, h: Math.min(16, H * 0.42), r: 6, m: "plastic-gloss" }] },
  });

// black all over, a thin lid, a vented side, the sockets in a shallow panel: the Pro kits from 2021
export const pro = (D: number, H: number, sockets: Faces<Socket>, more: Partial<NucBox> = {}): NucBox =>
  small(117, D, H, "plastic-black", MATTE, sockets, {
    corner: 5,
    vents: { left: [meshSide(H)], right: [meshSide(H)], back: [teeth(H - 8, 18, 100)] },
    plates: { front: [{ x: -14, y: H * 0.38, w: 64, h: 13, r: 2, m: "plastic-char", raised: 0 }] },
    ...more,
  });

/** The long flat bodies: straight-cut corners, a low dark band of air holes all round. */
export const longFlat = (W: number, D: number, H: number, sockets: Faces<Socket>, band: number): NucBox => ({
  form: "box",
  size: [W, D, H],
  shell: "plastic-black",
  chamfer: 12,
  edge: 1,
  foot: 1.6,
  lid: { h: 1.6, m: "matte-black", dots: 70, edge: 0.4, inset: 1 },
  sockets,
  vents: {
    left: [{ x: 0, y: band / 2 + 1, w: D - 40, h: band, kind: "hex", n: 26 }],
    right: [{ x: 0, y: band / 2 + 1, w: D - 40, h: band, kind: "hex", n: 26 }],
    back: [{ x: 0, y: H - 8, w: W - 50, h: 5, kind: "hex", n: 44 }],
  },
});

/** A slab standing on its stand: mesh down both big faces, sockets up its narrow ends. */
export const upright = (W: number, D: number, H: number, sockets: Faces<Socket>, shell: Material = "plastic-black", ledge = 0.72): NucBox => ({
  form: "box",
  size: [W, D, H],
  shell,
  corner: 6,
  edge: 1.4,
  stand: { h: 14 },
  sockets,
  vents: {
    left: [{ x: -D * 0.1, y: H * 0.46, w: D * 0.46, h: H * ledge, kind: "mesh", n: 32 }],
    right: [{ x: D * 0.1, y: H * 0.46, w: D * 0.46, h: H * ledge, kind: "mesh", n: 32 }],
    back: [{ x: 0, y: H * 0.9, w: W - 16, h: H * 0.1, kind: "bars", n: 7 }],
  },
  plates: {
    left: [{ x: D * 0.3, y: H * 0.6, w: 8, h: H * 0.6, r: 3, m: "plastic-gloss" }],
    right: [{ x: -D * 0.3, y: H * 0.6, w: 8, h: H * 0.6, r: 3, m: "plastic-gloss" }],
  },
});

/** A tower of black steel with mesh sides. */
export const tower = (W: number, D: number, H: number, sockets: Faces<Socket>, plates: Faces<Plate>, vents: Faces<Vent> = {}): NucBox => ({
  form: "box",
  size: [W, D, H],
  shell: "plastic-black",
  corner: 7,
  edge: 2,
  foot: 4,
  sockets,
  plates,
  vents: {
    left: [{ x: 0, y: H / 2, w: D - 26, h: H - 26, kind: "mesh", n: 72 }],
    right: [{ x: 0, y: H / 2, w: D - 26, h: H - 26, kind: "mesh", n: 72 }],
    top: [{ x: 0, y: 0, w: W - 22, h: D - 26, kind: "mesh", n: 28 }],
    ...vents,
  },
});

export const finned = (W: number, D: number, H: number, fins: NonNullable<NucBox["fins"]>, sockets: Faces<Socket>, foot = 3.4): NucBox => ({ form: "box", size: [W, D, H], shell: "case-black", corner: 3, edge: 0.8, foot, fins, sockets });
