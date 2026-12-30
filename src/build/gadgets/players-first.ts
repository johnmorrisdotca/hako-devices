// Early music players: Diamond's Rio PMP300, Sony's Discman D-NE1 and MiniDisc MZ-1, Creative's Nomad Jukebox and ZEN Micro, iRiver's H320
// and SanDisk's Sansa Clip, drawn from photographs. Sizes are in millimetres; standing ones have their face at z = 0, up from the foot.
import type { Material } from "../kit.ts";
import { bar, type Gadget, type Piece, place, type Point, sheet, stud } from "../solid.ts";
import { panel } from "./computers-retro.ts";
import { faced, flatTop, press } from "./consoles-nine.ts";
import { back, front, on, slab, sockets, top } from "./consoles-later.ts";
import { across } from "./desk-peripherals.ts";
import { plate } from "./flat-shell.ts";
import { soft } from "./handhelds-pda.ts";
import { smooth } from "./phone-parts.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const shell = (mat: Material, outline: readonly Point[], deep: number, front_ = 2, backward = 4) => body(mat, outline, -deep, 0, { front: front_, back: backward, steps: 4 }, place(), { plain: true });
const key = (mat: Material, x: number, y: number, r: number, name: string, high = 2) => stud(mat, r, high, Math.min(1.2, r / 3), front(x, y, 0), press(name), 24);
/** An oval key on a face, `wide` by `high`. */
const oval = (mat: Material, x: number, y: number, wide: number, high: number, name: string, z = 0, turn = 0) => body(mat, plate(-wide / 2, -high / 2, wide / 2, high / 2, high / 2, 6), 0, 2.4, { front: 1.2, back: 0.2 }, place(x, y, z, 0, 0, turn), press(name));
const sideways = (mat: Material, word: string, high: number, x: number, y: number, turn: number) => printed(mat, word, high, front(x, y, 0.5), { only: "mesh", turn });

export function rioPmp300(): Gadget {
  const black = "console-night";
  const [w, h] = [64, 91];
  const hub: Point = [0, 36];
  /** The dark keys set in the gold ring, at angles from the top. */
  const around: readonly (readonly [string, number])[] = [["volume-down", -40], ["volume-up", 40], ["random", -95], ["repeat", -138], ["a-b", 180]];
  return {
    pieces: [
      shell(black, plate(-w / 2, 0, w / 2, h, 5, 8), 16, 1.6, 4),
      panel("console-pitch", 1, 75, 0, 40, 25, 3, 0.2), panel("lcd-olive", 1, 74, 0, 31, 15, 1, 0.4),
      stud("console-gold", 23, 1.6, 0.8, front(hub[0], hub[1], 0), {}, 56),
      stud("console-night", 14.4, 2, 0.8, front(hub[0], hub[1], 0), {}, 48),
      stud("console-gold", 13, 3, 1.2, front(hub[0], hub[1], 0), press("play-pause"), 44),
      ...[45, -45].map((turn) => sheet("console-night", plate(-0.5, -11, 0.5, 11, 0.4, 2), front(hub[0], hub[1], 3.1).multiply(place(0, 0, 0, 0, 0, turn)), { weight: 0.3, lift: 0.1 })),
      ...faced("console-night", "▶∣∣", 3, hub[0], hub[1] + 7, 2.8), ...faced("console-night", "◀◀", 2.6, hub[0] - 8, hub[1], 2.8), ...faced("console-night", "▶▶", 2.6, hub[0] + 8, hub[1], 2.8), stud("console-night", 1.4, 3.1, 0.1, front(hub[0], hub[1] - 8, 0), { only: "mesh" }, 8),
      ...around.map(([name, angle]) => {
        const t = (angle * Math.PI) / 180;
        return oval("console-ash", hub[0] + 19 * Math.sin(t), hub[1] + 19 * Math.cos(t), 10, 6.4, name, 0, -angle);
      }),
      ...faced("console-silver", "DIGITAL", 3.4, 1, 87.6, 0),
      ...sideways("console-pale", "DIAMOND", 5, -27, 64, 90),
      ...sideways("console-silver", "RANDOM", 2.6, -27.4, 36, 90),
      ...faced("console-silver", "REPEAT", 2.6, -20, 13.6, 0),
      ...faced("console-silver", "VOL", 2.4, 0, 61, 0), ...faced("console-silver", "A↔B", 2.6, 0, 9, 0),
      ...faced("console-silver", "Rio", 5.4, -23, 6, 0), ...faced("console-silver", "PMP300", 2.4, -11, 5.4, 0),
      // the maker's own edge connector in the head, the earphones' socket beside it, and the hold switch on the side
      sheet("hole", plate(-14, -3, 12, 3, 1), top(0, h + 0.1, -8), { weight: 0.6, lift: 0.1 }),
      ...Array.from({ length: 13 }, (_, i) => sheet("console-gold", plate(-13 + i * 2, -1.6, -12 + i * 2, 1.6, 0), top(0, h + 0.1, -8), { weight: 0.2, lift: 0.25, only: "mesh" })),
      ...sockets("phones", [top(22, h + 0.2, -8)]),
      bar("console-coal", 1.6, 14, 6, 0.6, place(w / 2 + 0.2, 62, -8), press("hold")),
      sheet("console-pitch", plate(-22, 8, 22, 52, 3, 3), back(0, 0, -16.1), { weight: 0.5, lift: 0.1 }),
    ],
  };
}

