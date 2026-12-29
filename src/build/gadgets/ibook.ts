// The clamshell iBook. Apple gives 13.5 by 11.6 inches and an average
// thickness of 1.8 inches. The handle spans the thick end of the wedge.
// The 2000 models have the same case in other colours, with a FireWire port.
import { CubicBezierCurve, Vector2, Vector3 } from "three";
import { ibookGrip, ibookHinge, ibookJack, trayCentre } from "../../ibook-moving.ts";
import { type DeviceState, openOf, placesOf, plugOf } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { type Lay, seated } from "../placing.ts";
import { atHeight, bar, circle, dots, facing, type Gadget, grid, inset, moveAll, type Piece, place, type Point, roundRect, sheet, skin, solid, stud } from "../solid.ts";
import { stuck } from "../sticker.ts";
import { DISCS } from "./discs.ts";
import { layer, plate } from "./flat-shell.ts";
import { bayShape, doorShape, ibookAirport, ibookAdapter, ibookBattery, ibookBatteryDoor, ibookBay, ibookKeyboard, ibookShield, keyboardWell } from "./ibook-parts.ts";
import { detail, fitted } from "./organiser-parts.ts";
import { crossScrew, eased } from "./pocket-parts.ts";
import { tub } from "./usb-parts.ts";

const fine = { weight: 0.5, plain: true };
const rim = { weight: 1.3, plain: true };
const blue = "plastic-bondi";
const pearl = "frosted";
const top = facing.top;
const rear = facing.back;
const bottom = facing.bottom;
const half = 171.45;
const front = 147.3;
const skinAt = (shape: Point[], y: number, by = 0) => atHeight(by ? inset(shape, by) : shape, y);
const curve = (a: Point, b: Point, c: Point, d: Point, steps: number): Point[] =>
  new CubicBezierCurve(...[a, b, c, d].map(p => new Vector2(...p)) as [Vector2, Vector2, Vector2, Vector2])
    .getPoints(steps).slice(1).map(p => [p.x, p.y]);

// The front bows across the width. The two rounded shoulders narrow
// towards the clutches. Coordinates on the plan run towards the hinge.
function plan(back: number, wide: number, nose: number): Point[] {
  const side: Point[] = [
    [0, -nose],
    ...curve([0, -nose], [110, -nose], [wide, -nose + 2], [wide, -61], 10),
    [wide, 4], [wide, 76],
    ...curve([wide, 76], [wide, 100], [wide - 26, back], [116, back], 7),
  ];
  return [...side, ...side.slice(1).reverse().map(([x, y]): Point => [-x, y])];
}

const base = plan(137, half, front);
const lid = plan(117, 170.8, 146.6);
const face = plan(111, 162, 136);
const trim = plan(130, 169.5, 145.5);


// The screen is 12.1 inches on the diagonal. As for the other laptops,
// its local frame is at the rear edge, with the picture on the lower face.
function lidPanel(): Gadget {
  const [, y, z] = ibookHinge;
  const frame = place(0, y, z);
  const picture = roundRect(245.87, 184.4, 1.5, 2);
  const screen = bottom(0, 2.7, 12 - z);
  const crown = (shape: Point[], edge: number, lift: number): Vec3[] => skinAt(shape, lift - y, edge).map(([cx, cy, cz]) =>
    [cx, cy - cz * (lift < 33 ? 0.009 : 0.031), cz - z]);
  const topShell = skin([crown(lid, 0, 31.5), crown(lid, 1, 35.6), crown(lid, 6, 38.2), crown(lid, 14, 40.8)], 48);
  const insetWhite: Point[] = [
    [0, -91], ...curve([0, -91], [84, -91], [152, -50], [152, 3], 10), [152, 59],
    ...curve([152, 59], [152, 87], [133, 101], [98, 101], 5),
  ];
  const whitePlan = [...insetWhite, ...insetWhite.slice(1).reverse().map(([cx, cz]): Point => [-cx, cz])];
  const pieces: Piece[] = [
    solid("console-aqua", topShell, place(), { ...rim, line: skin([crown(lid, 0, 31.5), crown(lid, 14, 40.8)]) }),
    solid(pearl, skin([crown(whitePlan, 0, 40.8), crown(whitePlan, 1, 41.7), crown(whitePlan, 4, 42.1)], 48), place(), rim),
    solid("plastic-white", layer(face, 28.6, 32.5, [picture.map(([a, b]): Point => [a, b - 12])]), top(0, -y, -z), { ...fine, weight: 0.65 }),
    solid("frosted", layer(lid, 26.2, 31.5, [inset(face, 1.1)], [1.1, 0]), top(0, -y, -z), { ...fine, weight: 0 }),
    sheet("plastic-char", roundRect(247, 185.7, 1.6, 2), bottom(0, 3.6, 12 - z), { weight: 0.9 }),
    sheet("screen-glass", picture, screen, { weight: 0.85, tint: true }),
    ...[-1, 1].flatMap(side => [
      ...crossScrew(bottom(side * 123, 2.5, -91 - z), 3.8),
      ...crossScrew(top(side * 115, 18.55, -79 - z), 3),
      bar("plastic-bondi", 33, 9, 9, 0, place(side * 86, 0.8, -116 - z), fine, 1),
    ]),
  ];
  // Keep the picture and its rim in the same frame as the hinge.
  return { pieces: moveAll(frame, pieces) };
}

