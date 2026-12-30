// Psion's two Organisers, the Series 3, 5 and Revo, Compaq's iPAQ H3600, Apple's eMate 300 and Sony's Walkman WM-20 and WM-DD, drawn from
// photographs. Upright ones are in millimetres across from the middle and up from the foot; open ones across, up from the table and towards the viewer.
import type { Material } from "../kit.ts";
import { type Gadget, type Piece, place, type Point, sheet, stud } from "../solid.ts";
import { back, front, top } from "./consoles-later.ts";
import { panel } from "./computers-retro.ts";
import { plate } from "./flat-shell.ts";
import { smooth } from "./phone-parts.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const word = (ink: Material, text: string, high: number, x: number, y: number, z: number) => printed(ink, text, high, front(x, y, z), { only: "mesh" });
const shell = (mat: Material, outline: readonly Point[], t: number, edge = 3) => body(mat, outline, -t, 0, { front: edge / 2, back: edge, steps: 3 }, place(), { plain: true });
/** A plan on a flat top: across, and how far towards the viewer. */
export const soft = (x: number, z: number, w: number, d: number, r: number | readonly [number, number, number, number]): Point[] => plate(x - w / 2, -z - d / 2, x + w / 2, -z + d / 2, r, 8);
export const laid = (mat: Material, plan: readonly Point[], y0: number, y1: number, edge = 1.2) => body(mat, plan, y0, y1, { front: edge, back: Math.min(edge, 0.8), steps: 2 }, top(0, 0, 0), { plain: true });

/** A key of an upright face: proud in the mesh, a flat mark in the drawing. */
function key(mat: Material, name: string, x: number, y: number, w: number, h: number, text = "", ink: Material = "console-white", r = 1): Piece[] {
  const press = { press: { names: [name], travel: 0.8 } };
  return [
    body(mat, plate(x - w / 2, y - h / 2, x + w / 2, y + h / 2, Math.min(r, h / 2 - 0.05), 3), -0.5, 1.8, { front: 0.6, back: 0.1, steps: 1 }, place(), { ...press, only: "mesh" }),
    sheet(mat, plate(x - w / 2, y - h / 2, x + w / 2, y + h / 2), front(0, 0, 1.8), { weight: 0.3, only: "drawing", ...press }),
    ...(text ? word(ink, text, Math.min(h * 0.55, (w / text.length) * 1.2), x, y, 1.85) : []),
  ];
}

/** Rows of small keys on a flat top: each word is a key, `name:units` a wider one, `_units` a gap. */
export function deck(mat: Material, ink: Material, rows: readonly string[], left: number, back_: number, unit: number, pitch: number, y: number, high = 1.6, words: Readonly<Record<string, string>> = {}): Piece[] {
  return rows.flatMap((row, r) => {
    let from = left;
    const z = back_ + r * pitch;
    return row.split(" ").flatMap((token): Piece[] => {
      const [name, wide = "1"] = token.split(":");
      const units = name.startsWith("_") ? Number(name.slice(1)) : Number(wide);
      const x = from + (units * unit) / 2;
      from += units * unit;
      if (name.startsWith("_")) return [];
      const [w, d] = [units * unit - 1.8, pitch - 2];
      const press = { press: { names: [`${name}-${r}`], travel: 0.6 } };
      return [
        body(mat, plate(x - w / 2, -z - d / 2, x + w / 2, -z + d / 2, 1, 2), y - 0.4, y + high, { front: 0.5, back: 0.1, steps: 1 }, top(0, 0, 0), { ...press, only: "mesh" }),
        sheet(mat, soft(x, z, w, d, 0), top(0, y + high, 0), { weight: 0.3, only: "drawing", ...press }),
        ...(name.length < 2 || words[name] ? printed(ink, words[name] ?? name.toUpperCase(), Math.min(4.2, d * 0.55) * ((words[name]?.length ?? 1) > 1 ? 0.6 : 1), top(x, y + high + 0.15, z), { only: "mesh" }) : []),
      ];
    });
  });
}