export function discmanNe(): Gadget {
  const silver = "brushed-silver";
  const outline = smooth([[0, 68], [38, 62], [60, 42], [67, 4], [62, -34], [44, -60], [0, -70], [-44, -60], [-62, -34], [-67, 4], [-60, 42], [-38, 62]], 6);
  return {
    pieces: [
      body("console-stone", outline, 0, 9, { front: 1.6, back: 4, steps: 4 }, top(0, 0, 0), { plain: true }),
      body(silver, outline, 9, 13, { front: 3.4, back: 0.4, steps: 5 }, top(0, 0, 0), { plain: true }),
      // the domed lid over the disc with its two rings and its hub
      stud(silver, 58, 3.4, 3, top(0, 12, -2), {}, 72),
      stud("console-stone", 43, 3.7, 0.4, top(0, 12, -2), {}, 64), stud(silver, 42, 4.4, 1.6, top(0, 12, -2), {}, 64),
      stud("console-silver", 12, 5, 1.2, top(0, 12, -2), {}, 36),
      ...flatTop("console-grey", "SONY", 9, 0, 16.4, -36),
      ...flatTop("console-grey", "WALKMAN", 5, 0, 17, 0),
      ...flatTop("console-grey", "ATRAC3plus MP3", 3.6, 0, 16.4, 30),
      ...([["open", -44, 52], ["play", -20, 62], ["stop", 0, 64], ["next", 20, 62]] as const).map(([name, x, z]) => slab("console-pale", soft(x, z, 13, 5, 2), 11, 15, 1.2, press(name))),
      ...sockets("phones", [front(30, 6, 61), front(42, 6, 55)]),
      ...sockets("barrel", [back(-30, 6, -63)]),
    ],
  };
}

