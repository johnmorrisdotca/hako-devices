// The two-button USB tank mouse of 2022. Like the Amiga 1000's mouse,
// its shoulder runs down to a broad bevel. The sensor and skids are new.
import { capGeometry } from "../caps.ts";
import type { Lay } from "../placing.ts";
import { atHeight, circle, facing, type Gadget, type Piece, place, roundRect, sheet, skin, solid, stood } from "../solid.ts";
import { miniLead } from "./retro-lead.ts";

const shell = "plastic-stone";
const fine = { only: "mesh", weight: 0 } as const;

function mouseShell(fitted: boolean): Piece[] {
  const rim = (steps: number, y: number, w: number, d: number, r: number, z = 0) =>
    atHeight(roundRect(w, d, r, steps), y).map(([x, h, a]): [number, number, number] => [x, h, a + z]);
  const upper = (steps: number) => skin([
    rim(steps, 14, 62, 100, 4.7), rim(steps, 20.2, 62, 100, 4.7),
    rim(steps, 21, 61.6, 99.6, 4.5), rim(steps, 28.2, 42.5, 58, 1.5, -4),
    rim(steps, 28.5, 41.9, 57.4, 1.2, -4),
  ], 28);
  return [
    stood("putty", roundRect(56.8, 94.5, 3.8, 3), 5.8, 0.75, place(0, 0.85, 0), { weight: 0.7, plain: true }, 1),
    stood(shell, roundRect(62, 100, 4.7, 3), 7.6, 0.65, place(0, 6.1, 0), { weight: 0.85, plain: true }, 1),
    stood("putty-shade", roundRect(61.6, 99.6, 4.6, 2), 0.6, 0, place(0, 13.5, 0), { weight: 0.35, plain: true }, 1),
    solid(shell, upper(fitted ? 2 : 5), place(), { weight: 1.1, line: upper(2), crease: 32 }),
  ];
}

function clicks(fitted: boolean): Piece[] {
  return [-1, 1].flatMap((s): Piece[] => {
    const at = place(11.5 * s, 21.5, -31.7, -82);
    const shape = { high: 9.2, side: 0.4, front: 0.5, back: 0.5, round: 1.4, dish: -0.1 };
    const plain = capGeometry(14.5, 23, shape, true);
    return [
      sheet("hole", roundRect(15.3, 23.65, 1.6, 2), at, { ...fine, lift: 5.4 }),
      solid("key-pebble", fitted ? plain : capGeometry(14.5, 23, shape), at, {
        line: capGeometry(14.5, 23, { ...shape, high: 3.65 }, true).translate(0, 0, 5.55), weight: 0.75, plain: true, tint: true, crease: 65,
        press: { names: [s < 0 ? "mouse-left" : "mouse-right"], travel: 0.95, tips: { at: [0, -11.5], towards: [0, 1], reach: 23 } },
      }),
    ];
  });
}

function sensor(): Piece[] {
  const base = (x: number, z: number) => facing.bottom(x, 0.85, z);
  return [
    ...[-32.4, 40.8].map((z) => stood("plastic-white", roundRect(49, 6.4, 3.2, 4), 0.9, 0.3, place(0, 0, z), fine, 1)),
    ...[-19, 19].map((x) => sheet("steel", circle(2.1, 12), base(x, -42), fine)),
    sheet("plastic-stone", circle(21, 28), base(0, 7), fine),
    sheet("putty-shade", roundRect(11.2, 17.2, 5.6, 4), base(0, 3.6), { ...fine, lift: 0.22 }),
    sheet("plastic-gloss", roundRect(8.4, 13.6, 4.2, 4), base(0, 3.6), { ...fine, lift: 0.31 }),
    sheet("plastic-dove-grey", circle(2.9, 14), base(0, 1), { ...fine, lift: 0.42 }),
    sheet("hole", circle(1.4, 12), base(0, 1), { ...fine, lift: 0.49 }),
    sheet("steel", roundRect(5.6, 2.4, 0.4, 1), base(0, 7.5), { ...fine, lift: 0.43 }),
  ];
}

export function miniMouse(lay?: Lay): Gadget {
  const fitted = !!lay?.plug;
  return { pieces: [
    ...mouseShell(fitted), ...clicks(fitted), ...sensor(),
    ...miniLead("thea500-mini-mouse", [0, 16, -50], lay, "key-chalk", 2.6, 22),
  ] };
}