function organiser(two: boolean): Gadget {
  const case_ = two ? "console-brown" : "console-mist";
  const letters = ["ABCDEF", "GHIJKL", "MNOPQR", "STUVWX"];
  return {
    pieces: [
      shell(case_, plate(-37, 0, 37, 116, [8, 2, 2, 8], 8), 24, 4),
      // the head with the glass, a little wider than the case
      body("console-night", plate(-40, 108, 40, 144, [3, 6, 6, 3], 8), -27, 1.6, { front: 1.5, back: 3, steps: 3 }, place(), { plain: true }),
      ...(two ? [] : [110.5, 139.5].map((y) => panel("console-peach", 0, y, 1.6, 79, 1, 0.3, 0.2))),
      panel("console-silver", 0, two ? 123 : 121, 1.6, 66, two ? 24 : 20, 2, 0.3), panel("lcd-pale", 0, two ? 123 : 121, 1.6, 58, two ? 17 : 13, 1, 0.5),
      ...word("console-white", two ? "PSION ORGANISER II" : "PSION ORGANISER", 4.6, 0, 139, 1.9),
      // the keyboard's panel and its keys
      panel(two ? "console-pitch" : "console-slate", 0, 66, 0, 68, 80, 3, 0.15),
      ...key("console-night", "on", -26.5, 99, 9, 5.6, "ON", "console-orange"), ...key("console-night", "mode", -15.5, 99, 9, 5.6, "MODE", "console-orange"),
      ...["SAVE", "FIND"].flatMap((name, i) => key("console-night", name.toLowerCase(), -4.5 + i * 11, 99, 9, 5.6, name)),
      ...["left", "right"].flatMap((name, i) => key("console-night", name, 17.5 + i * 9.5, 99, 8, 5.6, "")),
      ...letters.flatMap((row, r) => [...row].flatMap((c, i) => key(two ? "console-coal" : "console-night", c.toLowerCase(), -27 + i * 10.8, 88 - r * 11, 8.6, 6, c, two ? "console-cream" : "console-white"))),
      ...key("console-night", "shift", -27, 44, 8.6, 6, "SHIFT", "console-yellow"), ...key("console-night", "y", -16.2, 44, 8.6, 6, "Y"), ...key("console-night", "z", -5.4, 44, 8.6, 6, "Z"),
      ...["SPACE", "DEL", "EXE"].flatMap((name, i) => key("console-night", name.toLowerCase(), 5.4 + i * 10.8, 44, 8.6, 6, name, i === 2 ? "console-orange" : "console-white")),
      // the slide of the pocket below, and the grooves of the sides
      body("console-night", plate(-8, 8, 8, 28, 2, 4), -0.5, 1.4, { front: 0.6, back: 0.2 }, place(), { press: { names: ["slide"], travel: 0.8 } }),
      panel("console-grey", 0, 18, 1.4, 8, 1.4, 0.5, 0.2),
      ...[-1, 1].map((i) => sheet("console-pitch", [[-0.8, -44], [0.8, -44], [0.8, 44], [-0.8, 44]], front(i * 35, 58, 0), { weight: 0.3, lift: 0.3 })),
      sheet("console-night", plate(-30, 10, 30, 96, 4, 3), back(0, 0, -24.1), { weight: 0.5, lift: 0.1 }),
      ...printed("console-silver", "PSION", 9, back(0, 80, -24.3), { only: "mesh" }),
    ],
  };
}

const lidAt = (h: number, hinge: number, lean: number) => place(0, h, hinge, -lean, 0, 0);
/** A flat piece on the lid's face: across, and up the lid. */
const onLid = (mat: Material, lid: ReturnType<typeof place>, x: number, y: number, w: number, h: number, r: number, lift: number, only?: "mesh") => sheet(mat, plate(x - w / 2, y - h / 2, x + w / 2, y + h / 2, r, 6), lid, { weight: only ? 0 : 0.5, lift, only });

