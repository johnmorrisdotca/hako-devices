// Fairchild's Channel F, the Bally Astrocade, both slim PlayStation 5s, Entex's Adventure Vision and Tiger's R-Zone, drawn from photographs.
// Sizes are in millimetres: across from the middle, up from the table, plans as (x, how far towards the viewer).
import { type Gadget, type Piece, place, type Point, sheet, stud, wire } from "../solid.ts";
import { back, feet, front, on, slab, sockets, top } from "./consoles-later.ts";
import { faced, flatTop, press } from "./consoles-nine.ts";
import { panel } from "./computers-retro.ts";
import { across } from "./desk-peripherals.ts";
import { plate } from "./flat-shell.ts";
import { soft } from "./handhelds-pda.ts";
import { smooth } from "./phone-parts.ts";
import { body } from "./pocket-parts.ts";

export function channelF(): Gadget {
  const wood = "wood-rose";
  const [w, d] = [396, 310];
  const z = d / 2;
  const side: Point[] = [[z, 6], [z - 26, 56], [-z + 20, 90], [-z, 90], [-z, 6]];
  return {
    pieces: [
      // the wood-grain ends and the black middle between them
      ...[-1, 1].map((i) => across(wood, side, i * (w / 2) - 15, i * (w / 2) + 15, 4)),
      across("console-pitch", side.map(([a, y]): Point => [a, y - 1.5]), -w / 2 + 14, w / 2 - 14, 2),
      // the lid of the controllers' bay, the sloping front with the yellow keys and the cartridge's door
      slab("console-night", soft(0, -62, w - 74, 150, 8), 66, 90, 4),
      on("console-gold", soft(0, -62, w - 90, 3, 1), 90, 0.3), on("console-gold", soft(0, -120, w - 90, 3, 1), 90, 0.3),
      ...flatTop("console-gold", "VIDEO ENTERTAINMENT SYSTEM", 9, 0, 90, -104),
      slab("console-night", soft(-86, 82, 150, 50, 4), 20, 60, 3),
      ...["1", "2", "3", "4"].map((name, i) => slab(i === 0 ? "console-yellow" : "console-lemon", soft(-140 + i * 36, 86, 26, 18, 2), 56, 66, 1.4, press(`key-${name}`))),
      ...flatTop("console-white", "TIME  MODE  HOLD  START", 5, -86, 60, 66),
      slab("console-night", soft(92, 70, 150, 70, 4), 30, 64, 3),
      on("hole", soft(92, 58, 116, 16, 2), 64, 0.3), ...flatTop("console-white", "VIDEOCART", 8, 92, 64, 92),
      ...sockets("barrel", [back(110, 40, -z - 0.2)]),
      ...sockets("rca", [back(-90, 40, -z - 0.2)]),
      ...feet(w, d),
    ],
  };
}

export function astrocade(): Gadget {
  const wood = "wood-rose";
  const [w, d] = [410, 290];
  const z = d / 2;
  const side: Point[] = [[z, 6], [z - 18, 36], [-20, 62], [-52, 100], [-z, 100], [-z, 6]];
  const slope = (Math.atan2(26, z - 18 + 20) * 180) / Math.PI;
  /** A frame lying on the slope of the keys, at x and t of the way down it. */
  const bed = (x: number, at: number, lift = 0.4) => place(x, 62 - (26 * (at + 20)) / (z - 2), at, -90 + slope, 0, 0).multiply(place(0, 0, lift));
  return {
    pieces: [
      ...[-1, 1].map((i) => across(wood, side, i * (w / 2) - 12, i * (w / 2) + 12, 3)),
      across("console-pitch", side.map(([a, y]): Point => [a, y - 1.5]), -w / 2 + 11, w / 2 - 11, 2),
      // the gold lines round the deck, the badge on the upright board behind
      ...[-1, 1].map((i) => sheet("console-gold", plate(-1.2, -66, 1.2, 66, 0), bed(i * 178, 52), { weight: 0.4, lift: 0.2 })),
      panel("console-silver", 34, 84, -30, 156, 26, 2, 0.6), panel("console-scarlet", 58, 84, -30, 96, 20, 1, 0.8),
      ...faced("console-white", "arcade", 14, 60, 84, -29), ...faced("console-night", "Bally", 13, -20, 84, -29),
      // the little keyboard of gold keys and the cartridge slot
      sheet("console-gold", plate(-48, -44, 48, 44, 3, 3), bed(-92, 46), { weight: 0.5, lift: 0.2 }),
      ...Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, i) => body("console-gold", plate(-9, -5, 9, 5, 1.6, 2), 0, 4, { front: 0.8, back: 0.2 }, bed(-124 + i * 21.4, 16 + r * 12.6, 0.6), press(`pad-${r}-${i}`)))).flat(),
      sheet("console-night", plate(-70, -34, 70, 34, 3, 3), bed(54, 52), { weight: 0.5, lift: 0.2 }),
      sheet("hole", plate(-54, -7, 54, 7, 2, 3), bed(54, 40), { weight: 0.4, lift: 0.5 }),
      body("console-grey", plate(-22, -6, 22, 6, 2, 3), 0, 5, { front: 1, back: 0.2 }, bed(54, 70, 0.6), press("eject")),
      ...sockets("barrel", [back(130, 50, -z - 0.2)]),
      ...sockets("rca", [back(-130, 50, -z - 0.2)]),
      ...feet(w, d),
    ],
  };
}