// The grip bends around the clutch at each end. Its open centre is
// between the crossbar and the barrel, independent of the lid angle.
function handle(): Gadget {
  const [, y, z] = ibookGrip;
  const side: Point[] = [[0, 21.5], [89, 21.5], [103, 21.2], ...curve([103, 21.2], [124, 21], [133, 17], [133, 9], 5),
    ...curve([133, 9], [133, 2], [125, 0], [116, 0], 4), [102, 0]];
  const run = [...side.slice(1).reverse().map(([x, h]): Point => [-x, h]), ...side];
  const rings = run.map(([x, h], i): Vec3[] => {
    const [a, b] = run[Math.max(0, i - 1)];
    const [c, d] = run[Math.min(i + 1, run.length - 1)];
    const len = Math.hypot(c - a, d - b);
    return circle(5.8, 8).map(([p, q]) => [x - p * (d - b) / len, y + h + p * (c - a) / len, z + q]);
  });
  return { pieces: [
    solid("frosted-teal", skin(rings, 56), place(), { ...rim, line: skin(rings.filter((_, i) => i % 2 === 0)) }),
    ...[-1, 1].map(s => bar("plastic-bondi", 30, 11.6, 12, 0, place(s * 87, y, z), fine, 1)),
  ] };
}

function hinge(): Piece[] {
  const [, y, z] = ibookGrip;
  const sections: Piece[] = [
    bar(pearl, 228, 12, 19, 0, place(0, 17, -125), fine, 1),
    stud("steel", 4.9, 210, 0, facing.right(-105, y, z), detail, 12),
    stud("plastic-bondi", 6.8, 78, 0, facing.right(-39, y, z), fine, 12),
    ...[-1, 1].flatMap(s => [
      stud(blue, 7.4, 25, 0, facing.right(s * 53 - 12.5, y, z), fine, 16),
      stud("steel", 6.2, 5, 0, facing.right(s * 68 - 2.5, y, z), detail, 14),
      stud("plastic-bondi", 7.8, 26, 0, facing.right(s * 87 - 13, y, z), fine, 16),
    ]),
    ...[-54, 0, 54].flatMap(x => crossScrew(rear(x, 16, -134.55), 2.4)),
    ...Array.from({ length: 33 }, (_, i) => sheet("hole", roundRect(2.45, 7.8, 0), rear((i - 16) * 6.25, 7.5, -137), detail)),
  ];
  return sections;
}

