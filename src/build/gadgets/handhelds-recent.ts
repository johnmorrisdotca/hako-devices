// Tiger's Game.com, the Playdate, Analogue Pocket, Steam Deck OLED, the two ROG Allys, Legion Go, MSI Claw and Tapwave Zodiac, standing with
// the face forward, drawn from photographs. Places on a face are in millimetres across from the middle and up from the foot.
import type { Material } from "../kit.ts";
import { bar, type Gadget, type Piece, place, type Point, sheet, stud } from "../solid.ts";
import { back, front, top } from "./consoles-later.ts";
import { faced, press } from "./consoles-nine.ts";
import { panel } from "./computers-retro.ts";
import { plate } from "./flat-shell.ts";
import { smooth } from "./phone-parts.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";
import { steamDeck } from "./steam-deck.ts";

const shell = (mat: Material, outline: readonly Point[], t: number, edge = 4) => body(mat, outline, -t, 0, { front: edge / 2, back: edge, steps: 3 }, place(), { plain: true });
const key = (mat: Material, x: number, y: number, r: number, name: string, high = 2.6) => stud(mat, r, high, Math.min(1.2, r / 3), front(x, y, 0), press(name), 28);
/** A thumb stick with its dished cap in a ring of light. */
const stick = (x: number, y: number, name: string, ring: Material = "console-night"): Piece[] => [stud(ring, 12.4, 1.4, 0.5, front(x, y, 0), {}, 40), stud("console-night", 10, 2.4, 0.8, front(x, y, 0), {}, 36), stud("console-coal", 5, 7, 1.4, front(x, y, 0)), stud("console-night", 8, 9.4, 2, front(x, y, 0), press(name), 36)];
const cross = (mat: Material, x: number, y: number, r: number): Piece[] => [body(mat, plate(x - r, y - r / 3, x + r, y + r / 3, 1.2, 3), -0.5, 2.6, { front: 0.8, back: 0.1 }, place(), press("left")), body(mat, plate(x - r / 3, y - r, x + r / 3, y + r, 1.2, 3), -0.5, 2.6, { front: 0.8, back: 0.1 }, place(), press("up"))];
const four = (mat: Material, ink: Material, x: number, y: number, apart: number, r: number): Piece[] => ([["Y", 0, 1], ["B", 1, 0], ["A", 0, -1], ["X", -1, 0]] as const).flatMap(([name, i, j]) => [key(mat, x + i * apart, y + j * apart, r, name.toLowerCase()), ...faced(ink, name, r * 1.1, x + i * apart, y + j * apart, 2.6)]);
/** The outline of a body with rounded grips, from its right half. */
const round = (half: readonly Point[]): Point[] => smooth([...half, ...half.slice(1, -1).map(([x, y]): Point => [-x, y]).reverse()], 4);

export function gameCom(): Gadget {
  const outline = round([[0, 1], [52, 0], [80, 4], [93, 18], [95, 58], [92, 98], [80, 110], [48, 114], [0, 116]]);
  return {
    pieces: [
      shell("console-iron", outline, 22, 3),
      // the grey face over the upper part, the screen in it
      body("console-silver", [[-91, 38], [-58, 34], [58, 34], [91, 38], [92, 96], [80, 108], [46, 112], [-46, 112], [-80, 108], [-92, 96]], -1, 0.6, { front: 0.6, back: 0.1 }, place(), { plain: true }),
      panel("console-pale", -4, 66, 0.6, 84, 70, 5, 0.2), panel("hole", -4, 66, 0.6, 74, 60, 2, 0.4),
      ...faced("console-night", "game.com", 8, -4, 105, 0.9),
      ...Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, i) => stud("hole", 1.4, 0.8, 0.2, front(-76 + i * 6 + r * 1.5, 100 - r * 6, 0.6), { only: "mesh" }, 10))).flat(),
      stud("console-night", 14, 2, 0.8, front(-66, 62, 0.6), {}, 36), ...cross("console-coal", -66, 62, 11),
      stud("console-aqua", 4.4, 2.6, 1, front(56, 92, 0.6), press("on-off")),
      ...([["a", 58, 68], ["b", 75, 68], ["c", 58, 54], ["d", 75, 54]] as const).flatMap(([name, x, y]) => [stud("console-mist", 6.6, 1.6, 0.6, front(x, y, 0.6)), stud("console-night", 5, 3.4, 1.4, front(x, y, 0.6), press(name)), ...faced("console-white", name.toUpperCase(), 5, x, y, 4)]),
      ...["menu", "sound", "pause"].flatMap((name, i) => [body("console-lagoon", plate(40 + i * 16, 39, 52 + i * 16, 44, 2.4, 4), 0, 2.4, { front: 0.8, back: 0.2 }, place(), press(name)), ...faced("console-night", name.toUpperCase(), 3, 46 + i * 16, 48, 0.8)]),
      // the stylus lying in its trough along the foot
      panel("console-night", -8, 20, 0, 126, 17, 8, 0.3), bar("console-pitch", 108, 9, 6, 3, place(-8, 20, 2.2), press("stylus")),
      ...faced("console-silver", "TIGER", 6, -8, 33, 0.4),
      sheet("console-pitch", plate(-40, 24, 40, 62, 4, 3), back(0, 0, -22.1), { weight: 0.5, lift: 0.1 }),
    ],
  };
}

