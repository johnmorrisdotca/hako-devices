import { Vector3 } from "three";
import { type DeviceState, placesOf, plugOf } from "../../moving.ts";
import { inside, mouth } from "../bore.ts";
import type { Material } from "../kit.ts";
import { seated } from "../placing.ts";
import { bar, circle, facing, moveAll, type Gadget, type Piece, type Point, place, pushed, roundRect, sheet, solid, stud } from "../solid.ts";
import { stuck } from "../sticker.ts";
import { DISCS } from "./discs.ts";
import { layer } from "./flat-shell.ts";
import { face } from "./playstation-faces.ts";

export const fine = { only: "mesh", weight: 0 } as const;
export type Frame = ReturnType<typeof place>;

/** A socket cut into the surrounding face, with its contacts set back from the rim. */
export function socket(at: Frame, rim: Point[], deep: number, pins: Point[] = []): Piece[] {
  const opening = sheet("hole", rim, at, { lift: 0, weight: 0.45, plain: true });
  opening.mesh = mouth(opening.mesh.toNonIndexed(), deep);
  const contacts = pins.map(([x, y]) => {
    const pin = pushed("steel", circle(0.46, 6), deep - 1.4, 0.16, at.clone().multiply(place(x, y, -deep)), fine, 1);
    inside(pin.mesh);
    return pin;
  });
  return [opening, ...contacts];
}

export function grille(mat: Material, at: Frame, rim: Point[], slots: Point[][]): Piece[] {
  return [
    sheet("hole", rim, at, { ...fine, lift: -1.45 }),
    face(mat, rim, 1.5, slots, at, 0.35),
    ...slots.filter((_, i) => i % 3 === 0).map(points =>
      sheet("hole", points, at, { only: "drawing", weight: 0.3 })),
  ];
}

export function vents(mat: Material, at: Frame, count: number, pitch: number, length: number, gap: number): Piece[] {
  const slots = Array.from({ length: count }, (_, i) =>
    roundRect(gap, length, 0.25, 1).map(([x, y]): Point => [x + (i - (count - 1) / 2) * pitch, y]));
  return grille(mat, at, roundRect(count * pitch + 3, length + 4, 1.6, 2), slots);
}

/** A disc bed with a recessed hub, a read head and a sliding tray's two edge rails. */
export function discBed(x: number, y: number, z: number, mat: Material, tray: boolean): Piece[] {
  const at = facing.top(x, y, z);
  const rim = circle(61.2, 36);
  const pieces: Piece[] = [
    solid(mat, layer(rim, -4, 0, [circle(18, 16)], [0, 0.35]), at, {
      plain: true, line: sheet(mat, rim, place(), { lift: 0 }).mesh,
    }),
    stud("hole", 18, 0.7, 0.2, facing.top(x, y - 4, z), fine, 16),
    bar("alu-dark", 11, 0.9, 43, 0.35, place(x, y - 2.8, z - 14), fine, 1),
    stud("black-glass", 3.6, 0.6, 0.25, facing.top(x, y - 2.4, z - 30), fine, 12),
    stud("steel", 10.6, 0.7, 0.3, facing.top(x, y - 0.7, z), fine, 16),
    stud("plastic-black", 7.1, 2.1, 0.5, at, { plain: true, weight: 0.4 }, 16),
  ];
  if (tray) {
    pieces.push(solid(mat, layer(roundRect(132, 144, 4, 2), -4, 1, [rim], [0.4, 0.5]), at, {
      plain: true, line: sheet(mat, roundRect(132, 144, 4, 2), place(0, 0, 1), { lift: 0 }).mesh.translate(0, 0, 1),
    }));
    for (const side of [-1, 1]) {
      pieces.push(bar("alu-dark", 2.4, 3, 151, 0.4, place(x + side * 65, y - 2, z - 4), fine, 1));
    }
  }
  return pieces;
}

export function slidingTray(key: string, state: DeviceState | undefined, mat: Material, front: number): Gadget {
  const seat = placesOf(key).disc;
  const [x, y, z] = seat.at;
  const pieces = discBed(x, y, z, "tray", true);
  pieces.push(pushed(mat, roundRect(134, 17, 3, 3), 4, 0.8, facing.front(x, y, front - 4), { plain: true }, 2));
  const media = state?.with?.disc;
  if (!media || !seat.takes.includes(media) || !DISCS[media]) return { pieces };
  const plug = plugOf(media);
  if (!plug) return { pieces };
  const at = seated(seat, plug);
  const disc = stuck(DISCS[media](), state);
  const art = disc.pieces.filter(p => p.is === "solid" && p.sticker);
  pieces.push(...moveAll(at, [
    solid("disc-silver", layer(circle(60, 40), 0, 1.2, [circle(7.5, 20)]), place(0, 60), { weight: 0.6, plain: true }),
    ...art,
  ]));
  const prints: Gadget["prints"] = disc.prints?.map(print => ({
    ...print,
    at: new Vector3(...print.at).applyMatrix4(at).add(new Vector3(0, 0.15, 0)).toArray(),
    turn: [-90, 0, 0],
  }));
  return { pieces, prints };
}
