// The NUC kits of 2017 to 2019: Kaby Lake and Gemini Lake, the Hades, Bean, Crimson, Islay and Provo kits, and Chaco.
import { finned, grey, longFlat, pro } from "./shapes.ts";
import type { Faces, NucBody, Socket } from "./types.ts";

export const NUC_BODIES_2017: Readonly<Record<string, NucBody>> = {
  // 2017: Kaby Lake and Gemini Lake
  "nuc-baby-canyon-slim": grey(115, 111, 35, baby(14), 46),
  "nuc-baby-canyon-tall": grey(115, 111, 51, baby(21), 46),
  "nuc-dawson-canyon-slim": pro(111, 36, dawson(14), { size: [115, 111, 36] }),
  "nuc-dawson-canyon-tall": pro(111, 52, dawson(21), { size: [115, 111, 52] }),
  "nuc-june-canyon": grey(115, 111, 51, {
    front: [
      ["usb-blue", -24, 21],
      ["usb-amber", -6, 21],
      ["audio", 12, 21],
      ["ir", 28, 21],
    ],
    top: [["power", -44, -42]],
    back: [
      ["dc", -44, 14],
      ["audio", -44, 26],
      ["hdmi", -24, 14],
      ["hdmi", -24, 26],
      ["rj45", -2, 16],
      ["usb-blue", 20, 21],
      ["usb-blue", 20, 12],
    ],
    left: [["sd", 0, 26]],
  }),
  // 2018 and 2019: Hades, Bean, Crimson, Islay, Provo, Chaco
  "nuc-hades-canyon": longFlat(
    221,
    142,
    39,
    {
      front: [
        ["power", -90, 20],
        ["sd", -60, 20],
        ["hdmi", -30, 20],
        ["usb-c", -12, 20],
        ["usb-blue", 4, 20],
        ["usb-amber", 22, 20],
        ["audio", 38, 20],
        ["ir", 52, 20],
      ],
      back: [
        ["dc", -92, 16],
        ["audio", -78, 16],
        ["usb-blue", -60, 21],
        ["usb-blue", -60, 11],
        ["usb-blue", -42, 21],
        ["usb-blue", -42, 11],
        ["rj45", -22, 16],
        ["rj45", -6, 16],
        ["usb-c", 10, 21],
        ["usb-c", 10, 11],
        ["hdmi", 30, 16],
        ["dp-mini", 48, 21],
        ["dp-mini", 48, 11],
      ],
    },
    14,
  ),
  "nuc-bean-canyon-slim": grey(117, 112, 36, bean(15), 46),
  "nuc-bean-canyon-tall": grey(117, 112, 51, bean(21), 46),
  "nuc-crimson-canyon": grey(117, 112, 51, {
    front: [
      ["usb-blue", -24, 21],
      ["usb-amber", -6, 21],
      ["audio", 12, 21],
      ["ir", 28, 21],
    ],
    top: [["power", -44, -42]],
    back: [
      ["dc", -46, 14],
      ["hdmi", -26, 14],
      ["hdmi", -26, 26],
      ["rj45", -2, 16],
      ["usb-blue", 20, 21],
      ["usb-blue", 20, 12],
    ],
  }),
  "nuc-islay-canyon": grey(117, 112, 51, {
    front: [
      ["usb-c", -28, 21],
      ["usb-blue", -10, 21],
      ["audio", 8, 21],
      ["ir", 24, 21],
    ],
    top: [["power", -44, -42]],
    back: [
      ["dc", -46, 14],
      ["hdmi", -26, 14],
      ["dp-mini", -26, 26],
      ["rj45", -2, 16],
      ["usb-blue", 20, 21],
      ["usb-blue", 20, 12],
    ],
  }),
  "nuc-provo-canyon-slim": pro(112, 37, provo(15)),
  "nuc-provo-canyon-tall": pro(112, 53, provo(21)),
  "nuc-chaco-canyon": finned(154, 108, 32, { n: 24, h: 8, along: "z", inset: 4 }, {
    front: [
      ["usb-blue", -56, 10],
      ["audio", -40, 10],
      ["power", 62, 10],
      ["led", 50, 10],
    ],
    back: [
      ["dc", -64, 10],
      ["usb-a", -48, 10],
      ["usb-a", -30, 10],
      ["usb-blue", -12, 10],
      ["rj45", 8, 10],
      ["hdmi", 30, 10],
      ["hdmi", 50, 10],
    ],
  }),
};

// the sockets of one generation; `y` is the height of their row, so a tall kit's and a slim kit's are one description
function baby(y: number): Faces<Socket> {
  return {
    front: [
      ["usb-blue", -14, y],
      ["usb-amber", 6, y],
    ],
    top: [["power", -44, -42]],
    back: [
      ["dc", -44, y],
      ["usb-c", -28, y],
      ["hdmi", -10, y],
      ["rj45", 10, y],
      ["usb-blue", 28, y + 3],
      ["usb-blue", 45, y + 3],
    ],
    left: [["sd", 0, y]],
  };
}

function dawson(y: number): Faces<Socket> {
  return {
    front: [
      ["usb-blue", -34, y],
      ["usb-blue", -14, y],
      ["pill", 40, y],
    ],
    back: [
      ["dc", -46, y],
      ["hdmi", -28, y],
      ["rj45", -8, y],
      ["usb-blue", 11, y + 3.4],
      ["usb-a", 11, y - 3.4],
      ["hdmi", 32, y],
    ],
  };
}

function bean(y: number): Faces<Socket> {
  return {
    front: [
      ["usb-blue", -16, y],
      ["usb-amber", 4, y],
      ["audio", 18, y],
    ],
    top: [["power", -44, -42]],
    back: [
      ["dc", -46, y],
      ["hdmi", -28, y],
      ["rj45", -8, y],
      ["usb-blue", 11, y + 3.4],
      ["usb-blue", 11, y - 3.4],
      ["usb-c", 30, y],
      ["usb-blue", 45, y],
    ],
    left: [["sd", 0, y]],
  };
}

function provo(y: number): Faces<Socket> {
  return {
    front: [
      ["usb-c", -34, y],
      ["usb-blue", -18, y],
      ["audio", 0, y],
      ["pill", 40, y],
    ],
    back: [
      ["dc", -46, y],
      ["hdmi", -28, y],
      ["usb-c", -28, y + 6],
      ["rj45", -8, y],
      ["usb-blue", 11, y + 3.4],
      ["usb-a", 11, y - 3.4],
      ["hdmi", 32, y],
    ],
  };
}
