// Home computers that are their own keyboard, of 1980 to 1986: a wedge of a case with keys or a printed membrane on its front slope, slits behind and the sockets along the back.
// Published sizes where there are some; the places of the keys, slits and sockets are read off photographs or estimated. No logos.
import type { Making } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { type PortKind, port } from "../ports.ts";
import { own } from "../ports-own.ts";
import { printed } from "./printed.ts";
import { bar, type Piece, place, type Point, roundRect, sheet, skin, solid } from "../solid.ts";

/** A block of keys: its left edge across and the front edge of its first (nearest the back) row down the deck, its rows as widths in units, and the colour. */
interface Block { x: number; v: number; rows: readonly (readonly number[])[]; cap: Material }

interface Computer {
  w: number;
  /** The side of the case as (from the back, up), from the front lip over the top to the foot of the back. */
  side: readonly Point[];
  shell: Material;
  /** The flat of the deck: two points of the side, front then back, that the keys lie along. */
  deck: readonly [Point, Point];
  unit: readonly [across: number, down: number];
  blocks: readonly Block[];
  /** A printed membrane in place of keys that move. */
  flat?: boolean;
  /** A field of slits on the top behind the keys: two points of the side it lies between, the field's width and the middle across, and the slits' pitch. */
  slits?: { from: Point; to: Point; wide: number; x: number; pitch: number; along?: boolean };
  /** A dark plate on the deck: across, down, its width and height. */
  plate?: readonly [x: number, v: number, w: number, h: number, material: Material];
  /** Along the back, each a socket or, by its width and height, the edge of the board in a slot. */
  sockets: readonly (readonly [x: number, what: PortKind | readonly [w: number, h: number]])[];
  /** Words printed on it: across, down from the back of the face, their height and colour; on the deck unless a face between two points of the side is given. */
  words?: readonly (readonly [word: string, x: number, v: number, high: number, material: Material, face?: readonly [Point, Point], lift?: number])[];
  /** What stands on the case besides. */
  extra?: () => Piece[];
}

/** The frame of the sloped face between two points of the side: x across, y up the slope from its front end, z out of the face. */
function slope([z0, y0]: Point, [z1, y1]: Point) {
  const lean = Math.atan2(y1 - y0, z0 - z1) * 180 / Math.PI;
  return { frame: place(0, y0, z0, -90 + lean), length: Math.hypot(z0 - z1, y1 - y0) };
}

function computer(c: Computer): Piece[] {
  const half = c.w / 2;
  const ring = (x: number): Vec3[] => c.side.map(([z, y]) => [x, y, z]);
  const { frame, length } = slope(...c.deck);
  const [across, down] = c.unit;
  const on = (x: number, v: number, z = 0) => frame.clone().multiply(place(x, length - v, z));
  const keys = c.blocks.flatMap((b) => b.rows.flatMap((row, i) => {
    let x = b.x;
    return row.flatMap((k) => {
      const at = x + k * across / 2;
      x += k * across;
      if (k <= 0 || k === 0.5) return [];
      const v = b.v + down * (i + 0.5);
      return [c.flat
        ? sheet(b.cap, roundRect(k * across - 3.6, down - 5, 1.4, 2), on(at, v), { weight: 0.5, lift: 0.5 })
        : bar(b.cap, k * across - 3, down - 3.2, 8, 2, on(at, v, 4), { weight: 0.55 }, 1)].map((key) => ({ ...key, only: "mesh" as const }));
    });
  }));
  // the line drawing shows each row of keys as one strip
  const strips = c.blocks.flatMap((b) => b.rows.map((row, i) => {
    const wide = row.reduce((n, k) => n + k, 0) * across;
    return sheet(b.cap, roundRect(wide - 3, down - 4, 2, 2), on(b.x + wide / 2, b.v + down * (i + 0.5), c.flat ? 0.5 : 9), { weight: 0.7, only: "drawing" });
  }));
  const top = c.slits ? slope(c.slits.from, c.slits.to) : undefined;
  const slits = c.slits && top ? (() => {
    const s = c.slits;
    const count = Math.floor((s.along ? s.wide : top.length) / s.pitch);
    return Array.from({ length: count }, (_, i) => sheet("hole", roundRect(s.along ? s.pitch * 0.34 : s.wide, s.along ? top.length : s.pitch * 0.34, 1, 2), top.frame.clone().multiply(place(s.x + (s.along ? -s.wide / 2 + (i + 0.5) * s.pitch : 0), s.along ? top.length / 2 : (i + 0.5) * s.pitch, 0)), { weight: 0.3, lift: 0.35, only: i % 3 ? "mesh" : undefined }));
  })() : [];
  const rear = Math.min(...c.side.map(([z]) => z));
  return [
    solid(c.shell, skin([ring(-half), ring(half)], 20), place(), { weight: 1.6 }),
    ...(c.plate ? [sheet(c.plate[4], roundRect(c.plate[2], c.plate[3], 2, 3), on(c.plate[0], c.plate[1]), { weight: 0.8, lift: 0.3 })] : []),
    ...keys,
    ...strips,
    ...slits,
    ...(c.words ?? []).flatMap(([word, x, v, high, material, face, lift = 0.5]) => {
      const to = face ? slope(...face) : { frame, length };
      return printed(material, word, high, to.frame.clone().multiply(place(x, to.length - v, lift)));
    }),
    ...(c.extra?.() ?? []),
    ...c.sockets.flatMap(([x, what]) => {
      const face = place(x, 12, rear, 0, 180);
      return typeof what === "string" ? port(what, face) : own(roundRect(what[0], what[1], 0.8, 1), face, { tongue: [what[0] - 6, 1.6, 0, 14] });
    }),
  ];
}

