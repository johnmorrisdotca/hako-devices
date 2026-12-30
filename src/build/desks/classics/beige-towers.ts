// The beige towers: the Quadras, the 9500 and 9600, the 6400 and the beige G3 tower.
import { type DeskSpec, block, onFace, type Piece } from "../../desk.ts";
import type { Material } from "../../kit.ts";
import { cdDoor, type Face, named, plainBack, PLATINUM, power, slot35 } from "./shared.ts";

interface Upright {
  W: number;
  D: number;
  H: number;
  mat?: Material;
  plinth?: number;
  front: (f: Face, base: number) => Piece[];
  back: (b: Face) => Piece[];
  sideVent?: boolean;
}

/** A beige tower: bays over a plain door, a strip beside them, on a plinth. */
function tower({ W, D, H, mat = PLATINUM, plinth = 12, front, back, sideVent }: Upright): DeskSpec {
  const F = D / 2;
  const f = onFace("front", F);
  const b = onFace("back", -F);
  const right = onFace("right", W / 2);
  return {
    pieces: [
      block(mat, 0, 0, W - 6, D - 8, 0, plinth + 1),
      block(mat, 0, 0, W, D, plinth, H, { r: 3, edge: 1.5 }),
      ...(sideVent ? [right.mark("dark", -D * 0.2, plinth + 30, D * 0.45, 2, { rows: 6, gapY: 5 })] : []),
      ...front(f, plinth),
      ...back(b),
    ],
    prints: [{ id: "side", at: [W / 2 + 0.1, H / 2, 0], turn: [0, 90, 0], w: D * 0.5, h: 40 }],
  };
}

/** A row of bays above a door with a grille, and a strip on the right with the power button, from photographs of an 8600 and a beige G3 mini tower. */
const bayTower = (f: Face, W: number, H: number, plinth: number): Piece[] => {
  const main = W * 0.79;
  const x = -W / 2 + main / 2;
  const span = H - plinth;
  const y = (share: number) => plinth + span * share;
  return [
    f.mark("dark", -W / 2 + main, y(0.5), 1.4, span),
    ...[0.77, 0.61, 0.45, 0.3].map((share) => f.mark("dark", x, y(share), main, 1.2)),
    f.mark("slot", x, y(0.87), main * 0.6, 4, { r: 1 }),
    f.mark("shell", x, y(0.7), main * 0.78, y(0.05), { r: 2 }),
    f.round("key", x + main * 0.32, y(0.65), 5, { over: 1 }),
    f.mark("slot", x, y(0.54), main * 0.55, 3, { r: 1 }),
    f.round("dark", x, y(0.1), 2.2, { cols: 14, rows: 5, gap: 3.6 }),
    f.round("key", -W / 2 + main + (W - main) / 2, y(0.2), 9),
  ];
};

export const MAC_QUADRA_800 = tower({
  W: 195.6,
  D: 400,
  H: 355.6,
  plinth: 10,
  // no photograph of it was opened: its front follows the 9500's order of bays
  front: (f) => [...cdDoor(f, -6, 318, 150), f.mark("dark", 0, 298, 186, 1.2), ...slot35(f, -6, 276), f.mark("dark", 0, 254, 186, 1.2), ...power(f, 84, 24), named("Macintosh", -8, 49, 200), named("Quadra 800", -8, 37, 200)],
  // measured off a photograph of a Power Macintosh 8100's back, the same case: the sockets in a column, two power sockets over the vent, four slot covers below
  back: (b) => [
    b.socket("db-25", -65, 232, true),
    b.socket("aaui", -65, 183, true),
    b.socket("da-15", -65, 139, true),
    b.socket("adb", -65, 103),
    b.socket("mini-din-8", -65, 81),
    b.socket("mini-din-8", -65, 58),
    b.jack(-65, 42, 7),
    b.jack(-65, 29, 7),
    b.round("key", -65, 271, 9),
    b.socket("mains-c14", 22, 266),
    b.socket("mains-c13", 54, 266),
    b.mark("shell", 22, 315, 135, 50, { r: 2, mat: "console-white" }),
    b.mark("dark", 24, 188, 130, 2.8, { rows: 12, gapY: 7 }),
    // the edges of the four slot covers
    ...[117, 96, 92, 71, 68, 47, 45, 24].map((y) => b.mark("dark", -1, y, 80, 1.1)),
  ],
});

