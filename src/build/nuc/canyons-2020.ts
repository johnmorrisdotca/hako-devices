// The NUC kits of 2020 to 2022: Ghost and Frost, Phantom, Panther, Tiger, Atlas, Beast, Serpent and the Wall Street kits.
import { grey, longFlat, pro, side, small, teeth, tower, upright } from "./shapes.ts";
import { tigerSockets } from "./pro-sockets.ts";
import type { Faces, NucBody, Socket } from "./types.ts";

export const NUC_BODIES_2020: Readonly<Record<string, NucBody>> = {
  // 2020: Ghost and Frost
  "nuc-ghost-canyon": tower(
    96,
    238,
    216,
    {
      front: [
        ["power", 0, 184],
        ["sd", 0, 150, 1],
        ["usb-blue", 0, 110, 1],
        ["usb-blue", 0, 88, 1],
        ["audio", 0, 68],
      ],
      back: [
        ["usb-blue", -10, 188],
        ["usb-blue", -10, 178],
        ["usb-blue", 10, 188],
        ["usb-blue", 10, 178],
        ["rj45", -10, 162],
        ["rj45", 10, 162],
        ["usb-c", -10, 148],
        ["usb-c", 10, 148],
        ["hdmi", 0, 136],
        ["audio", 0, 124],
        ["iec", -18, 26],
      ],
    },
    { back: [{ x: 0, y: 156, w: 54, h: 80, r: 2, m: "alu-dark" }] },
    { back: [{ x: 16, y: 26, w: 38, h: 38, kind: "mesh", n: 14 }, { x: 0, y: 76, w: 70, h: 40, kind: "bars", n: 10 }] },
  ),
  "nuc-frost-canyon-slim": grey(117, 112, 38, frost(15), 58),
  "nuc-frost-canyon-tall": grey(117, 112, 51, frost(21), 58),
  // 2021 and 2022: Phantom, Panther, Tiger, Atlas, Beast, Serpent, Wall Street
  "nuc-phantom-canyon": longFlat(
    221,
    142,
    42,
    {
      front: [
        ["power", -90, 20],
        ["sd", -58, 20],
        ["usb-blue", -30, 20],
        ["usb-amber", -12, 20],
        ["usb-c", 4, 20],
        ["audio", 18, 20],
        ["ir", 32, 20],
      ],
      back: [
        ["dc", -92, 16],
        ["audio", -78, 16],
        ["rj45", -60, 16],
        ["usb-blue", -40, 21],
        ["usb-blue", -40, 11],
        ["usb-blue", -22, 21],
        ["usb-blue", -22, 11],
        ["usb-c", -4, 16],
        ["hdmi", 16, 16],
        ["dp-mini", 34, 16],
      ],
    },
    16,
  ),
  "nuc-panther-canyon-slim": grey(117, 112, 38, panther(15), 58),
  "nuc-panther-canyon-tall": grey(117, 112, 51, panther(21), 58),
  "nuc-panther-canyon-pad": small(
    117,
    112,
    56,
    "plastic-grey",
    { h: 6, m: "plastic-gloss", edge: 1.2 },
    panther(21),
    {
      vents: { left: [side(56)], right: [side(56)], back: [teeth(45, 14, 88)] },
      plates: { front: [{ x: 0, y: 24, w: 58, h: 16, r: 6, m: "plastic-gloss" }], top: [{ x: 0, y: 0, w: 74, h: 74, r: 8, m: "plastic-char", raised: 0 }] },
    },
  ),
  "nuc-tiger-canyon-slim": pro(112, 37, tigerSockets(15)),
  "nuc-tiger-canyon-tall": pro(112, 54, tigerSockets(19)),
  "nuc-tiger-canyon-lan": pro(112, 54, lanBack(tigerSockets(19))),
  "nuc-atlas-canyon": small(
    135,
    115,
    36,
    "plastic-black",
    { h: 2.4, m: "plastic-black", edge: 0.6, inset: 1 },
    {
      front: [
        ["power", -54, 15],
        ["usb-blue", -32, 15],
        ["usb-blue", -12, 15],
        ["audio", 8, 15],
      ],
      back: [
        ["dc", -56, 15],
        ["usb-a", -38, 15],
        ["hdmi", -18, 15],
        ["dp", 2, 15],
        ["rj45", 22, 15],
        ["usb-blue", 40, 19],
        ["usb-blue", 40, 11],
        ["usb-a", 56, 15],
      ],
    },
    { corner: 5, vents: { back: [teeth(29, 24, 96)] } },
  ),
  "nuc-beast-canyon": tower(
    120,
    357,
    189,
    {
      front: [
        ["sd", -36, 13],
        ["usb-blue", -8, 13],
        ["usb-blue", 12, 13],
        ["usb-c", 30, 13],
        ["audio", 44, 13],
        ["power", 0, 34],
      ],
      back: [
        ["iec", 30, 166],
        ["usb-blue", -38, 134],
        ["usb-blue", -38, 124],
        ["usb-blue", -38, 114],
        ["usb-blue", -38, 104],
        ["usb-c", -38, 92],
        ["usb-c", -38, 84],
        ["rj45", -38, 70],
        ["hdmi", -38, 56],
        ["audio", -38, 44],
      ],
    },
    { front: [{ x: 0, y: 106, w: 92, h: 128, r: 6, m: "plastic-char" }], back: [{ x: -38, y: 88, w: 30, h: 110, r: 1, m: "alu-dark" }] },
    { front: [{ x: 0, y: 106, w: 86, h: 122, kind: "hex", n: 30 }], back: [{ x: 22, y: 60, w: 56, h: 84, kind: "bars", n: 8 }] },
  ),
  "nuc-serpent-canyon": upright(60, 180, 230, {
    front: [
      ["power", 0, 212],
      ["usb-c", 0, 188, 1],
      ["usb-blue", 0, 168, 1],
      ["usb-amber", 0, 148, 1],
      ["audio", 0, 130],
      ["sd", 0, 104, 1],
    ],
    back: [
      ["usb-blue", -10, 182, 1],
      ["usb-blue", 10, 182, 1],
      ["usb-blue", -10, 162, 1],
      ["usb-blue", 10, 162, 1],
      ["usb-c", 0, 144, 1],
      ["hdmi", 0, 124, 1],
      ["dp", -11, 100, 1],
      ["dp", 11, 100, 1],
      ["rj45", 0, 76],
      ["dc-rect", 0, 50],
    ],
  }),
  // the Wall Street kits keep their names
  "nuc-12-tall": pro(112, 54, tigerSockets(19)),
  "nuc-12-slim": pro(112, 37, tigerSockets(15)),
  "nuc-wall-street-canyon-lan": pro(112, 54, lanBack(tigerSockets(19))),
};

