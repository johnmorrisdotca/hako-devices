// Where the contacts, keys and slots of the older sockets are, seen from the front of the socket: x to the right and y up, in millimetres. The places follow each
// connector's pinout drawing (Wikimedia Commons), the pitches of the D-shaped and ribbon ones their standards; hole sizes are estimates.
import type { Opening, PortKind } from "./ports.ts";
import { circle, type Point, roundRect } from "./solid.ts";

const row = (count: number, pitch: number, y: number, x = 0): Point[] => Array.from({ length: count }, (_, i): Point => [x + (i - (count - 1) / 2) * pitch, y]);
const grid = (counts: readonly number[], pitch: number, gap: number, x = 0, across: readonly number[] = []): Point[] =>
  counts.flatMap((count, i) => row(count, pitch, ((counts.length - 1) / 2 - i) * gap, x + (across[i] ?? 0)));

// The signal pins of a DVI stand to the left of its flat blade, which the four analogue pins sit round.
export const DVI = { signal: -3, blade: 8.6, pitch: 1.905, around: 1.45 } as const;

// Round connectors, as parts of half the width of the shell.
const FOUR: readonly Point[] = [[-0.46, 0.38], [0.46, 0.38], [-0.57, -0.08], [0.57, -0.08]];
const NINE: readonly Point[] = [[-0.45, 0.38], [-0.17, 0.38], [0.41, 0.38], [-0.55, -0.08], [-0.17, -0.08], [0.2, -0.08], [0.59, -0.08], [-0.17, -0.53], [0.2, -0.53]];
const MINI: Partial<Record<PortKind, readonly Point[]>> = {
  adb: FOUR,
  "s-video": FOUR,
  ps2: [[-0.46, 0.38], [0.46, 0.38], [-0.58, -0.08], [0.58, -0.08], [-0.23, -0.53], [0.23, -0.53]],
  "mini-din-8": [[-0.45, 0.38], [0, 0.38], [0.45, 0.38], [-0.56, -0.08], [0, -0.08], [0.56, -0.08], [-0.2, -0.53], [0.2, -0.53]],
  "mini-din-9": NINE,
  geoport: NINE,
};
/** Pins of a DIN socket on their circle of 7 mm, at these angles, anticlockwise from the right. */
const din = (angles: readonly number[], middle = false): Point[] => [
  ...angles.map((turn): Point => [0.53 * Math.cos((turn * Math.PI) / 180), 0.53 * Math.sin((turn * Math.PI) / 180)]),
  ...(middle ? [[0, 0] as Point] : []),
];
const SEVEN = [180, 135, 90, 45, 0, 225, 315];
const ROWS_OF_DIN: readonly Point[] = [[-0.3, 0.55], [0, 0.6], [0.3, 0.55], [-0.55, 0.24], [-0.18, 0.24], [0.18, 0.24], [0.55, 0.24], [-0.55, -0.12], [-0.18, -0.12], [0.18, -0.12], [0.55, -0.12]];
const FULL: Partial<Record<PortKind, readonly Point[]>> = {
  "din-5": din([180, 135, 90, 45, 0]),
  "din-6": din([90, 150, 30, 210, 330], true),
  "din-7": din(SEVEN),
  "din-8": din(SEVEN, true),
  "din-13": [...ROWS_OF_DIN, [-0.22, -0.48], [0.22, -0.48]],
  "din-14": [...ROWS_OF_DIN, [-0.3, -0.45], [0, -0.52], [0.3, -0.45]],
};
export const roundKind = (kind: PortKind) => (MINI[kind] ? "mini" : FULL[kind] ? "full" : undefined);

/** The pitch, row gap and hole radius of each kind with rows of pins. */
const ROWS: Partial<Record<PortKind, readonly [pitch: number, gap: number, hole: number]>> = {
  "de-9": [2.74, 2.84, 0.62], "de-9-female": [2.74, 2.84, 0.62], vga: [2.29, 1.98, 0.55],
  "da-15": [2.74, 2.84, 0.62], "db-19": [2.74, 2.84, 0.62], "db-25": [2.76, 2.84, 0.62], "db-25-male": [2.76, 2.84, 0.62],
  "scsi-hd50": [1.27, 2.2, 0.4],
};

