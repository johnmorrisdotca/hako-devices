// Canadian model 5455. The front lip is at z = 0 and the feet rest at y = 0.
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { WIRES } from "../../wires.ts";
import { atDepth, bar, cable, circle, dots, type Gadget, moveAll, type Piece, place, type Point, sheet, skin, solid, surface, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { house } from "./lite-brite-picture.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const mint = "lite-brite-mint";
const face = place(0, 128.7, -69.95, -32);
const side = place(0, 0, 0, 0, -90);
const recess = 29;
const rim = filleted([
  [-31, -132], [0, -132], [0, -14, 5], [-31, -14, 1],
  [-31, 14, 1], [0, 14, 5], [0, 132], [-31, 132],
], 3);
const wedge = filleted([[-31, -132], [-31, 132], [-135, -35, 28]], 6);
const foot = filleted([
  [-26.3, 0], [-166.2, 224], [-230.2, 54, 9], [-190, 0, 10],
], 4);

// Five vents and the small hole below them, repeated on both slopes.
function vents(y: number, centres: number[]): Point[] {
  return centres.flatMap(x => [[x - 9, y + 9], [x + 9, y + 9], [x, y],
    [x - 9, y - 9], [x + 9, y - 9], [x, y - 18]] as Point[]);
}

function slope(height: number, holes: Point[]): Piece[] {
  const plan: Point[] = [[-149.5, 0], [149.5, 0], [149.5, height], [-149.5, height]];
  return [
    sheet(mint, plan, place(), { holes: holes.map(([x, y]) => circle(3.1, 6, x, y)), lift: 0, only: "mesh" }),
    sheet("hole", plan, place(0, 0, -2), { only: "mesh" }),
    sheet(mint, plan, place(), { only: "drawing" }),
    dots("hole", 3.1, holes.map(point => [point]), place(0, 0, 0.2), { only: "drawing" }),
  ];
}

function panels(): Piece[] {
  const wide = [-120, -72, -24, 24, 72, 120];
  const narrow = [-48, 0, 48];
  const rear = place(0, -15.44, -122.82, 31.92, 180);
  const base = place(0, -50.72, -118.15, 133.01);
  return moveAll(face, [
    ...moveAll(rear, [...slope(173.7, [...vents(142, wide), ...vents(36, narrow)]), ...lettering()]),
    ...moveAll(base, slope(119.2, [...vents(39, narrow), ...vents(95, wide)])),
  ]);
}

function lettering(): Piece[] {
  const words = (text: string, x: number, y: number, wide: number) =>
    printed(mint, text, 2.4, place(x, y, 0.15), { wide });
  const arc = (text: string, radius: number, spacing: number) =>
    [...text].flatMap((letter, i) => {
      if (letter === " ") return [];
      const turn = ((text.length - 1) / 2 - i) * spacing;
      const angle = (turn * Math.PI) / 180;
      const at = place(-radius * Math.sin(angle), 87 + radius * Math.cos(angle), 0.15, 0, 0, turn);
      return printed(mint, letter, 3, at);
    });
  return [
    ...words("1968 HASBRO PATENT PENDING", 0, 166, 67),
    ...words("MODEL NO. 5455", -47, 87, 31),
    ...words("110 VOLT 25 WATT", 47, 87, 35),
    ...arc("HASSENFELD BROS (CANADA) LIMITED", 18.5, 7),
    ...arc("LR 24153", -18.5, -8),
  ];
}

function shell(): Piece[] {
  const sides: Piece[] = [];
  for (const sign of [-1, 1]) {
    const edge = sign * 151;
    sides.push(
      body(mint, rim, -edge - 1.5, -edge + 1.5, { front: 0.5, back: 0.5, steps: 1 }, side),
      body(mint, wedge, -edge - 1.5, -edge + 1.5, {}, side),
    );
  }
  const tray = moveAll(face, [
    ...sides,
    bar(mint, 299, 3, 31, 0.5, place(0, 130.5, -15.5), {}, 1),
    bar(mint, 299, 3, 31, 0.5, place(0, -130.5, -15.5), {}, 1),
  ]);
  const back = wedge.slice(2);
  const curve = surface([-149.5, 149.5].map(x => back.map(([z, y]): [number, number, number] => [x, y, z])));
  return [
    ...tray,
    solid(mint, curve, face, { plain: true }),
    ...panels(),
    ...[-98, 98].map(x => body(mint, foot, -x - 1.5, -x + 1.5, {}, side)),
  ];
}

// The holder starts inside the lower edge of the rear panel and slopes down and out.
const socket = place(0, 59, -163, -145);
function holder(): Piece[] {
  return moveAll(socket, [
    turned(mint, [[0, 0], [17, 0], [17, 23], [16, 24]], place(), {}, 14, 10),
    turned("plastic-black", [[16, 24], [15, 40], [0, 40]], place(), {}, 14, 10),
    turned("rubber", [[6, 40], [5, 45], [0, 45]], place(), {}, 8, 8),
  ]);
}

function cord(): Piece[] {
  const facts = WIRES["hasbro-lite-brite"];
  const plug = place(-100, 8, -310, 0, -90);
  const laid = layWire({
    from: [0, 59 + 45 * socket.elements[5], -163 + 45 * socket.elements[6]],
    out: [0, -1], to: [-100, 8, -310], into: [-1, 0],
    coil: [0, -330], radius: 60, length: facts.length, thick: facts.thick,
  });
  return [
    { ...cable("coil-brown", laid, facts.thick), sides: 4 },
    ...trailing(moveAll(plug, [
      bar("console-brown", 23, 14, 26, 1, place(0, 0, 13), {}, 1),
      ...[-6.35, 6.35].map(x => bar("steel", 1.5, 6.3, 16, 0, place(x, 0, 34))),
    ])),
  ];
}

function fastener(x: number): Piece[] {
  const teeth = circle(8, 32).map(([x, y], i): Point => i % 2 ? [x * 0.93, y * 0.93] : [x, y]);
  const knob = skin([atDepth(teeth, 0), atDepth(teeth, 11)], 25, [false, true]);
  return [
    bar("plastic-char", 13, 23, 2, 1, place(x, 0, -1), {}, 1),
    solid("plastic-black", knob, place(x, 0, 0), { line: skin([atDepth(circle(9, 12), 0), atDepth(circle(9, 12), 11)]) }),
    sheet("port-metal", circle(3, 10), place(x, 0, 11)),
    bar("hole", 5.6, 0.8, 0.15, 0, place(x, 0, 11.15, 0, 0, 35)),
  ];
}

const colours: Record<string, Material> = {
  B: "lite-brite-blue", G: "lite-brite-green", V: "lite-brite-violet", R: "lite-brite-red",
  O: "lite-brite-orange", P: "lite-brite-pink", Y: "lite-brite-yellow", W: "lite-brite-clear",
};
const panel: Point[] = [[-149, -128], [138, -128], [149, -117], [149, 128], [-149, 128]];
const step = 6.35;
const holes = Array.from({ length: 39 }, (_, row) => {
  const count = 44 + row % 2;
  return Array.from({ length: count }, (_, col): Point => [(col - (count - 1) / 2) * step, (19 - row) * step]);
});

function picture(rows: readonly string[]): Piece[] {
  const pegs: Piece[] = [];
  const peg = skin([
    atDepth(circle(2.45, 6), -1), atDepth(circle(1.7, 6), 10),
  ], 100, [false, true]);
  for (const [row, line] of rows.entries()) {
    for (const [col, letter] of [...line].entries()) {
      if (letter === ".") continue;
      const [x, y] = holes[row][col];
      pegs.push(solid(colours[letter], peg, place(x, y, 0), { only: "mesh" }));
    }
  }
  for (const [letter, mat] of Object.entries(colours)) {
    const marks = holes.flatMap((row, i) => row.filter((_, j) => rows[i][j] === letter).map(point => [point]));
    if (marks.length) pegs.push(dots(mat, 2.2, marks, place(0, 0, 10), { only: "drawing", fixed: true }));
  }
  return pegs;
}

function board(): Piece[] {
  const openings = holes.flat().map(([x, y]) => circle(2.5, 5, x, y));
  const rings = [116, 91, 65, 39].map(radius => circle(radius, 24, 0, 9));
  const light = (["lite-brite-edge", "lite-brite-shade", "lite-brite-light", "lite-brite-warm", "lite-brite-centre"] as const)
    .map((mat, i) => sheet(mat, i === 0 ? panel : rings[i - 1], place(0, 0, -1.5), {
      holes: i < rings.length ? [rings[i]] : [], only: "mesh",
    }));
  return moveAll(face.clone().multiply(place(0, 0, -recess)), [
    ...light,
    solid("lite-brite-board", skin([atDepth(panel, -3), atDepth(panel, 0.06)], 25, [false, false]), place(), { only: "mesh" }),
    sheet("lite-brite-board", panel, place(), { holes: openings, only: "mesh" }),
    sheet("lite-brite-board", panel, place(), { only: "drawing", weight: 0.7 }),
    dots("hole", 1.7, holes, place(0, 0, 0.2), { only: "drawing", fixed: true }),
    ...fastener(-144.5),
    ...fastener(144.5),
    ...picture(house),
  ]);
}

export function liteBrite(): Gadget {
  return { compactNormals: true, pieces: [...shell(), ...board(), ...holder(), ...cord()] };
}