// the sockets of one generation; `y` is the height of their row, so a tall kit's and a slim kit's are one description
function frost(y: number): Faces<Socket> {
  return {
    front: [
      ["usb-c", -22, y],
      ["usb-blue", -6, y],
      ["audio", 10, y],
      ["ir", 22, y],
    ],
    top: [["power", -44, -42]],
    back: [
      ["dc", -46, y],
      ["hdmi", -28, y],
      ["rj45", -8, y],
      ["usb-blue", 11, y + 3.4],
      ["usb-blue", 11, y - 3.4],
      ["usb-c", 30, y],
    ],
    left: [["sd", 0, y]],
  };
}

function panther(y: number): Faces<Socket> {
  return {
    front: [
      ["usb-c", -22, y],
      ["usb-blue", -6, y],
      ["audio", 10, y],
      ["ir", 22, y],
    ],
    top: [["power", -46, -44]],
    back: [
      ["dc", -46, y],
      ["hdmi", -28, y],
      ["dp-mini", -28, y + 8],
      ["rj45", -8, y],
      ["usb-blue", 11, y + 3.4],
      ["usb-blue", 11, y - 3.4],
      ["usb-c", 30, y],
    ],
    left: [["sd", 0, y]],
  };
}

function lanBack(s: Faces<Socket>): Faces<Socket> {
  return {
    ...s,
    back: [
      ...(s.back ?? []),
      ["rj45", 0, 37],
      ["usb-a", 24, 38],
      ["usb-a", -24, 38],
    ],
  };
}
