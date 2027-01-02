import { BufferGeometry, Float32BufferAttribute } from "three";
import { type DeviceState, placesOf, plugOf } from "../../moving.ts";
import { inside } from "../bore.ts";
import { doorOf, type Doored } from "../doors.ts";
import { type Lay, seated } from "../placing.ts";
import { port } from "../ports.ts";
import { bar, circle, facing, type Piece, place, type Point, pushed, roundRect, sheet, solid, stud, turned } from "../solid.ts";
import { backupCell, cellContacts, loadCells } from "./bays.ts";
import { fine, socket } from "./console-wells.ts";
import { facingOut, letter } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { fitted } from "./organiser-parts.ts";
import { face, well } from "./playstation-faces.ts";

const black = "pocket-black";
const rim = "pocket-trim";

function stick(x: number, y: number, z: number, colour: boolean): Piece[] {
  const at = facing.front(x, y, z);
  const press = { names: ["up", "down", "left", "right"], travel: 1.2, tilt: 0.15 };
  const ring = circle(11.7, 32).map(([u, v], i): Point => {
    const scale = i % 4 === 0 ? 0.94 : 1;
    return [u * scale, v * scale];
  });
  const cap = turned(black, [[4.8, -1.3], [5.3, 0.1], [7.7, 0.8], [8.1, 1.6],
    [7.5, 2.7], [6.5, 3.2], [5.5, 3.5], [4.8, 3.4], [4.5, 3.2]], place(x, y, z - 2.5, 90), { press, plain: true }, 24, 12);
  return [
    solid(rim, layer(ring, -1.4, 0.5, [circle(9.4, 24)], [0, 0.35]), at, {
      plain: true, line: sheet(rim, circle(11.6, 20), place()).mesh,
    }),
    stud("hole", 9.4, 0.7, 0.2, facing.front(x, y, z - 1.4), fine, 20),
    { ...facingOut(cap, at), press },
    sheet(colour ? rim : black, colour ? roundRect(3.3, 3.3, 0.4, 1) : circle(4, 18),
      facing.front(x, y, z + 0.7), { ...fine, press }),
  ];
}

// A single stippled print on the two grips, set clear of the controls.
function stipple(z: number, h: number): Piece {
  const points: number[] = [];
  for (let row = 0; row < 29; row++) {
    const y = 5 + row * (h - 10) / 28;
    for (let col = 0; col < 50; col++) {
      const x = (col - 24.5 + (row % 2) * 0.5) * 2.3;
      if (Math.abs(x) < 33 || (y < 12 && Math.abs(x) > 51)) continue;
      if (x < 0 && y > 15 && y < 61 || x > 0 && y > 33) continue;
      points.push(x - 0.72, y, 0, x, y - 0.92, 0, x + 0.72, y, 0,
        x - 0.72, y, 0, x + 0.72, y, 0, x, y + 0.92, 0);
    }
  }
  const mesh = new BufferGeometry();
  mesh.setAttribute("position", new Float32BufferAttribute(points, 3));
  mesh.computeVertexNormals();
  return solid("pocket-dot", mesh, facing.front(0, 0, z + 0.04), fine);
}

function controls(colour: boolean, z: number, h: number): { cuts: Point[][]; pieces: Piece[] } {
  const cuts: Point[][] = [];
  const pieces: Piece[] = [];
  const x = colour ? 47 : 43;
  const y = colour ? 46 : 47;
  const px = colour ? -54 : -50;
  const py = h - (colour ? 14 : 8);
  cuts.push(circle(12, 24, -x, y), well(px, py, 10.2, 5.4, 2.4));
  pieces.push(...stick(-x, y, z, colour));
  const power = { names: ["power"], travel: 0.65 };
  pieces.push(
    pushed(black, roundRect(9.2, 4.4, 2, 3), 2.2, 0.6, facing.front(px, py, z - 1.15), { press: power }, 1),
    letter(rim, "POWER", 2.1, 0.28, facing.front(px, py + 4.7, z), fine),
    stud("led-red", 1.3, 0.6, 0.25, facing.front(px + 12, py, z - 0.4), fine, 12),
    bar(black, 5.8, 0.8, 0.6, 0.28, place(px + 7.5, py, z), fine, 1),
  );
  for (const [name, bx, by, r] of [
    ["option", x + 9, h - 8, 2.6], ["a", x - 4, y - 4, 4.3], ["b", x + 8, y + 5, 4.3],
  ] as const) {
    cuts.push(circle(r + 0.55, 16, bx, by));
    pieces.push(stud(black, r, 2.8, 0.6, facing.front(bx, by, z - 2.05),
      { press: { names: [name], travel: 0.85 }, plain: true }, 18),
      letter(rim, name.toUpperCase(), name === "option" ? 1.7 : 2.8, 0.3,
        facing.front(bx - (name === "option" ? 10 : 0), by + (name === "option" ? 0 : 7), z), fine));
  }
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 4; j++) cuts.push(circle(0.68, 8, -x + (i - 2) * 2.2, 19 + j * 2.2));
  }
  for (const dx of [-8, 0, 8]) {
    for (const dy of [0, 9, 18]) pieces.push(stud(rim, 0.8, 0.6, 0.28, facing.front(x + dx, 11 + dy, z), fine, 8));
  }
  return { cuts, pieces };
}

