// Discs.
import { circle, facing, type Gadget, type Piece, sheet, turned } from "../solid.ts";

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
