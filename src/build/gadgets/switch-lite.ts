// The smaller handheld has one continuous moulding, a colour-matched window
// and two card covers. The microSD card slides up into the foot of the case.
import { type DeviceState, placesOf } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, circle, dots, facing, grid, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { arms, button, dpad, roundCross } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { corners } from "./handhelds.ts";
import { faceKeys, shoulder, stick } from "./joy-con.ts";
import { slats } from "./parts.ts";
import { display, ports, reader } from "./switch.ts";

const key = "nintendo-switch-lite";
const mat = "switch-turquoise";
const cap = "plastic-white";
const fine = { weight: 0, only: "mesh" } as const;
const height = 91.1;
const half = 6.95;

function shell(): Piece[] {
  const [x, y] = placesOf(key).card.at;
  const [sd] = placesOf(key)["microsd-card"].at;
  const arc = 8;
  const outline = corners(-104, 104, 0, height - 1.7, [19, 19, 19, 19], arc - 1);
  outline.splice(arc, 0, [79, height], [-79, height]);
  const ring = (z: number, by: number) => atDepth(inset(outline, by), z);
  const middle: Point[] = [
    ...outline.slice(0, arc + 1), [x + 11.2, height], [x + 11.2, y - 31.5],
    [x - 11.2, y - 31.5], [x - 11.2, height], ...outline.slice(arc + 1),
  ];
  const socket: Point[] = [
    ...outline.slice(0, 3 * arc + 2), [sd - 6.1, 0], [sd - 6.1, 17.1],
    [sd + 6.1, 17.1], [sd + 6.1, 0], ...outline.slice(3 * arc + 2),
  ];
  const rear = (z: number, by: number) => {
    const edge = inset(outline, by);
    const back: Point[] = [
      ...edge.slice(0, 3 * arc + 2), [-4.5, by], [-4.5, 11.5], [4.5, 11.5], [4.5, by],
      [sd - 9.1, by], [sd - 9.1, 7.6], [sd + 9.1, 7.6], [sd + 9.1, by], ...edge.slice(3 * arc + 2),
    ];
    return atDepth(back, z);
  };
  return [
    solid(mat, skin([ring(2.05, 0), ring(4.6, 0), ring(5.95, 0.55), ring(6.65, 1.35), ring(half, 2.4)], 54), place(), {
      weight: 1.45, line: skin([ring(2, 0), ring(half, 1.5)]),
    }),
    solid(mat, layer(middle, -2.1, 2.05), place(), { ...fine, plain: true }),
    solid(mat, layer(socket, -4.5, -2.1), place(), fine),
    solid(mat, skin([rear(-half, 3.3), rear(-6.6, 1.8), rear(-5.8, 0.6), rear(-4.5, 0)], 54), place(), {
      weight: 0.65, plain: true, line: skin([ring(-half, 1.4), ring(2, 0)]),
    }),
    bar("matte-black", 22.5, 31.5, 0.6, 0, place(x, y - 15.75, -2.4), fine),
    sheet("switch-teal", roundRect(143.4, 82.5, 3.8, 5), facing.front(0, 45.55, half), { ...fine, lift: 0.025 }),
    ...display(142.5, 81.6, 45.55, 6.5, 121.75, mat),
  ];
}

function controls(): Piece[] {
  const face = (x: number, y: number) => facing.front(x, y, half);
  const pad = face(-87, 36.1);
  const capture = face(-78.1, 14.6);
  const press = { names: ["capture"], travel: 0.55 };
  return [
    ...stick(face(-87, 65.2), -1, cap, 9, "rubber"),
    ...stick(face(86.7, 36.1), 1, cap, 9, "rubber"),
    ...dpad(cap, 18.6, 6.1, 1.95, pad, { gap: 0.52, edge: 0.44, rise: 0.22, dimple: 1.5, dip: 0.08, travel: 0.9 }),
    ...[0, 90, 180, 270].map((angle) => sheet("plastic-platinum", [[-1, 5.4], [1, 5.4], [0, 7.05]],
      pad.clone().multiply(place(0, 0, 2.17, 0, 0, angle)), { ...fine, press: arms(0.9) })),
    ...faceKeys(face(86.7, 65.2), 1, cap, "plastic-mid-grey"),
    ...[-1, 1].flatMap((s) => {
      const at = face(s * 76.4, 80.6);
      const shape = s < 0 ? roundRect(5.5, 1.7, 0.4, 2) : roundCross(5.6, 1.8, 0.24, 1);
      return [
        sheet("hole", inset(shape, -0.26), at, fine),
        pushed(cap, shape, 1.25, 0.26, at, { weight: 0.5, press: { names: [s < 0 ? "minus" : "plus"], travel: 0.55 } }, 1),
      ];
    }),
    sheet("hole", roundRect(6.7, 6.7, 0.7, 2), capture, fine),
    pushed(cap, roundRect(6.1, 6.1, 0.6, 2), 1.15, 0.25, capture, { weight: 0.55, press }, 1),
    sheet("plastic-platinum", circle(2.05, 14), capture.clone().multiply(place(0, 0, 1.15)), { ...fine, press }),
    sheet("plastic-dove-grey", circle(4.35, 18), face(78.1, 14.6), { weight: 0.45 }),
    ...button("home", 0.6, cap, 3.4, 1.3, face(78.1, 14.6), { edge: 0.4, seg: 14 }),
  ];
}