interface Folder {
  size: [number, number, number];
  case: Material;
  trim: Material;
  keys: Material;
  ink: Material;
  lcd: [number, number];
  name: string;
  round: number;
}
function folder({ size: [w, d, t], case: mat, trim, keys, ink, lcd: [sw, sh], name, round }: Folder): Gadget {
  const hinge = -d / 2 + 8;
  const lid = lidAt(t + 1, hinge, 20);
  const high = d - 6;
  const unit = (w - 16) / 13;
  return {
    pieces: [
      laid(mat, soft(0, 0, w, d, round), 1, t, 3),
      // the hinge barrel
      laid(trim, soft(0, hinge, w - 26, 10, 4.5), t - 3, t + 4, 3),
      sheet("console-pitch", soft(0, 5, w - 10, d - 24, 4), top(0, t, 0), { weight: 0.5, lift: 0.1 }),
      ...deck(keys, ink, ["1 2 3 4 5 6 7 8 9 0 - = del:1.4", "tab:1.3 Q W E R T Y U I O P enter:2.1", "_0.4 caps:1.2 A S D F G H J K L ' _1.8", "shift:2 Z X C V B N M , . up shift:1.4", "_1 ctrl fn menu space:5.4 left down right"], -w / 2 + 6.2, -d / 2 + 24, unit, (d - 30) / 5, t + 0.1),
      body(mat, plate(-w / 2, 2, w / 2, high, [2, round, round, 2], 8), -7, 0, { front: 1.5, back: 2.5, steps: 3 }, lid, { plain: true }),
      onLid(trim, lid, 0, high / 2 + 2, w - 10, high - 12, 4, 0.2),
      onLid("console-night", lid, 0, high / 2 + 4, sw + 6, sh + 6, 2, 0.4),
      onLid("lcd-pale", lid, 0, high / 2 + 4, sw, sh, 1, 0.6),
      ...printed(ink, name, 4.4, lid.clone().multiply(place(-w / 2 + 30, high - 4.5, 0.8)), { only: "mesh" }),
      ...printed(ink, "PSION", 4.4, lid.clone().multiply(place(w / 2 - 22, high - 4.5, 0.8)), { only: "mesh" }),
      ...[-1, 1].map((i) => stud("rubber", 4, 1, 0.3, place(i * (w / 2 - 12), 1, d / 2 - 12, 90, 0, 0), { only: "mesh" }, 14)),
    ],
  };
}

export const psionSeriesThree = () => folder({ size: [165, 85, 12], case: "console-coal", trim: "console-night", keys: "console-pale", ink: "console-white", lcd: [126, 42], name: "SERIES 3", round: 8 });
export const psionSeriesFive = () => folder({ size: [170, 90, 13], case: "console-slate", trim: "console-mist", keys: "console-night", ink: "console-white", lcd: [132, 50], name: "SERIES 5", round: 12 });
export const psionRevo = () => folder({ size: [157, 79, 10], case: "case-ink", trim: "console-slate", keys: "console-mist", ink: "console-night", lcd: [118, 40], name: "Revo", round: 18 });

