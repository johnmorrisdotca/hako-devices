import type { Material } from "../kit.ts";
import { bar, circle, dots, facing, type Gadget, grid, inset, type Piece, type Point, type Press, roundRect, sheet, stud } from "../solid.ts";
import { flats, spot, strokes } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { hdmiSocket, mainsSocket, netSocket, usbSocket } from "./parts.ts";
import { body } from "./pocket-parts.ts";

interface Console {
  width: number;
  depth: number;
  height: number;
  base: number;
  shell: Material;
  vented: boolean;
}

const fine = { only: "mesh", weight: 0 } as const;

function controls(x: number, y: number, z: number, name: string, mat: Material, radius: number): Piece[] {
  const press: Press = { names: [name], travel: 0.5 };
  const at = facing.front(x, y, z - 0.9);
  const parts: Piece[] = [
    stud(mat, radius - 0.22, 1.4, 0.4, at, { press }, radius > 4 ? 36 : 20),
  ];
  if (name === "eject") {
    parts.push(flats("band-grey", [[[-1, -0.25], [1, -0.25], [0, 0.96]], spot(0, -0.77, 2, 0.32)], at, { press, tint: true, lift: 1.42 }));
  }
  if (name === "pair") {
    parts.push(strokes("band-grey", [-0.9, 0, 0.9].map((u): Point[] => [[u - 0.25, -1], [u, 0], [u - 0.25, 1]]), 0.2, at, { press, tint: true }, 1.42));
  }
  return parts;
}

function sockets(z: number, y: number): Piece[] {
  const back = (x: number, dy = 0) => facing.back(x, y + dy, z);
  return [
    ...mainsSocket(back(120)),
    ...hdmiSocket(back(88)),
    ...hdmiSocket(back(62)),
    ...usbSocket(back(33, 5)),
    ...usbSocket(back(33, -5)),
    sheet("hole", roundRect(8, 8, 0.6, 1), back(9)),
    ...netSocket(back(-15)),
    sheet("hole", roundRect(7, 3.2, 0.6, 2), back(-119)),
  ];
}

function apertures(rows: Point[][], radius: number): Point[][] {
  return rows.flat().map(([x, y]) => circle(radius, 6, x, y));
}

function vents(row: Console): Piece[] {
  const { width, depth, height, base, vented } = row;
  const w = width / 2;
  const d = depth / 2;
  const right = facing.right(w, (height + base) / 2, -0.6);
  const side = roundRect(depth - 4.8, height - base - 1.6, 0.8, 2);
  const sideHoles = apertures(grid(vented ? 37 : 44, 7, vented ? 6 : 5.25, 5.3), 1.75);
  const parts: Piece[] = [
    body(row.shell, side, -0.8, 0, { front: 0.35, steps: 2, ends: [false, false] }, right, fine),
    sheet(row.shell, inset(side, 0.35), right, { ...fine, holes: sideHoles, lift: 0 }),
    sheet(vented ? "player-silver" : "hole", side, right, { ...fine, lift: -0.73 }),
    dots("console-key", 2.1, grid(21, 4, 10.5, 10), right, { only: "drawing" }),
  ];
  if (vented) {
    const top = facing.top(0, height, -0.6);
    const lid = roundRect(width, depth - 4.8, 0.8, 2);
    const holes = apertures(grid(20, 32, 7, 7), 2.05).map((hole) => hole.map(([x, y]): Point => [x + w / 2, y]));
    const front = facing.front(w / 2, (height + base) / 2, d);
    const clear = (x: number, y: number) => Math.hypot(x - w / 2 + 25, y) > 8.6 && Math.hypot(x + w / 2 - 5, y) > 4.6;
    parts.push(
      body(row.shell, lid, -0.8, 0, { front: 0.35, steps: 2, ends: [false, false] }, top, fine),
      sheet(row.shell, inset(lid, 0.35), top, { ...fine, holes, lift: 0 }),
      sheet("player-silver", lid, top, { ...fine, lift: -0.73 }),
      dots("console-key", 2.3, grid(13, 20, 11, 11), facing.top(w / 2, height, -0.6), { only: "drawing" }),
      dots("console-key", 1.5, grid(17, 6, 8.4, 8.4, { keep: clear }), front, { only: "drawing" }),
    );
  }
  return parts;
}

