// NeXT's mouse, colour display, colour board and colour printer, drawn from photographs and from the company's own leaflets.
// Sizes are in millimetres: across from the middle, up from the table, towards the viewer.
import type { Material } from "../kit.ts";
import { own } from "../ports-own.ts";
import { circle, facing, type Gadget, lit, type Piece, place, roundRect, sheet, stud, turned, wire } from "../solid.ts";
import { at, front, slab, top, vents } from "./consoles-later.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";

const BLACK = "matte-black";

export function nextMouse(): Gadget {
  const dome = turned(BLACK, [[31, 0], [33.5, 3], [34, 10], [32, 18], [27, 26], [18, 32], [8, 35], [0.01, 36]], place(), { plain: true }, 48, 10);
  return {
    pieces: [
      dome,
      // the raised block at the far end, split into the two buttons
      ...[-1, 1].map((x): Piece => slab("plastic-black", at(x * 9.2, -30, 17.6, 30, [3, 3, 7, 7]), 4, 34, 3, { press: { names: [x < 0 ? "left" : "right"], travel: 0.8 } })),
      wire("wire-black", [[0, 9, -44], [0, 5, -62], [6, 2.4, -80], [-4, 2.4, -104], [2, 2.4, -128]], 2.2, {}, 32, 6),
      sheet("plastic-char", plate(-6, -6, 6, 6, 1.5, 2), place(0, 34.8, 9, -76, 0, 45), { weight: 0.3, lift: 0.4 }),
    ],
  };
}

export function megapixelColorDisplay(): Gadget {
  const [w, h] = [410, 342];
  const low = 100;
  const mid = low + h / 2;
  return {
    pieces: [
      body(BLACK, plate(-w / 2, low, w / 2, low + h, 8, 6), -64, 0, { front: 3, back: 8, steps: 3 }, place(), { plain: true }),
      sheet("plastic-black", plate(-170, mid - 128, 170, mid + 142, 5, 3), place(0, 0, 0), { weight: 0.5, lift: 0.25 }),
      sheet("screen-glass", plate(-160, mid - 119, 160, mid + 133, 9, 4), place(0, 0, 0), { weight: 0.6, lift: 0.5 }),
      lit(318, 250, front(0, mid + 7, 0.8), { radius: 8 }),
      body(BLACK, plate(-180, low + 16, 180, low + h - 6, 30, 8), -230, -60, { front: 6, back: 30, steps: 4 }, place(), { plain: true }),
      body(BLACK, plate(-132, low + 48, 132, low + h - 46, 60, 10), -350, -226, { front: 6, back: 45, steps: 5 }, place(), { plain: true }),
      // the bent neck, its roller and the flat foot
      body("plastic-black", plate(-92, 24, 92, low + 22, 6, 3), -108, -66, { front: 9, back: 9, steps: 3 }, place(), {}),
      wire("plastic-black", [[-124, 26, -24], [124, 26, -24]], 19, {}, 4, 24),
      ...[-1, 1].map((x): Piece => wire(BLACK, [[x * 78, 30, -30], [x * 78, 34, -90]], 12, {}, 4, 16)),
      slab(BLACK, at(0, -118, 252, 190, 14), 0, 16, 3),
      sheet("plastic-mid-grey", roundRect(7, 9, 1), front(-118, low + 20, 0.3), { weight: 0.3 }),
      stud("console-gold", 6, 1, 0.3, front(0, low + 18, 0), {}, 20),
    ],
  };
}

