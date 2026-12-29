import { filleted } from "../forms.ts";
import { bar, facing, type Piece, place, type Point, pushed, roundRect, stud } from "../solid.ts";
import { fine, offset, slope } from "./atari-case.ts";
import { spot } from "./calculator-parts.ts";
import { cap, legend, print, tall } from "./classic-keys.ts";
import { body } from "./pocket-parts.ts";

const metal = "ti-steel";
const bay = "ti-bay";
const deck = slope([-26, 51], [129.5, 40]);
const shoulder = slope([-69, 62], [-26, 51]);
const rear = slope([-129.5, 71], [-69.6, 62.1]);
const pitch = 19.8;
const key = { ...tall, mat: "ti-key" as const, height: 8, edge: 0.85, taper: 1.1, thick: 0.52 };

function keyboard(): Piece[] {
  const pieces: Piece[] = [];
  const rows = [
    [..."1234567890="],
    [..."QWERTYUIOP/"],
    [..."ASDFGHJKL;", "ENTER"],
    ["SHIFT", ..."ZXCVBNM,.", "SHIFT"],
    ["ALPHA", "CTRL", "SPACE", "FCTN"],
  ];
  const upper = ["!@#$%^&*()+", "          -", "         :", "        <>", ""];
  const front = ["", " ~↑[] _?'\\\\", "↓←→{}    ", "", ""];
  const names: Record<string, string> = {
    "=": "equal", "/": "slash", ";": "semicolon", ",": "comma", ".": "period",
    ALPHA: "alpha-lock", CTRL: "control", FCTN: "function",
  };
  for (const [i, row] of rows.entries()) {
    let x = [-177, -167.1, -162.15, -177, -177][i];
    for (const [j, word] of row.entries()) {
      const w = (word === "SPACE" ? 8 : word === "SHIFT" && j ? 1.55 : 1) * pitch;
      const at = offset(deck.at, x + w / 2, 25 - i * pitch, -3.5);
      const name = word === "SHIFT" && j ? "shift-right" : names[word] ?? word.toLowerCase();
      const sign = upper[i][j]?.trim();
      const lines: Point[][] = [];
      if (word === "ALPHA") {
        lines.push(...legend("ALPHA", 2.6, 12, 0, 2), ...legend("LOCK", 2.6, 12, 0, -2));
      } else if (word !== "SPACE") {
        const size = word.length > 1 ? 2.9 : sign ? 5.2 : 6.6;
        lines.push(...legend(word, size, w - 6, 0, sign ? -3.1 : 0));
      }
      if (sign) lines.push(...legend(sign, 5.1, 11, 0, 3.2));
      if (word === "0") lines.push([[1.65, -5.7], [-1.65, -0.6]]);
      pieces.push(...cap(at, name, w - 1.6, 18.2, lines, key));
      const side = front[i][j]?.trim();
      if (side) {
        const mark = print(at, side, 2.8, 10, "atari-ivory");
        mark.press = { names: [name], travel: key.travel };
        mark.mesh.applyMatrix4(place(0, -8.55, 3, 82));
        pieces.push(mark);
      }
      x += w;
    }
  }
  const strip = offset(deck.at, -61, 44, -2.1);
  pieces.push(pushed("ti-steel", roundRect(232, 11, 0.7, 1), 1.6, 0.35, strip, fine, 1));
  const words = ["DEL", "INS", "ERASE", "CLEAR", "BEGIN", "PROC'D", "AID", "REDO", "BACK", "", "QUIT"];
  for (const [i, word] of words.entries()) {
    if (word) pieces.push(print(offset(strip, -106 + i * pitch, -1.5, 1.65), word, 2.8, 16, "atari-grain", 0.33));
    pieces.push(bar("atari-grain", 0.24, 9.8, 0.12, 0.05, offset(strip, -96.1 + i * pitch, 0, 1.64), fine, 1));
  }
  pieces.push(stud("button-scarlet", 1.8, 0.7, 0.3, offset(strip, 108, 1.8, 1.6), fine, 12));
  return pieces;
}

