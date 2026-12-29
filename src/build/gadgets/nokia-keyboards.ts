import type { Material } from "../kit.ts";
import { inset, type Piece, place, type Point, roundRect, sheet } from "../solid.ts";
import { spot } from "./calculator-parts.ts";
import { dark, light } from "./nokia-parts.ts";
import { oval, type PhoneKey, phoneKeys, type Says } from "./phone-parts.ts";
import { body } from "./pocket-parts.ts";

export interface Keyboard {
  rows: string[];
  deck: Material;
  letters: Material;
  apps: Material;
  radius: number;
  arrows: number;
}

const classic = [
  "Esc Tel Fax SMS Internet Contacts Notes Calendar System Extras Help",
  "1! 2@ 3# 4$ 5% 6& 7/ 8( 9) 0? =+ ←",
  "⇄ Q W E R T Y U I O P",
  "Caps A S D F G H J K L -",
  "Shift Z X C V B N M",
  "Ctrl Chr / Space:4 , . :",
];
const office = [
  "Desk Tel Messaging Internet Contacts Calendar Office Extras",
  "Esc 1! 2@ 3# 4$ 5% 6& 7/ 8( 9) 0? ←",
  "⇄ Q W E R T Y U I O P",
  "Caps A S D F G H J K L Å",
  "Shift Z X C V B N M ÖØ ÄÆ",
  "Ctrl Chr , . : Space:3.6 Menu",
];
const compact = [
  "Esc 1! 2@ 3# 4$ 5% 6& 7/ 8( 9) 0? ←",
  "⇄ Q W E R T Y U I O P",
  "Caps A S D F G H J K L -",
  "Shift Z X C V B N M , .",
  "Ctrl Chr / Space:4 : Menu",
];

export const keyboards = {
  classic: { rows: classic, deck: "plastic-graphite", letters: "plastic-stone-grey", apps: "console-blue", radius: 0.22, arrows: 24 },
  silver: { rows: office, deck: "shell-titanium", letters: dark, apps: "plastic-black", radius: 0.39, arrows: 22 },
  black: { rows: compact, deck: "plastic-graphite", letters: "plastic-black", apps: dark, radius: 0.3, arrows: 21 },
  small: { rows: compact, deck: "case-ink", letters: "plastic-charcoal", apps: dark, radius: 0.18, arrows: 19 },
} satisfies Record<string, Keyboard>;

const names: Record<string, string> = {
  "←": "delete", "⇄": "tab", "↵": "enter", ".": "period", ",": "comma", ":": "colon", "/": "slash",
  Menu: "keyboard-menu",
  "-": "minus", "=": "equals", "▲": "arrow-up", "▼": "arrow-down", "◀": "arrow-left", "▶": "arrow-right",
  Å: "a-ring", ÖØ: "o-umlaut", ÄÆ: "a-umlaut",
};

function legends(label: string, w: number, h: number): Says[] {
  if (label === "Space") return [];
  const secondary = /^[0-9=]/.test(label) && label.length > 1;
  const word = secondary ? label[0] : label.replace("Å", "A").replace("ÖØ", "O").replace("ÄÆ", "A");
  const high = Math.min(2.75, h * 0.53, w * 1.05 / word.length);
  const says: Says[] = [{ word, high, thick: Math.min(0.33, high * 0.14), at: [secondary ? -w * 0.13 : 0, 0] }];
  if (secondary) says.push({ word: label[1], at: [w * 0.17, h * 0.15], high: high * 0.64, only: "mesh" });
  if (label === "Å") says.push({ lines: [oval(0, high * 0.62, 0.25, 0.25, 6)], thick: 0.16 });
  if (label === "ÖØ" || label === "ÄÆ") {
    const y = high * 0.63;
    says[0].at = [-w * 0.16, 0];
    says.push({ lines: [[[-w * 0.16 - 0.5, y], [-w * 0.16 - 0.25, y]], [[-w * 0.16 + 0.25, y], [-w * 0.16 + 0.5, y]]], thick: 0.26 });
    says.push({ word, at: [w * 0.16, 0], high });
    says.push({ lines: label === "ÖØ" ? [[[w * 0.16 - 0.9, -1.5], [w * 0.16 + 0.9, 1.5]]] :
      [[[w * 0.16, -1.2], [w * 0.16, 1.2], [w * 0.16 + 1, 1.2]], [[w * 0.16, -1.2], [w * 0.16 + 1, -1.2]]], thick: 0.26 });
  }
  return says;
}

export function keyboard(layout: Keyboard, length: number, width: number): Piece[] {
  const keys: PhoneKey[] = [];
  const { rows, arrows } = layout;
  const top = rows.length === 6 ? 1 : 0;
  const pitch = (width - 5) / (5 + top * 0.67);
  const high = width / 2 - 2.5 - pitch * top * 0.67;
  const right = length / 2 - 3;
  const left = -right;
  function key(label: string, x: number, y: number, w: number, h: number, mat: Material, pill = false) {
    const symbol = /^[0-9=]/.test(label) ? label[0] : label;
    const name = names[symbol] ?? (/^[0-9]$/.test(symbol) ? "digit-" + symbol : symbol.toLowerCase());
    keys.push({
      name, mat, ink: light, high: 0.84, shoulder: 0.32, pivot: [x, y],
      outline: pill ? oval(x, y, w / 2, h / 2, 8) : spot(x, y, w, h, h * layout.radius, 1),
      drawn: spot(x, y, w, h), says: legends(label, w, h),
    });
  }
  for (const [i, row] of rows.entries()) {
    const n = i - top;
    const app = n < 0;
    const y = high - pitch * (app ? -0.335 : n + 0.5);
    const h = pitch * (app ? 0.67 : 1) - 0.86;
    const labels = row.split(" ");
    const units = labels.map((label) => label.startsWith("Space:") ? Number(label.slice(6)) : 1);
    const end = n <= 0 ? right : right - arrows;
    const step = (end - left) / units.reduce((sum, unit) => sum + unit, 0);
    let x = left;
    for (const [j, text] of labels.entries()) {
      const label = text.split(":")[0] || ":";
      const w = step * units[j];
      const special = j === 0 || label === "←" || label === "Chr" || label === "Menu";
      key(label, x + w / 2, y, w - 0.9, h, special ? dark : app ? layout.apps : layout.letters, app && !special);
      x += w;
    }
  }
  const x = right - arrows / 2;
  key("↵", x, high - pitch * 2, arrows - 1.1, 2 * pitch - 1.1, dark);
  const y = high - pitch * 4;
  const a = arrows / 4;
  const b = pitch / 2;
  key("▲", x, y + b, 1.34 * a, b * 1.34, dark, true);
  key("▼", x, y - b, 1.34 * a, b * 1.34, dark, true);
  key("◀", x - a, y, a * 1.34, 1.34 * b, dark, true);
  key("▶", x + a, y, a * 1.34, 1.34 * b, dark, true);

  const rim = roundRect(length, width, 4, 3);
  const caps = phoneKeys(keys, { face: -0.12, well: 0, travel: 0.42, compact: true });
  return [
    body(layout.deck, rim, -0.46, -0.1, { front: 0.2 }, place(), { weight: 0.72 }),
    ...caps.map((piece): Piece => piece.is === "solid"
      ? { ...piece, group: `board-${piece.mat}-${piece.pen?.thick ?? "cap"}` } : piece),
  ];
}
