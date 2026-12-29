// The SG-1000 of 1983 and its SJ-200 stick. Its sizes are solved from public-domain photographs, scaled by the slot the cartridge goes into; nobody states them.
import { Vector3 } from "three";
import { CLASSIC_PLACES, CLASSIC_PLUGS, CLASSIC_WIRES } from "../../classic-moving.ts";
import { type Material, moved, turnY, type Vec3 } from "../kit.ts";
import { type Lay, seated } from "../placing.ts";
import { across, atHeight, bar, cable, circle, dots, facing, type Gadget, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stood, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { arms, facingOut } from "./controllers.ts";
import { seam } from "./parts.ts";

const WHITE: Material = "plastic-white";
const GREY: Material = "console-pale";
const BLACK: Material = "plastic-black";

export function sg1000(): Gadget {
  // the white cover, seen from the side as [z, y]: a low lip in front, the slope with the plate, the deck, and the bevel down behind
  const front = (drop: number, short: number): Point[] => [[80 - short, 10], [80 - short, 14 - drop / 2], [77.5 - short, 18 - drop / 2], [57.4, 25.5 - drop], [12, 40 - drop], [-53, 40 - drop], [-53, 10]];
  const rear = (drop: number): Point[] => [[-53, 40 - drop], [-62, 40 - drop], [-80, 24 - drop], [-80, 10], [-53, 10]];
  const wedge = (half: number, inner: number, rows: (drop: number) => Point[]) => skin([across(rows(5), -half), across(rows(0), -inner), across(rows(0), inner), across(rows(5), half)], 30);
  const nose = skin([across(front(6, 6), -141), across(front(3, 1.6), -139.4), across(front(0, 0), -135), across(front(0, 0), 135), across(front(3, 1.6), 139.4), across(front(6, 6), 141)], 30);
  const foot = (hw: number, hb: number, zf: number, zb: number): Point[] => {
    const right: Point[] = [[hb - 3, zb], [hb, zb + 3], [hb, -55], [hw, -52], [hw, zf - 9], [hw - 2.6, zf - 2.6], [hw - 9, zf]];
    return [...right, ...[...right].reverse().map(([x, z]): Point => [-x, z])];
  };
  // places on the slope under the plate and on the plate itself: across, then up the slope from its front edge
  const apron = (x: number, up: number) => place(0, 25.5, 57.4, -69.5).multiply(place(x, up, 0));
  const slope = place(0, 25.5, 57.4, -72.3);
  const band = (v0: number, v1: number, inner = 0): Point[] => {
    const half = (v: number) => 125 - (v * 14.5) / 47.7 - inner;
    return [[-half(v0), v0], [half(v0), v0], [half(v1), v1], [-half(v1), v1]];
  };
  const top = (x: number, z: number, out = 0) => facing.top(x, 40 + out, z);
  const vents = (x: number): Piece[] => [
    sheet("console-silver", roundRect(61, 41, 1.5, 1), top(x, -30.5), { weight: 0.5 }),
    ...[0, 1, 2, 3, 4, 5].map((i) => bar(WHITE, 59, 2.6, 4.2, 0.6, place(x, 40.6, -47.5 + i * 6.8), { weight: 0.4 }, 1)),
  ];
  const back = (x: number, y: number) => facing.back(x, y, -80);
  const press = (name: string, travel: number) => ({ weight: 0.7, group: "buttons", press: { names: [name], travel } });
  const pieces: Piece[] = [
    solid(GREY, skin([atHeight(foot(137.5, 126.5, 76, -78.5), 0), atHeight(foot(139, 128, 77.5, -80), 2), atHeight(foot(139, 128, 77.5, -80), 11)], 30), place(), { weight: 1 }),
    solid(WHITE, nose, place(), { weight: 1.4, line: skin([across(front(5, 5), -141), across(front(0, 0), -135), across(front(0, 0), 135), across(front(5, 5), 141)], 30) }),
    solid(WHITE, wedge(130, 125, rear), place(), { weight: 1.2 }),
    // the plate on the slope: a blue edge round silver, a blue band and a red stripe, without their words
    sheet("console-blue", band(0, 47.7), slope, { weight: 0.7, lift: 0.2 }),
    sheet("brushed-silver", band(2.4, 46, 2.4), slope, { weight: 0, lift: 0.3 }),
    sheet("console-blue", band(5.4, 21, 2.4), slope, { weight: 0.3, lift: 0.4 }),
    sheet("console-scarlet", band(21, 26.5, 2.4), slope, { weight: 0.3, lift: 0.4 }),
    // the lamp's slit and the red key that holds the game
    sheet("console-scarlet", roundRect(6.4, 2.4, 1, 2), apron(0, -5), { weight: 0.4, lift: 0.14 }),
    sheet("hole", roundRect(30, 19, 1.4, 1), apron(76.6, -9.6), { weight: 0, lift: 0.1, only: "mesh" }),
    pushed("button-red", roundRect(28, 17, 1.2, 2), 3.8, 0.8, apron(76.6, -9.6), press("hold", 2)),
    // the grey frame of the slot
    pushed("console-silver", roundRect(106, 57, 2, 2), 1.4, 0.5, top(0, -29.5), { weight: 0.8 }),
    sheet("hole", roundRect(84, 21, 1, 1), top(0, -31.5, 1.6), { weight: 0.6 }),
    sheet("console-mist", roundRect(80, 9, 0.5, 1), top(0, -26.6, 1.7), { weight: 0.4 }),
    ...vents(-97),
    ...vents(97),
    // the port for a second stick, in the right side near the back, and the hole the first one's cord leaves by
    sheet(GREY, roundRect(23, 15, 1, 1), facing.right(130, 15, -67), { weight: 0.5, lift: 0.12 }),
    sheet(BLACK, [[-9.5, 4.4], [9.5, 4.4], [7.6, -4.4], [-7.6, -4.4]], facing.right(130, 15, -67), { weight: 0.6, lift: 0.2 }),
    dots("steel", 0.65, [[-5.6, -2.8, 0, 2.8, 5.6].map((u): Point => [u, 1.6]), [-4.2, -1.4, 1.4, 4.2].map((u): Point => [u, -1.6])], facing.right(130.4, 15, -67), { only: "mesh" }),
    sheet(GREY, roundRect(13, 11, 2, 2), facing.left(-130, 15, -68), { weight: 0.5, lift: 0.12 }),
    sheet("hole", circle(3.6, 16), facing.left(-130, 15, -68), { weight: 0.4, lift: 0.2 }),
    // behind, on the grey: the adapter's jack, the rocker, the opening for an expansion with the edge of its board, and the television's socket with its channel switch
    sheet(GREY, roundRect(250, 9, 1, 1), back(0, 14.5), { weight: 0.5, lift: 0.1 }),
    bar(BLACK, 14, 13.4, 2, 0.5, place(100, 15, -80.4), { weight: 0.6 }),
    sheet("hole", circle(3.6, 20), back(100, 15).multiply(place(0, 0, 1.4)), { weight: 0.4, lift: 0.1 }),
    sheet("steel", circle(1.1, 10), back(100, 15).multiply(place(0, 0, 1.4)), { weight: 0, lift: 0.2 }),
    sheet("hole", roundRect(33, 12, 1, 1), back(72, 15), { weight: 0.5, lift: 0.2 }),
    pushed(BLACK, roundRect(30, 9, 1.4, 2), 4.4, 1.2, back(72, 15).multiply(place(0, 0, 0, 0, -6, 0)), press("power", 1)),
    sheet("hole", roundRect(84, 15, 0.6, 1), back(-2, 14), { weight: 0.7, lift: 0.2 }),
    ...[-18, 18].map((u) => sheet("console-gold", roundRect(31, 4, 0.4, 1), back(-2, 14).multiply(place(u, 1.6, 0)), { weight: 0.4, lift: 0.3 })),
    sheet("steel", circle(6.6, 24), back(-78, 19), { weight: 0.6, lift: 0.3 }),
    sheet(BLACK, circle(4.6, 20), back(-78, 19), { weight: 0, lift: 0.4 }),
    sheet("steel", circle(1.6, 12), back(-78, 19), { weight: 0, lift: 0.5 }),
    sheet("hole", roundRect(11, 6.4, 0.5, 1), back(-103, 17), { weight: 0.5, lift: 0.2 }),
    bar(BLACK, 4.6, 4.6, 2.6, 0.4, place(-101, 17, -81), { weight: 0.5 }),
    // no photograph shows the underside: it is left plain but for four feet
    ...[[-112, 56], [112, 56], [-108, -62], [108, -62]].map(([x, z]) => stood("rubber", circle(7, 18), 0.8, 0.2, place(x, -0.6, z), { weight: 0.3 })),
  ];
  return { pieces: [...pieces, ...ownStick()], prints: [{ id: "front", at: [0, 37.2, 23.6], turn: [-72.3, 0, 0], w: 100, h: 12 }] };
}

// The stick that is there from the start, lying in front with its cord run into the left side.
function ownStick(): Piece[] {
  const slot = CLASSIC_PLACES["sg-1000"].joystick;
  const rest = slot.rest as NonNullable<typeof slot.rest>;
  const frame = moved(rest.at[0], 0, rest.at[1]).multiply(turnY(rest.turn));
  const back = frame.clone().invert();
  const coil = new Vector3(rest.coil[0], 0, rest.coil[1]).applyMatrix4(back);
  const own = sg1000Joystick({ plug: back.clone().multiply(seated(slot, CLASSIC_PLUGS["sg-1000-joystick"])), coil: [coil.x, coil.z] });
  return moveAll(frame, own.pieces).map((piece): Piece => ({ ...piece, gives: "joystick" }) as Piece);
}

// The cord from the stick's far end: a ribbed boot at each end, the second where it goes into the console.
function lead(lay: Lay | undefined): Piece[] {
  const { length, thick } = CLASSIC_WIRES["sg-1000-joystick"];
  const exit: Vec3 = [0, 9, -74];
  const end = lay?.plug ?? place(70, 6, -150, 0, 62);
  const nose = new Vector3(0, 0, 1).transformDirection(end);
  const wire = layWire({
    from: exit, out: [0, -1], to: new Vector3(0, 0, -15).applyMatrix4(end).toArray(), into: [nose.x, nose.z],
    length, thick, radius: 28, way: -1, coil: lay?.coil ?? [-30, -150],
  });
  const ribs: Point[] = [[4.4, 0], [4.4, 2.6], [3.2, 3], [4.1, 3.4], [4.1, 5.4], [2.9, 5.8], [3.7, 6.2], [3.7, 8.4], [2.7, 8.8], [3.3, 9.2], [3.3, 14], [0, 14]];
  return [
    ...trailing([turned("rubber", [[0, 0], ...ribs], place(0, exit[1], -60, -90), { weight: 0.5, plain: true }, 12, 10)]),
    cable("wire-black", wire, thick),
    ...trailing(moveAll(end, [turned("rubber", [[0, 0], ...ribs], place(0, 0, 0, -90), { weight: 0.5, plain: true }, 12, 10)])),
  ];
}

export function sg1000Joystick(lay?: Lay): Gadget {
  const fitted = !!lay?.plug;
  const steps = fitted ? 2 : 4;
  const rim = (y: number, w: number, d: number, r: number) => atHeight(roundRect(w, d, r, steps), y);
  const z = -14;
  const pivot = facing.top(0, 13, z);
  const stick = { weight: 0.7, plain: true, press: { ...arms(8), tilt: 0.2 } };
  const lean = (profile: readonly Point[], seg: number) => facingOut(turned(BLACK, profile, place(0, 0, z), stick, fitted ? 10 : seg, fitted ? 10 : seg), pivot);
  const fire = (side: number): Piece => pushed("button-red", roundRect(27, 10, 1.6, 2), 4.6, 1, (side > 0 ? facing.right : facing.left)(side * 22.4, 11, -41), { weight: 0.7, group: "buttons", press: { names: [side > 0 ? "fire-right" : "fire-left"], travel: 1.8 } });
  const mark = (turn: number): Piece => {
    const [c, s] = [Math.cos((turn * Math.PI) / 180), Math.sin((turn * Math.PI) / 180)];
    return seam([[10.6 * c, 10.6 * s], [14 * c, 14 * s]], 0.7, facing.top(0, 17.1, z), { mat: GREY, weight: 0.3 });
  };
  return {
    pieces: [
      // the case in two halves
      solid("console-stone", skin([rim(0, 42, 117, 5), rim(1.6, 45, 120, 6.4), rim(7.8, 45, 120, 6.4)], 34), place(), { weight: 1.2 }),
      solid("console-slate", skin([rim(7.8, 43.6, 118.6, 5.8), rim(8.4, 43.6, 118.6, 5.8)], 34), place(), { weight: 0, only: "mesh" }),
      solid("console-stone", skin([rim(8.4, 45, 120, 6.4), rim(15.6, 45, 120, 6.4), rim(16.7, 43.8, 118.8, 5.8), rim(17, 42.4, 117.4, 5)], 34), place(), { weight: 1.2 }),
      // the black strip with its white line at the far end, without its words
      sheet(BLACK, roundRect(39, 17, 2, 2), facing.top(0, 17.05, -47.4), { weight: 0.5 }),
      sheet(WHITE, roundRect(39, 2.6, 0.4, 1), facing.top(0, 17.2, -37.2), { weight: 0.3 }),
      sheet("console-slate", circle(16.6, 36), facing.top(0, 17.02, z), { weight: 0.6 }),
      sheet("console-stone", circle(15.2, 36), facing.top(0, 17.06, z), { weight: 0.3 }),
      ...[0, 45, 90, 135, 180, 225, 270, 315].map(mark),
      turned(BLACK, [[0, 17], [8.6, 17], [8.2, 18.6], [6, 21], [0, 21]], place(0, 0, z), { weight: 0.5, plain: true }, fitted ? 12 : 20, 16),
      lean([[0, 20], [4.4, 20], [2.9, 31], [0, 31]], 14),
      lean([[0, 30.6], [4.9, 31], [4.9, 33.6], [4.2, 34.4], [4.9, 35.2], [4.9, 43], [3.9, 45.6], [2, 46.8], [0, 47]], 18),
      fire(-1),
      fire(1),
      ...[[-15, -50], [15, -50], [-15, 50], [15, 50]].map(([x, fz]) => sheet("hole", circle(2.6, 14), facing.bottom(x, 0, fz), { weight: 0.4 })),
      ...lead(lay),
    ],
  };
}
