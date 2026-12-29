// The Commodore CDTV, Philips NMS 8250, Sharp X68000, Sega Teradrive and Mega Jet, drawn from photographs. Sizes are in millimetres:
// across from the middle, up from the table.
import type { Material } from "../kit.ts";
import { type Gadget, type Piece, place, type Point, sheet, stud } from "../solid.ts";
import { at, back, feet, front, slab, sockets, top } from "./consoles-later.ts";
import { panel } from "./computers-retro.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const words = (mat: Material, word: string, high: number, x: number, y: number, z: number) => printed(mat, word, high, front(x, y, z + 0.6), { only: "mesh" });
const behind = (mat: Material, word: string, high: number, x: number, y: number, z: number) => printed(mat, word, high, back(x, y, z - 0.6), { only: "mesh" });
const screw = (x: number, y: number, z: number) => stud("console-silver", 3, 1, 0.5, back(x, y, z), { only: "mesh", weight: 0 });
/** A flat piece on a side face, `z` back to front. */
const side = (mat: Material, x: number, y: number, z: number, w: number, h: number, r = 1, lift = 0.2): Piece => sheet(mat, at(0, 0, w, h, r), place(x, y, z, 0, x > 0 ? 90 : -90, 0), { weight: 0.5, lift });
const button = (mat: Material, x: number, y: number, z: number, w: number, h: number, name: string, r = 1): Piece =>
  body(mat, plate(x - w / 2, y - h / 2, x + w / 2, y + h / 2, r, 3), z - 1, z + 2.4, { front: 0.8, back: 0.2 }, place(), { press: { names: [name], travel: 1.2 } });

