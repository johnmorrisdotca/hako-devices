// The Saturn (second model), Sega SC-3000, Famicom Disk System, iQue Player, Sharp C1 television, Mega-CD (first model), PC Engine Shuttle and PC Engine LT,
// drawn from photographs. Sizes are in millimetres: across from the middle, up from the table, plans as (x, how far towards the viewer).
import type { Material } from "../kit.ts";
import { circle, facing, type Gadget, type Piece, place, type Point, sheet, stud } from "../solid.ts";
import { keyboard } from "./apple-keyboards.ts";
import { cap, fleck } from "./computers-keyboards.ts";
import { twoTone } from "./computers-msx-two.ts";
import { panel } from "./computers-retro.ts";
import { at, back, feet, front, on, slab, sockets, top } from "./consoles-later.ts";
import { plate } from "./flat-shell.ts";
import { smooth } from "./phone-parts.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const flatTop = (mat: Material, word: string, high: number, x: number, y: number, z: number, turn = 0) => printed(mat, word, high, top(x, y + 0.3, z), { turn, only: "mesh" });
const faced = (mat: Material, word: string, high: number, x: number, y: number, z: number) => printed(mat, word, high, front(x, y, z + 0.5), { only: "mesh" });
const press = (name: string) => ({ press: { names: [name], travel: 1 } });
const round = (mat: Material, x: number, y: number, z: number, r: number, high: number, name: string) => stud(mat, r, high, Math.min(1.5, r / 3), top(x, y, z), press(name), 16);

export function saturnModelTwo(): Gadget {
  const white = "console-pale";
  const h = 74;
  return {
    pieces: [
      slab("console-mist", plate(-125, -109, 125, 113, 22, 8), 3, 32, 3),
      slab(white, plate(-130, -115, 130, 115, 26, 8), 30, h - 12, 6),
      slab(white, plate(-118, -100, 118, 108, 34, 8), h - 16, h, 6),
      // the round-cornered lid, the finger notch and the name
      on("console-stone", plate(-72, -40, 72, 66, 34, 10), h, 0.15),
      on(white, plate(-70.5, -38.5, 70.5, 64.5, 32.5, 10), h, 0.35),
      sheet("hole", at(0, 0, 52, 8, 4), top(0, h, -2), { weight: 0.5, lift: 0.5 }),
      ...flatTop("console-night", "SEGASATURN", 7.5, 0, h + 0.3, -30),
      // the cartridge slot behind, the three keys and the lamp in front
      slab("console-slate", at(0, -88, 108, 22, 3), h - 4, h + 1, 1), sheet("hole", at(0, 0, 96, 8, 2), top(0, h + 1, -88), { weight: 0.4, lift: 0.3 }),
      slab("console-rose", at(0, 66, 36, 14, 6), h - 2, h + 3, 2, press("open")),
      round("console-mist", -86, h - 1, 58, 11, 4, "power"), round("console-mist", 86, h - 1, 58, 11, 4, "reset"),
      stud("console-night", 2, 1.2, 0.5, top(-44, h, 58)),
      // the two controller sockets and the name on the front
      ...[-30, 30].flatMap((x): Piece[] => [panel("console-mist", x, 29, 115, 40, 20, 5, 0.2), panel("console-night", x, 29, 115, 30, 9, 3, 0.4), panel("hole", x, 29, 115, 25, 4.6, 2, 0.55)]),
      ...faced("console-night", "SEGA", 7, 0, 54, 115),
      // behind: the link, sound and picture, and the mains
      ...sockets("din-8", [back(-60, 26, -115.2)]),
      ...sockets("mini-din-9", [back(16, 26, -115.2)]),
      ...sockets("mains-c8", [back(78, 26, -115.2)]),
      ...[-1, 1].map((i) => sheet("console-grey", at(0, 0, 10, 150, 3), top(i * 108, h - 11.8, 8), { weight: 0.4, lift: 0.3, only: "mesh" })),
      ...feet(230, 200),
    ],
  };
}