export function ipaq(): Gadget {
  const face = "console-silver";
  // the body narrows to a round foot
  const side: Point[] = [[0, 0], [18, 1.5], [31, 8], [37, 22], [38.5, 45], [40.5, 90], [41.5, 120], [39, 129], [28, 132.5], [0, 133]];
  const outline = smooth([...side, ...side.slice(1, -1).map(([x, y]): Point => [-x, y]).reverse()], 3);
  const inner = outline.map(([x, y]): Point => [x * 0.86, 3 + y * 0.955]);
  return {
    pieces: [
      shell("console-night", outline, 16, 6),
      body(face, inner, -1, 0.8, { front: 0.8, back: 0.1, steps: 2 }, place(), { plain: true }),
      // the screen, the speaker above it and the maker's name
      panel("console-night", 0, 79, 0.8, 63, 82, 4, 0.2), panel("hole", 0, 79, 0.8, 57, 76, 1, 0.4),
      ...[-6, -3, 0, 3, 6].map((x) => panel("console-night", x, 125, 0.8, 1.6, 6, 0.6, 0.3)),
      ...word("console-night", "COMPAQ", 5.4, 0, 125 - 7.4, 1.1),
      panel("console-green", -22, 125, 0.8, 2.4, 2.4, 1.2, 0.3),
      // the pad and the four program keys
      stud("console-mist", 14, 1.8, 0.8, front(0, 20, 0.8), {}, 40), stud(face, 11.6, 3, 1.4, front(0, 20, 0.8), { press: { names: ["pad"], travel: 0.8 } }, 40),
      sheet("console-mist", [[-0.6, -8], [0.6, -8], [0.6, 8], [-0.6, 8]], front(0, 20, 3.9), { weight: 0.3, lift: 0.1 }), sheet("console-mist", [[-8, -0.6], [8, -0.6], [8, 0.6], [-8, 0.6]], front(0, 20, 3.9), { weight: 0.3, lift: 0.1 }),
      ...[["calendar", -26, 27], ["contacts", -20, 14], ["inbox", 20, 14], ["tasks", 26, 27]].flatMap(([name, x, y]) => [stud("console-mist", 4.4, 1.6, 0.6, front(x as number, y as number, 0.8)), stud("console-night", 3.4, 2.4, 0.8, front(x as number, y as number, 0.8), { press: { names: [name as string], travel: 0.6 } })]),
      // the ribs of the rubber sides, the record key and the stylus
      ...[-1, 1].flatMap((i) => Array.from({ length: 5 }, (_, k) => sheet("console-ash", [[-1.4, -0.8], [1.4, -0.8], [1.4, 0.8], [-1.4, 0.8]], front(i * 37.6, 64 + k * 7, 0), { weight: 0, lift: 0.2, only: "mesh" }))),
      body("console-grey", plate(-43, 88, -39, 108, 1.5, 3), -10, -4, { front: 0.6, back: 0.6 }, place(), { press: { names: ["record"], travel: 0.6 } }),
      body("console-grey", plate(26, 128, 31, 136, 2, 4), -12, -7, { front: 0.8, back: 0.8 }, place(), { press: { names: ["stylus"], travel: 2 } }),
      ...printed("console-mist", "iPAQ", 9, back(0, 84, -16.2), { only: "mesh" }),
    ],
  };
}