/** Every contact of a kind with pins or pin holes, and the radius of each hole. */
export function contacts(kind: PortKind, { w, h, pins }: Opening): { places: Point[]; hole: number } | undefined {
  const round = MINI[kind] ?? FULL[kind];
  if (round) return { places: round.map(([u, v]): Point => [(u * w) / 2, (v * w) / 2]), hole: MINI[kind] ? 0.6 : 0.95 };
  if (kind === "dvi-i" || kind === "dvi-d") return { places: grid([8, 8, 8], DVI.pitch, DVI.pitch, DVI.signal), hole: 0.6 };
  if (!pins) return undefined;
  // the pins of an Apple Display Connector keep clear of the blade at one side
  if (kind === "adc") {
    const pitch = (w - 3.6) / Math.max(...pins);
    return { places: grid(pins, pitch, 2.4).map(([u, v]): Point => [u * 0.72 - 2.6, v]), hole: 0.42 };
  }
  const given = ROWS[kind];
  if (given) return { places: grid(pins, given[0], given[1], 0, kind === "vga" ? [-0.57, 0.57, -0.57] : []), hole: given[2] };
  const pitch = (w - 3.6) / Math.max(...pins);
  const gap = Math.min(2.4, (h - 2.6) / Math.max(1, pins.length - 1));
  return { places: grid(pins, pitch, gap), hole: Math.min(0.5, pitch * 0.34) };
}

export const box = (x: number, y: number, w: number, h: number): Point[] => roundRect(w, h, 0, 1).map(([u, v]): Point => [u + x, v + y]);
/** A cross: the flat blade of a DVI-I and the short one through it. */
const cross = (x: number, long: number, thick: number): Point[] => {
  const [a, b] = [long / 2, thick / 2];
  return [[a, -b], [a, b], [b, b], [b, a], [-b, a], [-b, b], [-a, b], [-a, -b], [-b, -b], [-b, -a], [b, -a], [b, -b]].map(([u, v]): Point => [u + x, v]);
};
/** The four pins round the blade, on the kinds that have them. */
export const analogue = (kind: PortKind): Point[] => (kind === "dvi-i" || kind === "adc"
  ? [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([u, v]): Point => [bladeAt(kind) + u * DVI.around, v * DVI.around]) : []);
export const bladeAt = (kind: PortKind, w = 34) => (kind === "adc" ? w / 2 - 3.2 : DVI.blade);

/** The openings of a face that are not round pin holes: the key slot of a mini-DIN, the blade of a DVI, the slots of a mains outlet and of a SCART. */
export function slots(kind: PortKind, { w }: Opening): Point[][] {
  const x = w / 2;
  if (kind === "s-video" || kind === "adb") return [box(0, -0.6 * x, 0.5 * x, 0.26 * x)];
  if (kind === "ps2") return [box(0, 0.2 * x, 0.34 * x, 0.58 * x)];
  if (kind === "dvi-d") return [box(DVI.blade, 0, 4.4, 0.9)];
  if (kind === "dvi-i" || kind === "adc") return [cross(bladeAt(kind, w), 4.4, 0.8)];
  if (kind === "mains-c13") return [box(-7, -2, 2.2, 5.6), box(0, 2, 2.2, 5.6), box(7, -2, 2.2, 5.6)];
  // ten upright contacts in each row, the lower row half a pitch to the right; the twenty-first is the shell itself
  if (kind === "scart") return [...row(10, 3.86, 2.75, -0.97), ...row(10, 3.86, -2.75, 0.97)].map(([u, v]) => box(u, v, 1.3, 3.8));
  return [];
}

/** The plastic core of a mini-DIN, which stands alone inside its shell: a notch at the top (or a flat one on the eight and nine pin kinds), a step at each lower side and a foot below. */
export function core(kind: PortKind, w: number): Point[] {
  const x = w / 2;
  const flat = kind === "mini-din-8" || kind === "mini-din-9" || kind === "geoport";
  const [r, foot, step, low] = [0.78 * x, 0.47 * x, -0.45 * x, -0.84 * x];
  const arc = (from: number, to: number) => Array.from({ length: 7 }, (_, i): Point => {
    const a = from + ((to - from) * i) / 6;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
  const start = Math.asin(step / r);
  const notch = 0.17 * x;
  const top = flat ? Math.asin(0.62 * x / r) : Math.acos(notch / r);
  return [
    [foot, low], [foot, step],
    ...arc(start, top),
    ...(flat ? [] : [[notch, 0.57 * x], [-notch, 0.57 * x]] as Point[]),
    ...arc(Math.PI - top, Math.PI - start),
    [-foot, step], [-foot, low],
  ];
}

export const roundHole = (x: number, y: number, r: number, sides: number): Point[] => circle(r, sides, x, y);
