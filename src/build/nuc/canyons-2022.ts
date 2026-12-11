// The NUC kits of 2022 and after: Raptor, Arena, Vivid and Bravo, the ASUS years, and the ROG towers.
import type { Material } from "../kit.ts";
import { finned, meshSide, pro, small, teeth, tower, upright } from "./shapes.ts";
import { tigerBack, tigerSockets } from "./pro-sockets.ts";
import type { Faces, NucBody, NucBox, Socket, SocketKind } from "./types.ts";

/** The ASUS years: the lid inset in a thin seam, a Copilot-era pill of a power button, USB-C first at the front. */
const asusFront = (y: number): readonly Socket[] => [
  ["usb-c", -40, y],
  ["usb-blue", -24, y],
  ["usb-blue", -6, y],
  ["pill", 36, y],
];

export const NUC_BODIES_2022: Readonly<Record<string, NucBody>> = {
  // 2022 and 2023: Raptor, Arena, Vivid, Bravo
  "nuc-raptor-canyon": tower(
    129,
    337,
    318,
    {
      front: [
        ["usb-blue", -40, 16],
        ["usb-blue", -20, 16],
        ["usb-c", -4, 16],
        ["audio", 12, 16],
        ["power", 40, 16],
      ],
      back: [
        ["usb-blue", -40, 290],
        ["usb-blue", -40, 280],
        ["usb-blue", -40, 270],
        ["usb-blue", -40, 260],
        ["usb-blue", -40, 250],
        ["usb-blue", -40, 240],
        ["usb-c", -40, 228],
        ["usb-c", -40, 220],
        ["rj45", -40, 206],
        ["hdmi", -40, 192],
        ["iec", 26, 280],
      ],
    },
    { back: [{ x: -40, y: 244, w: 30, h: 110, r: 1, m: "alu-dark" }] },
    { front: [{ x: 0, y: 66, w: 80, h: 70, kind: "hex", n: 16 }], back: [{ x: 0, y: 90, w: 90, h: 130, kind: "bars", n: 7 }] },
  ),
  "nuc-arena-canyon-slim": pro(112, 37, tigerSockets(15)),
  "nuc-arena-canyon-tall": pro(112, 54, tigerSockets(19)),
  "nuc-vivid-canyon": small(117, 111, 37, "plastic-white", { h: 3, m: "plastic-white", edge: 1, inset: 0.6 }, tigerSockets(15), {
    corner: 6,
    vents: {
      left: [{ x: 0, y: 19, w: 86, h: 22, kind: "hex", n: 28, m: "plastic-white" }],
      right: [{ x: 0, y: 19, w: 86, h: 22, kind: "hex", n: 28, m: "plastic-white" }],
      back: [teeth(29, 18, 100)],
    },
  }),
  "nuc-bravo-canyon-fins": finned(174, 108, 39.2, { n: 22, h: 9, along: "z", inset: 3 }, bravo()),
  "nuc-bravo-canyon": finned(174, 108, 29.3, { n: 2, h: 0.8, along: "x", inset: 8 }, bravo()),
  // the ASUS years
  "nuc-revel-canyon-slim": small(117, 112, 37, "plastic-black", { h: 3, m: "plastic-black", edge: 0.8, inset: 1.6 }, asusSockets(15, tigerBack(15)), asusLook(37)),
  "nuc-revel-canyon-tall": small(117, 112, 54, "plastic-black", { h: 3, m: "plastic-black", edge: 0.8, inset: 1.6 }, asusSockets(19, tigerBack(19)), asusLook(54)),
  "nuc-revel-canyon-plus": small(144, 112, 41, "alu", { h: 3, m: "alu", edge: 0.8, inset: 1.6 }, asusSockets(15, wideBack(15)), asusLook(41, 112)),
  "nuc-lunar-canyon": lunar("plastic-char"),
  "nuc-lunar-canyon-plus": lunar("black-glass"),
  "nuc-mill-canyon": small(135, 115, 36, "plastic-black", { h: 2.4, m: "plastic-black", edge: 0.6, inset: 1 }, mill(15), { corner: 5, vents: { back: [teeth(29, 24, 96)] } }),
  "nuc-mill-canyon-fanless": small(135, 115, 48.2, "plastic-black", { h: 3, m: "plastic-char", edge: 0.6, inset: 1, dots: 44 }, mill(14), { corner: 8, foot: 3.2, vents: { back: [teeth(40, 24, 96)] } }),
  "nuc-scorpion-canyon": upright(60, 180, 270, rogSockets(250, ["dp", "dp"])),
  "nuc-jean-canyon": upright(56.5, 187.7, 282.4, rogSockets(262, ["hdmi", "dp"])),
  "nuc-rog-16": upright(56.5, 189.5, 282.5, rogSockets(262, ["hdmi", "dp"]), "plastic-black", 0.5),
  "nuc-cyber-canyon-slim": small(117, 112, 36.8, "plastic-black", { h: 3, m: "plastic-black", edge: 0.8, inset: 1.6 }, asusSockets(14, tigerBack(14)), asusLook(36.8)),
  "nuc-cyber-canyon-tall": small(117, 112, 54, "plastic-black", { h: 3, m: "plastic-black", edge: 0.8, inset: 1.6 }, asusSockets(19, tigerBack(19)), asusLook(54)),
  "nuc-cyber-canyon-plus": small(144, 112, 41.8, "alu", { h: 3, m: "alu", edge: 0.8, inset: 1.6 }, asusSockets(15, wideBack(15)), asusLook(41.8, 112)),
  "nuc-grand-canyon": small(144, 117, 42, "plastic-black", { h: 2, m: "plastic-black", edge: 0.6, inset: 0.4 }, grand(16, false), { corner: 8, vents: { left: [meshSide(42)], right: [meshSide(42)], back: [teeth(35, 24, 116)] } }),
  "nuc-16": small(144, 117, 42, "plastic-black", { h: 2, m: "plastic-black", edge: 0.6, inset: 0.4 }, grand(16, true), { corner: 8, vents: { left: [meshSide(42)], right: [meshSide(42)], back: [teeth(35, 24, 116)] } }),
};