function slimFive(disc: boolean): Gadget {
  const white = "console-silver";
  const half = 40;
  const z = 108;
  const wing = (side: -1 | 1): Piece[] => {
    const [x0, x1] = side < 0 ? [-half, -half + 13] : [half - 13, half];
    return [
      // each side's cover is two plates with a slanting gap between them, flaring past the core at the top
      across(white, [[z - 8, 14], [z - 4, 60], [z - 2, 120], [z - 2, 214], [-z + 8, 230], [-z, 237], [-z + 2, 130], [-z + 7, 40], [-z + 12, 14]], x0, x1, 5),
      // the upper plate flares out and runs forward to a point
      across(white, [[z - 2, 220], [z + 1, 270], [z + 6, 320], [z + 15, 358], [z - 30, 352], [-z + 22, 348], [-z + 8, 322], [-z, 244]], x0 + side * 4, x1 + side * 4, 5),
    ];
  };
  return {
    pieces: [
      ...wing(-1), ...wing(1),
      // the black core between them, standing a little proud at the front, with the two sockets and keys
      across("console-pitch", [[z - 12, 8], [z - 8, 340], [-z + 14, 340], [-z + 14, 8]], -half + 12, half - 12, 3),
      ...[-1, 1].map((i) => panel("console-blue", i * (half - 14), 250, z - 9, 2, 150, 0.8, 0.5)),
      ...sockets("usb-c", [front(-6, 96, z - 9), front(8, 96, z - 9)]),
      body("console-night", plate(-12, 40, -6, 66, 3, 4), z - 14, z - 8, { front: 1.6, back: 0.2 }, place(), press("power")),
      ...(disc ? [] : [body("console-night", plate(6, 40, 12, 66, 3, 4), z - 14, z - 8, { front: 1.6, back: 0.2 }, place(), press("network"))]),
      ...Array.from({ length: 14 }, (_, i) => sheet("hole", plate(-half + 18, -1.2, half - 18, 1.2, 1, 2), back(0, 70 + i * 16, -z + 13.8), { weight: 0, lift: 0.1, only: "mesh" })),
      ...sockets("mains-c8", [back(0, 40, -z + 13.8)]),
      // the drive is a swelling low on one side, with its slot and key
      ...(disc ? [across(white, [[z - 20, 14], [z - 30, 186], [-z + 26, 200], [-z + 20, 14]], half - 2, half + 15, 7), panel("hole", half + 6, 104, z - 24, 3.4, 124, 1.6, 0.5), stud("console-night", 3.4, 2, 0.8, front(half + 6, 30, z - 21), press("eject"))] : []),
      // the small stands it rests on
      ...[-58, 58].map((s) => slab("console-night", soft(0, s, 2 * half + 16, 14, 7), 0, 9, 3)),
    ],
  };
}