export function sc3000(): Gadget {
  const dark = "console-night";
  const keys = twoTone(-34, 24, 14.6, 18.4, "key-taupe", [
    "+escape 1 2 3 4 5 6 7 8 9 0 minus equal backslash _1.6",
    "+tab:1.4 q w e r t y u i o p bracket-left bracket-right +return-low:1.2",
    "+control:1.7 a s d f g h j k l semicolon quote backquote _0.9",
    "+shift:2.1 z x c v b n m comma period slash +shift-right:2 _0.5",
    "_1.4 +caps-lock +graph +space:6.6 +code +alt:1.2 _2.4",
  ]);
  return keyboard({
    size: [362, 198, 22, 44], corner: 3, body: "console-pitch", caps: "console-coal", well: dark, shape: { high: 6.2, side: 2.2, front: 2.8, back: 1.4, dish: 0.4, round: 0.8 }, travel: 2.5, legends: "compact", unit: 18.4,
    blocks: [keys.block],
    extra: (at2) => [
      ...keys.keys(at2),
      // the four cursor keys, the two edit keys, the lamp and the orange reset at the right
      ...([["arrow-up", 144, 26], ["arrow-down", 144, 58], ["arrow-left", 128, 42], ["arrow-right", 162, 42]] as const).flatMap(([name, x, z]) => cap("console-brown", at2, x, z, 15, 13, name)),
      ...cap("key-taupe", at2, 110, -16, 16, 11, "delete"), ...cap("console-orange", at2, 156, -16, 18, 11, "reset"),
      stud("console-red", 1.8, 1, 0.5, at2(134, -18)),
      // the raised band along the back, ribbed, with the name on it and an opening in each side
      slab("console-pitch", at(0, -72, 362, 54, 3), 30, 52, 2),
      ...Array.from({ length: 6 }, (_, i) => fleck(dark, top(0, 52.1, -64 + i * 3.4), 356, 1.6, 0.5, 0.2)),
      sheet("console-night", at(0, 0, 118, 24, 2), top(-112, 52, -84), { weight: 0.4, lift: 0.3 }),
      ...printed("console-blue", "SEGA", 9, top(-146, 52.8, -84), { only: "mesh" }),
      ...printed("console-white", "SC-3000", 8, top(-96, 52.8, -88)),
      ...printed("console-white", "Personal Computer", 3.6, top(-96, 52.8, -78), { only: "mesh" }),
      ...[-1, 1].map((i) => sheet("hole", at(0, 0, 36, 10, 2), place(i * 181.2, 41, -72, 0, i * 90, 0), { weight: 0.5, lift: 0.2 })),
      // the cartridge slot in the right side, and the sockets behind
      sheet("hole", at(0, 0, 70, 16, 2), place(181.2, 22, -52, 0, 90, 0), { weight: 0.5, lift: 0.3 }),
      ...sockets("din-5", [back(-110, 22, -99.2), back(-80, 22, -99.2), back(-50, 22, -99.2)]),
      ...sockets("rca", [back(10, 22, -99.2), back(34, 22, -99.2)]),
      ...sockets("barrel", [back(110, 22, -99.2)]),
    ],
  });
}

export function famicomDiskSystem(): Gadget {
  const red = "console-red";
  // the cap on top is deeper still under the light from above
  const cover = "console-ruby";
  const black = "console-pitch";
  const [w, d] = [150, 200];
  const z = d / 2;
  const chamfered = (x: number, y0: number, y1: number, cut: number): Point[] => [[-x + cut, y0], [x - cut, y0], [x, y0 + cut], [x, y1], [-x, y1], [-x, y0 + cut]];
  return {
    pieces: [
      // the red tray under it and the red cap above, the black body between
      body(red, chamfered(w / 2 - 2, 3, 17, 7), -z, z - 1, { front: 1.5, back: 1.5 }, place(), { plain: true }),
      body(black, plate(-w / 2, 16, w / 2, 62, 2, 3), -z, z, { front: 1.5, back: 1.5 }, place(), { plain: true }),
      body(cover, plate(-w / 2 + 2, 61, w / 2 - 2, 69, [1, 3, 3, 1], 3), -z, z - 3, { front: 2, back: 2 }, place(), { plain: true }),
      // the slot for the disk card, with its flap, the yellow eject key and the lamp
      panel("console-night", -8, 51, z, 90, 13, 1, 0.2), panel("hole", -8, 51, z, 84, 8, 0.8, 0.45), panel("console-night", -8, 46, z, 22, 14, 1, 0.6),
      body("console-yellow", plate(6, 34, 23, 40, 1.5, 3), z - 1, z + 3, { front: 0.8, back: 0.2 }, place(), press("eject")),
      ...faced("console-white", "EJECT", 3, 14, 29, z),
      panel("console-night", 55, 46, z, 30, 26, 1, 0.2), stud("console-red", 1.6, 1, 0.5, front(56, 37, z)),
      ...[52, 48].map((y) => panel("console-mist", 55, y, z, 25, 1.6, 0.5, 0.45)),
      // the ribbed ends of the face and the lettering
      ...[-64, 64].flatMap((x) => [20, 24.5, 29].map((y) => panel("console-night", x, y, z, 17, 2, 0.8, 0.3))),
      ...printed("console-white", "Nintendo", 7, front(-30, 27, z + 0.5)),
      panel("console-mist", -36, 20, z, 21, 5, 0.6, 0.3), ...faced("console-night", "HVC-022", 3, -36, 20, z + 0.2),
      ...faced("console-white", "FAMILYCOMPUTER DISK SYSTEM", 3, 17, 20, z),
      // behind: the lead to the adapter and the power
      ...sockets("mini-din-8", [back(-40, 36, -z - 0.2)]),
      ...sockets("barrel", [back(38, 36, -z - 0.2)]),
      ...feet(w, d),
    ],
  };
}