export function eMate(): Gadget {
  const teal = "console-emate";
  const h = 34;
  const half: Point[] = [[0, -96], [60, -97], [112, -92], [140, -74], [150, -40], [152, 20], [148, 62], [134, 84], [110, 92], [76, 86], [42, 92], [0, 100]];
  const outline = smooth([...half, ...half.slice(1, -1).map(([x, z]): Point => [-x, z]).reverse()].map(([x, z]): Point => [x, -z]), 4);
  const lid = lidAt(h - 2, -80, 16);
  const cap_: Point[] = smooth([[0, 4], [104, 4], [118, 14], [122, 60], [126, 120], [122, 160], [108, 176], [60, 186], [0, 190], [-60, 186], [-108, 176], [-122, 160], [-126, 120], [-122, 60], [-118, 14], [-104, 4]], 4);
  return {
    pieces: [
      body(teal, outline, 2, h, { front: 11, back: 4, steps: 3 }, top(0, 0, 0), { plain: true }),
      // the keyboard in its dark tray, the pen's groove and the speaker slots
      sheet("console-pitch", soft(0, 30, 254, 96, 10), top(0, h, 0), { weight: 0.6, lift: 0.1 }),
      ...deck("console-coal", "console-white", ["esc 1 2 3 4 5 6 7 8 9 0 - del:1.6", "tab:1.4 Q W E R T Y U I O P [ ] _0.2", "caps:1.7 A S D F G H J K L ; return:1.9", "shift:2.2 Z X C V B N M , . shift:2.2 _0.2", "ctrl:1.2 alt cmd:1.2 space:6.2 left down up right"], -122, -8, 17.9, 18, h + 0.2),
      laid("console-night", soft(0, -38, 190, 14, 6), h - 3, h + 0.6, 1),
      laid("console-ash", soft(-6, -38, 150, 6, 3), h - 1, h + 4, 2.4),
      ...Array.from({ length: 16 }, (_, i) => sheet("hole", soft(70 + i * 3.6, -56, 1.6, 9, 0.6), top(0, h + 0.1, 0), { weight: 0, lift: 0.1, only: "mesh" })),
      // the lid with its round crown, the screen and the name under it
      body(teal, cap_, -13, 0, { front: 4, back: 6, steps: 3 }, lid, { plain: true }),
      onLid("console-night", lid, 0, 102, 196, 148, 10, 0.3),
      onLid("lcd-pale", lid, 0, 106, 166, 120, 2, 0.5),
      ...printed("console-silver", "Newton", 9, lid.clone().multiply(place(0, 36, 0.8)), { only: "mesh" }),
      ...printed("console-silver", "eMate 300", 7, lid.clone().multiply(place(70, 16, 0.6)), { only: "mesh" }),
      // the hinge rod
      laid("console-night", soft(0, -80, 210, 14, 7), h - 6, h + 3, 4),
    ],
  };
}
export function walkmanWm20(): Gadget {
  const blue = "console-blue";
  const [w, h, t] = [112, 76, 22];
  return {
    pieces: [
      body(blue, plate(-w / 2, 0, w / 2, h, 5, 8), -t, 0, { front: 1.6, back: 1.6, steps: 3 }, place(), { plain: true }),
      // the name plate across the top
      panel("console-silver", 0, h - 11, 0, w - 8, 15, 1.5, 0.2),
      ...word("console-night", "SONY", 6.4, -30, h - 11, 0.5), ...word("console-blue", "WALKMAN", 6.4, 20, h - 11, 0.5),
      // the window of the door with the two reels behind it
      panel("console-silver", 0, 28, 0, 88, 42, 17, 0.2), panel("console-night", 0, 28, 0, 82, 36, 15, 0.4),
      panel("console-silver", 0, 28, 0, 22, 34, 1.5, 0.55), panel("console-night", 0, 28, 0, 14, 28, 1, 0.7),
      ...[-25, 25].flatMap((x) => [stud("console-white", 12.6, 0.8, 0.3, front(x, 28, 0.6), {}, 40), stud("hole", 5.6, 1.1, 0.2, front(x, 28, 0.6), {}, 32), ...[0, 60, 120].map((turn) => sheet("console-white", [[-5, -0.9], [5, -0.9], [5, 0.9], [-5, 0.9]], front(x, 28, 1.75).multiply(place(0, 0, 0, 0, 0, turn)), { weight: 0, lift: 0.1, only: "mesh" }))]),
      // the keys along the top edge and the sockets in the side
      ...["stop", "rewind", "forward", "play"].map((name, i) => body("console-silver", plate(-6 + i * 13, h - 1, 5 + i * 13, h + 3.4, 1.4, 4), -16, -6, { front: 0.8, back: 0.8 }, place(), { press: { names: [name], travel: 1 } })),
      stud("console-night", 3.6, 3, 1, place(-38, h + 0.5, -11, -90, 0, 0)),
      ...[-1, 1].map((i) => sheet("console-night", [[-7, -2.4], [7, -2.4], [7, 2.4], [-7, 2.4]], place(i * (w / 2 + 0.2), 40, -t / 2, 0, i * 90, 0), { weight: 0.4, lift: 0.2 })),
      stud("hole", 2.6, 1, 0.2, place(w / 2 + 0.4, 58, -t / 2, 0, 90, 0)),
      sheet("console-silver", plate(-48, 8, 48, 68, 3, 4), back(0, 0, -t - 0.1), { weight: 0.5, lift: 0.1 }),
      ...printed("console-night", "WM-20", 5, back(0, 38, -t - 0.3), { only: "mesh" }),
    ],
  };
}