function connectorPanel(): Piece[] {
  const at = facing.back(0, 0, -129.5);
  const power = spot(-91, 25, 29, 15, 2, 2);
  const serial = filleted([[-53, 19, 1.6], [-29, 19, 1.6], [-31, 30, 1.6], [-51, 30, 1.6]], 2);
  const parts: Piece[] = [
    body("plastic-black", spot(0, 25, 377, 38, 1.8, 2), -12, 0, { holes: [power, serial], front: 1.3, steps: 2 }, at),
    pushed("atari-brown", power, 1.5, 0.4, offset(at, 0, 0, -12), fine, 1),
    pushed("hole", serial, 1.4, 0.4, offset(at, 0, 0, -12), fine, 1),
  ];
  for (const [x, y, r] of [[-98, 28, 1.35], [-84, 28, 1.35], [-94, 23, 1.9], [-88, 23, 1.9]]) {
    parts.push(stud("steel", r, 9, 0.5, offset(at, x, y, -11), fine, 10));
  }
  for (let row = 0; row < 2; row++) {
    for (let j = 0; j < 5 - row; j++) {
      parts.push(stud("steel", 0.55, 8.5, 0.25, offset(at, -41 + (j - 2 + row / 2) * 3.2, 22.5 + row * 4, -11), fine, 8));
    }
  }
  return parts;
}

function cartridge(): Piece[] {
  const tray = roundRect(107, 180, 3, 2);
  const mouth = roundRect(98, 14, 1, 2);
  const at = facing.front(125, 32, -34);
  return [
    pushed(bay, tray, 13, 1, facing.top(125, 6, 32), {}, 2),
    body("plastic-black", roundRect(108, 34, 1.5, 2), -22, 0, { holes: [mouth], front: 1, steps: 2 }, at),
    pushed("hole", mouth, 1, 0.4, offset(at, 0, 0, -22), fine, 1),
    bar(bay, 106, 6, 22, 0.9, place(125, 50, -45, 14)),
    ...[73, 177].map((x) => bar("plastic-black", 4, 23, 160, 1.2, place(x, 29, 43, 4))),
    bar("plastic-black", 105, 18, 4, 1, place(125, 27, 120)),
    bar("plastic-black", 108, 17, 12, 1, place(125, 43, -62)),
    bar("plastic-black", 100, 4, 12, 0.7, place(125, 20, -26)),
  ];
}

export function ti994a(): { pieces: Piece[] } {
  const well = spot(-60, -7, 240, 121, 3, 2);
  const vents = Array.from({ length: 7 }, (_, i) => spot(122, 21 - i * 7, 108, 3.8, 1.8, 2));
  const side = filleted([[-117.5, 6, 1.5], [129.5, 6, 1.5], [129.5, 39, 1.5], [-26, 50], [-69, 61], [-117.5, 68, 1.5]], 2);
  const pieces: Piece[] = [
    pushed("plastic-black", side, 381, 1.5, facing.left(190.5, 0, 0), { only: "drawing" }, 2),
    bar("plastic-black", 378, 12.5, 247, 1.5, place(0, 12.25, 5.5), fine),
    ...[-112, 112].map((x) => bar("rubber", 32, 8, 17, 1.8, place(x, 4, 119))),
    ...connectorPanel(),
    body(metal, roundRect(381, rear.length, 1.8, 2), -6, 0, { holes: vents, front: 1.3, back: 0.7, steps: 2 }, rear.at),
    pushed("plastic-black", roundRect(379, rear.length - 0.5, 1.5, 2), 16, 1, offset(rear.at, 0, 0, -22), fine, 2),
    body(metal, roundRect(381, shoulder.length, 1.8, 2), -6, 0, { holes: [spot(125, 0, 111, 40, 2, 2)], front: 1.2, back: 0.6, steps: 2 }, shoulder.at),
    body(metal, roundRect(381, deck.length, 2, 2), -6, 0, { holes: [well, spot(125, 1, 111, 146, 3, 2)], front: 1.3, back: 0.6, steps: 2 }, deck.at),
    pushed(bay, roundRect(241, 122, 2, 2), 4, 0.9, offset(deck.at, -60, -7, -7.5), fine, 2),
    ...[-1, 1].map((s) => pushed("plastic-black", side, 7, 1.2, facing.left(s * 187 + 3.5, 0, 0), fine, 2)),
    bar("plastic-black", 252, 19, 153, 1.5, place(-64, 25, 52, 4), fine),
    bar("plastic-black", 378, 18, 7, 1.3, place(0, 26, 126)),
    bar("plastic-black", 251, 23, 41, 1.5, place(-64, 36, -47, 14), fine),
    bar("plastic-black", 13, 27, 45, 1.1, place(181, 34, -47, 14), fine),
    bar("plastic-black", 378, 16, 59, 1.4, place(0, 49, -98, 8.5), fine),
    bar("plastic-black", 374, 13, 65, 1.2, place(0, 33, -90), fine),
    ...cartridge(),
    ...keyboard(),
  ];
  return { pieces };
}
