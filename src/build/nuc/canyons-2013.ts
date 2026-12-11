// The first NUC kits, 2013 to 2016: the black boxes, silver under black glass, Skylake and Apollo Lake.
import type { Material } from "../kit.ts";
import { finned, GLOSS, longFlat, side, small, teeth } from "./shapes.ts";
import type { Faces, NucBody, NucBox, Socket } from "./types.ts";

// the first black boxes: their sockets at the back, one at the front
const first = (back: readonly Socket[], front: readonly Socket[], lid: Material = "plastic-grey"): NucBox =>
  small(116.6, 112, 39, "plastic-black", { h: 6, m: lid, edge: 2.2 }, { front, back }, { corner: 12, vents: { left: [side(30, 14)], right: [side(30, 14)] } });

// silver with a black glass lid, a dark window at the front: Haswell to Skylake
const silver = (W: number, D: number, H: number, sockets: Faces<Socket>, win = 66): NucBox =>
  small(W, D, H, "alu", GLOSS, sockets, {
    vents: { left: [side(H)], right: [side(H)], back: [teeth(H - 11, 14, 88)] },
    plates: { front: [{ x: 0, y: H * 0.44, w: win, h: Math.min(16, H * 0.42), r: 6, m: "plastic-gloss" }] },
  });

export const NUC_BODIES_2013: Readonly<Record<string, NucBody>> = {
  // 2013: first the black boxes
  "nuc-deep-canyon": first(
    [
      ["dc", -44, 16],
      ["usb-a", -24, 16],
      ["hdmi", -4, 16],
      ["hdmi", 16, 16],
      ["rj45", 38, 16],
    ],
    [
      ["usb-a", -28, 16],
      ["led", 40, 16],
    ],
  ),
  "nuc-box-canyon": first(
    [
      ["dc", -44, 16],
      ["usb-a", -24, 16],
      ["hdmi", -2, 16],
      ["dp-mini", 18, 16],
    ],
    [
      ["usb-a", -28, 16],
      ["led", 40, 16],
    ],
    "lid-red",
  ),
  "nuc-horse-canyon": first(
    [
      ["dc", -46, 16],
      ["usb-a", -28, 16],
      ["hdmi", -8, 16],
      ["dp-mini", 8, 16],
      ["dp-mini", 19, 16],
      ["rj45", 38, 16],
    ],
    [
      ["usb-blue", -28, 16],
      ["led", 40, 16],
    ],
  ),
  // 2013 and 2014: silver under black glass
  "nuc-forest-canyon": silver(
    116.6,
    112,
    51.5,
    {
      front: [
        ["usb-blue", -38, 20],
        ["ir", 24, 22],
      ],
      back: [
        ["audio", -42, 22],
        ["dc", -42, 11],
        ["hdmi", -20, 18],
        ["rj45", 2, 18],
        ["usb-a", 24, 22],
        ["usb-a", 24, 13],
      ],
      left: [["lock", 40, 12]],
    },
    60,
  ),
  "nuc-thin-canyon": finned(190, 116, 40, { n: 30, h: 18, along: "z", inset: 4 }, {
    front: [
      ["usb-blue", -70, 12],
      ["power", 76, 12],
      ["led", 62, 12],
    ],
    back: [
      ["dc", -78, 12],
      ["audio", -62, 12],
      ["usb-a", -46, 12],
      ["usb-a", -28, 12],
      ["rj45", -8, 12],
      ["vga", 18, 12],
      ["hdmi", 46, 12],
    ],
  }),
  "nuc-wilson-canyon-slim": silver(116.6, 112, 34.5, wilson(14), 44),
  "nuc-wilson-canyon-tall": silver(116.6, 112, 51.5, wilson(22), 44),
  // 2015: Broadwell and Braswell
  "nuc-rock-canyon-slim": silver(115, 111, 34.5, rock(13), 58),
  "nuc-rock-canyon-tall": silver(115, 111, 49, rock(20), 58),
  "nuc-maple-canyon": silver(
    115,
    111,
    49,
    {
      front: rock(20).front,
      top: rock(20).top,
      back: [
        ["dc", -44, 15],
        ["dp-mini", -24, 15],
        ["dp-mini", -12, 15],
        ["rj45", 6, 15],
        ["usb-blue", 28, 19],
        ["usb-blue", 28, 11],
      ],
    },
    58,
  ),
  "nuc-pinnacle-canyon": silver(115, 111, 52, braswell(), 60),
  // 2015 and 2016: Skylake and Apollo Lake
  "nuc-swift-canyon-slim": silver(115, 111, 32, swift(14), 46),
  "nuc-swift-canyon-tall": silver(115, 111, 48, swift(20), 46),
  "nuc-skull-canyon": longFlat(
    211,
    116,
    28,
    {
      front: [
        ["power", -84, 12],
        ["sd", -52, 12],
        ["usb-blue", -24, 12],
        ["usb-amber", -6, 12],
        ["audio", 10, 12],
        ["ir", 26, 12],
      ],
      back: [
        ["dc", -72, 10],
        ["audio", -56, 10],
        ["rj45", -40, 10],
        ["usb-blue", -20, 10],
        ["usb-blue", -2, 10],
        ["dp-mini", 14, 10],
        ["hdmi", 34, 10],
        ["usb-c", 54, 10],
      ],
    },
    10,
  ),
  "nuc-arches-canyon": silver(115, 111, 51, braswell(), 60),
};

// the sockets of one generation; `y` is the height of their row, so a tall kit's and a slim kit's are one description
function wilson(y: number): Faces<Socket> {
  return {
    front: [
      ["usb-blue", -38, y],
      ["usb-blue", -20, y],
      ["ir", 22, y],
    ],
    back: [
      ["dc", -44, y],
      ["hdmi-mini", -27, y],
      ["dp-mini", -12, y],
      ["rj45", 6, y],
      ["usb-blue", 28, y + 3],
      ["usb-blue", 44, y + 3],
    ],
  };
}

function rock(y: number): Faces<Socket> {
  return {
    front: [
      ["usb-blue", -16, y],
      ["usb-amber", 2, y],
      ["audio", 18, y],
    ],
    top: [["power", -44, -42]],
    back: [
      ["dc", -44, y],
      ["hdmi-mini", -27, y],
      ["dp-mini", -13, y],
      ["rj45", 5, y],
      ["usb-blue", 25, y],
      ["usb-blue", 42, y],
    ],
  };
}

function braswell(): Faces<Socket> {
  return {
    front: [
      ["usb-blue", -20, 22],
      ["usb-amber", -2, 22],
      ["audio", 16, 22],
      ["ir", 30, 22],
    ],
    top: [["power", -44, -42]],
    back: [
      ["dc", -44, 16],
      ["audio", -44, 28],
      ["hdmi", -24, 28],
      ["vga", -24, 14],
      ["rj45", 2, 18],
      ["usb-blue", 24, 23],
      ["usb-blue", 24, 13],
    ],
    left: [["sd", 0, 28]],
  };
}

function swift(y: number): Faces<Socket> {
  return {
    front: [
      ["usb-blue", -14, y],
      ["usb-amber", 6, y],
    ],
    top: [["power", -44, -42]],
    back: [
      ["dc", -44, y],
      ["dp-mini", -28, y],
      ["hdmi", -10, y],
      ["rj45", 10, y],
      ["usb-blue", 28, y + 3],
      ["usb-blue", 45, y + 3],
    ],
    left: [["sd", 0, y]],
  };
}
