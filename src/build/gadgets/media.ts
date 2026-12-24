// What goes into a machine's slot. A cartridge here is a plain stand-in until its own drawing is made: the right size and the right outline, nothing on its label.
import type { Lay } from "../placing.ts";
import { bar, facing, type Gadget, type Piece, roundRect, sheet } from "../solid.ts";

/** The American cartridge of 1991 standing on its edge, its label to the front: 136 mm wide, 88 high and 20 thick, as its maker's region is listed with, narrower at the foot that goes into the slot, with four grooves at each end. What is inside the
 * machine (`lay.sunk` millimetres from its foot) is left out. */
export function plainCartridge(lay?: Lay): Gadget {
  const [W, H, T, NECK, STEP] = [136, 88, 20, 104, 30];
  const sunk = Math.min(lay?.sunk ?? 0, STEP - 1);
  const pieces: Piece[] = [
    bar("plastic-mid-grey", NECK, STEP - sunk + 2, T - 3, 1, facing.front(0, (STEP + sunk) / 2 + 1, 0), { weight: 1 }),
    bar("plastic-mid-grey", W, H - STEP, T, 1.5, facing.front(0, (H + STEP) / 2, 0), { weight: 1.4 }),
    sheet("plastic-light-grey", roundRect(98, 44, 1.5, 2), facing.front(0, H - 26, T / 2), { weight: 0.5 }),
    ...[-1, 1].flatMap((side) => [0, 1, 2, 3].map((i) => sheet("grey-shade", roundRect(15, 1.2, 0, 1), facing.front((side * (W - 17)) / 2, STEP + 12 + i * 11, T / 2), { weight: 0.3, group: `ribs${side}` }))),
  ];
  return { pieces };
}