export function iQuePlayer(): Gadget {
  const silver = "console-iron";
  const h = 36;
  const half: Point[] = [[0, -62], [30, -62], [52, -58], [68, -48], [77, -30], [81, -8], [82, 16], [79, 38], [73, 57], [65, 68], [56, 72], [48, 68], [43, 57], [38, 43], [31, 31], [20, 24], [0, 22]];
  const outline: Point[] = [...half, ...half.slice(1, -1).map(([x, z]): Point => [-x, z]).reverse()].map(([x, z]): Point => [x, -z]);
  return {
    pieces: [
      slab("console-coal", at(0, -18, 104, 70, 24), 2, 16, 4),
      body(silver, smooth(outline, 6), 12, h, { front: 9, back: 2.5, steps: 3 }, facing.top(0, 0, 0), { plain: true }),
      // the round speaker field with its slots and the name
      on("console-iron", at(0, -12, 76, 76, 38), h, 0.1),
      ...Array.from({ length: 13 }, (_, i) => fleck("console-night", top(-30 + i * 5, h + 0.1, -12), 2.2, 2 * Math.sqrt(36 ** 2 - (-30 + i * 5) ** 2), 1, 0.4)),
      stud(silver, 15, 1.2, 0.5, top(0, h, -12)),
      ...printed("console-night", "iQue", 9, top(0, h + 1.6, -12)),
      // the stick in its dark well, the cross, the face keys and the small ones above
      on("console-night", at(-50, -26, 42, 42, 20), h, 0.3),
      stud("console-ash", 7, 8, 1.5, top(-50, h, -26)), round("console-night", -50, h + 7, -26, 10.5, 5, "stick"),
      body("console-night", [[-5, -15], [5, -15], [7, -7], [15, -5], [15, 5], [7, 7], [5, 15], [-5, 15], [-7, 7], [-15, 5], [-15, -5], [-7, -7]], 0, 5, { front: 2, back: 0.3 }, top(-48, h, 14), press("pad")),
      round("console-leaf", 27, h, -10, 8, 5, "b"), round("console-navy", 33, h, 9, 8, 5, "a"),
      ...[[50, -30, "c-up"], [62, -18, "c-right"], [38, -18, "c-left"], [50, -6, "c-down"]].map(([x, z, name]) => round("console-sun", x as number, h, z as number, 6, 5, name as string)),
      round("console-red", 8, h, -46, 5, 3, "start"), round("console-night", 14, h, -55, 4, 3, "power"),
      ...[-24, -12, 0, 12, 24].map((x) => stud("console-mist", 2, 0.8, 0.4, top(x, h, 32), { only: "mesh" })),
      // the card slot behind and the sockets
      sheet("hole", at(0, 0, 50, 6, 1), back(0, 22, -62.2), { lift: 0.2 }),
      ...sockets("mini-usb", [back(-36, 22, -60.4)]),
    ],
  };
}

