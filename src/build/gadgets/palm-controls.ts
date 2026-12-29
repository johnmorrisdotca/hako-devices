import type { Organiser } from "../../palm-moving.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import { atDepth, bar, circle, inset, type Piece, place, type Point, skin, solid, stud } from "../solid.ts";
import { flats, spot } from "./calculator-parts.ts";
import { detail, digitizer } from "./organiser-parts.ts";
import { body, eased } from "./pocket-parts.ts";

interface Controls {
  wells: Point[][];
  pieces: Piece[];
}

function key(name: string, mat: Material, outline: Point[], x: number, y: number, rise: number): Piece {
  const face = inset(outline, 0.42);
  const mesh = skin([
    atDepth(outline, 0),
    atDepth(outline, rise - 0.65),
    atDepth(inset(outline, 0.2), rise - 0.22),
    atDepth(face, rise),
    atDepth(inset(outline, 0.6), rise + 0.15),
  ], 48);
  return solid(mat, mesh, place(x, y, -0.85), {
    line: eased(outline, 0, rise), weight: 0.5, plain: true, press: { names: [name], travel: 0.55 },
  });
}

function scroll(pieces: Piece[], mat: Material, y: number, slim: boolean): void {
  for (const s of [-1, 1]) {
    const name = s > 0 ? "up" : "down";
    const centre = y + s * (slim ? 3.45 : 5);
    const outline = slim
      ? circle(3.1, 12).map(([x, v]): Point => [x * 1.15, v * 0.92])
      : filleted([[-3.45, -3.55, 0.55], [3.45, -3.55, 0.55], [3.45, 3.9, 3.3], [-3.45, 3.9, 3.3]], 3).map(([x, v]): Point => [s * x, s * v]);
    pieces.push(key(name, mat, outline, 0, centre, 1.9));
    if (slim) {
      pieces.push(stud("steel", 1.25, 0.34, 0.16, place(0, centre, 1.01), {
        ...detail, press: { names: [name], travel: 0.55 },
      }, 10));
    }
  }
}

export function palmKeys(m: Organiser): Controls {
  const slim = m.shape === "slim";
  const y = slim ? 10.2 : 15.6;
  const centres: Point[] = slim
    ? [[-26.8, 12.5], [-13, 10.6], [13, 10.6], [26.8, 12.5]]
    : [[-27.1, 20.1], [-14.1, 15], [14.1, 15], [27.1, 20.1]];
  const radius = slim ? 4.35 : 4.05;
  const names = ["date", "address", "todo", "memo"];
  const wells = centres.map(([x, v]) => circle(radius + 0.85, 16, x, v));
  const pieces: Piece[] = [];
  for (const [i, [x, v]] of centres.entries()) {
    pieces.push(key(names[i], m.keys, circle(radius, 16), x, v, 2.05));
    pieces.push(body("case-dusk", wells[i], -0.95, -0.25, {
      holes: [circle(radius + 0.38, 16, x, v)], front: 0.3, steps: 1,
    }, place(), detail));
  }
  const slot = spot(0, y, slim ? 10.4 : 12.8, slim ? 15.2 : 22, 5.2, 4);
  wells.push(slot);
  pieces.push(body(m.face, slot, -1.05, -0.4, {
    holes: [inset(slot, 1.2)], front: 0.3, steps: 1,
  }, place(), detail));
  scroll(pieces, m.keys, y, slim);
  const powerX = slim ? 21.6 : 0;
  const powerY = m.height - (slim ? 1.65 : 2.9);
  const power = filleted([[-4.25, -2.2, 2], [4.25, -2.2, 2], [4.25, 1.65, 0.5], [-4.25, 1.65, 0.5]], 3);
  pieces.push(key("power", slim ? "visor-silver" : "plastic-black", power, powerX, powerY, 1.45));
  return { wells, pieces };
}