function consoleBox(row: Console): Gadget {
  const { width, depth, height, base, shell, vented } = row;
  const w = width / 2;
  const d = depth / 2;
  const setback = vented ? 7 : 9;
  const bottom = vented ? "plastic-charcoal" : "matt-black";
  const front = facing.front(0, 0, d);
  const lower = facing.front(0, 0, d - setback);
  const powerX = w - 25;
  const powerY = vented ? 36.75 : 37;
  const ejectX = vented ? 5 : -125;
  const ejectY = vented ? 36.75 : 10;
  const pairX = 107;
  const pairY = vented ? 5.2 : 10;
  const usbX = vented ? -125 : 126;
  const usbY = vented ? 5.2 : 10;
  const sensorX = vented ? 125 : -107;
  const ring = circle(6.6, 36, powerX, powerY);
  const eject = circle(2.8, 20, ejectX, ejectY);
  const lowHoles = [circle(2.8, 20, pairX, pairY), spot(usbX, usbY, 15.2, 7.3, 0.65, 2), spot(sensorX, pairY, 16.5, 6.6, 2.5, 3)];
  const slot = spot(-70, base - 2.2, 126, 2.8, 0.75, 2);
  if (!vented) lowHoles.push(eject, slot);
  const rear = facing.back(0, 0, -d);
  const bay = spot(0, base + 13, 266, 20, 2.3, 2);
  const corners = plate(-w, base, w, height, 0.9, 2);
  const coreHeight = height - base - (vented ? 0.8 : 0);
  const parts: Piece[] = [
    bar(bottom, width - 2 * setback, base, depth - 2 * setback - 2, 0.85, facing.front(0, base / 2, -1)),
    body(bottom, plate(-w + setback, 0, w - setback, base, 1, 2), -2, 0, { holes: lowHoles, front: 0.55, steps: 2 }, lower),
    ...controls(pairX, pairY, d - setback, "pair", "plastic-char", 2.8),
    ...usbSocket(facing.front(usbX, usbY, d - setback - 1.65)),
    sheet("player-glass", spot(sensorX, pairY, 16.5, 6.6, 2.5, 3), lower, { lift: -0.35 }),
    bar(shell, width - 0.8, coreHeight, depth - 4.8, 0.85, facing.front(-0.4, base + coreHeight / 2, -0.6)),
    ...controls(powerX, powerY, d, "power", vented ? "plastic-black" : "plastic-charcoal", 6.6),
    ...controls(ejectX, ejectY, vented ? d : d - setback, "eject", vented ? shell : bottom, 2.8),
    body(shell, corners, -1.8, 0, { holes: [bay], front: 0.65, steps: 2 }, rear),
    sheet("plastic-char", bay, rear, { ...fine, lift: -1.77 }),
    ...sockets(-d + 1.6, base + 13),
    ...vents(row),
  ];
  const power: Press = { names: ["power"], travel: 0.5 };
  parts.push(sheet("led-white", circle(5.5, 32), facing.front(powerX, powerY, d + 0.5), { press: power, lift: 0.02, weight: 0 }));
  if (vented) {
    const fascia: Point[] = [
      ...corners.slice(0, 9), [-w, 40.5], [-5, 40.5], [-5, 36], [-w, 36], ...corners.slice(9),
    ];
    const clear = (x: number, y: number) => Math.hypot(x - powerX, y - powerY) > 8.6 && Math.hypot(x - ejectX, y - ejectY) > 4.6;
    const perforations = apertures(grid(30, 10, 4.8, 5, { keep: (x, y) => clear(x + w / 2, y + powerY) }), 1.1)
      .map((hole) => hole.map(([x, y]): Point => [x + w / 2, y + powerY]));
    parts.push(
      body(shell, fascia, -3, 0, { holes: [eject, ring], front: 0.65, steps: 2 }, front, { only: "drawing" }),
      body(shell, fascia, -3, 0, { holes: [eject, ring], front: 0.65, steps: 2, ends: [false, false] }, front, fine),
      sheet(shell, inset(fascia, 0.65), front, { ...fine, holes: [eject, ring, ...perforations], lift: 0 }),
      sheet("player-silver-shade", plate(0, base + 1, w - 1, height - 1), front, { ...fine, lift: -2.9 }),
      sheet("hole", plate(-w + 0.9, 36, -5, 40.5), front, { lift: -2.85 }),
    );
  } else {
    parts.push(
      body(shell, corners, -3, 0, { holes: [ring], front: 0.65, steps: 2 }, front),
      sheet("hole", slot, lower, { lift: -1.85 }),
    );
  }
  return { pieces: parts };
}

const slim: Console = { width: 294.6, depth: 228.6, height: 63.5, base: 10, shell: "console-white", vented: true };
const dark: Console = { width: 300, depth: 240, height: 59.9, base: 21, shell: "plastic-charcoal", vented: false };

export const FLAT_CONSOLES = {
  "xbox-one-s": () => consoleBox(slim),
  "xbox-one-x": () => consoleBox(dark),
};
