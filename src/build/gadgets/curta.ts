// Early Type I with pin settings (examples 968 and 978). 53 mm across,
// 85 mm to the clearing plate, 105 mm over the crank. The spacing and
// individual parts are estimated from the photographs of these two machines.
import * as THREE from "three";
import { type DeviceState, openOf } from "../../moving.ts";
import { POCKET_OPENINGS } from "../../pocket-moving.ts";
import { doorOf, type Door, type Doored, opens, turnedOpen } from "../doors.ts";
import { type Vec3, turnY } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, moveAll, type Piece, place, type Point, rod, sheet, solid, stud, turned } from "../solid.ts";
import { strokes, words } from "./calculator-parts.ts";
import { ring } from "./discs.ts";
import { arch } from "./label-art-floppies.ts";
import { body } from "./pocket-parts.ts";

const key = "curta-type-i";
const pitch = 20;
const side = (angle: number, y: number, radius: number) => turnY(angle).multiply(place(0, y, radius));
const top = (angle: number, y: number, radius: number) => turnY(angle).multiply(facing.top(0, y, radius));
const fine = { weight: 0.4, plain: true };
const ink = { ink: "silk", thick: 0.36, high: 2.65, x: 0, y: 0 } as const;

function figure(word: string, at: THREE.Matrix4, high = 2.65): Piece[] {
  return words([{ ...ink, word, high, narrow: 0.77 }], at);
}

// Rows of raised diamonds. The plain cylinder behind them closes
// the grip and gives the line drawing a continuous edge.
function grip(y: number, radius: number, height: number, count: number, rows: number): Piece {
  const points: number[] = [];
  const at = (i: number, j: number, r: number): Vec3 => {
    const angle = (i * Math.PI) / count;
    return [r * Math.sin(angle), (height * j) / rows, r * Math.cos(angle)];
  };
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < 2 * count; i += 2) {
      const peak = at(i + 1, j + 0.5, radius);
      const base = [at(i, j, radius - 0.38), at(i + 2, j, radius - 0.38), at(i + 2, j + 1, radius - 0.38), at(i, j + 1, radius - 0.38)];
      for (let k = 0; k < 4; k++) points.push(...base[k], ...base[(k + 1) % 4], ...peak);
    }
  }
  const mesh = new THREE.BufferGeometry();
  mesh.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  mesh.computeVertexNormals();
  return solid("alu-dark", mesh, place(0, y, 0), { only: "mesh", colour: "#383836" });
}

function screw(at: THREE.Matrix4, r: number): Piece[] {
  return [
    stud("steel", r, 0.45, 0.1, at, fine, 10),
    sheet("hole", [[-r, -0.15], [r, -0.15], [r, 0.15], [-r, 0.15]], at.clone().multiply(place(0, 0, 0.48)), { weight: 0 }),
  ];
}

function shell(): Piece[] {
  const pieces: Piece[] = [
    turned("plastic-gloss", [
      [23, 0.55], [24, 0.55], [24.6, 0], [25.6, 0], [26.2, 0.8], [26.2, 13.7],
      [25.55, 14.3], [23.8, 14.3], [22.6, 15.7], [22.6, 50.8], [22.6, 63.2],
    ], place(), { weight: 1.15, crease: 75 }, 48, 26),
    grip(1.1, 26.5, 12.6, 50, 5),
    turned("plastic-gloss", [[22.6, 50.6], [23.5, 50.8], [23.5, 62.8], [22.8, 63]], place(), fine, 36, 16),
    turned("plastic-gloss", [[20.5, 62], [20.5, 70]], place(), { ...fine, only: "mesh" }, 28, 12),
    ...screw(facing.bottom(0, 0.55, 19.4), 2),
    ...screw(facing.bottom(0, 0.55, -19.4), 2),
    strokes("silk", [[[0, -3.5], [0, 3.5]], [[-0.8, 1.3], [0, 3.5], [0.8, 1.3]]], 0.28, side(70, 57.2, 23.6)),
    sheet("hole", [[-1.4, -3.5], [1.4, -3.5], [1.4, 3.5], [-1.4, 3.5]], side(180, 47, 22.7), { weight: 0 }),
  ];
  for (const a of [-82, 26, 31, 36]) pieces.push(rod("alu", 0.81, 2.6, side(a, 15.45, 24.2).multiply(place(0, 0, 0, 43)), { ...fine, group: "markers" }, 8));
  const arrows: Point[][] = [];
  for (const x of [-5, 5]) {
    for (const y of [-1.6, 1.6]) {
      const tip = x + (x < 0 && y < 0 ? 2 : -2);
      arrows.push([[2 * x - tip, y], [tip, y]], [[x, y - 0.6], [tip, y], [x, y + 0.6]]);
    }
  }
  pieces.push(strokes("silk", arrows, 0.25, side(180, 46, 22.72)));
  return pieces;
}