export function walkmanDd(): Gadget {
  const dark = "console-brown";
  const [w, h, t] = [80, 117, 29];
  const lean = 36;
  /** A slanted well with its keys, about (x, y). */
  const well = (x: number, y: number, long: number) => {
    const frame = front(x, y, 0).multiply(place(0, 0, 0, 0, 0, lean));
    return { frame, pieces: [sheet("console-pitch", plate(-long / 2, -7, long / 2, 7, 6.8, 8), frame, { weight: 0.6, lift: 0.25 })] };
  };
  const [seek, play, stop] = [well(8, 93, 30), well(6, 76, 28), well(27, 72, 28)];
  const pill = (frame: ReturnType<typeof place>, x: number, long: number, name: string) => body("console-silver", plate(x - long / 2, -4.6, x + long / 2, 4.6, 4.4, 8), -0.5, 2.6, { front: 1.4, back: 0.2, steps: 2 }, frame, { press: { names: [name], travel: 1 } });
  return {
    pieces: [
      body(dark, plate(-w / 2, 0, w / 2, h, 6, 8), -t, 0, { front: 2, back: 2, steps: 3 }, place(), { plain: true }),
      ...seek.pieces, ...play.pieces, ...stop.pieces,
      stud("console-silver", 3.4, 2.6, 1, seek.frame.clone().multiply(place(-7, 0, 0)), { press: { names: ["rewind"], travel: 0.8 } }), stud("console-silver", 3.4, 2.6, 1, seek.frame.clone().multiply(place(7, 0, 0)), { press: { names: ["forward"], travel: 0.8 } }),
      pill(play.frame, 0, 22, "play"), stud("console-green", 2.8, 1, 0.4, play.frame.clone().multiply(place(-7, 0, 2.6)), { only: "mesh" }),
      ...printed("console-night", "PLAY", 3.4, play.frame.clone().multiply(place(3, 0, 3)), { only: "mesh" }),
      pill(stop.frame, 0, 22, "stop"), ...printed("console-night", "STOP", 3.4, stop.frame.clone().multiply(place(0, 0, 3)), { only: "mesh" }),
      stud("console-red", 2.2, 1.4, 0.5, front(31, 89, 0)), ...word("console-silver", "BATTERY", 2.8, 16, 85, 0.4),
      ...[2, 34].map((x) => stud("console-night", 2.4, 1, 0.4, front(x, h - 7, 0))),
      ...word("console-white", "SONY", 8, -21, h - 11, 0.4),
      ...word("console-white", "WALKMAN DD", 8.4, 0, 9, 0.4),
      // the door on the right side and the sockets on the top
      sheet("console-pitch", [[-11, -40], [11, -40], [11, 40], [-11, 40]], place(w / 2 + 0.2, 56, -t / 2, 0, 90, 0), { weight: 0.5, lift: 0.2 }),
      ...[-24, -10].map((x) => stud("hole", 2.4, 1, 0.2, place(x, h + 0.2, -t / 2, -90, 0, 0))),
      stud("console-silver", 5, 2.4, 0.8, place(22, h - 0.5, -t / 2, -90, 0, 0)),
      sheet("console-night", plate(-32, 10, 32, 104, 3, 4), back(0, 0, -t - 0.1), { weight: 0.5, lift: 0.1 }),
    ],
  };
}

export const PDA_HANDHELDS = {
  "psion-organiser": () => organiser(false),
  "psion-organiser-ii": () => organiser(true),
  "psion-series-3": psionSeriesThree,
  "psion-series-5": psionSeriesFive,
  "psion-revo": psionRevo,
  "compaq-ipaq-h3600": ipaq,
  "emate-300": eMate,
  "sony-wm-20": walkmanWm20,
  "sony-wm-dd": walkmanDd,
};
