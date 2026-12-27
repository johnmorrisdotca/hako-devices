// The black 1984 player. Dimensions include the feet, front controls and raised rim.
// Profiles, recesses, key travel and the hinge angle are estimates from the photographs.
import { Vector3 } from "three";
import { type DeviceState, placesOf, plugOf } from "../../moving.ts";
import { cdHinge } from "../../sony-players-moving.ts";
import { doorOf, type Doored } from "../doors.ts";
import { filleted } from "../forms.ts";
import { seated } from "../placing.ts";
import { bar, circle, facing, type Gadget, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, solid, stud, turned } from "../solid.ts";
import { stuck } from "../sticker.ts";
import { DISCS } from "./discs.ts";
import { layer, plate } from "./flat-shell.ts";
import { seam, slats } from "./parts.ts";
import { crossScrew, eased } from "./pocket-parts.ts";
import { dcIn, detail, display, fine, miniJack, transport, wheel } from "./sony-player-controls.ts";

const key = "sony-d-50";
const black = "player-bay";
const [x, z] = [63.5, 66.25];
const [deck, top] = [34.5, 40.4];
const plan = roundRect(2 * x, 2 * z, 1.45, 2);
const lidPlan = filleted([
  [-x, -z, 1.3], [28.2, -z, 0.6], [x, -30.95, 0.6], [x, z, 1.3], [-x, z, 1.3],
], 3);
const well = circle(61.4, 64, 0, 1);
const aperture = (r: number): Point[] => [[0, 1], ...circle(r, 72, 0, 1).slice(36, 55)];
const face = (y: number) => facing.top(0, y, 0);
const front = (u: number, y: number, out = 0) => facing.front(u, y, z + out);

function shell(): Piece[] {
  const base = eased(plan, 2.1, 10.2, { back: 4.7, steps: 3 });
  const sides = [-1, 1].flatMap(s => {
    const at = (y: number) => s > 0 ? facing.right(x, y, 0) : facing.left(-x, y, 0);
    return [
      slats("player-bay", 10, 1.35, 0.54, 129, 0, at(20.8).multiply(place(0, 0, 0, 0, 0, 90)), { ...detail, lift: 0.05 }),
      seam([[-64, 0], [64, 0]], 0.5, at(10.2), { weight: 0.3 }),
      ...crossScrew(at(6.7).multiply(place(-48, 0, 0)), 1.1),
    ];
  });
  return [
    solid(black, base, face(0), { plain: true, weight: 1.35, line: layer(plan, 2.1, 10.2) }),
    solid("player-bay-rib", layer(plan, 10.2, 27), face(0), { plain: true }),
    solid(black, layer(plan, 27, deck, [well]), face(0), { plain: true, weight: 0.7 }),
    ...sides,
    ...miniJack(facing.right(x, 11.9, 35), "player-green").map(p => ({ ...p, ...detail })),
    ...[-1, 1].flatMap(s => [-1, 1].map(t => stud("rubber", 5.1, 2.1, 0, facing.bottom(48 * s, 2.1, 50 * t), detail, 12))),
    // The pin sockets are on the rear, the slide-on supply runs underneath.
    ...miniJack(facing.back(50, 10.5, -z - 0.01)).map(p => ({ ...p, ...detail })),
    ...dcIn(facing.back(28, 10.5, -z), 3.5).map(p => ({ ...p, ...detail })),
    sheet("player-bay", roundRect(52, 11, 0.9, 2), facing.back(-27, 20.3, -z), detail),
    ...[-49, 36].flatMap(u => crossScrew(facing.back(u, 8.8, -z), 1.1)),
    ...[-48, -24, 24, 48].map(u => bar("steel", 10, 1.3, 2.9, 0, place(u, 35, -64.5), detail, 1)),
  ];
}

