import { parseLayout, type KeyLayout } from "../keys.ts";

// The same object as curve-8300.json. The test reads the file and refuses a drift.
export const curve8300Layout: KeyLayout = parseLayout({
  u: 4.9,
  rows: [
    { y: 41, h: 5.2, gap: 0.55, keys: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], smile: 3, profile: "domed", stuff: "metal", names: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"] },
    { y: 34, h: 5.2, gap: 0.55, keys: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], smile: 3, profile: "domed", stuff: "metal", names: ["a", "s", "d", "f", "g", "h", "j", "k", "l", "delete"] },
    { y: 27, h: 5.2, gap: 0.55, keys: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], smile: 3, profile: "domed", stuff: "metal", names: ["alt", "z", "x", "c", "v", "b", "n", "m", "dollar", "enter"] },
    { y: 19.5, h: 5.2, gap: 0.55, keys: [2, 1.4, 3, 1.4, 2], smile: 1.6, profile: "domed", stuff: "metal", names: ["shift", "0", "space", "sym", "shift-right"] },
  ],
});