export function adventureVision(): Gadget {
  const white = "console-silver";
  const [w, d, h] = [300, 250, 300];
  const z = d / 2;
  return {
    pieces: [
      // the white case in side profile: the foot reaching forward, the face leaning back above it
      across(white, [[z, 8], [z, 58], [30, 76], [10, h - 40], [34, h - 22], [20, h], [-z, h], [-z, 8]], -w / 2, w / 2, 6),
      across("console-pitch", [[z + 1.5, 14], [z + 1.5, 56], [31.5, 74], [11.5, h - 42], [6, h - 42], [6, 20]], -w / 2 + 16, w / 2 - 16, 2),
      // the red marquee and the dark red window
      across("console-scarlet", [[36, h - 40], [23, h - 3], [18, h - 3], [30, h - 42]], -w / 2 + 16, w / 2 - 16, 1),
      ...faced("console-white", "ADVENTURE VISION", 22, 0, h - 22, 30),
      panel("console-pitch", 0, 160, 23, 210, 120, 8, 0.4), panel("console-red", 0, 160, 24, 180, 94, 4, 0.5),
      // on the foot: the stick in the middle and the keys either side of it
      stud("console-night", 17, 4, 1.4, top(0, 66, 74), {}, 32), stud("console-silver", 4.4, 30, 1, top(0, 68, 74), press("stick")), stud("console-night", 9, 12, 5, top(0, 96, 74), {}, 32),
      ...[-1, 1].flatMap((i) => [0, 1].flatMap((r) => [0, 1].map((c) => slab("console-white", soft(i * (54 + c * 32), 62 + r * 30, 24, 22, 3), 60, 72 - r * 3, 2, press(`key-${i}-${r}-${c}`))))),
      ...flatTop("console-red", "1  2", 10, -70, 68, 112), ...flatTop("console-red", "3  4", 10, 70, 68, 112),
      ...sockets("barrel", [back(80, 40, -z - 0.2)]),
      ...feet(w, d),
    ],
  };
}

export function rZone(): Gadget {
  const black = "console-pitch";
  /** The head strap, a ring seen from above and a little tipped. */
  const loop = Array.from({ length: 33 }, (_, i): [number, number, number] => {
    const a = (i / 32) * Math.PI * 2;
    return [-60 + 86 * Math.cos(a), 52 + 16 * Math.sin(a), -30 + 68 * Math.sin(a)];
  });
  const pad: Point[] = smooth([[20, -70], [70, -78], [120, -70], [150, -46], [152, -18], [136, -6], [112, -20], [70, -28], [28, -20], [4, -6], [-12, -20], [-10, -48]], 4);
  return {
    pieces: [
      wire("console-night", loop, 9, { weight: 1.2 }),
      // the pod at the temple and the arm that holds the red glass before the eye
      body(black, plate(-168, 24, -110, 90, 22, 8), -52, 4, { front: 8, back: 8, steps: 3 }, place(), { plain: true }),
      body(black, plate(-132, 58, -74, 92, [6, 10, 10, 6], 6), -4, 22, { front: 5, back: 3 }, place(), { plain: true }),
      body("console-scarlet", plate(-106, 76, -76, 90, 2, 3), 21, 24, { front: 0.8, back: 0.2 }, place(), { plain: true }),
      body(black, plate(-104, 8, -78, 78, 8, 6), 12, 24, { front: 4, back: 2 }, place(), { plain: true }),
      body("console-aqua", plate(-102, 4, -80, 34, 8, 6), 26, 29, { front: 1.4, back: 0.6 }, place(), { plain: true }),
      ...faced("console-white", "R-ZONE", 9, -102, 83, 24.2),
      // the hand pad on its lead
      wire("console-night", [[-138, 30, -10], [-90, 6, 40], [-20, 4, 30], [20, 10, 50], [70, 14, 40]], 3, { weight: 0.8 }),
      body(black, pad, 0, 24, { front: 9, back: 3, steps: 3 }, top(0, 0, 0), { plain: true }),
      on("console-night", soft(30, 50, 30, 30, 15), 24, 0.2), slab("console-ash", soft(30, 50, 24, 8, 2), 23, 28, 1, press("pad")), slab("console-ash", soft(30, 50, 8, 24, 2), 23, 28, 1),
      ...[0, 1, 2, 3].map((i) => stud("console-red", 4.4, 3, 1.4, top(66 + i * 10, 24, 58 - i * 2.4), press(`fire-${i + 1}`))),
      ...flatTop("console-white", "TIGER", 6, 72, 24, 42),
    ],
  };
}

export const WOOD_CONSOLES = {
  "fairchild-channel-f": channelF,
  "bally-astrocade": astrocade,
  "playstation-5-slim": () => slimFive(true),
  "playstation-5-slim-digital-edition": () => slimFive(false),
  "entex-adventure-vision": adventureVision,
  "tiger-r-zone": rZone,
};