export function playdate(): Gadget {
  const yellow = "console-marigold";
  const [w, h] = [76, 74];
  return {
    pieces: [
      shell(yellow, plate(-w / 2, 0, w / 2, h, 4.5, 8), 9, 1.6),
      panel("console-night", -4.5, 52, 0, 62, 40, 3.4, 0.2), panel("hole", -4.5, 52, 0, 56, 34, 1, 0.4),
      ...cross(yellow, -21, 17, 9.6),
      key(yellow, 6, 22, 4.4, "b"), key(yellow, 21, 22, 4.4, "a"), ...faced("console-white", "B", 4.6, 6, 22, 2.6), ...faced("console-white", "A", 4.6, 21, 22, 2.6),
      key(yellow, 32, 66, 2.8, "menu", 1.6),
      panel("console-night", 32, 51, 0, 2.6, 13, 1.2, 0.2),
      ...[-33, 33].flatMap((x) => [5, 69].map((y) => stud("console-silver", 2.6, 0.6, 0.2, front(x, y, 0)))),
      // the crank folded out of the right side, and its key
      body("console-silver", plate(w / 2, 40, w / 2 + 5, 62, 2.4, 5), -7, -2, { front: 1, back: 1 }, place(), { plain: true }),
      body(yellow, plate(w / 2 + 4, 58, w / 2 + 17, 66, 1.6, 4), -8, -1, { front: 1.4, back: 1.4 }, place(), press("crank")),
      bar("console-silver", 12, 2.4, 5, 0.8, place(14, h + 0.6, -4.5), press("lock")),
      ...printed("console-night", "Playdate", 6, back(0, 40, -9.2), { only: "mesh" }),
    ],
  };
}

export function analoguePocket(): Gadget {
  const black = "console-night";
  const [w, h] = [88, 149];
  return {
    pieces: [
      shell(black, plate(-w / 2, 0, w / 2, h, 4, 8), 22, 2),
      panel("console-pitch", 0, 104, 0, 80, 80, 2, 0.2), panel("hole", 0, 107, 0, 73, 66, 0.6, 0.4),
      ...faced("console-grey", "Analogue Pocket", 4, -14, 68.6, 0.4),
      ...cross("console-coal", -22, 40, 11.6),
      ...([["X", 23, 51], ["A", 34, 40], ["B", 23, 29], ["Y", 12, 40]] as const).flatMap(([name, x, y]) => [key("console-coal", x, y, 5.4, name.toLowerCase(), 3), ...faced("console-grey", name, 4, x, y, 3)]),
      ...["select", "home", "start"].map((name, i) => key("console-coal", -10 + i * 10, 14, 2.8, name, 1.6)),
      // the side keys, the cartridge bay behind and the sockets underneath
      bar("console-mint", 2.4, 14, 6, 1, place(-w / 2 - 0.6, 112, -11), press("power")),
      ...[88, 70].map((y, i) => bar("console-coal", 2.4, 13, 6, 1, place(-w / 2 - 0.6, y, -11), press(i ? "volume-down" : "volume-up"))),
      sheet("hole", plate(-32, 76, 32, 140, 4, 4), back(0, 0, -22.1), { weight: 0.5, lift: 0.1 }),
      sheet("console-pitch", plate(-30, 16, 30, 56, 4, 4), back(0, 0, -22.1), { weight: 0.5, lift: 0.1 }),
    ],
  };
}

/** The Steam Deck's later model, told apart by the orange of its power key. */
export function steamDeckOled(): Gadget {
  return { pieces: steamDeck().pieces.map((piece) => ("press" in piece && piece.press?.names.includes("power") && "mat" in piece ? { ...piece, mat: "console-orange" as const } : piece)) };
}

