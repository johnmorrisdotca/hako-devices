import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Lay } from "../placing.ts";
import { bar, facing, type Piece, place, type Point, pushed, roundRect, stud } from "../solid.ts";
import { fine, offset } from "./atari-case.ts";
import { spot } from "./calculator-parts.ts";
import { cap, legend, print, tall } from "./classic-keys.ts";
import { body } from "./pocket-parts.ts";

const shell = "portfolio-shell";
const panel = "portfolio-panel";
const key = { ...tall, mat: "portfolio-key" as const, ink: "atari-grain" as const, height: 2.9, taper: 0.55, edge: 0.45, travel: 1.35, thick: 0.32 };
const pitch = 12.5;
const step = 12;

function keyboard(): Piece[] {
  const pieces: Piece[] = [];
  const rows = [
    ["Esc", ..."1234567890", "-", "=", "←"],
    ["⇆", ..."QWERTYUIOP", "[", "]"],
    ["Lock", ..."ASDFGHJKL", ";", "'"],
    ["⇧", "\\", ..."ZXCVBNM", ",", ".", "/", "Del", "⇧"],
    ["", "Fn", "Ctrl", "Alt", " ", "←", "↑", "↓", "→"],
  ];
  const names: Record<string, string> = {
    "": "system", " ": "space", "⇧": "shift", "⇆": "tab", Lock: "caps-lock", Ctrl: "control",
    "←": "arrow-left", "→": "arrow-right", "↑": "arrow-up", "↓": "arrow-down",
    "[": "bracket-left", "]": "bracket-right", "-": "minus", "=": "equal", ";": "semicolon",
    "'": "quote", "\\": "backslash", ",": "comma", ".": "period", "/": "slash",
  };
  const shifted = ['!@#$%∧&*()_+', "{}", ':"', "|<>?"];
  const pad: Record<string, string> = { "7": "7", "8": "8", "9": "9", U: "4", I: "5", O: "6", P: "*", J: "1", K: "2", L: "3", M: "0", ";": "-", "/": "+" };
  const arrows = ["Home", "Pg Up", "Pg Dn", "End"];
  for (const [i, row] of rows.entries()) {
    let x = -89.7;
    for (const [j, word] of row.entries()) {
      const units = i === 0 && j === 13 ? 1.35 : i === 1 && !j ? 1.35 : i === 2 && !j ? 1.6 :
        i === 3 && word === "Del" ? 1.35 : word === " " ? 6.35 : 1;
      const w = units * pitch;
      const at = facing.top(x + w / 2, 10, -21 + i * step);
      const name = i === 0 && word === "←" ? "backspace" : i === 3 && j > 0 && word === "⇧" ? "shift-right" : names[word] ?? word.toLowerCase();
      const lines: Point[][] = [];
      if (word.trim()) {
        const upper = i === 0 && j > 0 && j < 13 ? shifted[0][j - 1] :
          i === 1 && j > 10 ? shifted[1][j - 11] : i === 2 && j > 9 ? shifted[2][j - 10] :
          i === 3 && j === 1 ? "|" : i === 3 && j >= 9 && j <= 11 ? shifted[3][j - 8] :
          word === "Del" ? "Ins" : i === 4 && j >= 5 ? arrows[j - 5] : "";
        lines.push(...legend(word, word.length === 1 ? 4.2 : 2.7, w - 3.6, 0, upper ? -1.4 : 0));
        if (upper) lines.push(...legend(upper, 2.1, w - 3.6, 0, 2.4));
      }
      pieces.push(...cap(at, name, w - 1.4, step - 1.6, lines, key));
      if (pad[word]) {
        const sign = print(at, pad[word], 1.65, 2, "button-scarlet");
        sign.mesh.translate(3, 2.7, key.height);
        sign.press = { names: [name], travel: key.travel };
        pieces.push(sign);
      }
      x += w;
    }
  }
  const enter = filleted([[-13.1, -11.2, 0.8], [5.55, -11.2, 0.8], [5.55, 11.2, 0.8],
    [-5.55, 11.2, 0.8], [-5.55, -0.8, 0.8], [-13.1, -0.8, 0.8]], 1);
  pieces.push(...cap(facing.top(83.425, 10, -3), "enter", 19, 22, legend("↵", 7, 9, -1, -3), key, enter));
  for (let i = 0; i < 10; i++) {
    pieces.push(print(facing.top(-70.95 + i * pitch, 10.1, -26.6), "F" + (i + 1), 1.3, 7, "atari-grey"));
  }
  return pieces;
}