function controls(): Piece[] {
  const metal = "brushed-silver";
  const keys = [
    { name: "play-pause", x: 14, y: 22.2, w: 28.5, h: 18.2, mat: metal, symbol: "play" },
    { name: "previous", x: 36.2, y: 27.1, w: 15.4, h: 8, mat: metal, symbol: "previous" },
    { name: "next", x: 52.6, y: 27.1, w: 15.4, h: 8, mat: metal, symbol: "next" },
    { name: "stop", x: 44.4, y: 16.8, w: 31.8, h: 7.1, mat: metal, symbol: "stop" },
    { name: "remain", x: -17.7, y: 18.8, w: 4.8, h: 4.5, mat: black },
    { name: "mode", x: -7.6, y: 18.8, w: 4.8, h: 4.5, mat: black },
  ] as const;
  const corner = filleted([[32, -64.8, 1.1], [62, -64.8, 1], [62, -34.8, 1.1]], 3);
  const pad = filleted([[37, -62.8, 1.25], [60, -62.8, 1.25], [60, -39.8, 1.25]], 3);
  return [
    bar("player-gunmetal", 62, 18.8, 0.3, 0, front(-31.9, 22.2, 0.15), fine, 1),
    ...display(front(-39.4, 22.5, 0.3), 28.7, 14.6, "lcd-dark"),
    sheet("player-silver", roundRect(61.7, 18.8, 0.4, 1), front(31.1, 22.2), { weight: 0.45 }),
    ...transport(front(0, 0, 0.3), [...keys], 1.05, 0.72),
    bar("player-key-shade", 31.6, 1.8, 0.8, 0.1, front(44.5, 21.7, 0.45), fine, 1),
    sheet("hole", roundRect(15.3, 3.8, 0.5, 2), front(10, 6.8), fine),
    sheet("hole", roundRect(21, 3.9, 0.45, 2), front(44, 6.8), fine),
    pushed(black, corner, 5.9, 0.45, face(deck), fine, 1),
    sheet("hole", corner, face(top), detail),
    pushed("plastic-char", pad, 1.15, 0.27, face(top), { ...fine, press: { names: ["open"], travel: 0.8 } }, 1),
  ];
}

function drive(): Piece[] {
  const rail = facing.top(0, 27.6, -1).multiply(place(0, 0, 0, 0, 0, -28));
  const housing = filleted([[-57, -10, 1], [9, -10, 1], [13, -6, 0.8], [13, 5, 1], [0, 15, 1], [-57, 15, 1]], 2);
  return [
    sheet("player-silver-shade", circle(61.3, 64), facing.top(0, 27, -1), fine),
    seam([[0, -60], [0, -14]], 0.6, facing.top(0, 27.08, -1), detail),
    pushed("player-silver", housing, 1.1, 0.2, rail, fine, 1),
    sheet("hole", plate(-56.3, -4.9, -15.6, 4.9, 4.8, 4), rail.clone().multiply(place(0, 0, 1.1)), fine),
    bar("steel", 9.1, 0.5, 8.5, 0, place(-19.6, 28.5, -11.4), detail, 1),
    stud("black-glass", 3.8, 0.85, 0.3, facing.top(-19.6, 28.6, -11.4), fine, 16),
    stud("player-picture-row", 2.2, 0.45, 0.2, facing.top(-19.6, 29.4, -11.4), detail, 12),
    ...[-1, 1].map(s => bar(black, 1.7, 5.1, 36, 0, place(s * 62, 30.1, 0), detail, 1)),
    ...crossScrew(rail.clone().multiply(place(-52, -7, 1.1)), 1.2),
    ...crossScrew(rail.clone().multiply(place(9.5, -6.8, 1.1)), 1.2),
    turned("steel", [[0, 27.5], [14.2, 27.5], [14.2, 30.9], [13.8, 31.4], [7.45, 31.4], [7.35, 33.15], [6.75, 33.4], [0, 33.4]], place(0, 0, -1), { ...fine, crease: 45 }, 36, 20),
    turned("player-bay", [[13.8, 31.4], [13.8, 32.25], [7.45, 32.25]], place(0, 0, -1), fine, 32, 18),
    stud("alu-dark", 1.6, 0.08, 0, facing.top(0, 33.4, -1), detail, 12),
    sheet("hole", roundRect(10, 10, 1, 2), facing.top(-55.7, deck, 54.5), fine),
    sheet("hole", roundRect(10.2, 4.6, 0.4, 2), facing.top(37, deck, 53), detail),
    bar("player-bay-rib", 8.3, 1.2, 8.3, 0.3, place(-55.7, deck - 0.5, 54.5), fine, 1),
    sheet("hole", roundRect(2.2, 2.2, 0.3, 2), facing.top(-55.7, deck + 0.1, 54.5), detail),
  ];
}