interface Handheld {
  size: [number, number, number];
  case: Material;
  cap: Material;
  ink: Material;
  screen: [number, number];
  name: string;
  rings: [Material, Material];
}
function handheld({ size: [w, h, t], case: mat, cap, ink, screen: [sw, sh], name, rings }: Handheld): Gadget {
  const x = w / 2;
  const outline = round([[0, 7], [x - 62, 6], [x - 34, 0], [x - 10, 3], [x - 1, 20], [x, h * 0.62], [x - 6, h - 12], [x - 22, h - 1], [x - 60, h], [0, h]]);
  const side = sw / 2 + (w / 2 - sw / 2) / 2 + 3;
  return {
    pieces: [
      shell(mat, outline, t, 9),
      panel("console-pitch", 0, h / 2 + 3, 0, sw + 12, sh + 8, 2, 0.2), panel("hole", 0, h / 2 + 3, 0, sw, sh, 0.6, 0.4),
      ...stick(-side - 2, h - 27, "left-stick", rings[0]),
      ...cross(cap, -side + 6, h - 62, 10.5),
      ...four(cap, ink, side + 2, h - 27, 9.6, 4.6),
      ...stick(side - 6, h - 62, "right-stick", rings[1]),
      key(cap, -side + 8, h - 8, 2.8, "view", 1.4), key(cap, side - 8, h - 8, 2.8, "menu", 1.4),
      // the slats of the speakers in the lower corners
      ...[-1, 1].flatMap((i) => Array.from({ length: 6 }, (_, k) => sheet("hole", plate(-9, -0.9, 9, 0.9, 0.8, 2), front(i * (side + 2), 12 + k * 4.2, 0).multiply(place(0, 0, 0, 0, 0, i * 28)), { weight: 0.3, lift: 0.2 }))),
      ...faced(ink, name, 4.6, 0, 9, 0.4),
      // the shoulders and triggers along the top, the sockets and vents between them
      ...[-1, 1].flatMap((i) => [bar(mat, 40, 6, t * 0.5, 2.4, place(i * (x - 36), h - 0.5, -t * 0.34), press(i < 0 ? "l1" : "r1")), bar("console-night", 30, 7, t * 0.4, 3, place(i * (x - 36), h - 3, -t * 0.82), press(i < 0 ? "l2" : "r2"))]),
      ...Array.from({ length: 11 }, (_, i) => sheet("hole", plate(-1.4, -t * 0.28, 1.4, t * 0.28, 1, 2), top(-30 + i * 6, h + 0.2, -t / 2), { weight: 0.3, lift: 0.1 })),
      ...Array.from({ length: 14 }, (_, i) => sheet("hole", plate(-2, -14, 2, 14, 1.6, 2), back(-52 + i * 8, h / 2 + 10, -t - 0.2), { weight: 0, lift: 0.1, only: "mesh" })),
      ...[-1, 1].map((i) => bar("console-night", 9, 26, 4, 3, place(i * (x - 40), h * 0.45, -t - 1.4), press(i < 0 ? "m2" : "m1"))),
    ],
  };
}

export const rogAlly = () => handheld({ size: [280, 111, 22], case: "console-silver", cap: "console-grey", ink: "console-white", screen: [155, 87], name: "ROG", rings: ["console-lagoon", "console-rose"] });
export const rogAllyX = () => handheld({ size: [280, 111, 30], case: "console-night", cap: "console-coal", ink: "console-pale", screen: [155, 87], name: "ROG", rings: ["console-lagoon", "console-aqua"] });
export const msiClaw = () => handheld({ size: [294, 117, 22], case: "console-pitch", cap: "console-coal", ink: "console-pale", screen: [155, 87], name: "msi", rings: ["console-aqua", "console-leaf"] });