export function cdtv(): Gadget {
  const black = "console-pitch";
  const [w, d] = [430, 330];
  const z = d / 2;
  return {
    pieces: [
      slab(black, at(0, 0, w, d, 4), 14, 88, 1.5),
      // the two round feet at the front, silver ringed, and two behind
      ...[-170, 166].flatMap((x) => [stud("console-ash", 21, 14, 2, place(x, 0, z - 30, -90, 0, 0)), stud("console-silver", 14, 14.4, 0.6, place(x, 0, z - 30, -90, 0, 0))]),
      ...[-170, 166].map((x) => stud("console-night", 18, 14, 2, place(x, 0, -z + 30, -90, 0, 0))),
      panel("hole", 0, 23, z, w - 4, 1.2, 0.3, 0.15),
      ...[-48, 40].map((x) => panel("hole", x, 18.5, z, 1.2, 9, 0.3, 0.15)),
      // power, headphones and the green lamp
      button("console-ash", -197, 71, z, 21, 10, "power"),
      ...words("console-silver", "POWER", 3.6, -197, 81, z),
      stud("console-silver", 6, 1.4, 0.5, front(-194, 42, z)), stud("hole", 3, 1.8, 0.4, front(-194, 42, z)),
      panel("led-green", -170, 70, z, 2.6, 10, 0.8, 0.3),
      // the drawer of the disc caddy, with its flap and eject key
      panel("console-night", -99, 57, z, 142, 42, 1.5, 0.2), panel("console-ash", -99, 66, z, 130, 17, 1, 0.35),
      panel("hole", -99, 50, z, 132, 11, 1, 0.45), panel("console-night", -99, 46, z, 100, 3, 0.8, 0.6),
      ...words("console-silver", "COMPACT DISC", 3.6, -99, 71, z + 0.4),
      button("console-ash", -59, 39, z, 17, 6, "eject"),
      // the display window
      panel("console-night", 49, 50, z, 136, 23, 1.5, 0.25), panel("hole", 14, 51, z, 36, 12, 1, 0.45),
      ...words("console-aqua", "12:00", 9, 44, 50, z + 0.4),
      panel("led-amber", 100, 50, z, 8, 3, 0.8, 0.45),
      // the keys on the right, and the volume rocker split on the slant
      button("console-ash", 139, 59, z, 40, 10, "play"), button("console-ash", 139, 45, z, 40, 10, "stop"),
      panel("console-red", 139, 45, z + 2.4, 5, 5, 1, 0.2),
      button("console-ash", 129, 33, z, 18, 5, "rewind"), button("console-ash", 150, 33, z, 18, 5, "forward"),
      button("console-ash", 174, 33, z, 18, 5, "cd-tv"), button("console-ash", 197, 33, z, 18, 5, "reset"),
      body("console-ash", [[165, 40], [180, 40], [188, 64], [165, 64]], z - 1, z + 2.4, { front: 0.8, back: 0.2 }, place(), { press: { names: ["volume-down"], travel: 1.2 } }),
      body("console-ash", [[183, 40], [206, 40], [206, 64], [191, 64]], z - 1, z + 2.4, { front: 0.8, back: 0.2 }, place(), { press: { names: ["volume-up"], travel: 1.2 } }),
      ...printed("console-gold", "Commodore", 8.5, front(184, 80, z + 0.5)),
      ...words("console-silver", "CDTV", 6, 190, 71, z),
      // behind: sound, the sockets of the computer, the two music sockets, the card cover and the mains
      ...Array.from({ length: 16 }, (_, i) => sheet("hole", at(0, 0, 2.6, 56, 1.2), back(210 - i * 5, 50, -z), { weight: 0.3, lift: 0.2, only: "mesh" })),
      ...sockets("din-5", [back(96, 62, -z - 0.1), back(74, 62, -z - 0.1)]),
      ...sockets("rca", [back(47, 62, -z - 0.1), back(31, 62, -z - 0.1)]),
      ...sockets("db-19", [back(0, 60, -z - 0.1), back(-150, 60, -z - 0.1)]),
      ...sockets("db-25-male", [back(-50, 60, -z - 0.1)]),
      ...sockets("db-25", [back(-100, 60, -z - 0.1)]),
      ...sockets("din-5", [back(20, 32, -z - 0.1), back(-4, 32, -z - 0.1)]),
      ...sockets("mains-c14", [back(98, 34, -z - 0.1)]),
      sheet("console-night", at(0, 0, 96, 24, 2), back(-70, 33, -z), { weight: 0.5, lift: 0.3 }), screw(-28, 33, -z - 0.3), screw(-112, 33, -z - 0.3),
      ...sockets("coax", [back(-142, 33, -z - 0.1), back(-166, 33, -z - 0.1)]),
      ...sockets("rca", [back(-188, 33, -z - 0.1)]),
      ...behind("console-silver", "AUDIO OUT", 3.4, 39, 74, -z), ...behind("console-silver", "DISK DRIVE", 3.4, 0, 74, -z),
      ...behind("console-silver", "SERIAL", 3.4, -50, 74, -z), ...behind("console-silver", "PARALLEL", 3.4, -100, 74, -z),
      ...behind("console-silver", "RGB VIDEO", 3.4, -150, 74, -z), ...behind("console-silver", "MIDI", 3.4, 8, 20, -z), ...behind("console-silver", "EXPANSION", 3.4, -70, 18, -z),
      ...Array.from({ length: 12 }, (_, i) => sheet("hole", at(0, 0, 3, 56, 1.2), top(-170 + i * 8, 88.1, -110), { weight: 0.2, only: "mesh" })),
    ],
  };
}