function edges(): Piece[] {
  const back = (x: number, y: number) => facing.back(x, y, -half);
  const top = (x: number) => facing.top(x, height, -0.8);
  const wing = (z: number, by: number) => atDepth(inset(roundRect(21.5, 17, 7.8, 5), by), z);
  return [
    ...ports(height, 52, mat, 32.4, [13]),
    ...shoulder(-1, -87.5, height - 0.5, cap, true),
    ...shoulder(1, 87.5, height - 0.5, cap, true),
    ...Array.from({ length: 9 }, (_, i) => sheet("hole", roundRect(1.95, 6.1, 0.9, 2), top(-19.2 + i * 3.75), { weight: 0.35 })),
    sheet("hole", circle(1.25, 12), top(-66), fine),
    sheet("hole", circle(1.25, 12), top(69), fine),
    ...[-1, 1].flatMap((s) => {
      const grille = back(s * 25.3, 10.6);
      return [
        solid(mat, skin([wing(-11.8, 3.2), wing(-11.2, 2.1), wing(-9.2, 1.1), wing(-6.5, 0)], 50),
          place(s * 91, 80.6, 0), { ...fine, plain: true }),
        sheet("hole", roundRect(35.5, 2.1, 1, 3), grille, fine),
        dots("plastic-grey", 0.42, grid(21, 1, 1.6, 1), grille.clone().multiply(place(0, 0, 0.1)), { only: "mesh", seg: 6 }),
        sheet("hole", roundRect(22, 1.6, 0.7, 3), facing.bottom(s * 72, 0, 3.4), { weight: 0.45 }),
        ...[19, 72].map((y) => sheet("hole", circle(1.35, 12), back(s * 100.1, y), fine)),
      ];
    }),
  ];
}

function microSd(model: Doored, state?: DeviceState): void {
  const [x, y, z] = placesOf(key)["microsd-card"].at;
  // The card's thumb edge and the foot of its label remain accessible below the socket.
  const slot = facing.bottom(x, 7.6, z);
  const recess = facing.back(x, 3.8, -4.5);
  const mouth = roundRect(11.5, 1.45, 0.4, 1);
  model.pieces = [...model.pieces,
    bar("plastic-char", 12.3, 9.6, 0.5, 0, place(x, 12.4, -4.5), fine),
    bar("matte-black", 12.3, 0.8, 2.5, 0, place(x, 16.8, z), fine),
    sheet("hole", roundRect(17.8, 7.3, 1.2, 2), recess, { ...fine, holes: [roundRect(11.8, 7.1, 0.2, 1)] }),
    sheet("hole", roundRect(12.1, 7.6, 0.3, 2), facing.back(x, 3.8, -2.1), fine),
    bar("switch-teal", 18.1, 0.5, 2.2, 0.12, place(x, 7.45, -5.8), fine, 1),
    sheet("steel", roundRect(12, 2.4, 0.6, 2), slot, { ...fine, holes: [mouth] }),
    slats("gold", 8, 1.15, 0.5, 0.45, 0, facing.bottom(x, y + 10.8, z + 0.9), fine),
  ];
  const hatch = [
    pushed(mat, roundRect(17.6, 7.2, 1.1, 3), 1.75, 0.48, facing.back(x, 3.85, -5.2), { weight: 0.6 }, 2),
    bar(mat, 17.6, 1.25, 4.4, 0.5, place(x, 0.7, -3.1), fine, 1),
    bar(mat, 1.5, 6, 1.5, 0.3, place(x - 8.5, 4, -5.35), fine, 1),
  ];
  if (opens(state, "sd")) model.doors = [doorOf(key, "sd", state, { pieces: hatch })];
  else model.pieces = [...model.pieces, ...hatch];
}

export function switchLite(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [...shell(), ...controls(), ...edges()] };
  reader(model, key, mat, state);
  microSd(model, state);
  return model;
}
