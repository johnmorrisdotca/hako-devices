import type { Material } from "../kit.ts";
import { circle, type Piece, place, type Point, pushed, stud } from "../solid.ts";
import { fine, offset } from "./atari-case.ts";
import { body } from "./pocket-parts.ts";

type Frame = ReturnType<typeof place>;

// The collar sits in the cutout of the case. Its bore continues to the
// dark floor of the socket, with a centre pin only on the supply inlet.
export function jack(at: Frame, rim: Material, radius: number, depth: number, pin = false): Piece[] {
  const bore = circle(pin ? 2.6 : 1.85, 12);
  return [
    body(rim, circle(radius, 14), -depth, 0, { holes: [bore], front: 0.32, steps: 1 }, at, { weight: 0.6 }),
    pushed("hole", bore, 0.6, 0.2, offset(at, 0, 0, -depth), fine, 1),
    ...(pin ? [stud("steel", 0.62, depth - 1.6, 0.25, offset(at, 0, 0, -depth + 0.4), fine, 10)] : []),
  ];
}

export function screw(at: Frame, r: number): Piece[] {
  const pieces: Piece[] = [
    stud("hole", r, 1.1, 0.25, offset(at, 0, 0, -1.1), fine, 8),
    stud("hub-metal", r * 0.8, 0.8, 0.3, offset(at, 0, 0, -1.1), fine, 8),
  ];
  const cut: Point[] = [[-r * 0.5, -0.11], [r * 0.5, -0.11], [r * 0.5, 0.11], [-r * 0.5, 0.11]];
  for (const a of [0, 90]) {
    pieces.push(pushed("hole", cut, 0.12, 0.04, at.clone().multiply(place(0, 0, -0.35, 0, 0, a)), fine, 1));
  }
  return pieces;
}