export function nextDimension(): Gadget {
  const chip = (x: number, y: number, w: number, h: number, mat: Material = "plastic-black", fine = false): Piece => body(mat, plate(x - w / 2, y - h / 2, x + w / 2, y + h / 2, 0.8, 2), 0, 3.4, { front: 0.6, steps: 1 }, place(), fine ? { only: "mesh" } : {});
  const row = (y: number, from: number, count: number, step: number, w: number, h: number) => Array.from({ length: count }, (_, i) => chip(from + i * step, y, w, h, "plastic-black", true));
  return {
    pieces: [
      body("pcb-black", plate(-140, 8, 140, 292, 2, 2), -1.6, 0, { steps: 1 }, place(), { plain: true }),
      // the foot it stands on and the connector along its top edge
      slab("alu-dark", at(0, -1, 296, 14, 1), 0, 8, 1),
      body("plastic-black", plate(-132, 286, -44, 305, 1, 2), -2, 5, { front: 1, back: 1, steps: 1 }, place(), {}),
      wire("contact-gold", [[-36, 293, 0.6], [40, 293, 0.6]], 1.6, {}, 4, 4),
      // the memory sticks
      ...Array.from({ length: 8 }, (_, i): Piece => body("alu-dark", plate(10, 270 - i * 12.6, 128, 275 - i * 12.6, 1, 2), 0, 7, { front: 1, steps: 1 }, place(), {})),
      chip(-104, 196, 46, 46, "console-ash"),
      chip(-16, 238, 46, 46, "console-night"),
      chip(-96, 52, 50, 50, "console-ash"),
      chip(-96, 118, 34, 34),
      ...row(264, -96, 3, 17, 11, 12),
      ...[222, 204, 188, 172].flatMap((y) => row(y, -66, 2, 22, 17, 11)),
      ...row(162, -18, 7, 22, 16, 11),
      ...row(134, -116, 11, 22, 16, 10),
      ...row(110, 40, 4, 25, 20, 24),
      ...row(74, 34, 6, 17, 12, 14),
      ...row(48, 30, 8, 13, 9, 12),
      ...row(28, -20, 9, 17, 12, 10),
      wire("alu-dark", [[-140, 148, 2], [140, 148, 2]], 2.2, {}, 4, 6),
      ...[30, 66, 106].map((x): Piece => body("console-white", plate(x, 8, x + 26, 22, 1, 2), 0, 12, { front: 1, steps: 1 }, place(), {})),
      sheet("case-silver", roundRect(64, 92, 1), front(-22, 72, 0), { weight: 0.3 }),
    ],
  };
}

export function nextColorPrinter(): Gadget {
  const w = 520;
  return {
    pieces: [
      // the body: low at the front, rising to the back, drawn from its side
      body(BLACK, plate(-w / 2, 0, w / 2, 112, 8, 4), -360, -30, { front: 5, back: 8, steps: 3 }, place(), { plain: true }),
      slab(BLACK, at(0, -275, w, 160, 8), 100, 176, 5),
      slab("plastic-black", at(-20, -190, 300, 150, 6), 108, 142, 4),
      ...own(at(-20, -150, 250, 26, 1), facing.top(0, 142.5, 0), { deep: 6, weight: 0.5, lift: 0.1 }),
      // the tray standing at the back and the one held out in front
      body("plastic-black", plate(-150, -6, 150, 250, 8, 4), -4, 4, { front: 1, back: 1, steps: 1 }, place(-20, 164, -300, -32, 0, 0), {}),
      body("plastic-black", plate(-170, -5, 170, 5, 2, 2), -60, 80, { front: 2, back: 2, steps: 1 }, place(-30, 98, 0, 8, 0, 0), {}),
      ...own(roundRect(330, 20, 4), front(-30, 62, -30), { deep: 8, weight: 0.5, lift: 0.3 }),
      // the small panel with its glass and keys at the front right
      slab("plastic-black", at(188, -82, 118, 104, 8), 108, 122, 3),
      sheet("screen-glass", roundRect(70, 26, 3), top(182, 122.2, -104), { weight: 0.4 }),
      ...[0, 1, 2].map((i): Piece => stud("plastic-mid-grey", 8, 4, 2, top(156 + i * 30, 122, -60), { press: { names: [`key-${i + 1}`], travel: 1 } }, 20)),
      sheet("case-silver", roundRect(18, 14, 1.5), front(150, 34, -30), { weight: 0.4, lift: 0.3 }),
      vents("hole", 7, 12, 5, 54, place(w / 2 + 0.2, 60, -250, 0, 90, 0)),
      sheet("plastic-black", circle(9, 24), top(-20, 142.4, -215), { weight: 0.4 }),
    ],
  };
}
