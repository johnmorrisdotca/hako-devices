// What goes into a machine's slot. A cartridge here is a plain stand-in until its own drawing is made: the right size and the right outline, nothing on its label.
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, roundRect, sheet, turned } from "../solid.ts";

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

/** A compact disc lying with its printed side up: 120 mm across and 1.2 mm thick with a 15 mm hole, the sizes every compact disc has (Wikipedia, Compact disc). A plain stand-in: a silver face, the clear ring round the hole, and the raised ring it is stacked on. */
export function plainDisc(): Gadget {
  const pieces: Piece[] = [
    turned("clear", [[7.5, 0], [19, 0], [19, 1.2], [7.5, 1.2]], undefined, { weight: 0.6 }, 40, 32),
    turned("shell-silver", [[19, 0], [60, 0], [60, 1.2], [19, 1.2]], undefined, { weight: 1 }, 48, 40),
    sheet("alu", circle(23, 40), facing.top(0, 1.2, 0), { holes: [circle(22, 40)], weight: 0.4 }),
    sheet("alu", circle(58.6, 48), facing.top(0, 1.2, 0), { holes: [circle(58, 48)], weight: 0.4 }),
  ];
  return { pieces };
}
