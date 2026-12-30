// Handspring's Visor Prism (2000, 76.2 × 20.3 × 121.9 mm) and Visor Edge (2001), after one photograph of each front (data/drawn-from.json).
// The backs, the depths and the travel of the keys are estimates. No marks are drawn.
import { facing, type Gadget, type Piece, place, type Point, roundRect, sheet, stud } from "../solid.ts";
import { spot, strokes } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { buttons, cap, contacts, detail, digitizer, halfDisc, pen } from "./organiser-parts.ts";
import { body, crossScrew, eased } from "./pocket-parts.ts";
import type { Material } from "../kit.ts";

interface Visor {
  half: number;
  height: number;
  depth: number;
  shell: Material;
  key: Material;
  outline: Point[];
  glass: number;
  keys: readonly number[];
  keysAt: number;
  width: number;
  /** A grey display, on the models without colour. */
  mono?: boolean;
}

function visor(m: Visor, rocker: { wells: Point[][]; pieces: Piece[] }, extra: Piece[]): Gadget {
  const screen = plate(-m.width / 2 - 0.5, m.glass - 0.5, m.width / 2 + 0.5, m.glass + m.width + 20.8, 0.8, 2);
  const wells = m.keys.map((x) => spot(x, m.keysAt, 9.8, 9.8, 4.9, 6));
  const front = [screen, ...wells, ...rocker.wells];
  const back = -m.depth;
  return { pieces: [
    body(m.shell, m.outline, -5.5, 0, { front: 1.4, holes: front, steps: 4 }, place(), { line: eased(m.outline, -5.5, 0, { holes: [screen] }), plain: true, weight: 0.6 }),
    body("case-ink", m.outline, -6.4, -5.5, {}, place(), detail),
    body(m.shell, m.outline, back, -6.4, { back: 1.4 }, place(), { plain: true, weight: 0.7 }),
    ...front.map((well) => sheet("hole", well, place(0, 0, -1.3), detail)),
    ...digitizer(place(0, m.glass, -0.6), m.width, 20.3, m.mono ? "palm-lcd" : "visor-lcd", m.mono ? "palm-pad" : "visor-pad"),
    ...buttons(place(0, 0, -0.95), m.keys.map((x) => [x, m.keysAt]), 8.8, cap(m.key, 2, 0.5, 4.4), [], {}),
    ...rocker.pieces,
    ...extra,
    sheet("case-ink", roundRect(48, 34, 1.5, 3), facing.back(0, m.height - 24, back), { weight: 0.35 }),
    sheet("hole", spot(0, 62, 1.7, 1.7, 0.8, 3), facing.back(0, 0, back), detail),
    ...[-1, 1].flatMap((s) => crossScrew(facing.back(s * (m.half - 8), 12, back))),
    ...contacts(facing.bottom(0, 0, -m.depth / 2), 8, 2.75, Math.min(5.3, m.depth * 0.4)),
  ] };
}

const prismShape: Point[] = [
  [-32.6, 0], [32.6, 0], [34.4, 4], [36.6, 16], [38.1, 29], [38.1, 119.9], [36.1, 121.9],
  [-36.1, 121.9], [-38.1, 119.9], [-38.1, 29], [-36.6, 16], [-34.4, 4],
];
const edgeShape = plate(-37, 0, 37, 119, 4.5, 5);

/** The narrow Visors: two half keys between four round ones, a power button on the right and ridged sides. */
function ridged(more: Pick<Visor, "shell" | "depth" | "mono">): Gadget {
  const halves = [-1, 1].map((s) => spot(0, 13.5 + s * 2.7, 9.6, 4.8, 2.3, 4));
  const power = spot(34.6, 14.5, 5.4, 10, 2.6, 3);
  const up = (s: number): Piece => body("alu", halfDisc(4.5).map(([x, y]): Point => [s * x, s * y]), 0, 1.9, { front: 0.6 }, place(0, 13.5 + s * 0.8, -0.95), { weight: 0.55, press: { names: [s > 0 ? "up" : "down"], travel: 0.5 } });
  return visor({ half: 38.1, height: 121.9, key: "alu", outline: prismShape, glass: 27, keys: [-24, -12.2, 12.2, 23.6], keysAt: 13.5, width: 60.8, ...more }, {
    wells: [...halves, power],
    pieces: [
      up(1), up(-1),
      body("case-ink", power, -1.2, 1.2, { front: 0.6 }, place(), { weight: 0.5, press: { names: ["power"], travel: 0.5 } }),
      sheet("pilot-green", spot(33.8, 14.5, 1.6, 1.6, 0.8, 3), place(0, 0, 1.23), { ...detail, press: { names: ["power"], travel: 0.5 } }),
    ],
  }, [-1, 1].map((s) => strokes("case-ink", Array.from({ length: 30 }, (_, i): Point[] => [[s * 37.6, 32 + i * 2.7], [s * 32, 32 + i * 2.7]]), 0.4, place(0, 0, 0.06), { tint: true })));
}

export const visorPrism = (): Gadget => ridged({ shell: "visor-navy", depth: 20.3 });
export const visorNeo = (): Gadget => ridged({ shell: "shell-nokia-navy", depth: 17.8, mono: true });
export const visorPro = (): Gadget => ridged({ shell: "case-silver", depth: 17.8, mono: true });

export function visorEdge(): Gadget {
  const pill = spot(0, 14.5, 8.6, 17, 4.2, 6);
  const rocker = body("alu", spot(0, 14.5, 7.8, 16.2, 3.8, 6), -1, 1.1, { front: 0.6 }, place(), { weight: 0.55, press: { names: ["up", "down"], travel: 0.5, tilt: true } });
  const stylus = pen(112, 2.4, 20, "steel", "alu", 14);
  return visor({ half: 37, height: 119, depth: 10.6, shell: "case-silver", key: "alu", outline: edgeShape, glass: 27, keys: [-26.5, -14, 13, 26], keysAt: 14.5, width: 61 }, {
    wells: [pill], pieces: [rocker, ...[-1, 1].map((s) => stud("steel", 2.7, 0.7, 0.3, place(0, 14.5 + s * 4, 1.1), detail, 16))],
  }, [
    ...stylus.pieces.map((p) => ({ ...p, at: place(39, 6, -5).multiply(p.at) })),
    body("alu-dark", spot(37.2, 11, 3.6, 15, 1.6, 3), -8, -2, { front: 0.4 }, place(), detail),
    sheet("hole", spot(-31.5, 7, 3.4, 3.4, 1.7, 4), place(0, 0, 0.06), detail),
    sheet("frosted", spot(31.5, 6, 7, 5, 2, 3), place(0, 0, 0.06), { weight: 0.3, tint: true }),
  ]);
}
