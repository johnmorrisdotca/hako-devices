import type { Material } from "../kit.ts";
import { bar, facing, moveAll, type Piece, place, type Point, roundRect, sheet, type Solid } from "../solid.ts";
import { fascia } from "./cartridge-shell.ts";
import { facingOut, letter } from "./controllers.ts";
import { hdmiSocket } from "./parts.ts";

type Frame = ReturnType<typeof place>;

export function recess(mat: Material, outline: Point[], holes: Point[][], depth: number, at: Frame): Piece[] {
  return [
    ...moveAll(at, fascia(mat, outline, holes, depth, [[...outline, outline[0]]])),
    sheet(mat, outline, at, { only: "drawing", lift: 0 }),
    ...holes.flatMap((hole) => [
      sheet("hole", hole, at.clone().multiply(place(0, 0, -depth)), { only: "mesh" }),
      sheet("hole", hole, at, { only: "drawing", lift: 0.1, weight: 0.5 }),
    ]),
  ];
}

export function key(name: string, cap: Solid, face: Frame, travel: number, ink: Material, high: number, slide = false): Piece[] {
  const press = { names: [name], travel };
  const direction = slide ? face.clone().multiply(place(0, 0, 0, -90)) : face;
  const text = letter(ink, name.toUpperCase(), high, high * 0.14, face, { only: "mesh" });
  return [facingOut({ ...cap, press }, direction), facingOut({ ...text, press }, direction)];
}

export function miniSockets(z: number, y: number, x: number): Piece[] {
  const video = facing.back(x, y, z);
  const power = facing.back(x + 21, y, z);
  return [
    ...recess("console-stone", roundRect(21, 9, 1, 2), [roundRect(16.4, 6.4, 1, 2)], 2, video),
    ...hdmiSocket(video.clone().multiply(place(0, 0, -1.9))),
    ...recess("console-stone", roundRect(13, 9, 1, 2), [roundRect(9, 4, 0.6, 1)], 2, power),
    bar("steel", 7.8, 2.8, 1, 0.5, power.clone().multiply(place(0, 0, -1.5)), {}, 1),
    bar("hole", 6.8, 1.8, 1, 0.4, power.clone().multiply(place(0, 0, -1.1)), {}, 1),
    bar("steel", 4.8, 0.6, 0.8, 0.3, power.clone().multiply(place(0, 0, -0.5)), {}, 1),
  ];
}