export const MAC_9500 = tower({
  W: 195.6,
  D: 400,
  H: 429.3,
  plinth: 10,
  sideVent: true,
  front: (f) => [named("PowerPC", -10, 250, 200, 7, "plastic-char", { lean: 0.22 }), named("Power Macintosh", -10, 43, 200), named("9500", -10, 31, 200), ...cdDoor(f, -10, 392, 150), f.mark("dark", -10, 372, 164, 1.2), ...slot35(f, -10, 348), f.mark("dark", -10, 322, 164, 1.2), f.mark("dark", -10, 278, 164, 1.2), f.mark("dark", 74, 216, 1.2, 412), ...power(f, 84, 34), f.round("light", 84, 56, 2)],
  // measured off a photograph of the back: the sockets in a column on the left, two power sockets over the vent, the cards below
  back: (b) => [
    b.socket("db-25", -74, 351, true),
    b.socket("aaui", -73, 297, true),
    b.socket("ethernet", -73, 270),
    b.socket("mini-din-8", -76, 241),
    b.socket("mini-din-8", -63, 241),
    b.mark("slot", -73, 209, 10, 40),
    b.socket("adb", -73, 179),
    b.jack(-73, 164, 7),
    b.jack(-60, 164, 7),
    b.socket("mains-c14", 14, 338),
    b.socket("mains-c13", 51, 338),
    // its video card, in one of the slots
    b.socket("da-15", -36, 76),
    b.socket("vga", -5, 76),
    b.mark("dark", 8.5, 260, 127, 2, { rows: 16, gapY: 4.7 }),
    b.mark("shell", 2, 180, 85, 40, { mat: PLATINUM }),
    b.mark("dark", -23, 76, 91, 3, { rows: 6, gapY: 17 }),
    b.mark("shell", 62, 81, 65, 155, { mat: PLATINUM }),
  ],
});

export const MAC_9600 = tower({
  W: 246.4,
  D: 439.4,
  H: 439.4,
  plinth: 12,
  sideVent: true,
  front: (f, base) => [
    ...bayTower(f, 246.4, 439.4, base),
    named("Power Macintosh", -26, 113, 439.4 / 2),
    named("8600", -26, 101, 439.4 / 2),
    named("PowerPC", 97, 320, 439.4 / 2, 7, "plastic-char", { lean: 0.22 }),
  ],
  back: plainBack,
});

export const MAC_6400 = tower({
  W: 198.1,
  D: 429.3,
  H: 406.4,
  plinth: 18,
  // from a photograph of a 6500: a slot high up, the disc door, the floppy slot, the button, a band of slits and the foot
  front: (f) => [named("PowerPC", 0, 298, 429.3 / 2, 7, "plastic-char", { lean: 0.22 }), named("Macintosh Performa", 0, 42, 429.3 / 2, 6.5, "plastic-char", { wide: 80 }), named("6400", 0, 30, 429.3 / 2), f.mark("slot", 0, 372, 110, 5, { r: 1 }), f.mark("dark", 0, 350, 188, 1.2), ...cdDoor(f, 0, 320, 150), f.mark("slot", 0, 276, 92, 4, { r: 1 }), f.round("key", 0, 238, 9), f.mark("dark", 0, 110, 120, 2, { rows: 5, gapY: 2 })],
  // measured off a photograph of a 6500's back: the sockets down one side, the power outlet and inlet under the vent
  back: (b) => [
    b.socket("da-15", -53, 388),
    b.socket("adb", -79, 243),
    b.socket("mini-din-8", -79, 224),
    b.socket("mini-din-8", -79, 204),
    b.socket("db-25", -79, 160, true),
    b.jack(-79, 118, 9),
    b.jack(-79, 102, 9),
    b.round("dark", 52, 248, 3.2, { cols: 7, rows: 12, gap: 5 }),
    b.mark("shell", -26, 122, 44, 110, { mat: PLATINUM }),
    b.socket("mains-c13", 40, 134),
    b.socket("mains-c14", 73, 134),
    b.socket("kensington", 46, 28),
  ],
});

export const MAC_G3_TOWER = tower({
  W: 243.8,
  D: 452.1,
  H: 386.1,
  plinth: 14,
  front: (f, base) => [...bayTower(f, 243.8, 386.1, base), named("Power Macintosh G3", -26, 90, 452.1 / 2, 6.5, "plastic-char", { wide: 82 }), named("PowerPC", 96, 274, 452.1 / 2, 7, "plastic-char", { lean: 0.22 })],
  back: plainBack,
});

/** The Quadra 900 and 950, from a photograph: a tall case, the key and two buttons in a strip beside the door, the drive high up and a grille at its foot. */
export const MAC_QUADRA_900 = tower({
  W: 226.1,
  D: 523.2,
  H: 472.4,
  plinth: 8,
  front: (f) => [
    named("Macintosh", -38, 296, 523.2 / 2, 7),
    named("Quadra 900", -38, 283, 523.2 / 2, 7),
    f.mark("dark", -74, 240, 1.4, 460),
    f.mark("dark", 20, 362, 180, 1.4),
    ...slot35(f, 26, 410),
    f.mark("dark", 20, 388, 180, 1.4),
    f.round("key", -92, 384, 18),
    f.round("key", -92, 310, 10),
    f.round("key", -92, 284, 10),
    f.mark("dark", 20, 60, 176, 2, { rows: 17, gapY: 3.4 }),
  ],
  back: plainBack,
});