export function legionGo(): Gadget {
  const black = "console-grey";
  const [w, h, t] = [299, 131, 26];
  const half = (i: -1 | 1) => plate(i < 0 ? -w / 2 : 101, 2, i < 0 ? -101 : w / 2, h - 3, i < 0 ? [2, 2, 22, 30] : [30, 22, 2, 2], 8);
  return {
    pieces: [
      // the screen's slab in the middle, the two controllers slid on at its sides
      shell("console-coal", plate(-100, 0, 100, h, 5, 6), t - 6, 3),
      shell(black, half(-1), t + 8, 10), shell(black, half(1), t + 8, 10),
      panel("console-pitch", 0, h / 2, 0, 196, h - 6, 3, 0.2), panel("hole", 0, h / 2, 0, 184, 115, 1, 0.4),
      ...stick(-126, 98, "left-stick"), ...cross("console-coal", -122, 60, 11),
      ...four("console-coal", "console-pale", 126, 98, 9.6, 4.6), ...stick(120, 62, "right-stick"),
      panel("console-pitch", 122, 28, 0, 27, 27, 13, 0.2), panel("console-coal", 122, 28, 0, 22, 22, 10, 0.4),
      ...[["view", -116], ["menu", -134], ["legion-l", -122], ["legion-r", 122]].map(([name, x], i) => body("console-coal", plate((x as number) - 6, i < 2 ? 36 : 116, (x as number) + 6, i < 2 ? 40 : 121, 2, 4), 0, 2, { front: 0.8, back: 0.2 }, place(), press(name as string))),
      ...faced("console-grey", "LEGION", 5, -122, 22, 0.4),
      ...[-1, 1].flatMap((i) => [bar(black, 42, 8, 16, 3, place(i * 124, h - 3, -12), press(i < 0 ? "l1" : "r1")), bar("console-coal", 32, 9, 12, 4, place(i * 124, h - 8, -28), press(i < 0 ? "l2" : "r2"))]),
      ...Array.from({ length: 13 }, (_, i) => sheet("hole", plate(-1.5, -7, 1.5, 7, 1, 2), top(-36 + i * 6, h + 0.2, -10), { weight: 0.3, lift: 0.1 })),
      // the kickstand folded against the back
      sheet("console-pitch", plate(-92, 14, 92, 92, 4, 3), back(0, 0, -t + 5.8), { weight: 0.6, lift: 0.3 }),
      ...printed("console-grey", "LEGION", 9, back(0, 56, -t + 5.4), { only: "mesh" }),
    ],
  };
}

export function zodiac(): Gadget {
  const outline = round([[0, 5], [26, 3], [52, 0], [68, 6], [75, 24], [75, 54], [68, 72], [52, 79], [26, 74], [0, 72]]);
  return {
    pieces: [
      shell("console-night", outline, 14, 6),
      panel("console-grey", -2, 40, 0, 88, 66, 5, 0.2), panel("console-night", -2, 40, 0, 84, 62, 3, 0.4), panel("hole", -2, 40, 0, 78, 57, 1, 0.55),
      // the pad at the upper left, two keys under it, four at the right
      stud("console-coal", 9.6, 2, 0.8, front(-57, 56, 0), {}, 40), stud("console-night", 7, 5, 2, front(-57, 56, 0), press("pad"), 36),
      key("console-silver", -57, 38, 3.6, "function", 2), key("console-coal", -58, 24, 3.6, "home", 2), key("console-coal", -48, 66, 3.4, "power", 1.6),
      stud("console-silver", 12.6, 1.2, 0.5, front(57, 34, 0), {}, 40),
      ...([["up", 0, 1], ["right", 1, 0], ["down", 0, -1], ["left", -1, 0]] as const).map(([name, i, j]) => key("console-white", 57 + i * 6.8, 34 + j * 6.8, 3.4, name, 2.6)),
      ...[[-52, 10], [52, 10]].flatMap(([x, y]) => [-3, 0, 3].map((dx) => sheet("hole", plate(-0.7, -3, 0.7, 3, 0.6, 2), front(x + dx, y, 0), { weight: 0.3, lift: 0.2 }))),
      ...faced("console-silver", "zodiac", 5.4, -2, 5, 0.4),
      ...[-1, 1].map((i) => bar("console-coal", 24, 4, 7, 1.8, place(i * 40, 74.8, -7, 0, 0, i * -9), press(i < 0 ? "left-shoulder" : "right-shoulder"))),
      ...printed("console-silver", "tapwave", 9, back(0, 36, -14.2), { only: "mesh" }),
    ],
  };
}

export const RECENT_HANDHELDS = {
  "tiger-game-com": gameCom,
  "panic-playdate": playdate,
  "analogue-pocket": analoguePocket,
  "valve-steam-deck-oled": steamDeckOled,
  "asus-rog-ally": rogAlly,
  "asus-rog-ally-x": rogAllyX,
  "lenovo-legion-go": legionGo,
  "msi-claw": msiClaw,
  "tapwave-zodiac": zodiac,
};