function tracks(state?: DeviceState): Piece[] {
  const pieces: Piece[] = [];
  for (let i = 0; i < 8; i++) {
    const angle = 70 - i * pitch;
    const slot = side(angle, 36.7, 22.75);
    pieces.push(
      sheet("hole", [[-1.6, -13.6], [1.6, -13.6], [1.6, 13.6], [-1.6, 13.6]], slot, { weight: 0.52, plain: true, group: "tracks" }),
      bar("steel", 1.4, 22.9, 0.4, 0, side(angle, 35.2, 22.85), { weight: 0, plain: true, group: "rails", only: "mesh" }),
      ...figure(String(i + 1), side(angle, 52.8, 23.62), 2.2),
      ...figure(String(Math.round(9 * openOf(state, `setting-${i + 1}`))), side(angle, 48.8, 23.04)),
    );
    if (!i) continue;
    // The two interleaved scales read downwards from the setting windows.
    const first = i % 2;
    const marks = Array.from({ length: 5 }, (_, j) => ({
      ...ink, word: String(first + 2 * j), y: 45.3 - (first + 2 * j) * 2.3, high: 2.05,
    }));
    pieces.push(...words(marks, side(angle + 10, 0, 22.67)).map(p => ({ ...p, only: "mesh" as const })));
  }
  return pieces;
}

function pin(angle: number, y: number): Piece[] {
  const at = side(angle, y, 22.45);
  return [
    turned("plastic-char", [[1.24, 0], [1.24, 3.35], [1.14, 3.78], [0.8, 4.0], [0.15, 4.17]], at.multiply(place(0, 0, 0, 90)), { ...fine, group: "pins" }, 8, 5),
  ];
}

function carriage(): Piece[] {
  const pieces: Piece[] = [
    solid("plastic-gloss", ring([[20, 63.2], [23.5, 63.2], [26.18, 65.3], [26.18, 77.6], [25.6, 78.4], [20, 78.4]], 48), place(), { weight: 1.15, crease: 70, line: ring([[20, 63.2], [23.5, 63.2], [26.2, 65.3], [26.2, 77.6], [25.6, 78.4], [20, 78.4]], 24) }),
    grip(65.5, 26.5, 12, 50, 5),
    sheet("alu", arch(0, 0, 20.4, 25.1, -110, 10, 18), facing.top(0, 78.48, 0), { weight: 0, tint: true, plain: true }),
    turned("plastic-gloss", [[8.5, 76], [19.8, 76], [20.5, 79.6], [19.6, 80.6], [18.5, 80.8], [17.3, 82.7], [8.5, 82.7]], place(), { weight: 0.5, crease: 80 }, 32, 20),
  ];
  for (let i = 0; i < 17; i++) {
    const angle = 70 - pitch * i;
    // The single gap lies between the two counters, on the rear half.
    const window = top(angle, 78.55, 23);
    pieces.push(
      sheet("hole", [[-1.62, -2.35], [1.62, -2.35], [1.62, 2.35], [-1.62, 2.35]], window, { weight: 0, group: "windows" }),
      ...figure("0", top(angle, 78.62, 23), 3.25),
      ...figure(String(i + 1), side(angle, 64.35, 25.2), 1.9).map(p => ({ ...p, only: "mesh" as const })),
    );
  }
  for (const angle of [-75, -70, -65, 98, 103]) {
    pieces.push(
      rod("alu", 0.76, 2.5, side(angle, 81.4, 19.5).multiply(place(0, 0, 0, 38)), { only: "mesh" }, 8),
      sheet("alu", circle(0.74, 8), top(angle, 82.42, 19.5), { weight: 0, tint: true, only: "drawing", group: "markers" }),
    );
  }
  return pieces;
}

