import { consoleKeys, eightBit, keyName } from "../../atari-keys.ts";
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Lay } from "../placing.ts";
import { bar, facing, type Piece, place, type Point, pushed, roundRect, stud, turned, wire } from "../solid.ts";
import { fine, offset, ports, slope } from "./atari-case.ts";
import { spot } from "./calculator-parts.ts";
import { cap, legend, tall } from "./classic-keys.ts";
import { body } from "./pocket-parts.ts";

const cream = "800-shell";
const hinge = -67;
const deck = slope([0, 55], [159, 32]);
const upper = slope([hinge, 99], [-28, 93]);
const nose = slope([-28, 93], [0, 55]);

function keyboard(): Piece[] {
  const keys: Piece[] = [];
  const pitch = 19;
  for (const [i, row] of eightBit.entries()) {
    let x = -178 + (i === 4 ? 2.5 * pitch : 0);
    for (const [code, word, upper, units = 1] of row) {
      const w = pitch * units;
      const at = offset(deck.at, x + w / 2, 42 - i * pitch, -3.5);
      const lines: Point[][] = [];
      if (code === "Backspace") {
        lines.push(...legend("BACK", 2.4, 12, 0, -1.4), ...legend("SPACE", 2.4, 12, 0, -4.5));
      } else if (word) {
        lines.push(...legend(word, word.length === 1 ? 5.4 : 3, w - 6, 0, upper ? -3 : 0));
      }
      if (upper) {
        const signs = upper.split(" ");
        for (const [j, sign] of signs.entries()) {
          const wide = (w - 6) / signs.length;
          lines.push(...legend(sign, sign.length === 1 ? 4.6 : 2.5, wide, (j - (signs.length - 1) / 2) * wide, 3.2));
        }
      }
      keys.push(...cap(at, keyName(code), w - 1.2, 17.8, lines));
      x += w;
    }
  }
  for (const [i, [code, word, upper]] of consoleKeys.slice(0, 4).entries()) {
    const lines = legend(word, 2.7, 15, 0, upper ? -2 : 0);
    if (upper) lines.push(...legend(upper, 2.3, 15, 0, 2));
    keys.push(...cap(offset(deck.at, 151, 41 - i * 20, -3.5), keyName(code), 22, 18.6, lines,
      { ...tall, mat: i ? "800-button" : "atari-brown", ink: i ? "atari-grain" : "atari-ivory" }));
  }
  return keys;
}

function deckParts(): Piece[] {
  const openings = [
    spot(151, 11, 25, 82, 1.5, 2),
    spot(151, -41, 19, 9, 1.2, 2),
  ];
  // The space bar meets the main key field at the step in its rim.
  const well = filleted([
    [-179.5, -25.5, 1], [-132.5, -25.5, 1], [-132.5, -44, 1], [61.5, -44, 1],
    [61.5, -25.5, 1], [108.5, -25.5, 1], [108.5, 53, 1.6], [-179.5, 53, 1.6],
  ], 2);
  return [
    body(cream, roundRect(406, deck.length, 2, 2), -7, 0, { front: 1.5, back: 0.5, holes: [well, ...openings], steps: 2 }, deck.at),
    pushed("atari-grain", roundRect(290, 99, 1, 1), 3, 0.6, offset(deck.at, -35.5, 4, -7), fine, 1),
    pushed("atari-grain", roundRect(28, 105, 1, 1), 3, 0.6, offset(deck.at, 151, 3, -7), fine, 1),
    pushed(cream, roundRect(18, 8, 1, 1), 5, 0.7, offset(deck.at, 151, -41, -5), fine, 1),
    pushed("atari-smoke", roundRect(10, 3, 0.7, 1), 0.8, 0.3, offset(deck.at, 151, -41), fine, 1),
    ...keyboard(),
  ];
}

