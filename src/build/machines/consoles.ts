// Game consoles and handheld game machines, from the Game Boy family and the Famicom to the Xbox.
import { back, front, top, type MachineSpec } from "./spec.ts";

export const CONSOLES: Readonly<Record<string, MachineSpec>> = {
  // A photograph of the Pocket: a screen, a cross, two round buttons, and two small buttons. Places are not measured. Size is the list's 77.6 by 25.3 by 127.6 mm.
  "game-boy-pocket-mgb-001": {
    size: [77.6, 25.3, 127.6],
    body: "plastic-grey",
    corner: 6,
    marks: [
      front("lcd", 0, 92, 48, 40),
      front("key", -20, 52, 22, 7),
      front("key", -20, 52, 7, 22),
      front("key", 12, 48, 11, 11, { round: true }),
      front("key", 28, 48, 11, 11, { round: true }),
      front("dark", -8, 28, 10, 3),
      front("dark", 6, 28, 10, 3),
    ],
  },
  // No size on the list. 80 by 28 by 132 mm is a stand-in, not the Pocket's size. The photograph has a dark panel around the screen.
  "game-boy-color-cgb-001": {
    size: [80, 28, 132],
    body: "plastic-grey",
    corner: 8,
    marks: [
      front("panel", 0, 96, 68, 58),
      front("lcd", 6, 100, 40, 36),
      front("key", -22, 52, 20, 7),
      front("key", -22, 52, 7, 20),
      front("key", 8, 46, 10, 10, { round: true }),
      front("key", 24, 46, 10, 10, { round: true }),
    ],
  },
  // The list already stores 150 by 161 by 110 mm. A round lid on top and four round ports on the front, from a photograph. The handle is not drawn.
  "nintendo-gamecube": {
    size: [150, 161, 110],
    body: "plastic-char",
    corner: 8,
    marks: [
      top("dark", 0, -10, 70, 70, { round: true }),
      front("slot", 0, 48, 12, 12, { round: true, cols: 4, rows: 1, gap: 6 }),
    ],
  },
  // Closed size already on the list: 134 across, 22 thick, 74 tall. The photograph opened is the unit open, so the screens are not drawn on the outside. A line marks the hinge.
  "nintendo-3ds-ctr-001": {
    size: [134, 22, 74],
    body: "plastic-char",
    corner: 6,
    marks: [front("slot", 0, 37, 120, 2)],
  },
  // A collector page names 150 mm across, 220 mm deep and 60 mm tall. The red band has no red in the palette, so it is a dark stripe. Controllers are not part of the body.
  "family-computer-famicom": {
    size: [150, 220, 60],
    body: "plastic-white",
    corner: 4,
    marks: [front("dark", 0, 28, 130, 10), top("slot", 0, -40, 90, 28)],
  },
  // Nintendo of Europe lists 255 by 85 by 202 mm and names no axes. The mesh uses 255 across, 202 deep and 85 tall: the photograph is a low box, and 85 is the only figure short enough to be its height. The black band and the rear sockets follow the photograph. Places are not measured.
  "nintendo-entertainment-system-nes-001": {
    size: [255, 202, 85],
    body: "plastic-grey",
    corner: 4,
    marks: [top("panel", -80, 0, 36, 150), top("dark", -40, 0, 28, 120), back("slot", -40, 22, 8, 8), back("slot", 0, 22, 8, 8), back("slot", 40, 22, 8, 8)],
  },
  // Nintendo of Europe lists 200 by 72 by 242 mm and names no axes. The mesh uses 200 across, 242 deep and 72 tall after the photograph. A quoted 74 mm height was not used. The cartridge slot, three switches and the front ports follow the photograph. Places are not measured.
  "super-famicom": {
    size: [200, 242, 72],
    body: "plastic-grey",
    corner: 8,
    marks: [
      top("slot", 0, -20, 140, 18),
      top("key", -50, 30, 22, 12),
      top("key", 0, 30, 36, 14),
      top("key", 55, 30, 22, 12),
      front("slot", -30, 28, 28, 10),
      front("slot", 30, 28, 36, 8),
    ],
  },
  // No page opened names this body's size. 190 by 180 by 70 mm is a stand-in, not a measurement. The cartridge slot, two buttons and two front ports follow the photograph. Places are not measured. The side ribs are not drawn.
  "super-nintendo-entertainment-system-sns-001": {
    size: [190, 180, 70],
    body: "plastic-grey",
    corner: 10,
    marks: [
      top("slot", 0, -20, 120, 16),
      top("key", -50, 24, 18, 14, { round: true }),
      top("key", -50, 6, 16, 12, { round: true }),
      front("slot", -28, 22, 32, 10),
      front("slot", 28, 22, 32, 10),
    ],
  },
  // Wikipedia gives 365 by 170 by 70 mm and names no axes. The mesh uses 365 across, 170 deep and 70 tall after the photograph: a long low box. The cartridge slot, the card slot and the rear vent follow the photographs. Places are not measured. There is no red in the palette.
  "master-system-original": {
    size: [365, 170, 70],
    body: "plastic-char",
    corner: 4,
    marks: [top("slot", 60, -10, 140, 14), front("slot", 80, 22, 40, 10), back("dark", -20, 36, 180, 14), back("slot", 120, 22, 8, 8, { cols: 4, rows: 1, gap: 6 })],
  },
  // Sega names 280 mm wide, 212 mm deep and 70 mm tall. A round lid, a vent, a power switch and a reset button, from a photograph. Places are not measured.
  "mega-drive-genesis-model-1": {
    size: [280, 212, 70],
    body: "plastic-char",
    corner: 6,
    marks: [
      top("dark", 40, -16, 130, 130, { round: true }),
      top("dark", -100, -30, 36, 40),
      top("key", -80, 16, 8, 22),
      top("key", -40, 28, 18, 8),
      front("slot", 20, 20, 22, 10),
    ],
  },
  // Wikipedia names 210 mm wide, 113 mm high and 38 mm deep. A screen, a pad, two buttons and a start button, from a photograph. Places are not measured. No back photograph was opened.
  "game-gear": {
    size: [210, 38, 113],
    body: "plastic-char",
    corner: 16,
    marks: [
      front("lcd", 8, 68, 72, 50),
      front("key", -72, 52, 22, 8),
      front("key", -72, 52, 8, 22),
      front("key", 62, 46, 14, 14, { round: true }),
      front("key", 82, 40, 14, 14, { round: true }),
      front("key", 72, 68, 12, 12, { round: true }),
      front("dark", -72, 18, 28, 12),
    ],
  },
  // The manual names width 260 mm, length 230 mm and height 83 mm. A disc lid, two buttons and a front slot, from a photograph. Places are not measured. The side vents are not drawn.
  "saturn-model-1": {
    size: [260, 230, 83],
    body: "plastic-char",
    corner: 8,
    marks: [top("dark", 0, -20, 150, 100), top("key", -70, 40, 24, 8), top("key", -30, 40, 24, 8), front("slot", 0, 24, 48, 10)],
  },
  // A collector's measurement of a four-switch says about 13 5/8 in wide, 9 1/8 in deep and 3 1/2 in tall, rounded up. The list stays blank. The mesh uses 346 by 232 by 89 mm as that stand-in. The wood band has no wood tone, so it is a dark stripe. Places are not measured. No back photograph was opened.
  "atari-2600-four-switch": {
    size: [346, 232, 89],
    body: "plastic-char",
    corner: 6,
    marks: [
      front("dark", 0, 26, 300, 20),
      top("dark", 0, 40, 300, 100),
      top("slot", 0, -70, 90, 16),
      top("key", -120, -55, 8, 16, { cols: 2, rows: 1, gap: 16 }),
      top("key", 110, -55, 8, 16, { cols: 2, rows: 1, gap: 16 }),
    ],
  },
  // Wikipedia gives 13 by 15 by 4.25 in and names no axes. The mesh uses 381 mm across the silver band, 330 mm front to back and 108 mm tall after the photograph. The silver band is not drawn. Places are not measured.
  "atari-5200-four-port": {
    size: [381, 330, 108],
    body: "plastic-char",
    corner: 6,
    marks: [
      top("slot", 0, -70, 130, 28),
      top("dark", -150, -30, 40, 70),
      top("dark", 150, -30, 40, 70),
      top("key", 145, 80, 32, 14),
      front("slot", 20, 28, 36, 12),
      back("dark", 0, 32, 200, 40),
    ],
  },
  // One collector names 11.75 in wide, 9 in deep and 3.5 in tall. The list stays blank. The mesh uses 298 by 229 by 89 mm as that stand-in. The coloured stripe is not drawn. Places are not measured.
  "atari-7800": {
    size: [298, 229, 89],
    body: "plastic-char",
    corner: 6,
    marks: [
      top("slot", 20, -30, 100, 20),
      top("dark", 0, -90, 200, 12),
      top("key", -80, 80, 16, 8, { cols: 2, rows: 1, gap: 12 }),
      top("key", 70, 80, 18, 8, { cols: 2, rows: 1, gap: 10 }),
      front("slot", -40, 24, 22, 10),
      front("slot", 40, 24, 22, 10),
      back("dark", 0, 48, 220, 14),
      back("slot", -30, 22, 16, 10),
      back("slot", 40, 22, 10, 10),
    ],
  },
  // The Lynx page gives 273 by 108 by 38 mm and names no axes. The mesh uses 273 mm across, 38 mm thick and 108 mm tall: the photograph is a wide flat handheld, and 38 is the only figure thin enough. The screen figures are used the same way. Places are not measured.
  "atari-lynx": {
    size: [273, 38, 108],
    body: "plastic-char",
    corner: 16,
    marks: [
      front("lcd", 0, 62, 83, 48),
      front("key", -100, 52, 22, 8),
      front("key", -100, 52, 8, 22),
      front("key", 80, 58, 16, 16, { round: true }),
      front("key", 104, 40, 16, 16, { round: true }),
      front("dark", 92, 22, 28, 16),
      back("dark", 0, 62, 150, 48),
      back("slot", -20, 12, 6, 6, { cols: 4, rows: 1, gap: 14 }),
    ],
  },
  // A fan page names 9.5 in wide, 10 in long and 2.25 in tall, and a 4.25 in dome. Its centimetre line does not match that height, so the mesh uses the inches: 241.3 by 254 by 57.2 mm. The power button is red on the machine and is drawn as a dark key. Places are not measured.
  "atari-jaguar": {
    size: [241.3, 254, 57.2],
    body: "plastic-char",
    corner: 10,
    marks: [
      top("dark", 0, 8, 108, 108, { round: true }),
      top("slot", 0, -90, 130, 22),
      top("key", 0, 95, 18, 12, { round: true }),
      top("dark", -95, -108, 28, 14),
      top("dark", 95, -108, 28, 14),
      front("slot", -36, 18, 20, 10),
      front("slot", 36, 18, 20, 10),
      back("slot", -95, 20, 8, 8, { round: true }),
      back("dark", 0, 36, 140, 6),
      back("slot", -10, 18, 64, 14),
      back("slot", 78, 18, 12, 10),
      back("slot", 100, 18, 8, 8, { round: true }),
    ],
  },
  // One collector names 16 in wide, 9 in deep and 3 in tall. A museum page gives 39 by 23 by 7 cm and names no axes, so that triple is not stored. The mesh uses 406 by 229 by 76 mm from the named inches. The wood and the gold have no such tone, so the front band is dark. The side cartridge slot is not drawn. Places are not measured.
  intellivision: {
    size: [406, 229, 76],
    body: "plastic-char",
    corner: 6,
    marks: [
      top("key", -155, 6, 32, 32, { round: true }),
      top("key", 155, 6, 32, 32, { round: true }),
      top("key", -70, 6, 9, 7, { cols: 3, rows: 4, gap: 2 }),
      top("key", 70, 6, 9, 7, { cols: 3, rows: 4, gap: 2 }),
      top("dark", 0, 6, 40, 22),
      front("dark", 0, 26, 360, 16),
      front("key", 90, 12, 48, 8),
      back("slot", 60, 14, 6, 6),
    ],
  },
  // A Japanese hardware page names 140 mm wide, 135 mm deep and 40.4 mm tall for the PI-TG001. Wikipedia's 14 by 14 by 3.5 cm names no axes and is not the figure used. The side jack is not drawn. No back photograph of this model was opened.
  "pc-engine": {
    size: [140, 135, 40.4],
    body: "plastic-white",
    corner: 6,
    marks: [top("slot", 0, 16, 72, 8), front("key", -58, 16, 8, 14)],
  },
  // A fan page lists 304.8 by 177.8 by 76.2 mm and names no axes. Those figures are 12 by 7 by 3 inches. The list stays blank. The mesh uses 305 mm across, 178 mm deep and 76 mm tall after the photograph of a long low unit. Places are not measured.
  "turbografx-16": {
    size: [305, 178, 76],
    body: "plastic-char",
    corner: 6,
    marks: [top("slot", 70, -8, 80, 26), front("slot", 80, 22, 16, 12), back("slot", -16, 24, 78, 18)],
  },
  // Two pages give 270 by 60 by 188 mm. One calls them length, height and width. The list stays blank. The mesh uses 270 mm across the front, 188 mm deep and 60 mm tall after the photograph. Places are not measured. The controller is not part of the body.
  "playstation-scph-1000": {
    size: [270, 188, 60],
    body: "plastic-grey",
    corner: 6,
    marks: [
      top("dark", 16, -8, 110, 110, { round: true }),
      top("key", -90, 10, 22, 22, { round: true }),
      top("key", -90, 40, 12, 12, { round: true }),
      top("key", 100, 20, 22, 22, { round: true }),
      front("slot", -40, 18, 28, 10),
      front("slot", 40, 18, 28, 10),
    ],
  },
  // Wikipedia names width 325 mm, height 98 mm and depth 274 mm for the original. The curved shell is a box here. The disc slot, the front band and a row of rear ports follow the photographs. Places are not measured.
  "playstation-3-original": {
    size: [325, 274, 98],
    body: "plastic-char",
    corner: 8,
    marks: [
      front("slot", -20, 52, 160, 8),
      front("panel", 0, 36, 220, 10),
      front("dark", 0, 18, 240, 8),
      back("slot", -80, 28, 14, 8),
      back("slot", -40, 28, 18, 8),
      back("slot", 10, 28, 14, 8),
      back("slot", 50, 28, 16, 10),
      back("key", 110, 30, 16, 22),
    ],
  },
  // The article names height 74 mm, width 170 mm and depth 23 mm. A screen, a pad and face buttons, from a photograph. The back has a round door. Places are not measured. Printed names are not drawn.
  "psp-psp-1000": {
    size: [170, 23, 74],
    body: "plastic-char",
    corner: 8,
    marks: [
      front("lcd", 6, 46, 78, 44),
      front("key", -62, 48, 8, 8, { round: true, cols: 3, rows: 3, gap: 1 }),
      front("key", 62, 50, 8, 8, { round: true, cols: 3, rows: 3, gap: 1 }),
      front("key", -62, 22, 10, 10, { round: true }),
      back("dark", 0, 40, 52, 52, { round: true }),
      back("panel", 48, 36, 36, 40),
    ],
  },
  // The article names height 83.55 mm, width 182 mm and depth 18.6 mm for the PCH-1000. A screen, two sticks and buttons, from a photograph. No back photograph was opened, so the back is plain. Places are not measured.
  "playstation-vita-pch-1000": {
    size: [182, 18.6, 83.55],
    body: "plastic-char",
    corner: 8,
    marks: [
      front("lcd", 0, 46, 96, 52),
      front("key", -68, 52, 16, 16, { round: true }),
      front("key", 68, 40, 16, 16, { round: true }),
      front("key", -68, 28, 8, 8, { round: true }),
      front("key", 62, 62, 7, 7, { round: true, cols: 2, rows: 2, gap: 2 }),
    ],
  },
  // The article gives 3.1 by 13.1 by 10.8 in and names no axes. The mesh uses 333 mm across, 274 mm deep and 79 mm tall: the photograph is a low wide slab, and 79 is the only figure short enough to be the height. The ribbed half of the top follows the photograph. Places are not measured.
  "xbox-one": {
    size: [333, 274, 79],
    body: "plastic-char",
    corner: 4,
    marks: [top("dark", 80, 0, 140, 200), front("slot", -20, 28, 180, 6)],
  },
  // The article gives 15.1 by 6.5 by 27.5 cm and names no axes. The Series X on this list stands, and the photograph of the Series S is a tall thin tower, so the mesh uses 151 mm across, 65 mm deep and 275 mm tall. The list size stays blank. No back photograph was opened, so the back is plain.
  "xbox-series-s": {
    size: [151, 65, 275],
    body: "plastic-white",
    corner: 4,
    marks: [front("dark", 0, 165, 112, 112, { round: true })],
  },
};