export function nms8250(): Gadget {
  const grey = "console-slate";
  const [w, d] = [420, 350];
  const z = d / 2;
  const rear = -d / 2;
  return {
    pieces: [
      slab(grey, at(0, -4, w - 2, d - 8, 3), 6, 84, 1.5),
      body(grey, plate(-w / 2, 5, w / 2, 85, 3, 3), z - 12, z, { front: 2, back: 0.5 }, place(), { plain: true }),
      // the grilles of the lid: three of three fields
      ...[-145, 0, 145].flatMap((x) => [-36, 0, 36].flatMap((dx) => Array.from({ length: 5 }, (_, i) => sheet("hole", at(0, 0, 2.6, 46, 1.2), top(x + dx - 12 + i * 6, 84.1, -105), { weight: 0.2, lift: 0.1, only: "mesh" })))),
      // the blank bay and the 3.5-inch drive with its slot, key and lamp
      panel("console-night", -29.5, 54, z, 113, 39, 1, 0.2),
      panel("console-night", 83, 54, z, 111, 39, 1, 0.2), panel("hole", 87, 62, z, 92, 4.5, 1, 0.45), panel("console-pitch", 83, 54, z, 54, 8, 1.5, 0.45),
      button("console-night", 82, 49, z, 43, 6, "eject"),
      panel("led-amber", 128, 49, z, 5, 2.4, 0.8, 0.45),
      // the dark band with the power and reset keys
      panel("console-coal", -5, 25, z, 374, 14, 7, 0.2),
      button("console-night", -179, 25, z, 22, 7, "power", 3.4), button("console-night", 164, 25, z, 22, 7, "reset", 3.4),
      panel("led-green", -160, 25, z, 4.5, 2.4, 1, 0.45),
      ...words("console-silver", "POWER", 3.6, -147, 25, z), ...words("console-silver", "RESET", 3.6, 141, 25, z),
      panel("hole", 0, 13, z, w - 6, 1, 0.3, 0.15),
      ...printed("console-white", "PHILIPS", 7.5, front(-180, 68, z + 0.5)),
      ...words("console-white", "NMS 8250", 6, -104, 69, z),
      ...words("console-white", "MSX 2", 6.5, 154, 72, z), ...words("console-silver", "256 K RAM", 3.4, 160, 63, z), ...words("console-silver", "720 K DISK DRIVE", 3, 165, 56, z),
      ...words("console-orange", "New Media Systems", 4.6, 162, 40, z),
      // behind: the aerial, the three phono sockets, SCART, the recorder, hand controls, printer and keyboard
      sheet("console-coal", plate(-w / 2 + 14, 9, w / 2 - 14, 80, 2, 2), back(0, 0, rear + 0.8), { weight: 0.5, lift: 0.1 }),
      ...[-1, 1].flatMap((i) => [screw(i * 201, 70, rear + 0.6), screw(i * 201, 16, rear + 0.6)]),
      ...sockets("coax", [back(163, 56, rear)]),
      ...sockets("rca", [back(65, 58, rear), back(41, 58, rear), back(25, 58, rear)]),
      sheet("console-blue", at(0, 0, 54, 17, 3), back(-28, 58, rear), { weight: 0.6, lift: 0.5 }), sheet("hole", at(0, 0, 45, 6, 1), back(-28, 58, rear), { weight: 0.5, lift: 0.8 }),
      ...sockets("din-8", [back(124, 29, rear)]),
      ...sockets("de-9", [back(94, 28, rear), back(60, 28, rear)]),
      ...sockets("centronics-36", [back(10, 29, rear)]),
      sheet("console-night", at(0, 0, 50, 13, 1), back(-61, 28, rear), { weight: 0.5, lift: 0.5 }), sheet("hole", at(0, 0, 40, 6, 1), back(-61, 28, rear), { weight: 0.5, lift: 0.8 }),
      stud("console-night", 7, 6, 2, back(-118, 66, rear)),
      sheet("console-white", at(0, 0, 60, 22, 1), back(-148, 36, rear), { weight: 0.4, lift: 0.5 }),
      ...printed("console-night", "PHILIPS", 6, back(-148, 40, rear - 1.2), { only: "mesh" }),
      ...printed("console-night", "NMS 8250", 4, back(-148, 31, rear - 1.2), { only: "mesh" }),
      ...behind("console-silver", "LUMINANCE VIDEO AUDIO", 3.2, 44, 71, rear), ...behind("console-silver", "AUDIO / VIDEO OUT", 3.2, -76, 71, rear),
      ...behind("console-silver", "HAND CONTROL", 3.2, 77, 40, rear), ...behind("console-silver", "PRINTER", 3.2, 10, 40, rear), ...behind("console-silver", "KEY BOARD", 3.2, -61, 40, rear),
      ...feet(w - 30, d - 40),
    ],
  };
}