export function sharpC1(): Gadget {
  const red = "console-scarlet";
  const [w, d] = [380, 330];
  const z = d / 2;
  return {
    pieces: [
      // the red cabinet, narrowing behind the tube
      body(red, plate(-w / 2, 68, w / 2, 368, 8, 4), -20, z, { front: 4, back: 2 }, place(), { plain: true }),
      body("console-brick", plate(-150, 80, 150, 335, 20, 4), -z, -18, { front: 2, back: 14 }, place(), { plain: true }),
      // the dark front with the tube in it, the maker's name and the speaker mesh
      panel("console-night", 0, 222, z, 356, 272, 6, 0.2),
      panel("console-coal", 1, 223, z, 292, 236, 14, 0.4), panel("hole", 1, 224, z, 266, 214, 22, 0.55),
      ...printed("console-white", "SHARP", 9, front(0, 95, z + 0.8)),
      panel("console-ash", 0, 76, z, 336, 13, 2, 0.4),
      ...[66, 108].map((x) => panel("console-night", x, 76, z, 30, 9, 1, 0.6)),
      // the red rail with its silver bar and keys, over the black foot with the cartridge door
      body(red, plate(-w / 2, 40, w / 2, 70, 3, 3), -z + 10, z + 4, { front: 3, back: 1 }, place(), { plain: true }),
      panel("console-silver", 0, 48, z + 4, 376, 6, 3, 0.3),
      ...Array.from({ length: 8 }, (_, i) => body("console-pale", plate(38 + i * 17, 45, 51 + i * 17, 52, 1, 2), z + 3, z + 7, { front: 0.6, back: 0.2 }, place(), press(`key-${i + 1}`))),
      body("console-coal", plate(-175, 0, 175, 42, 2, 3), -z + 20, z - 2, { front: 1.5, back: 1 }, place(), { plain: true }),
      stud("console-silver", 9, 2, 0.6, front(-145, 20, z - 2)), stud("hole", 5.5, 2.6, 0.6, front(-145, 20, z - 2)),
      panel("console-night", -60, 24, z - 2, 104, 24, 1, 0.2), panel("hole", -60, 27, z - 2, 92, 12, 1, 0.45), ...faced("console-white", "ROM CASSETTE LOADING", 4, -64, 8, z - 2),
      panel("console-night", 48, 24, z - 2, 90, 24, 1, 0.2), ...faced("console-white", "CONNECTION PIT", 4, 48, 8, z - 2),
      body("console-night", plate(104, 12, 126, 32, 2, 3), z - 3, z + 2, { front: 0.8, back: 0.2 }, place(), press("power")),
      stud("console-silver", 4.5, 1.2, 0.5, front(145, 18, z - 2)), stud("hole", 2.4, 1.6, 0.4, front(145, 18, z - 2)),
      // behind: the vents and the aerial socket
      ...Array.from({ length: 14 }, (_, i) => sheet("hole", at(0, 0, 8, 90, 3), back(-117 + i * 18, 250, -z - 0.3), { weight: 0.3, lift: 0.1, only: "mesh" })),
      ...sockets("coax", [back(-90, 130, -z - 0.3)]),
    ],
  };
}