function base(): Piece[] {
  const rim = roundRect(200, 105, 5, 3);
  const well = spot(0, -3, 184, 62, 1.8, 2);
  const catches = [-62, 62].map((x) => spot(x, -37, 6, 2.4, 0.6, 1));
  const slot = spot(-3, 0, 65, 4.2, 0.8, 2);
  const parts: Piece[] = [
    body(shell, roundRect(105, 7.4, 1.6, 2), 87, 100, { holes: [slot], front: 1.2, back: 0.6, steps: 2 }, facing.left(0, 3.7, 0)),
    bar(shell, 187, 7.4, 105, 1.6, place(6.5, 3.7, 0)),
    bar("atari-grain", 2, 5, 66, 0.7, place(-86, 3.7, -3), fine),
    body(shell, rim, 7.4, 13, { holes: [well, ...catches], front: 1.5, back: 0.6, steps: 2 }, facing.top(0, 0, 0)),
    pushed("atari-grain", roundRect(184, 62, 1.7, 2), 2.6, 0.6, facing.top(0, 7.4, 3), fine, 1),
    ...keyboard(),
  ];
  for (const x of [-62, 62]) {
    parts.push(bar("atari-grain", 6, 2, 3, 0.4, place(x, 8, 37), fine));
  }
  for (const x of [-41, 41]) {
    parts.push(bar(panel, 27, 6, 13, 1.2, place(x, 11, -45)));
  }
  parts.push(
    bar("atari-grain", 57, 2, 11, 0.8, place(0, 13, -46), fine),
    stud(shell, 3.2, 106, 0.6, facing.right(-53, 13, -46), {}, 16),
  );
  // The fluted strip below the front edge.
  const flute = roundRect(1.5, 4.8, 0.55, 1);
  for (let i = -65; i <= 65; i += 2.2) {
    parts.push(body(panel, flute, 0, 0.9, { front: 0.28, steps: 1, ends: [false, true] }, facing.front(i * 1.48, 4.2, 52.1), fine));
  }
  return parts;
}

function lid(): Piece[] {
  const outline = filleted([
    [-100, -45, 3], [-55, -45, 1], [-55, -32, 1], [-26, -32, 1],
    [-26, -45, 1], [26, -45, 1], [26, -32, 1], [55, -32, 1],
    [55, -45, 1], [100, -45, 3], [100, 52.5, 4], [-100, 52.5, 4],
  ], 2);
  const screen = spot(21, 7, 118, 43, 1.9, 2);
  const speaker = filleted([[-92, 16, 1.5], [-76, 16, 1], [-65, 21, 4], [-63, 28, 3],
    [-65, 35, 4], [-76, 40, 1], [-92, 40, 1.5]], 2);
  const slots = Array.from({ length: 10 }, (_, i) => spot(-79, 18.5 + i * 2.1, 23 - Math.abs(i - 4.5) * 1.75, 0.95, 0.44, 2));
  const inside = facing.bottom(0, 13.4, 0);
  const parts: Piece[] = [
    body(shell, outline, -11.6, 0, { holes: [spot(0, 8, 184, 76, 2, 2)], front: 1.2, back: 1.8, steps: 2 }, inside),
    pushed(shell, roundRect(186, 78, 2, 2), 7, 1, facing.bottom(0, 25, 8), fine, 2),
    body(panel, spot(0, 8, 183.6, 75.6, 1.9, 2), -4.6, -0.4, { holes: [spot(21, 7, 132, 55, 2, 2), speaker], front: 0.6, square: ([x, y]) => x < -90 && y > 0, steps: 2 }, inside),
    body("atari-grain", spot(21, 7, 131.5, 54.5, 1.8, 2), -4.6, -0.65, { holes: [screen], front: 0.6, steps: 2 }, inside),
    pushed("black-glass", screen, 3.6, 0.6, offset(inside, 0, 0, -4.6), { weight: 0.8 }, 2),
    body(shell, speaker, -4.6, 0, { holes: slots, front: 0.55, steps: 2 }, inside),
    pushed("atari-grain", speaker, 1, 0.35, offset(inside, 0, 0, -5.4), fine, 1),
    bar(panel, 49, 5, 11, 1, place(0, 16, -43), fine),
  ];
  for (const x of [-62, 62]) {
    parts.push(bar(shell, 4.8, 4.1, 1.6, 0.45, place(x, 12, 37), fine));
  }
  return parts;
}

export function atariPortfolio(_lay?: Lay, state?: DeviceState): Doored {
  const pieces = base();
  const cover = lid();
  if (opens(state, "lid")) return { pieces, doors: [doorOf("atari-portfolio", "lid", state, { pieces: cover })] };
  return { pieces: [...pieces, ...cover] };
}
