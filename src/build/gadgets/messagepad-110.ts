// The MessagePad 110, 120 and 130: one dark case that widens towards the foot, the screen in its sunk panel with the row of touch keys printed along its foot, the two hinge blocks and the pen at the top, and the latch button at the foot.
// 101.6 by 30 by 203.2 mm, from the sizes article; the flare of the sides is judged from a straight photograph of the front of a 120, its lid taken off. No photograph read shows the back, so it is plain.
import { atDepth, circle, facing, type Gadget, inset, type Piece, place, type Point, pushed, rod, roundRect, sheet, skin, solid } from "../solid.ts";
import { filleted } from "../forms.ts";
import { letter } from "./controllers.ts";

// places as read on the photograph, 4.055 to the millimetre up it and 4.6 across
const x = (px: number) => (px - 262) / 4.6;
const y = (py: number) => (840 - py) / 4.055;
const F = 15;
const on = (px: number, py: number, out = 0) => facing.front(x(px), y(py), F + out);
const field = (l: number, t: number, r: number, b: number, round: number): Point[] => roundRect(x(r) - x(l), y(t) - y(b), round, 4).map(([u, v]): Point => [u + (x(l) + x(r)) / 2, v + (y(t) + y(b)) / 2]);
const word = (text: string, px: number, py: number, high: number): Piece => letter("plastic-light-grey", text, high, high * 0.15, on(px, py, -0.6), { step: high * 0.8 });

const outline = filleted(([
  [55, 18, 3], [468, 18, 3], [471, 300], [473, 600], [486, 815, 6], [464, 838, 4], [262, 842], [60, 838, 4], [18, 815, 6], [30, 710], [42, 520], [40, 400], [52, 100],
] as const).map(([px, py, r]) => (r ? [x(px), y(py), r] : [x(px), y(py)]) as [number, number, number?]).reverse(), 4);

function shell(): Piece[] {
  const ring = (z: number, by: number) => atDepth(inset(outline, by), z);
  const panel = field(68, 86, 442, 610, 3);
  return [
    solid("newton-shell", skin([ring(-F, 3.5), ring(-F + 0.7, 1.7), ring(-F + 2.2, 0.5), ring(-F + 4, 0), ring(F - 6, 0), ring(F - 3, 0.6), ring(F - 1.2, 1.8), ring(F - 0.3, 3)], 45, [true, false]), place(), { weight: 1.8 }),
    // the face, with the panel sunk into it
    sheet("newton-shell", inset(outline, 3), place(0, 0, F - 0.36), { holes: [panel], weight: 0.6 }),
    solid("case-ink", skin([atDepth(panel, F - 0.3), atDepth(panel, F - 1.56)], 60, [false, false]), place(), { weight: 0.5 }),
    sheet("case-ink", panel, place(0, 0, F - 1.58), { weight: 0.3 }),
  ];
}

function screen(): Piece[] {
  const low = -1.34;
  return [
    sheet("lcd-grey", field(104, 100, 420, 592, 1), on(262, 840, low), { weight: 0.6 }),
    sheet("lcd-pale", field(107, 510, 417, 589, 0.6), on(262, 840, low + 0.1), { weight: 0.3 }),
    // our own picture: ruled lines of a note
    ...[170, 215, 260, 305, 350, 395, 440].map((py) => sheet("lcd-pale", field(116, py, 408, py + 1.6, 0.1), on(262, 840, low + 0.12), { weight: 0, only: "mesh" })),
    ...[118, 167, 215, 289, 335, 384].flatMap((px): Piece[] => [
      sheet("lcd-dark", circle(4.7, 28), on(px, 535, -1.14), { weight: 0.3, holes: [circle(4.2, 28)] }),
      sheet("lcd-dark", roundRect(4, 2.6, 0.5, 2), on(px, 535, -1.13), { weight: 0, holes: [roundRect(3, 1.6, 0.3, 2)], only: "mesh" }),
    ]),
    ...(["NAMES", "DATES", "EXTRAS", "UNDO", "FIND", "ASSIST"] as const).map((text, i) => letter("lcd-dark", text, 2, 0.32, on([118, 167, 215, 289, 335, 384][i], 569, -1.1), { step: 1.3 })),
    sheet("lcd-dark", [[0, 2.2], [-2, 0], [2, 0]], on(252, 532, -1.14), { weight: 0 }),
    sheet("lcd-dark", circle(1.5, 14), on(252, 550, -1.14), { weight: 0 }),
    sheet("lcd-dark", [[0, -2.2], [2, 0], [-2, 0]], on(252, 567, -1.14), { weight: 0 }),
  ];
}

function trim(): Piece[] {
  const press = { names: ["power"], travel: 1.2 };
  return [
    // the lid's latch in the panel's foot
    pushed("case-dusk", roundRect(12, 5.5, 1, 3), 1, 0.4, on(240, 617, -1.4), { weight: 0.7 }),
    sheet("hole", roundRect(9, 1.4, 0.6, 2), on(240, 613, -0.34), { weight: 0.3 }),
    // the button at the foot, with its triangle
    sheet("hole", roundRect(30, 8, 1.4, 3), on(250, 812, 0.05), { weight: 0.4 }),
    pushed("plastic-charcoal", roundRect(28.6, 6.8, 1.2, 3), 1.6, 0.6, on(250, 812, -0.6), { weight: 0.8, group: "buttons", press: { names: ["eject"], travel: 1 } }),
    sheet("plastic-grey", [[0, 1.5], [-1.8, -1], [1.8, -1]], on(250, 812, 1.05), { weight: 0.3 }),
    // the hinge blocks the lid turns on, and the pen in its channel
    ...([[92, 58], [412, 62]] as const).map(([px, wide]) => pushed("newton-shell", roundRect(wide / 4.35, 6, 1.4, 3), 4.4, 1, facing.front(x(px), y(27), F - 4), { weight: 0.8 })),
    rod("case-dusk", 3.6, 16, place(x(459), y(48), F - 4), { weight: 0.8 }, 24),
    rod("steel", 3.75, 1.4, place(x(459), y(62), F - 4), { weight: 0.3 }, 24),
    rod("case-dusk", 2.6, 1.6, place(x(459), y(20), F - 4), { weight: 0.3 }, 20),
    // the power switch on the left side, and the card slot's lip on the right
    sheet("hole", roundRect(8, 16, 1.4, 3), facing.left(x(40) - 0.05, y(400), 3), { weight: 0.4 }),
    pushed("plastic-grey", roundRect(5, 10, 1, 3), 1.4, 0.5, facing.left(x(40), y(400), 3), { weight: 0.7, press }),
    sheet("hole", roundRect(4.4, 62, 1, 3), facing.right(x(473) + 0.05, y(560), -3), { weight: 0.4 }),
  ];
}

const body = (): Gadget => ({
  pieces: [...shell(), ...screen(), ...trim()],
  prints: [{ id: "back", at: [0, 60, -F - 0.3], turn: [0, 180, 0], w: 60, h: 14 }],
});

export const MESSAGEPAD_110_GADGETS: Readonly<Record<string, () => Gadget>> = { "messagepad-110": body, "messagepad-120": body, "messagepad-130": body };