// The drive occupies the right side. The cut in the middle layer leaves
// the tray free to slide, with its rails below the disc.
function chassis(): Piece[] {
  const battery = bayShape.map(([x, y]): Point => [x, y - 98]);
  const cover = doorShape.map(([x, y]): Point => [x, y - 94]);
  const lower = solid(blue, eased(base, 1.6, 5, { holes: [cover], back: 2.2, steps: 1 }), top(0, 0, 0), rim);
  const floor = solid("plastic-bondi", layer(base, 5, 7.1, [battery]), top(0, 0, 0), detail);
  const bay = plate(-146, -122, 146, -77, 5, 3);
  const inside = base.flatMap(([x, y]): Point[] => {
    if (x === half && y === -61) return [[half, -76], [22, -76], [22, 76]];
    if (x === half && y === 4) return [];
    if (x === -half && y === 76) return [[-half, 76], [-half + 7, 76], [-half + 7, 64], [-half, 64], [-half, 42], [-half + 5, 42], [-half + 5, 19], [-half, 19]];
    if (x === -half && y === 4) return [[-half, 4], [-half + 6, 4], [-half + 6, -39], [-half, -39]];
    return [[x, y]];
  });
  const middle = solid("console-aqua", layer(inside, 7.1, 17, [bay]), top(0, 0, 0), rim);
  const ceiling = solid("plastic-bondi", layer(inset(base, 1.2), 17, 19, [plate(-44, 1, 44, 73, 2, 2)]), top(0, 0, 0), detail);
  const deck = solid(pearl, eased(trim, 17, 24.5, {
    front: 3.2, steps: 1, holes: [keyboardWell.map(([x, y]): Point => [x, y + 31])],
  }), top(0, 0, 0), rim);
  return [
    lower, floor, middle, ceiling, deck,
    sheet("console-white", inset(trim, 5), top(0, 24.55, 0), { ...fine, weight: 0, holes: [keyboardWell.map(([x, y]): Point => [x, y + 31])] }),
    solid("alu-dark", layer(roundRect(283, 113, 3.5, 2), 19, 21.6, [plate(-43, -42, 43, 45, 2, 2)]), top(0, 0, -31), detail),
    ...[-1, 1].flatMap(s => [
      ...crossScrew(top(s * 141, 25.1, 112), 3.1),
      stud(blue, 8.1, 2.2, 0, top(s * 72, 0, -104), fine, 16),
      ...crossScrew(bottom(s * 13, 1.6, 52), 3.1),
      ...crossScrew(bottom(s * 87, 1.6, -65), 2.8),
    ]),
    ...ibookBay(),
  ];
}

function deckDetails(): Piece[] {
  const speaker = top(-89, 24.65, -104);
  const button = top(91, 24.65, -104);
  const pad = top(0, 24.65, 69);
  const click = top(0, 24.75, 117);
  return [
    stud("band-grey", 16.1, 0.6, 0, speaker, fine, 24),
    stud("plastic-white", 14.9, 0.65, 0, speaker, fine, 24),
    { ...dots("plastic-grey", 0.83, grid(11, 11, 2.5, 2.5, { stagger: true, keep: (x, y) => Math.hypot(x, y) < 13.4 }), top(-89, 25.3, -104), { only: "mesh" }), seg: 6 },
    stud("case-silver", 8.6, 0.65, 0, button, fine, 18),
    stud("plastic-white", 6.5, 1.65, 0.25, button, { ...fine, press: { names: ["power"], travel: 0.85 } }, 18),
    solid("plastic-bondi", eased(roundRect(85, 82, 11, 3), 0, 1.25, { front: 0.8, steps: 1 }), pad, fine),
    solid("case-silver", eased(roundRect(79, 69, 8, 3), 1.2, 2.1, { front: 0.45, steps: 1 }), pad, fine),
    sheet("band-grey", roundRect(66, 54, 4, 3), top(0, 26.8, 69), { weight: 0.45 }),
    solid(blue, eased(roundRect(100, 27, 12, 3), 0, 1.1, { front: 0.6, steps: 1 }), click, fine),
    solid("plastic-bondi", eased(roundRect(95, 24, 11, 3), 1, 3.4, { front: 1.55, steps: 2 }), click, { ...fine, press: { names: ["click"], travel: 1.15 } }),
    sheet("hole", roundRect(5, 2.2, 0.8, 2), top(0, 28.2, 117), detail),
  ];
}