export function x68000(): Gadget {
  const dark = "console-ash";
  const tower = (x: number) => body(dark, plate(x - 33, 30, x + 33, 330, [2, 7, 7, 2], 4), -130, 130, { front: 1.6, back: 1.6 }, place(), { plain: true });
  const near = 130;
  return {
    pieces: [
      // the base under both towers with its own front and back sockets
      slab("console-night", at(0, 4, 168, 282, 6), 1, 31, 3),
      tower(-44), tower(44),
      ...[78, 180, 282].map((y) => slab("console-night", at(0, -60, 24, 12, 4), y, y + 10, 2)),
      // the floppy tower: its name, the two upright slots with their pale flags, and the eject keys
      ...printed("console-gold", "X68000", 11, front(-49, 289, near + 0.6)),
      ...words("console-white", "PERSONAL WORKSTATION", 3, -46, 277, near),
      ...words("console-white", "0", 5, -55, 182, near), ...words("console-white", "1", 5, -33, 182, near),
      body("console-night", plate(-72, 92, -18, 128, 12, 4), near - 1, near + 0.6, { front: 0.6, back: 0.1 }, place(), { plain: true }),
      ...[-55, -33].flatMap((x, i): Piece[] => [
        panel("hole", x, 108, near + 0.6, 4, 124, 1.6, 0.3),
        body("console-buff", plate(-9, 93, 9, 126, 2, 3).map(([px, py]): Point => [px, py]), x - 2, x + 2, { front: 0.6, back: 0.6 }, place(0, 0, near + 6, 0, 90, 0), { press: { names: [`eject-${i}`], travel: 2 } }),
        panel("console-night", x, 40, near, 4, 9, 1, 0.4),
      ]),
      ...words("console-white", "EJECT", 3.6, -44, 40, near),
      // the other tower: its groove with four lamps and their names, and the maker at its foot
      panel("console-night", 49, 250, near, 13, 160, 1.5, 0.25),
      ...[["16MHz", 300], ["10MHz", 268], ["TIMER", 236], ["HD BUSY", 204]].flatMap(([word, y]): Piece[] => [
        ...words("console-white", word as string, 4, 30, y as number, near),
        panel("console-grey", 49, y as number, near, 9, 2.4, 0.8, 0.45),
      ]),
      ...printed("console-white", "SHARP", 7, front(34, 48, near + 0.6)),
      // the front of the base
      stud("console-night", 5, 2, 0.6, front(-70, 17, 145)), stud("hole", 2.6, 2.4, 0.4, front(-70, 17, 145)),
      button("console-night", -42, 16, 145, 20, 12, "power", 4),
      panel("console-blue", -6, 16, 145, 5, 22, 1.5, 0.3),
      stud("console-night", 8, 5, 1.5, front(22, 16, 145), { press: { names: ["volume"], travel: 0.6 } }),
      ...sockets("din-7", [front(48, 16, 145.2)]),
      stud("console-night", 8.5, 3, 1.5, front(70, 16, 145)),
      ...words("console-white", "VOLUME KEYBOARD MOUSE", 3, 46, 5, 145),
      // behind: the card slots and their sockets on one tower, the grille and the power on the other
      sheet("console-silver", plate(-9, 160, 11, 318, 1, 2), back(46, 0, -131.6), { weight: 0.6, lift: 0.1 }),
      ...[1, 2].map((i) => sheet("console-night", plate(-28, 160, 28, 318, 1, 2), back(44 - (i - 1.5) * 0.1, 0, -131.4 + i * 0.05), { weight: 0.3, only: "mesh" })),
      ...[296, 182].map((y) => sheet("console-white", at(0, 0, 9, 32, 3), back(40, y, -131.8), { weight: 0.4, lift: 0.3 })),
      ...sockets("din-8", [back(44, 262, -132), back(44, 244, -132), back(44, 226, -132)]),
      stud("console-silver", 6, 7, 1, back(46, 150, -131)), stud("console-night", 7, 6, 2, back(28, 143, -131)),
      ...sockets("din-8", [back(32, 122, -131.4)]),
      ...sockets("rca", [back(52, 100, -131.4)]),
      ...sockets("da-15", [place(52, 66, -131.4, 0, 180, 90)]),
      ...sockets("db-25-male", [place(28, 68, -131.4, 0, 180, 90)]),
      ...behind("console-white", "I/O SLOT", 4, 44, 324, -131), ...behind("console-white", "TV CONTROL", 3.2, 52, 135, -131),
      ...Array.from({ length: 11 }, (_, i) => sheet("hole", at(0, 0, 3, 76 - Math.abs(i - 5) * 7, 1.4), place(-70 + i * 5.4, 270, -131.4, 0, 180, 40), { weight: 0.3, lift: 0.2, only: "mesh" })),
      stud("console-silver", 6, 7, 1, back(-44, 196, -131)),
      sheet("console-night", at(0, 0, 30, 20, 2), back(-44, 168, -131.4), { weight: 0.5, lift: 0.2 }),
      ...[-37, -51].map((x) => sheet("hole", at(0, 0, 3, 9, 1), back(x, 168, -131.6), { lift: 0.4 })),
      button("console-night", -60, 140, -131, 10, 26, "mains", 2),
      ...sockets("mains-c8", [back(-32, 140, -131.4)]),
      ...sockets("db-25", [place(-30, 80, -131.4, 0, 180, 90)]),
      ...sockets("scsi-50", [place(-56, 80, -131.4, 0, 180, 90)]),
      ...sockets("db-25-male", [back(44, 16, -137.3)]),
      ...sockets("phones", [back(6, 16, -137.3), back(-18, 16, -137.3)]),
      ...sockets("de-9", [back(-52, 16, -137.3)]),
      ...[-28, 28].map((x) => slab("console-night", at(x * 2.2, 0, 34, 250, 3), 330, 332, 0.8)),
    ],
  };
}

