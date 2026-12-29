// The later Color StyleWriters, each from one photograph named in data/drawn-from.json: the 2500, a flat fronted box with the paper standing behind it, and the
// 4500 and 4100, a wide box with its controls in a tower at the right and its trays standing out in front. The backs and the insides are estimates. No marks are drawn.
import type { Making } from "../doors.ts";
import { bar, circle, facing, place, pushed, roundRect, sheet } from "../solid.ts";
import { letter } from "./controllers.ts";
import { plate } from "./flat-shell.ts";
import { feet, light, panel, type Printer, printer, rear } from "./printers.ts";

const dark = "plastic-char";
const fine = { only: "mesh" } as const;
const plain = { plain: true, weight: 0.65 };
const signs = [-1, 1];

// the 2400 and 2500 share one case; the 2400 is shallower
const flat = (word: string, front: number): Printer => (p, part) => {
  const [shell, trim] = ["plastic-light-grey", "plastic-mid-grey"] as const;
  const half = 182.9;
  const back = -74;
  feet(p, 150, 58, 4);
  p.push(
    bar(shell, 365.8, 14, front - back, 1.8, place(0, 11, (front + back) / 2), {}, 1),
    panel(shell, 365.8, 134, 5, facing.front(0, 85, front), [plate(-145, -63, 145, -25, 3, 3)], 1.2),
    sheet(dark, roundRect(296, 44, 2, 2), facing.front(0, 41, front - 34)),
    bar(dark, 292, 3, 34, 1, place(0, 21, front - 18), fine, 1),
    bar(shell, 365.8, 134, front - back - 70, 1.8, place(0, 85, back + (front - back - 70) / 2), {}, 1),
    bar(trim, 362, 1, 1, 0.3, place(0, 118, front + 0.3), plain, 1),
    light(facing.front(-12, 130, front), 3),
    letter("case-ink", word, 6.5, 0.8, facing.front(0, 92, front + 0.2)),
  );
  for (const s of signs) p.push(bar(shell, half - 147, 134, 70, 1.8, place(s * (half + 147) / 2, 85, front - 40), {}, 1));
  for (let x = -120; x <= 120; x += 40) p.push(bar(trim, 1.2, 2, 30, 0.4, place(x, 23, front - 18), fine, 1));
  rear(p, -79, 28, back - 9, "round", shell);
  const feedAt = place(0, 205, -90, -14);
  const rail = [plate(-58, -50, -40, 58, 4, 2), plate(40, -50, 58, 58, 4, 2)];
  p.push(
    bar(shell, 262, 28, 24, 1.8, place(0, 150, -66, -12), {}, 1),
    panel(shell, 180, 150, 4, feedAt, rail, 0.8),
  );
  for (let x = -100; x <= 100; x += 40) p.push(bar(trim, 1.2, 22, 1, 0.3, place(x, 152, -53.5, -12), fine, 1));
  part("cover", [bar(shell, 364, 7, front - back - 14, 1.8, place(0, 154.5, (front + back) / 2 + 7), {}, 1)]);
  part("tray", [
    bar(shell, 250, 5, 88, 1.6, place(0, 8.5, front - 42), {}, 1),
    bar(trim, 80, 6, 9, 1.6, place(0, 9, front + 1), plain, 1),
  ]);
};

// The 2200: a flat black portable whose lid stands up as the paper's rest.
const flatbed: Printer = (p, part) => {
  const mat = "plastic-char";
  const half = 149.85;
  const front = 78.75;
  p.push(
    bar(mat, 299.7, 30, 157.5, 6, place(0, 19, 0), {}, 2),
    bar("matte-black", 236, 9, 3, 1, place(0, 17, front), plain, 1),
    bar(mat, 222, 8, 96, 2, place(0, 36, 22), {}, 1),
    bar(dark, 214, 2, 26, 0.6, place(0, 34.6, -40), fine, 1),
    letter("calc-print-white", "Color StyleWriter 2200", 5, 0.7, facing.top(0, 40.2, 46)),
  );
  for (const s of signs) p.push(bar(mat, 34, 16, 157.5, 5, place(s * (half - 17), 41, 0), {}, 2));
  for (const x of [-34, 0, 34]) p.push(pushed("plastic-grey", circle(4, 14), 2, 0.6, facing.top(x, 40, 4), { ...plain, press: { names: [x ? (x < 0 ? "power" : "feed") : "resume"], travel: 0.6 } }, 1));
  feet(p, 128, 60, 4);
  rear(p, -60, 20, -front - 0.5, "power", mat);
  part("cover", [
    bar(mat, 232, 5.8, 118, 2, place(0, 52, -17), {}, 1),
    bar("matte-black", 222, 1, 1, 0.3, place(0, 54.9, 12), fine, 1),
    sheet("matte-black", roundRect(90, 3, 1, 1), facing.top(0, 55, 30), plain),
  ]);
};

