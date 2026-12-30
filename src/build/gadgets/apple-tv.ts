// The seven Apple TVs, one row each: the case, the word on the lid, the sockets with the words over them, the status light and the underside. Places are measured from photographs of each model's back and
// lid (data/drawn-from.json names them); the underside's lettering is the words a photograph of that model shows, in our own letters, without the marks and the serial number.
import type { Material } from "../kit.ts";
import { atHeight, circle, facing, type Gadget, inset, type Piece, place, type Point, roundRect, sheet, skin, solid } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { printed } from "./printed.ts";
import { type Part, socket } from "./square-boxes.ts";

/** Words or a sign over a socket: what, how far right of the back's middle as one looks at it, how high from the foot and how tall. */
type Label = readonly [string | "usb-sign" | "screen-sign" | "left-sign" | "right-sign", number, number, number];

interface Tv {
  size: readonly [number, number, number];
  corner: number;
  body: Material;
  top: Material;
  ink: Material;
  /** the word on the lid: its height, how far right of the middle, how far towards the front, and its ink */
  word?: readonly [number, number, number, Material];
  /** the status light on the front: how far right and how high */
  lamp: readonly [number, number];
  back: readonly Part[];
  labels: readonly Label[];
  /** the underside: the pad, the ring of air slots, and the lines of lettering on it */
  pad: Material;
  /** the pad is a rounded square covering nearly the whole underside, not a disc */
  mat?: boolean;
  slots?: boolean;
  under?: readonly string[];
  underInk?: Material;
  /** a raised foot under the case, this high */
  foot?: number;
}

const DESIGNED = "Designed by Apple in California  Assembled in China  Model ";

const SECOND: Tv = {
  size: [98, 98, 23], corner: 21, body: "plastic-gloss", top: "matte-black", ink: "console-silver", word: [21, 10.7, 0, "appletv-gloss"], lamp: [24, 6],
  back: [["mains", -29.5, 8.5], ["hdmi", -5.2, 12], ["micro", -5, 4.8], ["optical", 15.5, 9.5], ["net", 33, 9.5]],
  labels: [["~", -30, 17.6, 4], ["HDMI", -5.4, 17.6, 2.2], ["usb-sign", 2, 4.8, 3.4], ["Optical Audio", 15.8, 17.6, 2.2], ["<··>", 33.6, 17.6, 2.2]],
  pad: "appletv-pad", underInk: "black-glass",
  under: [`${DESIGNED}A1378  EMC 2411  100-240V~ 50-60Hz 0.3A`, "Complies with the Canadian ICES-003 Class B specifications.  FCC ID: BCGA1378  IC: 579C-A1378"],
};
// the third is the second outside; no photograph shows its underside's lettering clearly enough to copy it
const THIRD: Tv = { ...SECOND, under: undefined };

const HD: Tv = {
  size: [98, 98, 35], corner: 21, body: "plastic-gloss", top: "matte-black", ink: "console-silver", word: [21, 10.7, 0, "appletv-gloss"], lamp: [24, 7],
  back: [["mains", -24.5, 8.5], ["usb-c", 0.5, 16.5], ["hdmi", 0.5, 8], ["net", 24.5, 10]],
  labels: [["~", -25, 15, 4], ["usb-sign", 0.5, 22, 3.6], ["HDMI", 0.5, 12.4, 2.2], ["<··>", 25, 18.4, 2.2]],
  pad: "rubber-grey", underInk: "console-silver",
  under: [`${DESIGNED}A1625  EMC 2907  100-240V~ 50-60Hz 1A`, "CAN ICES-3 (B)/NMB-3(B)  FCC ID: BCGA1625  IC: 579C-A1625"],
};

const FOUR: Tv = {
  ...HD,
  back: [["mains", -24.5, 9], ["hdmi", 0.5, 9], ["net", 24.5, 11]],
  labels: [["~", -25, 15.5, 4], ["HDMI", 0.5, 15, 2.2], ["<··>", 25, 19.5, 2.2]],
  slots: true,
  under: [`${DESIGNED}A1842  100-240V~ 50-60Hz 1A 15W`, "FCC ID: BCGA1842  IC ID: 579C-A1842  CAN ICES-3 (B)/NMB-3(B)  EMC 3124"],
};
const FOUR_TWO: Tv = { ...FOUR, under: [`${DESIGNED}A2169  100-240V~ 50-60Hz 1A 15W`, "EMC 3111  5GHz (W52, W53): Indoor Use Only"] };
// The third 4K is smaller and lower, stands on a narrower foot, has the network socket in the middle and no word on its lid (the real one has only the maker's picture there) or over its sockets.
const FOUR_THREE: Tv = {
  size: [93, 93, 31], corner: 20, body: "plastic-gloss", top: "matte-black", ink: "console-silver", lamp: [0, 12.3], foot: 2.8,
  back: [["mains", -23.8, 16.5], ["net", 0, 16.5], ["hdmi", 22.8, 16.5]],
  labels: [], pad: "rubber-grey", slots: true,
};