function back(state: DeviceState | undefined): Doored {
  const key = "neo-geo-pocket";
  const pieces: Piece[] = [
    ...socket(facing.top(41, 74, 5), roundRect(13, 5, 1, 2), 7,
      [[-4, 1], [0, 1], [4, 1], [-4, -1], [0, -1], [4, -1]]),
    pushed("plastic-mid-grey", roundRect(50, 23, 1.2, 2), 0.45, 0.15, facing.back(0, 39, -12), fine, 1),
    ...socket(facing.back(44, 8, -12), roundRect(13, 6, 1, 2), 4),
    pushed(black, roundRect(10, 3, 0.5, 1), 2, 0.4, facing.back(44, 8, -10), { press: { names: ["release"], travel: 0.7 } }, 1),
    letter(rim, "OPEN", 1.7, 0.25, facing.back(-31, 36, -12), fine),
    letter(rim, "CLOSE", 1.7, 0.25, facing.back(-23, 25, -12), fine),
    letter(rim, "PHONES", 1.7, 0.25, facing.back(-7, 4, -5), fine),
    letter(rim, "DC3V IN", 1.7, 0.25, facing.back(8, 4, -5), fine),
  ];
  for (const [x, y] of [[32, 9], [-30, 9], [-53, 37], [-33, 64]]) {
    pieces.push(...socket(facing.back(x, y, -12), circle(2.9, 12), 3));
    const head = stud("steel", 1.75, 0.6, 0.25, facing.back(x, y, -9), fine, 10);
    inside(head.mesh);
    pieces.push(head);
  }
  const door = facing.back(44, 39, -10.4);
  return {
    pieces,
    doors: [
      doorOf(key, "battery", state, {
        pieces: [
          pushed("pocket-blue", roundRect(25, 54, 0.9, 2), 1.6, 0.45, door, { plain: true }, 1),
          pushed(rim, roundRect(14, 21, 0.8, 2), 0.4, 0.18, facing.back(44, 39, -12), fine, 1),
        ],
      }),
      doorOf(key, "coin", state, {
        pieces: [stud("pocket-blue", 13.4, 1.6, 0.45, facing.back(-43, 22, -10.4), { plain: true }, 24),
          ...socket(facing.back(-43, 22, -12), roundRect(12, 1.8, 0.45, 2), 1.2)],
      }),
    ],
  };
}