function handle(): Piece[] {
  return [
    turned("plastic-gloss", [[5.9, 85], [6, 87], [5.7, 89], [4.7, 91], [3, 92.35], [1.4, 92.8], [0.1, 92.9]], place(), fine, 20, 10),
    bar("plastic-gloss", 6.4, 3.2, 17.2, 1.1, place(0, 89.4, 10.3), fine, 1),
    turned("case-black", [[1.6, 90.6], [1.6, 91.4], [2.9, 91.8], [3.55, 92.7], [3.55, 104.25], [2.9, 104.75], [1.7, 105]], place(0, 0, 17.1), fine, 18, 10),
    moveAll(place(0, 0, 17.1), [grip(92.8, 3.85, 11.25, 14, 5)])[0],
    rod("steel", 0.65, 12.1, place(0, 88.3, 0, 0, 0, 90), fine, 8),
  ];
}

function lever(): Piece[] {
  const frame = top(80, 83.1, 14.2);
  return [
    body("case-black", [[-2.2, 2], [-2, -7.8], [-3.2, -9.55], [3.2, -9.55], [2, -7.8], [1.5, 2.3]], 0, 1.4, { front: 0.3, back: 0.3, steps: 1 }, frame, fine),
    solid("case-black", ring([[7.1, 0.2], [7.4, 0], [8.1, 0], [8.4, 0.3], [8.4, 1.1], [8, 1.4], [7.4, 1.4], [7.1, 1.1]], 32), side(80, 83.1, 30.8), { ...fine, line: ring([[7.1, 0], [8.4, 0], [8.4, 1.4], [7.1, 1.4]], 12) }),
    ...screw(top(80, 84.5, 14.2), 1.7),
  ];
}

export function curta(_lay?: Lay, state?: DeviceState): Doored {
  const pieces = [...shell(), ...tracks(state)];
  const doors: Door[] = [];
  const part = (name: string, section: Piece[], on?: Door) => {
    if (!on && !opens(state, name)) {
      pieces.push(...section);
      return;
    }
    const door = doorOf(key, name, state, { pieces: section });
    if (on) door.on = on;
    doors.push(door);
    return door;
  };
  for (let i = 0; i < 8; i++) part(`setting-${i + 1}`, pin(70 - pitch * i, 45.3));
  part("reverse", pin(180, 47.8));

  // The carriage lifts, then indexes around the stationary drive shaft.
  // Its clearing plate turns independently and carries the folding lever.
  const lift = part("carriage", [
    turned("plastic-gloss", [[6, 80], [8.8, 80], [9.2, 83], [8.8, 84.4], [7.9, 85], [6, 85]], place(), fine, 24, 12),
  ]);
  const shift = part("shift", carriage(), lift);
  const clear = part("clear", [
    turned("case-black", [[9.2, 82.5], [17.3, 82.5], [17.3, 82.95], [9.2, 82.95]], place(), { ...fine, only: "mesh" }, 28, 12),

  ], shift);
  const latch = top(54, 82.95, 14.8);
  for (const joint of [clear, shift, lift]) {
    if (joint) latch.premultiply(turnedOpen(joint.opening, joint.open));
  }
  pieces.push(stud("steel", 1.1, 2.05, 0.24, latch, { ...fine, press: { names: ["release"], travel: 0.4 } }, 10));
  const folded = turnedOpen(POCKET_OPENINGS[key].fold, -1);
  part("fold", moveAll(folded, lever()), clear);
  pieces.push(turned("steel", [[5.55, 80], [5.55, 86.5]], place(), fine, 20, 10));
  const shaft = part("subtract", [
    turned("steel", [[5.82, 82], [5.82, 85.1]], place(), fine, 20, 10),
  ]);
  part("crank", moveAll(turnY(90), handle()), shaft);
  return { pieces, doors };
}