function lid(): Gadget {
  const window = aperture(57.6);
  const quadrant = aperture(59);
  const lip = circle(59.5, 72, 0, 1);
  return { pieces: [
    solid(black, layer(lidPlan, 35, top, [window], [0.28, 0.4]), face(0), { plain: true, weight: 1.2 }),
    solid("player-smoke", layer(window, 35.5, 41.7), face(0), { ...fine, weight: 0.55, line: layer(window, 35.5, 36) }),
    solid("player-bay", layer(lip, top, 41.5, [quadrant]), face(0), detail),
    sheet("player-key", lip, face(41.5), { ...detail, holes: [circle(58.6, 72, 0, 1)], lift: 0.5 }),
    sheet("player-bay", circle(59.5, 40, 0, 1), face(41.65), { only: "drawing", weight: 0.65, holes: [aperture(57.6)] }),
    
    // The clamp stays in the lid. Its centre clears the spindle nose; the annulus bears on the disc.
    turned("player-bay", [[7.45, 35], [7.45, 33.45], [13.6, 33.45], [15.4, 34.9], [15.4, 36]], place(0, 0, -1), fine, 32, 18),
    stud("player-key-shade", 6.7, 0.3, 0, facing.bottom(0, 35, -1), fine, 18),
    bar("player-bay-rib", 117, 1.8, 5.2, 0, place(0, 34.5, -4), detail, 1),
    bar("player-bay", 9.2, 4.8, 3.5, 0, place(37, 32.8, 53), detail, 1),
    sheet("hole", roundRect(6.5, 2.7, 0.4, 2), facing.front(37, 32.8, 54.76), detail),
    ...[-1, 1].map(s => bar(black, 3.2, 6, 24, 0, place(s * 60, 34.5, -51), detail, 1)),
    ...[-1, 1].map(s => bar("player-bay", 25, 2.2, 2.6, 0, place(s * 32, 35, cdHinge[2]), detail, 1)),
  ] };
}

function loaded(state: DeviceState): Gadget {
  const disc = stuck(DISCS["compact-disc"](), state);
  const plug = plugOf("compact-disc");
  if (!plug) throw new Error("Missing compact disc plug");
  const at = seated(placesOf(key).disc, plug);
  // Keep the same 120 mm annulus, artwork and caller's print. The hidden read face is flat in the well.
  const body = solid("disc-silver", layer(circle(60, 64), 0, 1.2, [circle(7.5, 32)]), place(0, 60), { ...fine, line: layer(circle(60, 36), 0, 1.2, [circle(7.5, 12)]) });
  return {
    pieces: moveAll(at, [body, ...disc.pieces.filter(p => p.is === "solid" && p.sticker).map((p, i) => i > 3 ? { ...p, ...detail } : p)]),
    prints: disc.prints?.map(p => ({ ...p, at: new Vector3(...p.at).applyMatrix4(at).toArray(), turn: [-90, 0, 0] })),
  };
}

export function d50(_lay?: unknown, state?: DeviceState): Doored {
  const disc = state?.with?.disc === "compact-disc" ? loaded(state) : undefined;
  return {
    pieces: [...shell(), ...controls(), ...drive().map(p => disc ? { ...p, ...detail } : p), ...(disc?.pieces ?? [])],
    prints: disc?.prints,
    doors: [
      doorOf(key, "lid", state, lid()),
      doorOf(key, "power", state, { pieces: [
        bar("player-green", 10.6, 2.8, 1.8, 0.3, front(8, 6.8, 0.6), fine, 1),
        slats("player-bay-rib", 12, 0.8, 0.22, 2.2, 0, front(8, 6.8, 1.49), { ...detail, lift: 0.04 }),
      ] }),
      doorOf(key, "volume", state, { pieces: wheel(facing.top(44, 6.8, 57.5), 10.1, 3.3) }),
    ],
  };
}