function pocket(colour: boolean, state?: DeviceState): Doored {
  const w = colour ? 65 : 61;
  const h = colour ? 80 : 74;
  const z = colour ? 15 : 12;
  const mat = colour ? "pocket-colour" : "pocket-blue";
  const outline = plate(-w, 0, w, h, [14, 3, 3, 14], colour ? 5 : 3);
  const { cuts, pieces } = controls(colour, z, h);
  const sy = colour ? 45 : 43;
  const bezel = well(0, sy, colour ? 64 : 59, colour ? 63 : 56, 1.6);
  const glass = well(0, sy - (colour ? 2 : 0), 49, 46.5, 0.6);
  const bay = colour ? [well(46, 40, 31.6, 55, 1.4), circle(14, 24, -45, 24)] : [well(44, 39, 26, 55, 1.1), circle(14, 24, -43, 22)];
  const channel: Point[] = [
    ...outline.slice(0, 12),
    [26.5, h], [26.5, h - 33.4], [-26.5, h - 33.4], [-26.5, h],
    ...outline.slice(12),
  ];
  // The lower edge of the rear case curves in around the two jack sockets.
  channel.push([-24, 0], [-23, 13], [-20, 19], [20, 19], [23, 13], [24, 0]);
  const rear = colour ? { pieces: [] } : back(state);
  const main = facing.front(0, 0, 0);
  const entry = -z + 7.2;
  const bed = colour ? 1.7 : 0.5;
  const front = facing.front(0, 0, z);
  const floor = facing.front(0, 0, z - 1.5);
  pieces.push(
    solid(mat, layer(outline, bed, z - 1.5, [], [0, 0.4]), main, {
      plain: true, line: layer(outline, -z, z),
    }),
    solid(mat, layer(outline, entry, bed, bay, [0.4, 0]), main, fine),
    solid(mat, layer(channel, -z, entry, bay, [1.2, 0]), main, fine),
    sheet("hole", plate(-26.5, h - 33.4, 26.5, h, 0.6, 1), facing.back(0, 0, entry), fine),
    pushed(mat, roundRect(53, 18, 0.7, 2), 0.9, 0.35, facing.back(0, h - 24.4, -z + 0.9), fine, 1),
    sheet("hole", roundRect(colour ? 31.6 : 26, 55, 1.1, 2), facing.back(colour ? 46 : 44, colour ? 40 : 39, bed), fine),
    stipple(z, h),
    face(mat, outline, 1.5, [bezel, ...cuts], front, 0.65),
    sheet("hole", outline, floor, { ...fine, lift: 0.04 }),
    face(black, bezel, 1.1, [glass], facing.front(0, 0, z - 0.4), 0.3),
    sheet("black-glass", glass, facing.front(0, 0, z - 0.65), { plain: true }),
    ...port("phones", facing.bottom(-3, 0, 3)),
    ...port("barrel", facing.bottom(8, 0, 3)),
    ...rear.pieces,
  );
  if (!colour) {
    pieces.push(letter(rim, "EXT", 1.9, 0.25, facing.top(41, 74, 0.3), fine),
      letter(rim, "VOL", 1.4, 0.2, facing.bottom(-17, 0, -1.1), fine),
      letter(rim, "CONTRAST", 1.4, 0.2, facing.bottom(20, 0, -1.1), fine));
    for (const x of [38.5, 49.5]) {
      pieces.push(bar("steel", 8, 1.2, 4, 0.35, place(x, 15, -7.2), fine, 1),
        bar("steel", 8, 1.2, 4, 0.35, place(x, 63, -7.2), fine, 1));
    }
    pieces.push(stud("steel", 9.5, 0.6, 0.25, facing.back(-43, 22, 0.5), fine, 20));
  }
  for (const x of colour ? [-17] : [-17, 20]) {
    pieces.push(...socket(facing.bottom(x, 0, 3), roundRect(10, 4, 0.5, 2), 4),
      stud(black, 4.3, 2.6, 0.35, facing.front(x, 2.8, 1.7), fine, 16));
  }
  const key = colour ? "neo-geo-pocket-color" : "neo-geo-pocket";
  const model: Doored = { pieces, doors: rear.doors };
  if (colour) {
    const cover = facing.back(46, 40, -13.4);
    const coin = facing.back(-45, 24, -13.4);
    model.doors = [
      { ...doorOf(key, "battery", state, { pieces: [
        pushed(mat, roundRect(31, 54.4, 1.2, 2), 1.6, 0.45, cover, { plain: true }, 1),
        ...[16, 18, 20].map(y => bar(mat, 12, 0.7, 0.5, 0.2, place(46, y, -15.1), fine, 1)),
      ] }), behind: true },
      { ...doorOf(key, "coin", state, { pieces: [
        stud(mat, 13.4, 1.6, 0.45, coin, { plain: true }, 24),
        sheet("hole", roundRect(12, 1.8, 0.45, 2), facing.back(-45, 24, -15), fine),
      ] }), behind: true },
    ];
    pieces.push(...cellContacts(key, 2.25),
      bar(mat, 0.6, 55, 13, 0.15, place(46, 40, -4.8), fine, 1),
      stud(mat, 14, 10.8, 0, facing.back(-45, 24, bed), fine, 24),
      stud("steel", 6, 0.6, 0.1, facing.back(-45, 24, -9.1), fine, 16),
      solid(mat, layer(circle(14, 24), -13.3, -9.1, [circle(10.2, 24)]), place(-45, 24), fine),
      bar("steel", 0.3, 3, 2.2, 0, place(-55.15, 24, -11.8), fine),
      pushed("plastic-mid-grey", roundRect(50, 23, 1.2, 2), 0.4, 0.15, facing.back(0, 30, -z), fine, 1));
    for (const [x, y] of [[32, 9], [-32, 9], [-56, 40], [-33, 68]]) {
      pieces.push(...socket(facing.back(x, y, -z), circle(2.9, 12), 3));
    }
  }
  loadCells(model, key, state);
  const plug = plugOf("cr2032-battery");
  if (plug) fitted(model, seated(placesOf(key).backup, plug), backupCell("cr2032", "coin", state), "backup", state, key);
  return model;
}

export const neoPocket = (_lay?: Lay, state?: DeviceState) => pocket(false, state);
export const neoPocketColour = (_lay?: Lay, state?: DeviceState) => pocket(true, state);