function whiteKeys(m: Organiser, pieces: Piece[]): void {
  const side = filleted([
    [-15.9, -6.1, 4.2], [-6.4, -6.1, 0.6], [-6.4, -3.8, 0.8], [-4.2, -1.6, 1.4],
    [-0.4, -1.6, 0.65], [-0.4, 1.6, 0.65], [-4.2, 1.6, 1.4], [-6.4, 3.8, 0.8],
    [-6.4, 6.1, 0.6], [-15.9, 6.1, 4.2],
  ], 2);
  const end = filleted([[-5.5, -2, 1.8], [5.5, -2, 1.8], [5.5, 2, 0.5], [-5.5, 2, 0.5]], 3);
  for (const s of [-1, 1]) {
    pieces.push(key(s < 0 ? "date" : "address", m.keys, side.map(([x, y]): Point => [s * x, s * y]), 0, 12.7, 1.65));
    pieces.push(key(s < 0 ? "down" : "up", m.keys, end.map(([x, y]): Point => [s * x, s * y]), 0, 12.7 + s * 4.1, 1.95));
  }
}

function blueKeys(m: Organiser, pieces: Piece[]): void {
  const side = spot(0, 0, 8, 10.5, 2.6, 3);
  for (const s of [-1, 1]) {
    pieces.push(key(s < 0 ? "date" : "address", m.keys, side, s * 16.3, 14, 1.55));
  }
  const pad = spot(0, 0, 17.2, 15.4, 4.2, 4);
  const press = { names: ["up", "down", "left", "right", "select"], travel: 0.65, tilt: true as const, click: 0.5 };
  pieces.push(body("plastic-gloss", pad, -0.85, 1.1, { front: 1.6 }, place(0, 14), { weight: 0.6, press }));
  pieces.push(body("plastic-char", spot(0, 0, 9.8, 8, 2, 3), 0.9, 1.7, { front: 0.65 }, place(0, 14), {
    weight: 0.4, press,
  }));
}

export function zireKeys(m: Organiser): Controls {
  const blue = m.shape === "blue";
  const y = blue ? 14 : 12.7;
  const powerX = blue ? -27 : -25.5;
  const wells = [
    spot(0, y, blue ? 46 : 34, blue ? 19 : 14, 5, 4),
    spot(powerX, y, 6.6, 9.6, 2.3, 3),
  ];
  const pieces: Piece[] = [
    key("power", blue ? "connector-blue" : "organiser-pearl", spot(0, 0, 5.2, 8.1, 1.9, 3), powerX, y, 1.6),
    bar("pilot-green", 0.85, 3.4, 0.65, 0.3, place(powerX, y, 0.72), {
      ...detail, press: { names: ["power"], travel: 0.55 },
    }, 1),
  ];
  if (blue) {
    pieces.push(body(m.face, inset(wells[0], 0.55), -1, -0.35, {
      front: 0.3, steps: 1, holes: [
        spot(0, y, 18.5, 16.6, 4.8, 3),
        ...[-1, 1].map((s) => spot(s * 16.3, y, 9.2, 11.7, 3, 3)),
      ],
    }, place(), detail));
    blueKeys(m, pieces);
  } else {
    whiteKeys(m, pieces);
  }
  return { wells, pieces };
}

export function display(m: Organiser): Piece[] {
  const at = place(0, m.foot, -0.57);
  const dark = m.shape === "blue";
  const pad = dark ? "plastic-black" : m.shape === "slim" ? "organiser-strip" : "palm-pad";
  const pieces = digitizer(at, m.screen, m.strip, "organiser-glass", pad, true);
  if (!dark && m.shape !== "slim") return pieces;
  const x = m.screen / 2 - m.strip / 4;
  const y = m.strip / 4;
  const shortcuts = [-1, 1].flatMap((s) => [y, 3 * y].map((v) => circle(3.3, 16, s * x, v)));
  return [
    ...pieces,
    flats("organiser-pearl", shortcuts, place(0, m.foot, -0.35), { ...detail, lift: 0 }),
  ];
}