function sockets(fireWire: boolean): Piece[] {
  const pieces: Piece[] = [];
  // Both network openings have a stepped latch pocket. The 2000
  // FireWire port would sit between USB and the headphone socket.
  for (const [z, w, count] of [[-99, 11, 4], [-74, 15, 8]]) {
    const at = facing.left(z === -99 ? -168 : -half, 11.4, z);
    const shape = roundRect(w, 10, 0.6, 1);
    pieces.push(
      solid("band-grey", tub(roundRect(w + 2, 12, 1, 1), shape, 6, 5.8), at.clone().multiply(place(0, 0, -6)), fine),
      sheet("hole", shape, at, { weight: 0.5, lift: 0.1 }),
      sheet("plastic-white", roundRect(w - 2, 6, 0.4, 1), at.clone().multiply(place(0, -1, 0.15)), detail),
      ...Array.from({ length: count }, (_, i) => bar("gold", 0.58, 0.5, 4, 0, at.clone().multiply(place(i - (count - 1) / 2, 3.9, -3)), detail)),
    );
  }
  const usb = facing.left(-half + 0.31, 11.6, -31);
  pieces.push(
    sheet("plastic-bondi", roundRect(24, 13, 5, 4), usb, fine),
    sheet("steel", roundRect(15, 7.8, 1, 2), usb, { ...fine, lift: 0.13 }),
    sheet("hole", roundRect(12.4, 4.8, 0.5, 2), usb, { weight: 0.3, lift: 0.2 }),
    sheet("plastic-white", roundRect(11.5, 1.6, 0.15, 1), usb, { ...detail, lift: 0.3 }),
  );
  if (fireWire) {
    const port = facing.left(-half + 0.31, 11.6, -2);
    const shape: Point[] = [[-5.6, -3], [3, -3], [5.6, -1.2], [5.6, 1.2], [3, 3], [-5.6, 3]];
    pieces.push(
      sheet("steel", inset(shape, -1.2), port, { ...fine, lift: 0.13 }),
      sheet("hole", shape, port, { weight: 0.3, lift: 0.2 }),
      sheet("plastic-white", roundRect(6.6, 1.6, 0.15, 1), port, { ...detail, lift: 0.3 }),
    );
  }
  for (const [at, r] of [[facing.left(-half + 1.2, 11.5, 27), 2.1], [facing.right(...ibookJack), 4.9]] as const) {
    pieces.push(
      stud("band-grey", r + 3, 1.1, 0, at, fine, 18),
      sheet("steel", circle(r + 1.4, 16), at, { ...fine, lift: 1.15 }),
      sheet("hole", circle(r, 16), at, { weight: 0.4, lift: 1.2 }),
    );
  }
  return pieces;
}

function tray(key: string, state?: DeviceState): Gadget {
  const [x, y, z] = trayCentre;
  const at = top(x, y, z);
  const outer = roundRect(136, 146, 5, 3);
  const rim = circle(61, 40);
  const media = state?.with?.disc === "compact-disc" ? stuck(DISCS["compact-disc"](), state) : undefined;
  const plug = plugOf("compact-disc");
  const pieces: Piece[] = [
    solid("plastic-dove-grey", layer(outer, -3.2, 0.8, [rim]), at, fine),
    solid("plastic-dove-grey", layer(rim, -3.2, 0, [circle(18, 20)]), at, { ...fine, weight: 0.35 }),
    stud("plastic-char", 18.2, 0.75, 0, top(x, y - 3.2, z), fine, 18),
    bar("alu-dark", 40, 0.85, 12, 0, place(x - 16, y - 1.7, z), detail),
    sheet("black-glass", circle(3.7, 12), top(x - 28, y - 1.2, z), detail),
    stud("steel", 10.8, 0.6, 0, top(x, y - 0.5, z), detail, 14),
    stud("plastic-char", 7.2, 2.3, 0, top(x, y - 0.5, z), fine, 16),
    solid("plastic-bondi", eased(roundRect(151, 13.4, 4, 3), 0, 4.4, { front: 1.9, steps: 1 }), facing.right(165.9, 11.2, z), { weight: 1, plain: true }),
    sheet(pearl, roundRect(24, 7.5, 3.6, 3), facing.right(170.3, 11.6, z), fine),
    bar("console-aqua", 12, 2.4, 1.4, 0, facing.right(170.7, 11.6, z + 3), { ...fine, press: { names: ["eject"], travel: 0.8 } }, 1),
    sheet("hole", circle(1.1, 10), facing.right(170.46, 11.6, z - 7), detail),
  ];
  if (!media || !plug) return { pieces };
  const loaded = seated(placesOf(key).disc, plug);
  const disc = solid("disc-silver", layer(circle(60, 40), 0, 1.2, [circle(7.5, 20)]), place(0, 60), fine);
  const art = media.pieces.filter(p => p.is === "solid" && p.sticker);
  return {
    pieces: [...pieces, ...moveAll(loaded, [disc, ...art])],
    prints: media.prints?.map(print => ({ ...print, at: new Vector3(...print.at).applyMatrix4(loaded).toArray(), turn: [-90, 0, 0] })),
  };
}

