// Ericsson's plain bars of 1995 to 2000, one row each, written in millimetres: across from the middle line and down from the top of the body. The photographs are of each phone lying at an
// angle (data/drawn-from.json), so the sizes and places are estimates read from their proportions.
import type { Material } from "../kit.ts";
import type { Point } from "../solid.ts";
import type { Candybar } from "./candybar.ts";

interface Bar {
  /** Width, depth, height, and the radius of the corners at the top and foot. */
  size: readonly [w: number, d: number, h: number];
  round: readonly [top: number, foot: number];
  shell: Material;
  /** The face's plate round the keys, and the colour of the keys and their writing. */
  plate?: Material;
  cap: Material;
  ink: Material;
  /** The display's top, width and height; the name over or under it; where the earpiece is. */
  screen: readonly [top: number, w: number, h: number];
  word: readonly [y: number, ink: Material];
  ear: number;
  /** The top of the keys under the display. */
  keys: number;
}

function bar(b: Bar): Candybar {
  const [w, , h] = b.size;
  const [top, foot] = b.round;
  const half: Point[] = [[0, 0], [w / 2 - top, 0], [w / 2 - top * 0.3, top * 0.3], [w / 2, top], [w / 2, top + 6], [w / 2, h * 0.3], [w / 2, h / 2], [w / 2, h * 0.7], [w / 2, h - foot - 6], [w / 2, h - foot], [w / 2 - foot * 0.3, h - foot * 0.3], [w / 2 - foot, h], [0, h]];
  const [at, wide, tall] = b.screen;
  const k = b.keys;
  const step = (h - 9 - (k + 12)) / 3;
  return {
    size: b.size,
    from: [0, 0, h, w],
    half,
    shell: b.shell,
    cap: b.cap,
    ink: b.ink,
    plates: b.plate ? [[b.plate, [[0, k - 4], [w / 2 - 4, k - 4], [w / 2 - 3, k], [w / 2 - 3, h - 7], [w / 2 - 6, h - 4], [0, h - 4]], 0.3]] : undefined,
    trim: [["black-glass", [-wide / 2 - 2.5, at - 2.5, wide / 2 + 2.5, at + tall + 2.5, 2], 0.3]],
    lcd: [-wide / 2, at, wide / 2, at + tall, 0.8],
    screen: "lcd-grey",
    word: ["ERICSSON", 0, b.word[0], b.word[1], w * 0.42],
    holes: [-2.6, 0, 2.6].map((x) => [x - 0.6, b.ear - 2.4, x + 0.6, b.ear + 2.4, 0.6] as const),
    keys: {
      send: { at: [-w * 0.27, k, w * 0.26, 4.6], r: 0.5, sign: "send" },
      end: { at: [w * 0.27, k, w * 0.26, 4.6], r: 0.5, sign: "end" },
      c: { at: [0, k + 4.5, w * 0.2, 4], r: 0.5, sign: "c" },
    },
    numbers: { x: [-w * 0.27, 0, w * 0.27], y: [k + 12, k + 12 + step, k + 12 + step * 2, k + 12 + step * 3], w: w * 0.21, h: Math.min(6, step - 2), print: 2.3, high: 0.8, letters: "beside", r: 0.5 },
    antenna: [w * 0.29, 8, 22, "plastic-black"],
    back: { seam: 0.55 },
  };
}

export const ERICSSON_BARS: Readonly<Record<string, Candybar>> = {
  // 1995. A thick grey bar with a round earpiece and a small display high up.
  "ericsson-gh337": bar({ size: [49, 24, 130], round: [7, 6], shell: "shell-graphite", cap: "plastic-black", ink: "plastic-white", screen: [24, 28, 14], word: [119, "plastic-light-grey"], ear: 10, keys: 52 }),
  // 1997. A square-shouldered black bar with a yellow plate round its keys.
  "ericsson-ga628": bar({ size: [49, 23, 130], round: [4, 4], shell: "plastic-black", plate: "console-yellow", cap: "plastic-black", ink: "plastic-white", screen: [27, 30, 17], word: [21, "plastic-light-grey"], ear: 10, keys: 56 }),
  // 1998. The GA628's case in teal, with soft corners.
  "ericsson-a1018": bar({ size: [49, 23, 130], round: [6, 6], shell: "plastic-char", plate: "shell-nokia-teal", cap: "plastic-black", ink: "plastic-white", screen: [27, 30, 17], word: [21, "plastic-light-grey"], ear: 10, keys: 56 }),
  // 2000. A slimmer navy bar with a wider display.
  "ericsson-r320": bar({ size: [50, 17, 132], round: [12, 10], shell: "phone-navy", cap: "plastic-black", ink: "plastic-white", screen: [28, 34, 24], word: [20, "plastic-white"], ear: 10, keys: 64 }),
};
