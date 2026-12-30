// IBM's ThinkPad 700C and 701C, the second with its keyboard opened out past both sides, drawn from photographs.
// Sizes are in millimetres: across from the middle, up from the table, plans as (x, how far towards the viewer).
import { type Gadget, type Piece, place, type Point, sheet, stud } from "../solid.ts";
import { back, slab, sockets, top } from "./consoles-later.ts";
import { panel } from "./computers-retro.ts";
import { plate } from "./flat-shell.ts";
import { deck, laid, soft } from "./handhelds-pda.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const press = (name: string) => ({ press: { names: [name], travel: 1 } });
/** The lid standing on its hinge at the back, leaning away, with the black glass in its frame. */
function lid(w: number, high: number, h: number, hinge: number, glass: [number, number], name: string): Piece[] {
  const at = place(0, h, hinge, -16, 0, 0);
  return [
    body("console-night", plate(-w / 2, 3, w / 2, high, [2, 4, 4, 2], 6), -9, 0, { front: 1.5, back: 3, steps: 3 }, at, { plain: true }),
    sheet("console-coal", plate(-glass[0] / 2 - 8, (high - glass[1]) / 2 - 4, glass[0] / 2 + 8, (high + glass[1]) / 2 + 12, 2, 4), at, { weight: 0.6, lift: 0.2 }),
    sheet("hole", plate(-glass[0] / 2, (high - glass[1]) / 2 + 4, glass[0] / 2, (high + glass[1]) / 2 + 4, 1, 3), at, { weight: 0.5, lift: 0.45 }),
    ...printed("console-white", "ThinkPad", 6, at.clone().multiply(place(w / 2 - 34, 12, 0.5)), { only: "mesh" }),
    ...printed("console-pale", name, 4, at.clone().multiply(place(-w / 2 + 24, 12, 0.5)), { only: "mesh" }),
    ...printed("console-silver", "IBM", 9, at.clone().multiply(place(0, high / 2, -9.6, 0, 180, 0)), { only: "mesh" }),
  ];
}
const nub = (x: number, z: number, y: number): Piece => stud("console-red", 3.2, 3.4, 1.4, top(x, y, z), press("trackpoint"), 24);

export function thinkpad700c(): Gadget {
  const [w, d, h] = [297, 210, 42];
  const z = d / 2;
  return {
    pieces: [
      slab("console-pitch", soft(0, 0, w - 4, d - 4, 6), 2, 14, 2),
      laid("console-night", soft(0, 0, w, d, 7), 13, h, 3),
      sheet("console-pitch", soft(0, -2, 282, 118, 3), top(0, h, -2), { weight: 0.5, lift: 0.1 }),
      ...deck("console-coal", "console-white", ["esc:1.2 F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 ins del", "grave 1 2 3 4 5 6 7 8 9 0 - = back:2", "tab:1.5 Q W E R T Y U I O P [ ] _1.5", "caps:1.8 A S D F G H J K L ; ' enter:2.2", "shift:2.3 Z X C V B N M , . / shift:2.7", "ctrl:1.5 fn alt:1.2 space:6.8 alt:1.2 _0.3 left up down right"], -136.5, -50, 18.2, 18.4, h + 0.2),
      nub(-24, 4, h + 1.6),
      // the hinges, and the lid
      ...[-118, 118].map((x) => laid("console-night", soft(x, -z + 10, 40, 14, 6), h - 2, h + 8, 4)),
      ...lid(w, 214, h + 3, -z + 6, [211, 158], "700C"),
      // on the face the diskette drive with its button, and the battery's door
      panel("console-pitch", -56, 27, z, 112, 18, 2, 0.2), panel("hole", -60, 28, z, 94, 4, 1, 0.45),
      body("console-denim", plate(-6, 22, 6, 29, 1, 3), z - 1, z + 2, { front: 0.6, back: 0.2 }, place(), press("eject")),
      panel("console-pitch", 76, 27, z, 120, 20, 2, 0.2),
      ...[30, 44].map((x) => stud("console-green", 1.6, 1, 0.4, top(x, h, z - 8))),
      // behind, the door over the sockets and the supply; on the right the card slots
      ...sockets("db-25", [back(-66, 26, -z - 0.2)]),
      ...sockets("barrel", [back(112, 26, -z - 0.2)]),
      sheet("console-pitch", plate(-40, 17, 60, 36, 2, 3), back(20, 0, -z - 0.2), { weight: 0.4, lift: 0.2 }),
      ...[20, 30].map((y) => sheet("hole", plate(-30, -2.4, 30, 2.4, 1, 3), place(w / 2 + 0.3, y, -20, 0, 90, 0), { weight: 0.3, lift: 0.2 })),
    ],
  };
}

export function thinkpad701c(): Gadget {
  const [w, d, h] = [249, 200, 40];
  const z = d / 2;
  const unit = 18.6;
  // the two halves of the keyboard meet on a stair, and each hangs past its side of the case
  const half = (rows: readonly string[], left: number, side?: "right") => deck("console-coal", "console-white", rows, left, -36, unit, 18.2, h + 2.2, undefined, undefined, side);
  const tray: Point[] = [[-146, 46], [146, 46], [146, -44], [4, -44], [4, -62], [-146, -62]];
  return {
    pieces: [
      slab("console-pitch", soft(0, 0, w - 4, d - 4, 5), 2, 14, 2),
      laid("console-night", soft(0, 0, w, d, 6), 13, h, 3),
      // the tray of the keys, stepped where the halves join
      slab("console-pitch", tray, h - 4, h + 2, 1),
      ...half(["esc F1 F2 F3 F4 F5 F6", "grave 1 2 3 4 5 6", "tab:1.4 Q W E R T", "caps:1.7 A S D F G", "shift:2.1 Z X C V B", "ctrl:1.4 fn alt:1.2 space:3.2"], -143),
      ...half(["F7 F8 F9 F10 F11 F12 ins del", "7 8 9 0 - = back:2", "Y U I O P [ ] backslash:1.4", "H J K L ; ' enter:2.1", "N M , . / shift:2.4", "space:2.6 alt:1.2 left up down right"], -8, "right"),
      nub(-8, 1, h + 3.6),
      // the palm rest with its two buttons
      laid("console-coal", soft(0, z - 18, w - 16, 30, 3), h - 1, h + 3, 1),
      slab("console-red", soft(-20, z - 12, 36, 9, 2), h + 1, h + 4.6, 1, press("left")), slab("console-red", soft(20, z - 12, 36, 9, 2), h + 1, h + 4.6, 1, press("right")),
      ...printed("console-silver", "IBM", 7, top(-z + 6, h + 3.6, z - 18), { only: "mesh" }),
      ...[-92, 92].map((x) => laid("console-night", soft(x, -z + 9, 34, 13, 6), h - 2, h + 8, 4)),
      ...lid(w, 190, h + 3, -z + 6, [211, 158], "701C"),
      // the lamps and the slots on the face and the sides
      ...[-20, -8, 4, 16].map((x) => panel("console-green", x, 30, z, 6, 2.4, 1, 0.3)),
      ...[18, 27].map((y) => sheet("hole", plate(-30, -2.4, 30, 2.4, 1, 3), place(-w / 2 - 0.3, y, 6, 0, -90, 0), { weight: 0.3, lift: 0.2 })),
      ...sockets("db-25", [back(-40, 25, -z - 0.2)]),
      ...sockets("barrel", [back(92, 25, -z - 0.2)]),
    ],
  };
}

export const EARLY_THINKPADS = {
  "ibm-thinkpad-700c": thinkpad700c,
  "ibm-thinkpad-701c": thinkpad701c,
};
