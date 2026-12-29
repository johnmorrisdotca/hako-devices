// Palm's Tungsten T (2002, 75 × 15 × 102 mm shut), after one photograph of its front (data/drawn-from.json): the foot slides down off the writing area.
// The back, the depth and the travel are estimates. No marks are drawn.
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, type Making, opens } from "../doors.ts";
import { own } from "../ports-own.ts";
import { dots, facing, grid, inset, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { plate } from "./flat-shell.ts";
import { appKey, navigator, palmBack, windowAt } from "./palm-colour.ts";
import { detail } from "./organiser-parts.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

function tungstenT(_lay?: Parameters<Making>[0], state?: DeviceState): Doored {
  const shape: Point[] = plate(-37.5, 0, 37.5, 102, [6, 4, 4, 6], 5);
  const main: Piece[] = [
    ...palmBack(shape, 12, "satin-grey", 82),
    body("alu-dark", inset(shape, 0.8), -1.55, -0.6, { front: 0.42 }, place(), detail),
    body("satin-grey", plate(-37.5, 30, 37.5, 102, [1, 4, 4, 1], 5), -0.6, 0.6, { front: 0.5, holes: [plate(-30.1, 31, 30.1, 89.6, 2.4, 4)] }),
    ...windowAt(58, 33, 87.5, 1.4),
    body("palm-gunmetal", plate(-30, 4, 30, 31, 1.5, 3), -0.6, 0, { front: 0.3 }, place(), { weight: 0.7 }),
    sheet("palm-pad", plate(-18, 12, 18, 29, 0.8, 3), place(0, 0, 0.06), { weight: 0.4 }),
    ...[-1, 1].flatMap((s) => [17, 26].map((y) => stud("case-silver", 3.4, 0.4, 0.2, place(s * 24, y, 0), detail, 18))),
    ...printed("case-ink", "TUNGSTEN T", 2.6, place(-18, 95.5, 0.66), { weight: 0.15 }),
    stud("case-silver", 3.2, 0.7, 0.3, place(2, 95.5, 0.6), { weight: 0.4 }, 20),
    dots("hole", 0.45, grid(5, 2, 1.9, 1.9, {}), place(24, 95.5, 0.66), { seg: 7 }),
    // the connector in the lower edge, its place an estimate
    ...own(roundRect(21, 3.2, 0.9, 3), facing.bottom(0, 0, -6), { pins: [10], deep: 4, weight: 0.5 }),
  ];
  const foot = plate(-38.5, 0, 38.5, 36, [7, 1.5, 1.5, 7], 5);
  const keys = [["date", -29], ["address", -18], ["todo", 18], ["memo", 29]] as const;
  const panel: Piece[] = [
    body("satin-grey", foot, 0.7, 2.4, { front: 0.8, back: 0.2, holes: [roundRect(22, 22, 11, 8).map(([x, y]): Point => [x, y + 18])] }),
    body("case-silver", roundRect(21, 21, 10.5, 8), 0.9, 1.9, { front: 0.6 }, place(0, 18, 0), { weight: 0.6 }),
    ...navigator(18, 15, 15, 7.4, "console-silver", "case-silver").map((piece) => ({ ...piece, at: place(0, 0, 2.2).multiply(piece.at) })),
    ...keys.flatMap(([name, x]) => appKey(name, "case-silver", roundRect(8.4, 6.4, 2, 4), place(x, 18, 1.8), "case-ink", 1.3)),
  ];
  if (!opens(state, "slider")) return { pieces: [...main, ...panel] };
  return { pieces: main, doors: [{ ...doorOf("tungsten-t", "slider", state, { pieces: panel }), pressed: state?.pressed }] };
}

export const TUNGSTEN_T_GADGETS: Record<string, Making> = { "tungsten-t": tungstenT };