function asusSockets(y: number, back: readonly Socket[]): Faces<Socket> {
  return { front: asusFront(y), back, left: [["lock", 44, y - 8]] };
}

function asusLook(H: number, W = 117): Partial<NucBox> {
  return { corner: 4, vents: { left: [meshSide(H)], right: [meshSide(H)], back: [teeth(H - 8, Math.round(W / 6), W - 17)] } };
}

function wideBack(y: number): readonly Socket[] {
  return [
    ["dc", -58, y],
    ["hdmi", -38, y - 3],
    ["usb-c", -38, y + 4],
    ["rj45", -14, y],
    ["usb-blue", 8, y + 3.6],
    ["usb-a", 8, y - 3.6],
    ["usb-c", 34, y + 4],
    ["hdmi", 34, y - 3],
    ["lock", 58, y],
  ];
}

function lunar(top: Material): NucBox {
  const panel = top === "black-glass";
  return {
    form: "box",
    size: [130, 130, 34],
    shell: "plastic-black",
    corner: 22,
    edge: 2.6,
    foot: 2,
    lid: { h: 3, m: "plastic-char", edge: 1, dots: 70, inset: 1 },
    sockets: {
      front: [
        ["power", -46, 14],
        ["audio", -30, 14],
        ["usb-blue", -14, 14],
        ["usb-blue", 4, 14],
        ["usb-c", 22, 14],
      ],
      back: [
        ["dc", -46, 14],
        ["hdmi", -26, 14],
        ["usb-c", -8, 14],
        ["rj45", 10, 14],
        ["usb-blue", 28, 14],
        ["usb-blue", 46, 14],
      ],
      left: [["lock", 46, 12]],
    },
    plates: panel
      ? {
          top: [
            { x: 0, y: 0, w: 92, h: 92, r: 14, m: "plastic-black", raised: 0.1 },
            { x: 0, y: 0, w: 70, h: 54, r: 3, m: "epaper-white", raised: 0.2 },
          ],
        }
      : { top: [{ x: 40, y: 40, w: 12, h: 12, r: 6, m: "black-glass", raised: 0.1 }] },
  };
}

function mill(y: number): Faces<Socket> {
  return {
    front: [
      ["power", -54, y],
      ["usb-c", -34, y],
      ["usb-blue", -18, y],
      ["usb-blue", 0, y],
      ["audio", 18, y],
    ],
    back: [
      ["dc", -56, y],
      ["usb-a", -38, y],
      ["hdmi", -18, y],
      ["dp", 2, y],
      ["rj45", 22, y],
      ["usb-blue", 40, y + 3.4],
      ["usb-blue", 40, y - 3.4],
      ["usb-c", 56, y],
    ],
    left: [["lock", 46, y]],
  };
}

function grand(y: number, jack: boolean): Faces<Socket> {
  return {
    front: [
      ...(jack ? ([["audio", -56, y]] as Socket[]) : []),
      ["usb-blue", -40, y],
      ["usb-blue", -20, y],
      ["usb-c", -2, y],
      ["pill", 50, y],
    ],
    back: [
      ["dc", -60, y],
      ["hdmi", -40, y],
      ["usb-c", -40, y + 7],
      ["rj45", -18, y],
      ["usb-blue", 4, y + 3.4],
      ["usb-blue", 4, y - 3.4],
      ["rj45", 26, y],
      ...(jack ? ([] as Socket[]) : ([["usb-c", 48, y + 7]] as Socket[])),
      ["hdmi", 48, y],
    ],
    left: [["lock", 46, y]],
  };
}

function bravo(): Faces<Socket> {
  return {
    back: [
      ["antenna", -78, 12],
      ["dc", -62, 12],
      ["usb-a", -44, 12],
      ["usb-blue", -26, 12],
      ["usb-blue", -8, 12],
      ["rj45", 10, 12],
      ["rj45", 26, 12],
      ["hdmi", 46, 12],
      ["hdmi", 64, 12],
      ["antenna", 80, 12],
    ],
    front: [
      ["power", -70, 12],
      ["led", -58, 12],
      ["lock", 70, 12],
    ],
  };
}

function rogSockets(top: number, displays: readonly [SocketKind, SocketKind]): Faces<Socket> {
  return {
    front: [
      ["power", 0, top],
      ["usb-blue", 0, top - 22, 1],
      ["usb-blue", 0, top - 42, 1],
      ["usb-c", 0, top - 58, 1],
      ["audio", 0, top - 72],
    ],
    back: [
      ["usb-c", 0, top - 40, 1],
      ["usb-blue", -11, top - 60, 1],
      ["usb-blue", 11, top - 60, 1],
      ["usb-blue", -11, top - 80, 1],
      ["usb-blue", 11, top - 80, 1],
      [displays[0], -11, top - 104, 1],
      [displays[0], 11, top - 104, 1],
      [displays[1], -11, top - 128, 1],
      [displays[1], 11, top - 128, 1],
      ["rj45", 0, top - 150],
      ["dc-rect", 0, top - 172],
      ["lock", 0, top - 190],
    ],
  };
}