export function miniDiscFirst(): Gadget {
  const black = "console-night";
  const [w, d, h] = [116, 106, 43];
  const z = d / 2;
  const small = (x: number, at_: number, r: number, name: string, mat: Material = "console-coal") => stud(mat, r, 2.2, 0.8, top(x, h, at_), press(name), 20);
  return {
    pieces: [
      body(black, soft(0, 0, w, d, 8), 3, h, { front: 4, back: 3, steps: 4 }, top(0, 0, 0), { plain: true }),
      // the glass at the head, the names under it on a raised panel
      on("console-ash", soft(-14, -20, 68, 58, 8), h, 0.2),
      on("console-pitch", soft(-12, -37, 58, 20, 2), h, 0.4), on("lcd-pale", soft(-12, -37, 50, 14, 1), h, 0.6),
      ...flatTop("console-white", "SONY", 5, -16, h + 0.4, -22),
      ...flatTop("console-pale", "MD", 6, -16, h + 0.4, -12), ...flatTop("console-pale", "WALKMAN", 3.6, -16, h + 0.4, -3),
      ...flatTop("console-scarlet", "DIGITAL RECORDING", 2.4, -16, h + 0.4, 2), ...flatTop("console-pale", "MINIDISC PORTABLE RECORDER MZ-1", 2, -16, h + 0.4, 6.4),
      // the two rows of ten name keys, the recorder's keys down the right side
      ...["ABC", "DEF", "GHI", "JKL", "MNO"].flatMap((letters, i): Piece[] => [small(-45 + i * 13.4, 22, 4, `key-${i + 1}`), ...flatTop("console-white", letters, 2, -45 + i * 13.4, h + 0.2, 16), ...flatTop("console-white", `${i + 1}`, 2.4, -45 + i * 13.4, h + 2.4, 22)]),
      ...["PQR", "STU", "VWX", "YZ", "⎵"].flatMap((letters, i): Piece[] => [small(-45 + i * 13.4, 36, 4, `key-${(i + 6) % 10}`), ...flatTop("console-white", letters, 2, -45 + i * 13.4, h + 0.2, 30), ...flatTop("console-white", `${(i + 6) % 10}`, 2.4, -45 + i * 13.4, h + 2.4, 36)]),
      small(22, 34, 4, "enter"),
      ...["TRACK NAME", "DISC NAME", "DATE"].flatMap((word, i): Piece[] => [small(31, -36 + i * 10, 3, word.toLowerCase().replace(" ", "-")), ...flatTop("console-white", word, 2, 45, h + 0.2, -36 + i * 10)]),
      ...[-6, 4].flatMap((at_, r) => [-1, 1].map((s) => slab("console-silver", soft(38 + s * 6, at_, 11, 5, 2.4), h, h + 2, 0.8, press(`${r ? "seek" : "skip"}-${s < 0 ? "back" : "on"}`)))),
      ...(["play", "pause", "stop"] as const).flatMap((name, i): Piece[] => [body("console-silver", soft(38, 15 + i * 11, 17, 8, 4), h - 0.5, h + 2.4, { front: 1.4, back: 0.2 }, top(0, 0, 0), press(name)), ...flatTop("console-night", ["▶", "∣∣", "⎵"][i], 4, 38, h + 2.6, 15 + i * 11)]),
      // the disc's door in the front face and the eject key
      panel("hole", -12, 26, z, 76, 7, 2, 0.3), panel("console-pitch", -12, 11, z, 84, 9, 2, 0.2),
      stud("console-silver", 6, 3, 1.2, front(42, 22, z), press("eject"), 28),
      ...sockets("phones", [place(w / 2 + 0.2, 18, 26, 0, 90, 0), place(w / 2 + 0.2, 18, 8, 0, 90, 0), place(w / 2 + 0.2, 18, -10, 0, 90, 0)]),
      ...sockets("mini-toslink", [place(-w / 2 - 0.2, 20, 14, 0, -90, 0)]),
      ...sockets("barrel", [place(w / 2 + 0.2, 20, -32, 0, 90, 0)]),
    ],
  };
}

export function nomadJukebox(): Gadget {
  const blue = "calc-blue";
  // lying on the table with its two shoulders at the back
  const outline = smooth([[0, 62], [30, 63], [50, 66], [61, 59], [65, 30], [62, -22], [50, -48], [28, -63], [0, -68], [-28, -63], [-50, -48], [-62, -22], [-65, 30], [-61, 59], [-50, 66], [-30, 63]], 5);
  const lower = smooth([[0, 44], [24, 40], [40, 26], [52, -2], [54, -28], [44, -51], [24, -62], [0, -65], [-24, -62], [-44, -51], [-54, -28], [-52, -2], [-40, 26], [-24, 40]], 5);
  const h = 36;
  const flat = (mat: Material, x: number, far: number, wide: number, high: number, name: string) => body(mat, plate(x - wide / 2, far - high / 2, x + wide / 2, far + high / 2, high / 2, 6), h + 1, h + 4, { front: 1.6, back: 0.2 }, top(0, 0, 0), press(name));
  return {
    pieces: [
      body("console-mist", outline, 0, 14, { front: 1, back: 6, steps: 4 }, top(0, 0, 0), { plain: true }),
      body(blue, outline, 14, h, { front: 9, back: 1, steps: 6 }, top(0, 0, 0), { plain: true }),
      body("brushed-silver", lower, h - 4, h + 1.4, { front: 3, back: 0.2, steps: 4 }, top(0, 0, 0), { plain: true }),
      // the glass in its blue frame
      body(blue, smooth([[0, 36], [24, 34], [33, 20], [31, -2], [18, -8], [0, -9], [-18, -8], [-31, -2], [-33, 20], [-24, 34]], 5), h - 2, h + 3.4, { front: 2, back: 0.2, steps: 3 }, top(0, 0, 0), { plain: true }),
      on("console-pitch", soft(0, -14, 50, 27, 3), h + 3.4, 0.2), on("lcd-grey", soft(0, -14, 46, 23, 1), h + 3.4, 0.4),
      ...[-22, 0, 22].map((x, i) => flat("console-pale", x, -13 + (i === 1 ? -1.6 : 0), 10, 5, `soft-${i + 1}`)),
      ...([["library", "LIB", -35, -18], ["eax", "EAX", -37, -29], ["up", "▲", 35, -18], ["down", "▼", 37, -29]] as const).flatMap(([name, word, x, far]): Piece[] => [flat("console-pale", x, far, 12, 6, name), ...flatTop("console-night", word, 2.6, x, h + 4.2, -far)]),
      flat("console-pale", 0, -32, 28, 9, "play"), flat("console-pale", -20, -40, 15, 7, "previous"), flat("console-pale", 20, -40, 15, 7, "next"), flat("console-pale", 0, -49, 22, 8, "stop"),
      ...([["▶", 0, -32], ["∣◀◀", -20, -40], ["▶▶∣", 20, -40], ] as const).flatMap(([word, x, far]) => flatTop("console-night", word, 3, x, h + 4.2, -far)),
      on("console-night", soft(0, 49, 3, 3, 0), h + 4.2, 0.2),
      on("console-night", soft(-38, -46, 36, 11, 5), h, 0.3), ...flatTop("console-white", "CREATIVE", 5, -38, h + 0.4, -46),
      ...flatTop("console-white", "NOMAD", 8, 36, h + 0.4, -50), ...flatTop("console-white", "JUKEBOX", 4.4, 37, h + 0.4, -41),
      sheet("hole", plate(-9, -2.6, 9, 2.6, 2.6), front(0, 10, 66.6), { weight: 0.5 }),
      ...sockets("phones", [back(-34, 20, -58), back(-20, 20, -59), back(-6, 20, -59.6)]),
      ...sockets("usb-b", [back(14, 20, -59)]),
      ...sockets("barrel", [back(34, 20, -57.6)]),
    ],
  };
}