export function teradrive(): Gadget {
  const dark = "console-ash";
  const [w, d] = [360, 380];
  const z = d / 2;
  return {
    pieces: [
      slab("console-night", at(0, -4, w - 16, d - 14, 4), 4, 34, 2),
      slab(dark, at(0, 0, w, d, 8), 30, 94, 4),
      // the cartridge lid on the left of the top
      sheet("console-night", at(-98, 92, 110, 44, 6), top(0, 94.1, 0), { weight: 0.6, lift: 0.1 }),
      sheet(dark, at(-98, 93, 105, 39, 4), top(0, 94.1, 0), { weight: 0.5, lift: 0.3 }),
      sheet("hole", at(-98, 72, 30, 2.4, 1), top(0, 94.1, 0), { weight: 0.3, lift: 0.4 }),
      // the covered bay on the left, the 3.5-inch drive on the right
      panel("console-night", -95, 57, z, 116, 28, 2, 0.2), panel(dark, -95, 57, z, 112, 24, 1.5, 0.35),
      panel("hole", -138, 56, z, 12, 1.4, 0.5, 0.5), panel("hole", -52, 56, z, 12, 1.4, 0.5, 0.5),
      panel("console-night", 106, 58, z, 100, 24, 2, 0.2), panel("hole", 104, 63, z, 88, 3.6, 1, 0.45), panel("console-pitch", 100, 55, z, 40, 9, 1.5, 0.45),
      button("console-night", 138, 50, z, 15, 5, "eject"),
      panel("led-green", 40, 45, z, 4, 3, 1, 0.3),
      // the strip of controls below: reset, microphone and volume sliders, headphones and the orange power key
      panel("console-night", 0, 19, z - 9, 320, 24, 2, 0.2),
      button("console-ash", -122, 16, z - 9, 20, 6, "reset"), ...words("console-silver", "RESET", 3.4, -122, 25, z - 9),
      panel("hole", -66, 17, z - 9, 34, 3, 1, 0.45), button("console-pale", -72, 17, z - 9, 6, 9, "mic-level"),
      panel("hole", 24, 17, z - 9, 76, 3, 1, 0.45), button("console-pale", 30, 17, z - 9, 8, 9, "volume"),
      ...words("console-silver", "MIC LEVEL", 3.4, -66, 26, z - 9), ...words("console-silver", "VOLUME", 3.4, 24, 26, z - 9),
      stud("console-silver", 5, 1.2, 0.5, front(92, 17, z - 8.6)), stud("hole", 2.6, 1.6, 0.4, front(92, 17, z - 8.6)),
      button("console-orange", 122, 17, z - 9, 14, 14, "power", 3),
      ...printed("console-silver", "SEGA", 6.5, front(-122, 37, z + 0.5)),
      ...printed("console-silver", "TERADRIVE", 6.5, front(94, 37, z + 0.5)),
      ...Array.from({ length: 16 }, (_, i) => sheet("hole", at(0, 0, 3.4, 40, 1.4), back(-130 + i * 8, 62, -z), { weight: 0.3, lift: 0.1, only: "mesh" })),
      ...[-1, 1].map((i) => stud("rubber", 12, 6, 1.5, place(i * 150, 0, z - 30, -90, 0, 0))),
      ...[-1, 1].map((i) => stud("rubber", 12, 6, 1.5, place(i * 150, 0, -z + 30, -90, 0, 0))),
    ],
  };
}

