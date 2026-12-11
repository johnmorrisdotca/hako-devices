// The elements: the compute elements, the assembly and the chassis kits that take one.
import { finned, side, small } from "./shapes.ts";
import type { NucBody } from "./types.ts";

export const NUC_ELEMENTS: Readonly<Record<string, NucBody>> = {
  // the elements
  "nuc-compute-element": { form: "card", size: [95, 65, 6] },
  "nuc-assembly-element": {
    form: "board",
    size: [117, 147, 25],
    blower: 2,
    tray: true,
    sockets: {
      front: [
        ["dc", -46, 14],
        ["usb-blue", -26, 16],
        ["usb-blue", -26, 8],
        ["usb-blue", -8, 16],
        ["usb-blue", -8, 8],
        ["rj45", 12, 12],
        ["hdmi", 34, 12],
      ],
    },
  },
  "nuc-pro-chassis-element": small(
    200,
    150,
    35,
    "alu-dark",
    { h: 1.6, m: "plastic-black", edge: 0.4, inset: 2 },
    {
      front: [
        ["usb-a", -28, 14],
        ["usb-c", -6, 14],
        ["power", 84, 14],
        ["led", 72, 14],
      ],
      back: [
        ["dc", -86, 12],
        ["audio", -70, 12],
        ["hdmi", -50, 12],
        ["hdmi", -30, 12],
        ["usb-blue", -12, 12],
        ["usb-blue", 6, 12],
        ["usb-a", 24, 12],
        ["usb-a", 42, 12],
        ["rj45", 62, 12],
      ],
    },
    { corner: 8, vents: { left: [side(35, 20)], right: [side(35, 20)], back: [{ x: -30, y: 28, w: 70, h: 6, kind: "bars", n: 18 }] } },
  ),
  "nuc-rugged-chassis-element": finned(254, 152.4, 40.8, { n: 36, h: 12, along: "z", inset: 4 }, {
    back: [
      ["antenna", -116, 14],
      ["dc", -96, 14],
      ["audio", -82, 14],
      ["usb-blue", -64, 14],
      ["usb-blue", -46, 14],
      ["rj45", -26, 14],
      ["rj45", -10, 14],
      ["hdmi", 12, 14],
      ["hdmi", 32, 14],
      ["serial", 62, 14],
      ["antenna", 116, 14],
    ],
    front: [
      ["usb-blue", -40, 14],
      ["power", 108, 14],
    ],
  }, 4.8),
  "nuc-compute-element-h": {
    form: "blade",
    size: [39, 202, 131],
    sockets: [
      ["usb-blue", 0, 110],
      ["usb-blue", 0, 92],
      ["rj45", 0, 74],
      ["hdmi", 0, 58],
      ["usb-c", 0, 46],
      ["usb-c", 0, 38],
    ],
  },
  "nuc-compute-element-shrike": {
    form: "blade",
    size: [47, 305, 137],
    sockets: [
      ["usb-blue", 0, 118],
      ["usb-blue", 0, 104],
      ["usb-blue", 0, 90],
      ["usb-blue", 0, 76],
      ["rj45", 0, 58],
      ["hdmi", 0, 42],
      ["audio", 0, 30],
    ],
  },
};