const ones = (n: number) => Array.from({ length: n }, () => 1);
/** A gap of so many units in a row of keys. */
const gap = 0.5;

const zx81: Computer = {
  w: 167, shell: "matte-black",
  side: [[87.5, 0], [87.5, 13], [84, 16], [-22, 24], [-30, 36], [-84, 40], [-87.5, 34], [-87.5, 0]],
  deck: [[78, 16.7], [-16, 23.6]], unit: [15.2, 19], flat: true,
  plate: [0, 46, 158, 84, "plastic-black"],
  words: [["sinclair", -20, 9, 9, "plastic-light-grey", [[-30, 36], [-84, 40]]], ["ZX81", -55, 7, 8, "button-red", [[-22, 24], [-30, 36]]]],
  blocks: [{ x: -76, v: 8, cap: "plastic-light-grey", rows: [ones(10), ones(10), ones(10), ones(10)] }],
  sockets: [[0, [62, 8]], [-58, "rca"]],
};

const zx80: Computer = {
  w: 174, shell: "console-white",
  side: [[109, 0], [109, 12], [103, 16], [-4, 27], [-10, 36], [-103, 38], [-109, 30], [-109, 0]],
  deck: [[98, 16.5], [4, 26.2]], unit: [15.4, 18.5], flat: true,
  plate: [0, 49, 164, 82, "plastic-black"],
  words: [["sinclair", 0, 8, 9, "plastic-black", [[-10, 36], [-38, 36.6]]], ["ZX80", 0, 21, 10, "shell-orange", [[-10, 36], [-38, 36.6]]]],
  blocks: [{ x: -77, v: 12, cap: "glass-sky", rows: [ones(10), ones(10), ones(10), ones(10)] }],
  // the hump at the back, ribbed with dark slits
  extra: () => [bar("console-white", 84, 18, 58, 4, place(0, 43, -68), { weight: 1.1 }), ...Array.from({ length: 6 }, (_, i) => sheet("hole", roundRect(72, 3, 1, 2), place(0, 52, -90 + i * 8, -90), { weight: 0.3, lift: 0.3 }))],
  sockets: [[10, [66, 8]], [-52, "phones"], [-36, "phones"]],
};

const spectrum = (sink: boolean): Computer => ({
  w: 319, shell: "matte-black",
  side: [[74.5, 0], [74.5, 15], [70, 19], [-46, 33], [-52, 37], [-70, 37], [-74.5, 32], [-74.5, 0]],
  deck: [[66, 19.5], [-44, 32.8]], unit: [18.6, 18.5],
  blocks: [{ x: -140, v: 8, cap: "plastic-grey", rows: [[...ones(2), ...ones(10), gap, 1, 1.5], [1.5, ...ones(10), 1.5, 1], [1.75, ...ones(9), 2.25, 1], [2.25, ...ones(7), 2.25, ...ones(2)], [1, 1, 1, 1, 4.5, 1, 1, 1, 1]] }],
  words: [[sink ? "ZX Spectrum 128" : "ZX Spectrum +", -112, 14.6, 5.4, "console-white", [[-52, 37], [-70, 37]]], ["sinclair", -112, 6, 8, "plastic-light-grey", [[-52, 37], [-70, 37]]]],
  sockets: sink ? [[-60, [60, 9]], [20, "rca"], [45, "phones"], [70, "barrel"]] : [[-60, [60, 9]], [20, "rca"], [45, "phones"]],
});