/** The first Apple TV: a wide aluminium slab with all its picture and sound sockets in a row behind. */
const FIRST: Tv = {
  size: [197, 197, 28], corner: 24, body: "appletv-alu", top: "appletv-lid", ink: "plastic-white", word: [38, 20, -5, "plastic-white"], lamp: [82, 9],
  back: [["mains", -75, 13], ["usb", -63.5, 13], ["net", -49.5, 13], ["hdmi", -30, 13], ["rca", -11, 13, "print-red"], ["rca", 6, 13, "plastic-blue"], ["rca", 23.5, 13, "button-green"], ["rca", 42, 13, "plastic-white"], ["rca", 58, 13, "print-red"], ["optical", 75, 13]],
  labels: [["~", -75, 23.5, 4], ["usb-sign", -63.5, 23.5, 3.6], ["<··>", -49.5, 23.5, 2.4], ["screen-sign", -30, 23.5, 3], ["video", 6, 23.5, 2.6], ["left-sign", 40, 23.5, 3], ["audio", 50, 23.5, 2.6], ["right-sign", 60, 23.5, 3], ["optical", 75, 24.6, 2.3], ["audio", 75, 21.6, 2.3]],
  pad: "appletv-pad", mat: true,
};

function sign(what: string, ink: Material, high: number, at: ReturnType<typeof place>): Piece[] {
  const h = high / 2;
  const draw = (lines: readonly (readonly Point[])[]) => [strokes(ink, lines, high * 0.1, at, { only: "mesh" }, 0.05)];
  if (what === "usb-sign") return draw([[[0, -h], [0, h]], [[-h * 0.3, h * 0.6], [0, h], [h * 0.3, h * 0.6]], [[0, -h * 0.15], [-h * 0.5, h * 0.2], [-h * 0.5, h * 0.55]], [[0, -h * 0.45], [h * 0.5, -h * 0.1], [h * 0.5, h * 0.3]], [[-h * 0.2, -h], [h * 0.2, -h]]]);
  if (what === "screen-sign") return draw([[[-h * 1.4, -h * 0.8], [h * 1.4, -h * 0.8], [h * 1.4, h * 0.8], [-h * 1.4, h * 0.8], [-h * 1.4, -h * 0.8]]]);
  if (what === "left-sign" || what === "right-sign") {
    const ring = Array.from({ length: 17 }, (_, i): Point => [h * Math.cos((i * Math.PI) / 8), h * Math.sin((i * Math.PI) / 8)]);
    return [...draw([ring]), ...printed(ink, what === "left-sign" ? "L" : "R", high * 0.55, at, { only: "mesh" })];
  }
  return printed(ink, what, high, at, { only: "mesh" });
}

const appleTv = (tv: Tv): (() => Gadget) => () => {
  const [w, d, h] = tv.size;
  const low = tv.foot ?? 0;
  const outline = roundRect(w, d, tv.corner, 8);
  const ring = (y: number, by = 0) => atHeight(inset(outline, by), y);
  const rings = [ring(low, 2.4), ring(low + 0.8, 0.9), ring(low + 2.2), ring(h - 1.8), ring(h - 0.5, 0.7), ring(h, 1.9)];
  const back = facing.back(0, 0, -d / 2);
  const under = (y: number, z = 0) => facing.bottom(0, y, z);
  const slot = (i: number): Point[] => {
    const arc = (r: number): Point[] => Array.from({ length: 7 }, (_, k): Point => {
      const a = ((i * 45 + 8 + k * 4.8) * Math.PI) / 180;
      return [r * Math.cos(a), r * Math.sin(a)];
    });
    return [...arc(w * 0.425), ...arc(w * 0.455).reverse()];
  };
  return {
    pieces: [
      solid(tv.body, skin(rings, 40), place(), { weight: 1.8 }),
      sheet(tv.top, inset(outline, 2.1), facing.top(0, h, 0), { weight: 0.7 }),
      ...(low ? [solid("rubber-grey", skin([ring(0, 14), ring(low * 0.5, 9), ring(low + 0.1, 5)], 40), place(), { weight: 0.8 })] : []),
      // the pad under the foot, and the air slots round it
      sheet(tv.pad, tv.mat ? inset(outline, 9) : circle(w * 0.405, 56), under(0), { weight: 0.6, lift: 0.1 }),
      ...(tv.slots ? Array.from({ length: 8 }, (_, i) => sheet("hole", slot(i), under(0), { weight: 0.4, lift: low ? 0.12 : 0.2 })) : []),
      ...(tv.under ?? []).flatMap((line, i) => printed(tv.underInk ?? "console-silver", line, 1.25, under(-0.14, -w * 0.23 - i * 2.4), { wide: Math.min(w * 0.54, line.length * 0.6), weight: 0.12, only: "mesh" })),
      ...(tv.word ? printed(tv.word[3], "tv", tv.word[0], facing.top(tv.word[1], h, tv.word[2]), { heavy: true }) : []),
      ...tv.labels.flatMap(([what, x, y, high]) => sign(what, tv.ink, high, back.clone().multiply(place(x, y, 0)))),
      sheet("led-white", circle(0.8, 10), facing.front(tv.lamp[0], tv.lamp[1], d / 2), { weight: 0.3, lift: 0.1 }),
      ...tv.back.flatMap((p) => socket(p, back.clone().multiply(place(p[1], p[2], 0)))),
    ],
    prints: [{ id: "top", at: [0, h + 0.1, tv.word ? d * 0.27 : 0], turn: [-90, 0, 0], w: w * 0.4, h: d * 0.18 }],
  };
};

export const APPLE_TV_GADGETS: Readonly<Record<string, () => Gadget>> = {
  "apple-tv-1st-generation": appleTv(FIRST),
  "apple-tv-2nd-generation": appleTv(SECOND),
  "apple-tv-3rd-generation": appleTv(THIRD),
  "apple-tv-hd": appleTv(HD),
  "apple-tv-4k-1st-generation": appleTv(FOUR),
  "apple-tv-4k-2nd-generation": appleTv(FOUR_TWO),
  "apple-tv-4k-3rd-generation": appleTv(FOUR_THREE),
};