export function megaJet(): Gadget {
  const shell = "console-ash";
  const t = 19;
  const outline = plate(-108, 0, 108, 100, [30, 14, 14, 30], 7);
  const face = (x: number, y: number) => front(x, y, t);
  const disc = (mat: Material, x: number, y: number, r: number, lift = 0.2) => sheet(mat, at(0, 0, r * 2, r * 2, r), face(x, y), { weight: 0.5, lift });
  const round = (mat: Material, x: number, y: number, r: number, name: string) => stud(mat, r, 3.2, 1.6, face(x, y), { press: { names: [name], travel: 1 } });
  return {
    pieces: [
      body(shell, outline, -t, t, { front: 7, back: 9, steps: 3 }),
      // the cartridge slot along the top, and the plug of the cable at its left
      sheet("console-night", at(0, 0, 112, 20, 3), top(4, 100.1, 0), { weight: 0.6, lift: 0.1 }), sheet("hole", at(0, 0, 102, 11, 2), top(4, 100.1, 0), { weight: 0.5, lift: 0.4 }),
      sheet("console-night", at(0, 0, 26, 14, 6), top(-82, 99.8, 0), { weight: 0.5, lift: 0.1 }),
      ...[-86, -79].map((x) => stud("console-silver", 1.4, 8, 0.5, top(x, 99.8, 0))),
      // the sunk fields of the pad and of the six keys
      disc("console-night", -83, 41, 22, 0.1), disc("console-night", 62, 38, 29, 0.1),
      disc("console-coal", -83, 41, 15.5, 0.3),
      body("console-pitch", [[-4, -13], [4, -13], [4, -4], [13, -4], [13, 4], [4, 4], [4, 13], [-4, 13], [-4, 4], [-13, 4], [-13, -4], [-4, -4]], 0, 3.6, { front: 1, back: 0.2 }, face(-83, 41), { press: { names: ["pad"], travel: 1.4 } }),
      ...[["x", 32, 30, 5], ["y", 45, 36, 5], ["z", 59, 39, 5]].map(([name, x, y, r]) => round("console-pale", x as number, y as number, r as number, name as string)),
      ...[["a", 38, 14, 6.6], ["b", 51, 19, 6.6], ["c", 67, 22, 6.6]].map(([name, x, y, r]) => round("console-night", x as number, y as number, r as number, name as string)),
      ...[["reset", 57], ["start", 73]].flatMap(([name, x]) => [disc("console-night", x as number, 68, 5.4), stud("console-blue", 4.2, 2.6, 1.6, face(x as number, 68), { press: { names: [name as string], travel: 0.8 } })]),
      ...words("console-white", "RESET", 3.6, 56, 79, t), ...words("console-white", "START", 3.6, 74, 79, t),
      // the dark window of the name plate and the ribs under it
      sheet("console-night", at(0, 0, 66, 18, 4), face(-10, 74), { weight: 0.6, lift: 0.2 }),
      sheet("console-red", [[-9, -4], [-4, 4], [-2, -1], [1, 4], [1, -4]], face(-31, 75), { lift: 0.4, only: "mesh" }),
      ...words("console-silver", "MULTIPURPOSE", 3, -2, 69, t + 0.2),
      ...Array.from({ length: 5 }, (_, i) => sheet("console-night", at(0, 0, 76, 1.6, 0.8), face(-10, 56 + i * 2.8), { weight: 0.3, lift: 0.15 })),
      ...printed("console-silver", "SEGA", 7, face(-80, 81)),
      ...printed("console-silver", "MEGA JET", 8, face(-9, 28)),
      ...words("console-white", "POWER", 3.6, -80, 68, t), sheet("led-red", at(0, 0, 6, 2.6, 1.2), face(-81, 62), { lift: 0.3 }),
      // the lines where the shell is joined
      ...[-52, 30].map((x) => sheet("console-night", at(0, 0, 0.9, 88, 0.3), face(x, 50), { weight: 0.3, lift: 0.1 })),
    ],
  };
}

export const BOX_COMPUTERS = { cdtv, "philips-nms-8250": nms8250, "sharp-x68000": x68000, teradrive, "mega-jet": megaJet };
