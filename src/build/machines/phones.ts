// Mobile phones, from the DynaTAC to the BlackBerry.
import { bold9900, curve8300, curve8520, dynatac, nokia3210, nokia5110, razrV3, startac } from "./phone-pads.ts";
import { back, front, type MachineSpec } from "./spec.ts";

export const PHONES: Readonly<Record<string, MachineSpec>> = {
  // RigPix names width 40 mm, height 195 mm and depth 80 mm, with the battery and without the antenna. The photograph shows the face wider than the side, so that width is not used and the list stays blank. The mesh is 80 mm across, 40 mm thick and 195 mm tall. The antenna is a drawing 160 mm long, thick at the base and thin at the tip; no page opened names that length. The back is three panels. Places are not measured.
  "dynatac-8000x": {
    size: [80, 40, 195],
    body: "plastic-beige",
    corner: 6,
    antenna: 160,
    shape: "dynatac",
    pad: dynatac,
    marks: [
      front("dark", 0, 174, 18, 18, { round: true, material: "alu-dark", out: 10.4 }),
      front("slot", 0, 174, 2.2, 2.2, { round: true, cols: 3, rows: 3, gap: 2.2, out: 11 }),
      front("light", 0, 150, 32, 7, { out: 0.8 }),
      front("slot", 0, 44, 22, 3, { out: -6.4 }),
      back("dark", -13, 98, 0.9, 170, { out: 0.5 }),
      back("dark", 13, 98, 0.9, 170, { out: 0.5 }),
    ],
  },
  // Motorola's 1997 page gives 93 x 52 x 20 mm and names no axes, so the list size stays blank. Two halves, 26.9 mm across, from a straight-on photograph of a StarTAC 8500 scaled so the long side is 93 mm. The hinge is 60 mm up. The lid leans back 20 degrees. The earpiece is on the lid. The display and the keys are on the lower half. No word.
  startac: {
    size: [26.9, 20, 93],
    body: "plastic-char",
    corner: 8,
    shape: "flip",
    hinge: 60,
    lean: 20,
    half: 11,
    lidThick: 7,
    antenna: 16,
    pad: startac,
    marks: [
      front("panel", 0, 80, 16, 12, { material: "plastic-black", out: 0.35 }),
      front("slot", 0, 81, 1.3, 1.3, { round: true, cols: 3, rows: 2, gap: 1.5, out: 0.7 }),
      front("screen", 2.2, 35.6, 12.3, 12.1, { material: "pale-glass", out: 0.4 }),
      front("light", 10.2, 42, 1.6, 1.6, { round: true, out: 0.55 }),
    ],
  },
  // The article gives 53 x 98 x 13 mm and names no axes, so the list size stays blank. The model uses 53 mm for the width and about 14 mm for the closed thickness, so each half is about 7 mm. The open phone is about 160 mm tall, from the photograph's width-to-height once the width is 53 mm. Two thin silver halves, the lid leaned back 15 degrees. A thin earpiece slot, a screen with an even border, one etched keypad plate, a round nav ring, and a chin. No mark.
  "razr-v3": {
    size: [53, 13.9, 160],
    body: "brushed-silver",
    corner: 4,
    shape: "flip",
    hinge: 78,
    lean: 15,
    half: 7,
    lidThick: 6.5,
    chin: 12,
    pad: razrV3,
    marks: [
      front("slot", 0, 152, 16, 1.3, { out: 0.35 }),
      front("panel", 0, 116, 46, 56, { material: "bezel", out: 0.12 }),
      front("screen", 0, 116, 40, 48, { out: 0.4 }),
      back("dark", 0, 150, 6, 6, { round: true, material: "plastic-black", out: 0.3 }),
      back("screen", 0, 128, 22, 16, { out: 0.25 }),
      back("dark", 0, 104, 11, 11, { round: true, material: "alu", out: 0.2 }),
      front("slot", 0, 8, 1.2, 3, { cols: 7, rows: 1, gap: 1.1, out: 1.6 }),
    ],
  },
  // The same phone, shut. The article's 98 mm is the closed length and 13.9 mm the thickness; the list size stays blank, as on the open phone. A camera at the top rim, the external screen, a blank circle and a chin. A key past the right edge sits on the side. No mark.
  "razr-v3-shut": {
    size: [53, 13.9, 98],
    body: "brushed-silver",
    corner: 6,
    shape: "shell",
    chin: 16,
    marks: [
      front("dark", 0, 94, 6, 6, { round: true, material: "plastic-black", out: 0.55 }),
      front("panel", 0, 70, 32, 24, { material: "bezel", out: 0.2 }),
      front("screen", 0, 70, 24, 18, { out: 0.45 }),
      front("dark", 0, 44, 12, 12, { round: true, material: "alu-dark", out: 0.22 }),
      front("dark", 0, 44, 8, 8, { round: true, material: "brushed-silver", out: 0.48 }),
      front("key", 28, 72, 2, 9, { material: "plastic-black", out: 0.3 }),
      front("slot", 0, 8, 1.1, 2.2, { cols: 5, rows: 1, gap: 1.5, out: 1.8 }),
    ],
  },
  // The article's axes are already on the list. The shell is 50.8 mm across and 123.8 mm tall, from a straight-on photograph scaled so the long side is 123.8 mm. The ends are round and the middle is a little narrower. The silver cover's lower edge is a smile. The screen is a large green-grey window in the lower half of that cover. The silver bar, the C key and the rocker sit on the cover. No word.
  "nokia-3210": {
    size: [50.8, 22.5, 123.8],
    body: "plastic-grey",
    corner: 16,
    shape: "shell",
    waist: 2,
    pad: nokia3210,
    marks: [
      front("panel", 0, 84, 46, 72, { material: "shell-silver", out: 0.15 }),
      front("slot", 0, 114, 3.2, 1.15, { cols: 5, rows: 1, gap: 1.6, out: 1.05 }),
      front("panel", 0, 74, 36, 26, { material: "bezel", out: 0.9 }),
      front("lcd", 0, 74, 32, 22, { material: "lcd-grey", out: 1.15 }),
    ],
  },
  // The article's axes are already on the list: 66 mm across, 10.5 mm thick, 115 mm tall. A metal band, a black face, a screen, a square pad and four rows of keys between bowed bars. No word.
  "bold-9900": {
    size: [66, 10.5, 115],
    body: "brushed-silver",
    corner: 12,
    shape: "shell",
    pad: bold9900,
    marks: [
      front("panel", 0, 57.5, 62, 108, { material: "plastic-black", out: 0.12 }),
      front("slot", 0, 108, 16, 1.5, { material: "alu-dark", out: 1.15 }),
      front("screen", 0, 80, 56, 46, { material: "screen-glass", out: 1.05 }),
      front("slot", 0, 46.8, 62, 0.9, { material: "alu", out: 2.15, bow: 3.4 }),
      front("slot", 0, 38.2, 62, 0.9, { material: "alu", out: 2.15, bow: 2.9 }),
      front("slot", 0, 29.6, 62, 0.9, { material: "alu", out: 2.15, bow: 2.4 }),
      front("slot", 0, 20.4, 62, 0.9, { material: "alu", out: 2.15, bow: 2.2 }),
      front("key", 35, 62, 2, 12, { material: "plastic-black", out: 0.3 }),
    ],
  },
  // The article's axes are already on the list: 60 mm across, 13.9 mm thick, 109 mm tall. A black body, a screen, a green key, a square pad, a red key and four rows that smile. No word.
  // GSMArena lists 107 x 60 x 15.5 mm, and the inches are a height, a width and a thickness. The list stores the width, the depth and the height. A silver body, a screen, a ball between a green key and a red key, and four rows that smile. No word.
  "curve-8300": {
    size: [60, 15.5, 107],
    body: "brushed-silver",
    corner: 10,
    shape: "shell",
    pad: curve8300,
    marks: [
      front("slot", 0, 100, 14, 1.4, { material: "alu-dark", out: 0.5 }),
      front("screen", 0, 76, 48, 36, { material: "screen-glass", out: 0.35 }),
      front("panel", 0, 50, 12, 12, { round: true, material: "alu", out: 0.4 }),
      front("panel", 0, 28.5, 54, 33, { material: "plastic-black", out: 0.2 }),
    ],
  },
  "curve-8520": {
    size: [60, 13.9, 109],
    body: "plastic-black",
    corner: 12,
    shape: "shell",
    pad: curve8520,
    marks: [
      front("slot", 0, 102, 14, 1.4, { material: "alu-dark", out: 0.4 }),
      front("screen", 0, 76, 50, 42, { out: 0.35 }),
    ],
  },
  // The article's axes are already on the list. The shell is 43.9 mm across and 132 mm tall, from a straight-on photograph scaled so the shell's long side is 132 mm. A stub antenna of 18 mm stands on the top right. The cover is blue. A screen window, a curved centre key and silver number keys. No word.
  "nokia-5110": {
    size: [43.9, 31, 132],
    body: "plastic-blue",
    corner: 14,
    shape: "shell",
    antenna: 18,
    pad: nokia5110,
    marks: [
      front("dark", -2, 112, 14, 14, { round: true, material: "plastic-black", out: 0.4 }),
      front("panel", 0, 80, 32, 28, { material: "plastic-black", out: 0.35 }),
      front("lcd", 0, 81, 24, 18, { material: "pale-glass", out: 0.75 }),
    ],
  },
};