const beeb: Computer = {
  w: 409, shell: "plastic-beige",
  side: [[172, 0], [172, 26], [164, 34], [10, 50], [2, 68], [-150, 75], [-172, 68], [-172, 0]],
  deck: [[160, 34.4], [14, 49.6]], unit: [19, 19],
  plate: [-18, 12, 296, 17, "plastic-black"],
  words: [["BBC Microcomputer System", -40, 12, 7, "console-white", undefined, 0.8]],
  blocks: [
    { x: -141, v: 24, cap: "button-red", rows: [ones(10)] },
    { x: -170, v: 43, cap: "plastic-black", rows: [[...ones(13), 1, 1, 1], [1.5, ...ones(13), 1], [1.5, ...ones(12), 1.5, 1], [1.5, ...ones(11), 1.5, 1], [2.5, 8, 1.5]] },
  ],
  slits: { from: [-20, 69.1], to: [-132, 74.2], wide: 250, x: -40, pitch: 12 },
  sockets: [[-140, "din-5"], [-95, "da-15"], [-55, "din-7"], [-5, "din-5"], [45, "din-6"], [92, "bnc"], [130, "rca"]],
};

const master: Computer = {
  ...beeb, w: 409,
  plate: [-50, 12, 262, 17, "plastic-black"],
  words: [["BBC Master 128", -110, 12, 7, "console-white", undefined, 0.8]],
  blocks: [
    { x: -176, v: 24, cap: "button-red", rows: [ones(12)] },
    { x: -194, v: 43, cap: "plastic-black", rows: [[...ones(15)], [1.5, ...ones(13), 1], [1.75, ...ones(12), 1.75], [2, ...ones(11), 2], [2, 8, 2]] },
    { x: 108, v: 43, cap: "plastic-black", rows: [ones(4), ones(4), ones(4), ones(4), ones(4)] },
  ],
};

const electron: Computer = {
  w: 340, shell: "plastic-beige",
  words: [["Acorn Electron", -108, 6.5, 7, "plastic-black", [[-42, 50], [-48, 62]]]],
  side: [[80, 0], [80, 24], [72, 31], [-42, 50], [-48, 62], [-72, 65], [-80, 56], [-80, 0]],
  deck: [[68, 31.6], [-38, 49.3]], unit: [19, 19],
  blocks: [{ x: -135, v: 7, cap: "key-brown", rows: [[...ones(13), 1], [1.5, ...ones(12)], [1.75, ...ones(11), 1.25], [2.25, ...ones(10), 1.75], [2.5, 8, 2]] }],
  slits: { from: [-52, 62.5], to: [-70, 64.8], wide: 280, x: 0, pitch: 5.6 },
  sockets: [[-120, "din-6"], [-70, "rca"], [-20, [40, 10]], [50, "din-7"]],
};

const sixteen: Computer = {
  w: 407, shell: "plastic-char",
  words: [["commodore 16", -130, 8, 7.5, "console-white", [[-20, 56], [-30, 68]]]],
  side: [[102, 0], [102, 24], [94, 36], [-20, 56], [-30, 68], [-90, 77], [-102, 70], [-102, 0]],
  deck: [[88, 37], [-16, 55.3]], unit: [19, 19],
  blocks: [
    { x: -170, v: 6, cap: "console-white", rows: [ones(15), [1.5, ...ones(13), 1], [1.5, ...ones(12), 1.5], [1.5, ...ones(12), 1.5], [gap, gap, gap, gap, 9]] },
    { x: 142, v: 6, cap: "console-white", rows: [[1.6], [1.6], [1.6], [1.6]] },
  ],
  slits: { from: [-32, 68.3], to: [-86, 76.4], wide: 340, x: 0, pitch: 8 },
  sockets: [[-140, "barrel"], [-85, [50, 12]], [-20, "rca"], [25, "din-6"], [75, "din-8"], [140, "mini-din-8"]],
};

const model = (c: Computer): Making => () => ({ pieces: computer(c) });

export const HOME_COMPUTERS: Readonly<Record<string, Making>> = {
  "bbc-micro-model-b": model(beeb),
  "bbc-master-128": model(master),
  "acorn-electron": model(electron),
  "zx81": model(zx81),
  "zx80": model(zx80),
  "zx-spectrum-plus": model(spectrum(false)),
  "zx-spectrum-128": () => ({ pieces: [...computer(spectrum(true)), ...Array.from({ length: 9 }, (_, i) => bar("shell-graphite", 16, 26, 4, 1, place(167, 17, -40 + i * 8), { weight: 0.5 }))] }),
  "commodore-16": model(sixteen),
};
