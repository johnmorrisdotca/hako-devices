// Kobo's first eReader, Apple's second remote, its iSight camera and its first scanner, drawn from photographs. Sizes are in millimetres.
import { circle, type Gadget, type Piece, place, type Point, sheet, stud, wire } from "../solid.ts";
import { panel } from "./computers-retro.ts";
import { faced, press } from "./consoles-nine.ts";
import { back, feet, front, slab, sockets, top } from "./consoles-later.ts";
import { plate } from "./flat-shell.ts";
import { soft } from "./handhelds-pda.ts";
import { body } from "./pocket-parts.ts";

export function koboReader(): Gadget {
  const cream = "console-cream";
  const [w, h] = [120, 184];
  /** A line of the quilting across the back, from one point to another. */
  const stitch = ([x0, y0]: Point, [x1, y1]: Point) => sheet("console-buff", plate(-Math.hypot(x1 - x0, y1 - y0) / 2, -0.35, Math.hypot(x1 - x0, y1 - y0) / 2, 0.35, 0), back((x0 + x1) / 2, (y0 + y1) / 2, -10.1).multiply(place(0, 0, 0, 0, 0, -(Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI)), { weight: 0, lift: 0.1, only: "mesh" });
  const quilt = [-3, -2, -1, 0, 1, 2, 3].flatMap((i) => [1, -1].map((way): [Point, Point] => {
    const at = 92 + i * 40;
    const clip = (x: number): Point => [x, at + way * x];
    const [a, b] = [clip(-56), clip(56)];
    const trim = ([x, y]: Point): Point => (y > 178 ? [(178 - at) / way, 178] : y < 6 ? [(6 - at) / way, 6] : [x, y]);
    return [trim(a), trim(b)];
  })).filter(([[x0], [x1]]) => Math.abs(x0) <= 57 && Math.abs(x1) <= 57);
  return {
    pieces: [
      body(cream, plate(-w / 2, 0, w / 2, h, 8, 8), -10, 0, { front: 1.6, back: 4, steps: 4 }, place(), { plain: true }),
      panel("console-grey", 0, 101, 0, 94, 122, 1, 0.2), panel("calc-panel", 0, 101, 0, 91, 119, 0.6, 0.4),
      panel("console-pale", 17, 112, 0, 56, 42, 0.4, 0.55),
      ...["DOROTHY", "AND THE", "WIZARD", "IN OZ"].flatMap((word, i) => faced("console-night", word, 5, 14, 126 - i * 7.4, 0.3)),
      ...faced("console-night", "L. Frank Baum", 3.4, 14, 95, 0.3),
      ...faced("console-night", "kobo", 9, 0, 174, 0),
      // the four keys down the left edge and the blue pad under the glass
      ...["HOME", "MENU", "DISPLAY", "BACK"].flatMap((word, i): Piece[] => [...faced("console-grey", word, 2.4, -50, 62 - i * 11, 0), body("console-pale", plate(-w / 2 - 1, 59.4 - i * 11, -w / 2 + 2.4, 64.6 - i * 11, 1.2, 3), -6, -2, { front: 0.6, back: 0.6 }, place(), press(word.toLowerCase()))]),
      body("calc-blue", plate(21, 11, 46, 34, 7, 8), 0, 2.6, { front: 1.4, back: 0.2 }, place(), press("direction")),
      ...quilt.map(([from, to]) => stitch(from, to)),
      ...sockets("mini-usb", [place(0, -0.2, -5, 90, 0, 0)]),
      ...sockets("sd", [place(-20, h + 0.2, -5, -90, 0, 0)]),
      slab("console-pale", soft(34, -5, 14, 3.6, 1.6), h - 1, h + 1.4, 0.6, press("power")),
    ],
  };
}

export function appleRemoteSecond(): Gadget {
  const [w, h] = [34.5, 119.4];
  const alu = "console-silver";
  return {
    pieces: [
      // the aluminium wand, flat on its face and rounded off behind
      body(alu, plate(-w / 2, 0, w / 2, h, 8, 10), -8.3, 0, { front: 0.9, back: 5.4, steps: 7 }, place(), { plain: true }),
      stud("hole", 14.2, 0.3, 0, front(0, 90, 0), {}, 56),
      stud("console-night", 13.6, 1.2, 0.5, front(0, 90, 0), press("direction"), 56),
      stud("console-pale", 6.6, 1.5, 0.2, front(0, 90, 0), {}, 40), stud(alu, 6, 1.9, 0.6, front(0, 90, 0), press("select"), 40),
      ...([[0, 10], [10, 0], [0, -10], [-10, 0]] as const).map(([x, y]) => stud("console-white", 0.8, 1.4, 0.1, front(x, 90 + y, 0), { only: "mesh" }, 8)),
      ...[63, 45].flatMap((y, i): Piece[] => [stud("hole", 7.6, 0.3, 0, front(0, y, 0), {}, 36), stud("console-night", 7, 1.2, 0.5, front(0, y, 0), press(i ? "play-pause" : "menu"), 36)]),
      ...faced("console-white", "MENU", 2.8, 0, 63, 0.8), ...faced("console-white", "▶∣∣", 3.2, 0, 45, 0.8),
      sheet("console-night", plate(-9, -2.4, 9, 2.4, 2.4), top(0, h + 0.1, -4), { weight: 0.5, lift: 0.1 }),
      stud("console-pale", 2.8, 0.4, 0.1, back(0, 14, -8.4), {}, 20),
    ],
  };
}

export function iSight(): Gadget {
  const alu = "console-silver";
  const [y, r] = [78, 18];
  const along = (mat: Parameters<typeof stud>[0], radius: number, from: number, long: number, edge = 0.8) => stud(mat, radius, long, edge, front(0, y, from), {}, 56);
  return {
    pieces: [
      // the tube, its holes all round, the white cap behind and the lens in its black ring before
      along(alu, r, -44, 82, 1),
      ...Array.from({ length: 30 }, (_, i) => (i / 30) * 360).flatMap((turn, i) => Array.from({ length: 16 }, (_, k) => sheet("console-grey", circle(1.05, 6), place(0, y, -36 + k * 4 + (i % 2) * 2, 0, 0, -turn).multiply(top(0, r + 0.05, 0)), { weight: 0, lift: 0.02, only: "mesh" }))),
      along("console-white", r - 0.6, -52, 8, 3),
      along("console-pale", r + 0.3, 38, 3, 0.6), along("console-night", r - 2.4, 41, 2, 0.8),
      along("hole", 11.4, 41, 2.6, 0.4), along("calc-gloss", 8, 41, 3.6, 3), along("calc-lcd-black", 3.4, 41, 4.4, 2),
      stud("console-green", 1, 0.6, 0.2, front(10, y + 12.4, 42.6), {}, 10),
      // the clear post on its round foot
      body("console-white", plate(-8, 10, 8, y - r + 2, 5, 6), -9, 3, { front: 3, back: 3, steps: 3 }, place(), { plain: true }),
      body("clear-shell", plate(-6, 6, 6, 24, 3, 4), -7, 1, { front: 2, back: 2, steps: 2 }, place(), { plain: true }),
      stud("clear-shell", 31, 7, 2.4, top(0, 0, -3), {}, 56), stud("console-white", 12, 9, 2, top(0, 0, -3), {}, 36),
      wire("console-white", [[0, 34, -10], [0, 20, -22], [0, 4, -40], [-12, 3, -70], [-34, 3, -86]], 2.6, { weight: 0.8, trails: true }),
    ],
  };
}

export function appleScanner(): Gadget {
  const platinum = "console-buff";
  const [w, d, h] = [360, 560, 105];
  const z = d / 2;
  return {
    pieces: [
      body("console-tan", soft(0, 0, w - 10, d - 10, 8), 4, 20, { front: 1, back: 3, steps: 2 }, top(0, 0, 0), { plain: true }),
      body(platinum, soft(0, 0, w, d, 10), 20, h - 30, { front: 2, back: 2, steps: 3 }, top(0, 0, 0), { plain: true }),
      // the lid with its ridges running from the hinge to the front
      body(platinum, soft(0, 0, w - 2, d - 4, 10), h - 29, h, { front: 7, back: 0.6, steps: 4 }, top(0, 0, 0), { plain: true }),
      ...Array.from({ length: 13 }, (_, i) => slab(platinum, soft(-132 + i * 22, 26, 9, d - 130, 4), h - 1, h + 3, 2.4)),
      panel("console-grey", 0, h - 29.5, z, w - 16, 1.6, 0.4, 0.2),
      ...faced("console-grey", "Apple Scanner", 10, -110, 52, z),
      stud("console-green", 3.4, 2, 0.8, front(130, 50, z), {}, 16),
      ...[-110, 110].map((x) => slab("console-tan", soft(x, -z + 14, 44, 16, 4), h - 34, h - 8, 3)),
      ...sockets("scsi-50", [back(-60, 48, -z - 0.2), back(30, 48, -z - 0.2)]),
      ...sockets("mains-c14", [back(130, 48, -z - 0.2)]),
      slab("console-night", soft(96, -z - 1, 14, 6, 1.6), 38, 58, 1.4, press("power")),
      ...feet(w - 40, d - 50),
    ],
  };
}

export const FIRST_ODDMENTS = {
  "kobo-ereader": koboReader,
  "apple-remote-2nd-generation": appleRemoteSecond,
  "apple-isight-external": iSight,
  "apple-scanner": appleScanner,
};