const tower: Printer = (p, part) => {
  const [shell, trim] = ["plastic-light-grey", "plastic-mid-grey"] as const;
  const half = 218.45;
  const back = -192.9;
  const face = 60;
  const split = 106;
  const left = -half;
  feet(p, 190, 40);
  p.push(
    bar(shell, 436.9, 26, face - back, 2, place(0, 18, (face + back) / 2), {}, 1),
    bar(shell, half - split, 164, face + 12 - back, 3, place((split + half) / 2, 113, (face + 12 + back) / 2), {}, 1),
    bar(shell, split - left - 2, 164, -110 - back, 2, place((left + split - 2) / 2, 113, (back - 110) / 2), {}, 1),
    bar(shell, 26, 101, face + 110, 2, place(left + 13, 81, (face - 110) / 2), {}, 1),
    bar(dark, split - left - 30, 96, 3, 1, place((left + 26 + split) / 2, 80, -40), plain, 1),
  );
  rear(p, -79, 40, back - 9, "power", shell);
  for (const x of [-182, 76]) {
    // seen from the right side, the front is to the left
    p.push(pushed(shell, [[-face, 124], [-104, 118], [-152, 66], [-152, 20], [-face, 20]], 17, 1.4, facing.right(x, 0, 0), {}, 2));
  }
  p.push(
    bar(trim, 240, 5, 112, 1.2, place(-53, 40, face + 52), {}, 1),
    bar(shell, 236, 5, 96, 1.2, place(-53, 66, face + 36, 6), plain, 1),
    bar(dark, 150, 1.5, 40, 0.6, place(-53, 70, face + 30, 6), fine, 1),
    bar(trim, 200, 6, 40, 1.6, place(-53, 20, face + 80), plain, 1),
    bar(dark, 40, 17, 20, 1, place(-53, 8.5, face + 80), fine, 1),
    bar("matte-black", 56, 52, 30, 3, place(-60, 36, 186.9), {}, 1),
    bar(shell, 66, 8, 38, 2, place(2, 30, 175), plain, 1),
    bar(shell, 26, 54, 30, 3, place(split - 2, 52, face + 22), plain, 1),
  );
  const x = 163;
  for (const [i, y] of [148, 102].entries()) {
    const at = facing.front(x, y, face + 12);
    const press = { names: [i ? "feed" : "power"], travel: 0.8 };
    p.push(
      sheet(trim, circle(11, 20), at, { lift: 0.15 }),
      pushed(shell, circle(7.5, 18), 3, 0.8, at, { ...plain, press }, 1),
      light(facing.front(x + 2, y + 17, face + 12), 3, i ? "plastic-blue-grey" : "led-power"),
    );
  }
  part("cover", [
    bar(shell, split - left - 2, 6, face + 110, 2, place((left + split - 2) / 2, 195.1, (face - 110) / 2), {}, 1),
    bar(shell, split - left - 2, 61, 9, 2, place((left + split - 2) / 2, 161.6, face - 4.5), {}, 1),
    sheet(trim, roundRect(112, 16, 2, 2), facing.front(-143, 174, face + 0.2)),
    letter("case-ink", "Color StyleWriter", 7, 0.9, facing.front(-143, 174, face + 0.35)),
  ]);
};

export const COLOUR_PRINTERS: Record<string, Making> = {
  "color-stylewriter-2200": (_lay, state) => printer("color-stylewriter-2200", flatbed, state),
  "color-stylewriter-2400": (_lay, state) => printer("color-stylewriter-2400", flat("Color StyleWriter 2400", 96), state),
  "color-stylewriter-2500": (_lay, state) => printer("color-stylewriter-2500", flat("Color StyleWriter 2500", 108), state),
  "color-stylewriter-4500": (_lay, state) => printer("color-stylewriter-4500", tower, state),
};