export function megaCd(): Gadget {
  const black = "console-pitch";
  const [w, d] = [300, 212];
  const z = d / 2;
  return {
    pieces: [
      // the two feet at the front and the body on them
      ...[-118, 118].flatMap((x) => [slab("console-night", at(x, 70, 52, 56, 14), 0, 14, 3), slab("console-night", at(x, -76, 44, 40, 10), 0, 14, 3)]),
      slab("console-coal", at(0, -4, w - 12, d - 10, 8), 10, 30, 3),
      slab(black, at(0, 0, w, d, 10), 28, 70, 4),
      // the tray with the name plate, and the lamps beside the disc mark
      panel("console-mist", -52, 46, z, 164, 32, 2, 0.2), panel(black, -52, 46, z, 160, 28, 1.5, 0.4),
      panel("console-silver", -82, 46, z, 80, 22, 1.5, 0.55), panel("console-night", -82, 46, z, 76, 18.5, 1, 0.7),
      ...printed("console-white", "SEGA CD", 11.5, front(-82, 46, z + 1)),
      panel("console-mist", 77, 46, z, 96, 28, 2, 0.2), panel(black, 77, 46, z, 93, 25, 1.5, 0.4),
      ...[48, 106].map((x) => panel("console-mist", x, 46, z, 26, 11, 1, 0.6)),
      ...faced("console-white", "READY", 4, 48, 46, z + 0.5), ...faced("console-white", "ACCESS", 4, 106, 46, z + 0.5),
      ...faced("console-silver", "COMPACT DISC", 3.6, 77, 46, z + 0.3),
      ...printed("console-silver", "SEGA", 6, front(118, 30.5, z + 0.5)),
      // the seam along the front, above the tray
      panel("console-mist", 0, 64, z, w - 16, 2.4, 1, 0.3),
      sheet("console-silver", circle(4.6, 24), front(77, 54.5, z), { weight: 0.4, lift: 0.6, only: "mesh" }), sheet("console-night", circle(1.6, 12), front(77, 54.5, z), { weight: 0, lift: 0.75, only: "mesh" }),
      // the plug that takes the console on top, and the bracket on the right side
      slab("console-night", at(116, -6, 16, 92, 3), 68, 78, 1.5), sheet("hole", at(116, -6, 6, 76, 1), top(0, 78, 0), { weight: 0.4, lift: 0.2 }),
      slab(black, at(w / 2 + 8, -10, 22, 120, 6), 30, 96, 4),
      ...Array.from({ length: 16 }, (_, i) => fleck("hole", back(-90 + i * 8, 46, -z - 0.2), 3.4, 24, 1.4)),
      ...sockets("rca", [back(70, 42, -z - 0.2), back(90, 42, -z - 0.2)]),
      ...sockets("barrel", [back(120, 42, -z - 0.2)]),
    ],
  };
}

export function pcEngineShuttle(): Gadget {
  const grey = "console-ash";
  const h = 40;
  const half: Point[] = [[0, 100], [18, 99], [32, 94], [44, 83], [61, 76], [79, 65], [95, 48], [106, 26], [112, 0], [114, -34], [111, -60], [103, -77], [90, -85], [68, -88], [44, -88], [22, -90], [0, -90]];
  const outline: Point[] = [...half, ...half.slice(1, -1).map(([x, z]): Point => [-x, z]).reverse()].map(([x, z]): Point => [x, -z]);
  return {
    pieces: [
      slab("console-pitch", smooth(outline).map(([x, y]): Point => [x * 0.95, y * 0.95]), 3, 18, 3),
      body(grey, smooth(outline), 16, h, { front: 10, back: 1, steps: 3 }, facing.top(0, 0, 0), { plain: true }),
      // the two fins standing at the back and running forward
      ...[-1, 1].map((i) => body(grey, [[-100, 0], [20, 0], [-78, 26], [-100, 26]], -7, 7, { front: 3, back: 3 }, place(i * 34, h - 2, 0, 0, -90, 0))),
      // the card door in the nose and the raised middle with the name
      slab("console-iron", at(0, -10, 62, 74, [3, 14, 14, 3]), h - 2, h + 6, 2),
      on("console-night", at(0, 58, 46, 62, 4), h, 0.2), on(grey, at(0, 58, 42, 58, 3), h, 0.4),
      sheet("hole", at(0, 0, 30, 3, 1), top(0, h, 30), { weight: 0.4, lift: 0.6 }),
      ...flatTop("console-aqua", "SHUTTLE", 11, 0, h + 6, -16), ...flatTop("console-aqua", "PC Engine", 6, 4, h + 6, -2),
      ...[-1, 1].flatMap((i) => Array.from({ length: 7 }, (_, k) => fleck("hole", top(i * (58 + k * 6), h + 0.1, -48), 2.6, 34 - k * 2.4, 1.2))),
      // the green power slide on the left and the controller socket at the front
      on("console-night", at(-82, 34, 24, 14, 3), h, 0.3), slab("console-green", at(-84, 34, 11, 9, 2), h - 1, h + 3, 1, press("power")),
      ...flatTop("console-pale", "POWER", 3.4, -82, h, 21),
      ...sockets("din-8", [place(52, 24, 82, 0, 30, 0)]),
      ...sockets("rca", [back(-30, 24, -90.3), back(-10, 24, -90.3)]),
      ...sockets("barrel", [back(34, 24, -90.3)]),
      ...feet(150, 140),
    ],
  };
}