function well(): Piece[] {
  return [
    bar("pcb-green", 86, 1.3, 88, 0, place(0, 15.5, -32), fine),
    ...[-1, 1].flatMap(s => [
      bar("steel", 80, 2.3, 79, 0, place(90 * s, 19.6, -34), fine, 1),
      bar("plastic-char", 21, 1.5, 20, 0, place(20 * s, 16, -26), detail),
      ...Array.from({ length: 7 }, (_, i) => sheet("hole", circle(2.3, 8), top(s * 116, 20.86, i * 8 - 57), detail)),
    ]),
    bar("plastic-grey", 55, 4.5, 5, 0, place(0, 19.5, 15), fine, 1),
    bar("plastic-bondi", 30, 1.2, 21, 0, place(-54, 20.8, 5), fine, 1),
  ];
}

// The shell's blue plastics, in the colour of the model.
function dyed<T extends Gadget>(gadget: T, tint?: Material): T {
  if (!tint) return gadget;
  const blues: readonly string[] = ["console-aqua", "plastic-bondi", "frosted-teal"];
  return { ...gadget, pieces: gadget.pieces.map((piece) => "mat" in piece && blues.includes(piece.mat) ? { ...piece, mat: tint } : piece) };
}

const clamshell = (key: string, tint?: Material, fireWire = false) => (_lay?: Lay, state?: DeviceState): Doored => {
  const model: Doored = { pieces: [...chassis(), ...hinge(), ...sockets(fireWire), ...deckDetails(), ...well()] };
  const slots = placesOf(key);
  const seat = (name: string, part: Gadget) => fitted(model, place(...slots[name].at), part, name, state, key);
  seat("battery", ibookBattery());
  seat("battery-door", ibookBatteryDoor());
  seat("ram-shield", ibookShield());
  seat("keyboard", ibookKeyboard());

  for (const name of ["lid", "handle", "tray"]) {
    const part = name === "lid" ? lidPanel() : name === "handle" ? handle() : tray(key, state);
    if (opens(state, name) || (name === "tray" && state?.with?.disc) || (name === "lid" && openOf(state, "keyboard"))) {
      const door = doorOf(key, name, state, part);
      if (name === "lid" && openOf(state, "keyboard")) door.open = Math.max(door.open, 0.88);
      if (name === "tray") door.pressed = state?.pressed ?? [];
      model.doors = [...(model.doors ?? []), door];
    } else model.pieces = [...model.pieces, ...part.pieces];
  }
  for (const door of model.doors ?? []) {
    if (door.name === "keyboard") door.pressed = state?.pressed ?? [];
    if (door.name === "battery" || door.name === "battery-door") door.behind = true;
  }
  return { ...dyed(model, tint), doors: model.doors?.map((door) => dyed(door, tint)) };
};

export const CLAMSHELL_IBOOKS = {
  "ibook-1999": clamshell("ibook-1999"),
  "ibook-firewire": clamshell("ibook-firewire", "clamshell-indigo", true),
  "ibook-se": clamshell("ibook-se", "plastic-graphite", true),
  "ibook-keyboard": ibookKeyboard,
};

export const IBOOK = {
  "ibook-battery": ibookBattery,
  "ibook-battery-door": ibookBatteryDoor,
  "ibook-power-adapter": ibookAdapter,
  "ibook-airport-card": ibookAirport,
  "ibook-ram-shield": ibookShield,
};