export function zenMicro(): Gadget {
  const face = "console-orange";
  const [w, h] = [51, 84];
  const pad = (name: string, word: string, x: number, y: number, wide: number, high: number): Piece[] => [body("console-brick", plate(x - wide / 2, y - high / 2, x + wide / 2, y + high / 2, 1.4, 4), 0, 0.9, { front: 0.3, back: 0.1 }, place(), press(name)), ...faced("console-white", word, 3, x, y, 0.6)];
  return {
    pieces: [
      shell("console-silver", plate(-w / 2, 0, w / 2, h, 9, 10), 18, 3, 6),
      body(face, plate(-w / 2 + 3, 3, w / 2 - 3, h - 3, 7, 10), -1, 0.4, { front: 0.6, back: 0.1 }, place(), { plain: true }),
      panel("console-pale", 0, 60, 0.4, 37, 27, 2, 0.2), panel("lcd-grey", 0, 60, 0.4, 33, 23, 1, 0.4),
      ...faced("console-white", "CREATIVE", 3.2, 0, 77, 0.4),
      // the touch keys and the strip between them
      ...pad("play", "▶∣∣", 0, 39, 12, 8), ...pad("previous", "∣◀◀", -14, 34, 11, 9), ...pad("next", "▶▶∣", 14, 34, 11, 9),
      ...pad("back", "↶", -13, 14, 11, 9), ...pad("menu", "=", 13, 14, 11, 9), ...pad("strip", "↑", 0, 22, 9, 20),
      ...sockets("phones", [top(-12, h + 0.2, -9)]),
      ...sockets("mini-usb", [place(w / 2 + 0.2, 40, -9, 0, 90, 90)]),
      bar("console-pale", 12, 2, 6, 0.8, place(10, h + 0.2, -9), press("power")),
      sheet("console-pitch", plate(-19, 8, 19, 62, 5, 4), back(0, 0, -18.1), { weight: 0.5, lift: 0.1 }),
    ],
  };
}