function rear(): Piece[] {
  const pieces: Piece[] = [
    pushed("atari-brown", [[-154, 74], [-68, 74], [-68, 94], [-154, 102]], 299, 0.7, facing.left(149.5, 0, 0), fine, 1),
    pushed(cream, filleted([[-159, 43.6, 1], [-68, 36.8], [-68, 75], [-159, 75, 1]], 2), 300, 1, facing.left(150, 0, 0), {}, 2),
  ];
  // corners left sharp: the bevel softens them, and forty-one rounded ones weigh more than they show
  const rib: Point[] = [[-158.8, 75], [-153, 75], [-153, 102], [-68, 94], [-68, 99.2], [-158.8, 107.7]];
  for (let i = 0; i < 41; i++) {
    const x = (i - 20) * 7.35;
    pieces.push(pushed(cream, rib, 3.6, 0.55, facing.left(x + 1.8, 0, 0), i % 6 ? fine : { weight: 0.45 }, 1));
  }
  pieces.push(
    stud("atari-brown", 4.5, 2.2, 0.6, facing.back(0, 43, -157), fine, 10),
    // the television lead is fixed to the back: it lies on the table and ends in its phono plug
    { ...wire("rubber", [[0, 43, -158], [0, 40, -170], [4, 12, -190], [20, 2.5, -218], [56, 2.5, -237], [104, 4, -238]], 2, { weight: 0.6 }, 7, 4), trails: true },
    turned("rubber", [[0, 0], [4.4, 1], [4.4, 17]], place(101, 4.4, -238, 0, 0, -90), { ...fine, trails: true }, 4, 4),
    turned("steel", [[4.4, 0], [4.4, 11], [0, 11]], place(118, 4.4, -238, 0, 0, -90), { ...fine, trails: true }, 4, 4),
  );
  return pieces;
}

function caseParts(): Piece[] {
  const foot = filleted([[-156, 12, 1.5], [154, 12, 1.5], [159, 19, 1.4], [-159, 43, 1.5]], 2);
  const side = filleted([[-159, 43.6, 1], [0, 31.6], [0, 54.6, 1.5], [-28, 93, 1.5], [-67, 99], [-159, 108, 1.5]], 2);
  const bay = spot(66, 55, 114, 23, 1.5, 2);
  const slots = [-52, 52].map((x) => spot(x, 0, 87, 19, 1.4, 2));
  return [
    pushed(cream, foot, 406, 1.5, facing.left(203, 0, 0), {}, 2),
    bar(cream, 214, 16, 146, 1.6, place(0, 8, -84)),
    pushed("atari-brown", [[-158, 42.5], [158, 18.5], [158, 20], [-158, 44]], 404, 0.4, facing.left(202, 0, 0), fine, 1),
    pushed(cream, side, 53, 1.5, facing.left(-150, 0, 0), {}, 2),
    body(cream, side.map(([z, y]): Point => [-z, y]).reverse(), 150, 203, { holes: [bay], front: 1.5, back: 1.5, steps: 2 }, facing.right(0, 0, 0)),
    ...ports("atari-panel", facing.right(192, 55, -66), roundRect(114, 23, 1.5, 2),
      [[-42, 0, "switch"], [-23, 0, "power"], [5, 0, "serial"], [38, 0, "monitor"]]),
    pushed(cream, filleted([[0, 31.6], [159, 19.6, 1], [159, 31, 1], [149, 24], [0, 47]], 2), 406, 1.5, facing.left(203, 0, 0), {}, 2),
    bar(cream, 298, 14, 68, 1.2, place(0, 39, -34), fine),
    body("atari-panel", roundRect(298, 59, 1.5, 2), -25, 0, { holes: slots, front: 0.9, steps: 2 }, facing.top(0, 67, -35)),
    ...slots.map((slot) => pushed("hole", slot, 1, 0.35, facing.top(0, 42, -35), fine, 1)),
    bar(cream, 298, 19, 4, 1, place(0, 51, -3)),
    ...[-1, 1].map((s) => stud("atari-brown", 2.7, 7, 0.5, facing.left(s * 150 + 3.5, 97, hinge), fine, 8)),
    ...rear(),
    ...deckParts(),
  ];
}

function cover(): Piece[] {
  const parts: Piece[] = [
    pushed(cream, roundRect(298, upper.length - 0.6, 1.2, 2), 3.8, 1, offset(upper.at, 0, 0, -3.8), {}, 2),
    pushed(cream, roundRect(298, nose.length - 0.6, 1.5, 2), 3.8, 1, offset(nose.at, 0, 0, -3.8), {}, 2),
    pushed(cream, roundRect(55, 9, 1.2, 2), 3, 0.8, offset(nose.at, 0, -nose.length / 2 + 2, -2), {}, 2),
    bar("atari-brown", 52, 3, 9, 0.8, place(0, 53, 1), fine),
  ];
  for (const x of [-144, 144]) {
    parts.push(bar(cream, 5, 12, 37, 1, place(x, 87, -46, 9), fine));
  }
  return parts;
}

export function atari800(_lay?: Lay, state?: DeviceState): Doored {
  const pieces = caseParts();
  const lid = cover();
  if (opens(state, "lid")) return { pieces, doors: [doorOf("atari-800", "lid", state, { pieces: lid })] };
  return { pieces: [...pieces, ...lid] };
}