export function pcEngineLt(): Gadget {
  const grey = "console-lead";
  const [w, d, h] = [148, 130, 32];
  // the lid stands at the back edge, leaning a little away
  const hinge = -d / 2 + 6;
  const lid = (lift: number) => place(0, h + 2, hinge, -12, 0, 0).multiply(place(0, 0, lift));
  const dot = (mat: Material, x: number, z: number, r: number, name: string) => round(mat, x, h, z, r, 3.4, name);
  return {
    pieces: [
      slab("console-slate", at(0, 0, w - 4, d - 4, 6), 2, 14, 2),
      slab(grey, at(0, 0, w, d, 7), 12, h, 3),
      // the card door in the middle of the front, the speaker slots and the two round marks
      on("console-night", at(0, 30, 62, 62, 3), h, 0.15), on(grey, at(0, 30, 59, 59, 2), h, 0.35),
      ...Array.from({ length: 6 }, (_, i) => fleck("console-night", top(0, h + 0.1, -44 + i * 4.4), 34, 1.8, 0.8)),
      ...[42, 56].map((x) => stud("console-slate", 4, 1, 0.5, top(x, h, -30))),
      // on the left the turbo switches, the pad and the green power slide
      ...[-18, -4].flatMap((z) => [on("console-night", at(-56, z, 12, 5, 2), h, 0.2), round("console-night", -59, h, z, 2.6, 3, `turbo-${z}`)]),
      dot("console-night", -53, 17, 15, "pad"),
      ...flatTop("console-orange", "CD-CALL", 3.2, -53, h, -1),
      on("console-night", at(-50, 44, 22, 17, 2), h, 0.2), slab("console-green", at(-50, 44, 17, 12, 1.5), h - 1, h + 3, 1, press("power")),
      ...flatTop("console-white", "POWER", 3, -50, h, 56),
      // on the right select, run, and the two fire keys
      slab("console-night", at(44, 6, 11, 6, 3), h - 1, h + 2.6, 1, press("select")), slab("console-night", at(62, 6, 11, 6, 3), h - 1, h + 2.6, 1, press("run")),
      ...flatTop("console-white", "SELECT", 3, 43, h, 14), ...flatTop("console-white", "RUN", 3, 62, h, 14),
      dot("console-night", 44, 28, 6.5, "button-2"), dot("console-night", 62, 28, 6.5, "button-1"),
      ...flatTop("console-white", "II", 4, 44, h, 40), ...flatTop("console-white", "I", 4, 62, h, 40),
      sheet("hole", at(0, 0, 24, 8, 2), front(0, 16, d / 2 + 0.2), { lift: 0.1 }),
      ...sockets("phones", [front(-52, 18, d / 2 + 0.2)]), ...sockets("din-8", [front(52, 18, d / 2 + 0.2)]),
      // the lid: the black surround of the screen, the maker above, and the catch at its top
      body("console-night", plate(-42, -4, 42, 8, 3, 3), -5, 5, { front: 2, back: 2 }, place(0, h + 2, hinge)),
      body(grey, plate(-78, 6, 78, 136, 8, 4), -12, -2, { front: 2, back: 3 }, lid(0), { plain: true }),
      sheet("console-night", plate(-69, 20, 69, 126, 3, 3), lid(-2), { weight: 0.7, lift: 0.15 }),
      sheet("hole", plate(-52, 38, 52, 118, 1, 2), lid(-2), { weight: 0.6, lift: 0.35 }),
      ...printed("console-white", "NEC", 7, lid(-1.5).multiply(place(-52, 124, 0)), { only: "mesh" }),
      body("console-slate", plate(-30, 132, 30, 141, 3, 3), -11, 0, { front: 1.5, back: 1.5 }, lid(0)),
    ],
  };
}

export const EIGHT_CONSOLES = {
  "saturn-model-2": saturnModelTwo,
  "sc-3000": sc3000,
  "famicom-disk-system": famicomDiskSystem,
  "ique-player": iQuePlayer,
  "sharp-nintendo-television-c1-nes-tv": sharpC1,
  "mega-cd-sega-cd-model-1": megaCd,
  "pc-engine-shuttle": pcEngineShuttle,
  "pc-engine-lt": pcEngineLt,
};