export function iriverThreeTwenty(): Gadget {
  const black = "console-pitch";
  const [w, h] = [103, 62];
  const pad = (name: string, x: number, y: number, wide: number, high: number) => body("console-coal", plate(x - wide / 2, y - high / 2, x + wide / 2, y + high / 2, 1.6, 4), 0, 2, { front: 0.9, back: 0.1 }, place(), press(name));
  return {
    pieces: [
      shell(black, plate(-w / 2, 0, w / 2, h, 6, 8), 24, 2.4, 6),
      panel("console-night", 22, 33, 0, 43, 36, 2, 0.2), panel("hole", 22, 33, 0, 38, 31, 1, 0.4),
      pad("up", -26, 45, 12, 10), pad("down", -26, 19, 12, 10), pad("previous", -39, 32, 10, 12), pad("next", -13, 32, 10, 12),
      stud("console-pale", 8.6, 1, 0.4, front(-26, 32, 0), {}, 36), stud("console-blue", 7, 2.4, 1, front(-26, 32, 0), press("navi"), 36),
      ...faced("console-white", "NAVI", 2.8, -26, 32, 2.2),
      ...faced("console-scarlet", "▶∣∣", 3, -26, 45, 2), panel("console-scarlet", -26, 19, 2, 3, 3, 0, 0.2), ...faced("console-scarlet", "-", 4, -39, 32, 2), ...faced("console-scarlet", "+", 4, -13, 32, 2),
      pad("record", -42, 49, 8, 8), pad("a-b", -42, 14, 8, 8),
      stud("console-scarlet", 2, 2.4, 0.6, front(-42, 49, 0), {}, 16), ...faced("console-scarlet", "A-B", 2.4, -42, 14, 2),
      ...faced("console-silver", "MULTI-CODEC JUKEBOX", 2.4, 23, 9.6, 0),
      ...faced("console-pale", "iriver", 4.4, -30, 7, 0),
      ...sockets("phones", [top(-36, h + 0.2, -12), top(-24, h + 0.2, -12)]),
      ...sockets("mini-usb", [place(w / 2 + 0.2, 44, -12, 0, 90, 90)]),
      ...sockets("usb-a", [place(w / 2 + 0.2, 22, -12, 0, 90, 90)]),
      bar("console-silver", 2, 14, 8, 0.8, place(w / 2 + 0.2, 8, -12), press("power")),
      ...sockets("barrel", [place(-w / 2 - 0.2, 20, -12, 0, -90, 0)]),
      sheet("console-night", plate(-42, 8, 42, 54, 4, 4), back(0, 0, -24.1), { weight: 0.5, lift: 0.1 }),
    ],
  };
}

export function sansaClip(): Gadget {
  const black = "console-pitch";
  const [w, h] = [35, 55];
  // the clip behind: a curved tongue standing off the back, joined at the head
  const clip: Point[] = [[-13, h - 4], [-17, h - 2], [-19.4, h - 8], [-19, 34], [-17.4, 20], [-19.6, 9], [-18, 8.4], [-15.8, 20], [-17.2, 34], [-17.4, h - 8], [-16.4, h - 4], [-13, h - 6.4]];
  return {
    pieces: [
      shell(black, plate(-w / 2, 0, w / 2, h, 6, 10), 13, 3, 4),
      panel("hole", 0, 42, 0, 29, 19, 2, 0.2),
      ...Array.from({ length: 17 }, (_, i) => {
        const high = [3, 5, 8, 6, 9, 7, 5, 6, 8, 4, 6, 9, 7, 5, 4, 6, 3][i];
        return sheet("calc-blue-ink", plate(-13 + i * 1.55, 42, -12 + i * 1.55, 42 + high, 0), front(0, 0, 0.3), { weight: 0, lift: 0.2, only: "mesh" });
      }),
      ...faced("console-white", "sansa", 3.4, -4, 36, 0.2),
      stud("console-night", 11.6, 2.4, 1, front(-1.8, 17, 0), {}, 48), stud("calc-blue-ink", 12.1, 0.8, 0.2, front(-1.8, 17, 0), {}, 48),
      stud("console-coal", 5, 3.4, 1.2, front(-1.8, 17, 0), press("select"), 32),
      ...([["play", "▶∣∣", 6.8, 17], ["previous", "∣◀◀", -10.4, 17], ["menu", "=", -1.8, 8.4]] as const).flatMap(([name, word, x, y]): Piece[] => [bar("console-night", 3.6, 3.6, 0.6, 0.2, place(x, y, 2.4), press(name)), ...faced("calc-blue-ink", word, 2.4, x, y, 2.4)]),
      key("console-coal", 12, 26, 3, "home", 1.4), ...faced("console-pale", "⎵", 3, 12, 26, 1.2),
      across("console-night", clip.map(([z, y]): Point => [z + 1, y]), -10, 10, 0.6),
      ...sockets("phones", [place(8, -0.2, -6.5, 90, 0, 0)]),
      ...sockets("micro-usb", [place(-w / 2 - 0.2, 24, -6.5, 0, -90, 90)]),
      bar("console-coal", 2, 12, 5, 0.8, place(w / 2 + 0.2, 36, -6.5), press("volume")),
    ],
  };
}

export const FIRST_PLAYERS = {
  "rio-pmp300": rioPmp300,
  "sony-d-ne1": discmanNe,
  "sony-mz-1": miniDiscFirst,
  "creative-nomad-jukebox": nomadJukebox,
  "creative-zen-micro": zenMicro,
  "iriver-h320": iriverThreeTwenty,
  "sandisk-sansa-clip": sansaClip,
};
