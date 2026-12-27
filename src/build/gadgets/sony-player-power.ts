import type { DeviceState } from "../../moving.ts";
import { PLAYER_WIRES } from "../../sony-players-moving.ts";
import { doorOf, type Doored } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { bar, cable, circle, facing, type Gadget, type Piece, place, pushed, roundRect, sheet, solid, stud, trailing } from "../solid.ts";
import { layWire } from "../wire.ts";
import { layer, plate } from "./flat-shell.ts";
import { pinJack, seam, slats } from "./parts.ts";
import { detail, fine } from "./sony-player-controls.ts";

const black = "player-black";
const dock = "sony-ac-d50";
const carrier = "sony-ebp-9lc";

// The two fixed pins line up with the headphone-sized line socket and the 9 V barrel.
function pins(y: number, z: number): Piece[] {
  return [
    stud("player-bay", 3.1, 1.4, 0.15, facing.front(50, y, z), fine, 14),
    ...[2, 6, 10].map(t => stud("steel", 1.7, 3.8, 0.12, facing.front(50, y, z + t), fine, 12)),
    stud("rubber", 3.6, 1.5, 0.1, facing.front(28, y, z), fine, 14),
    solid("steel", layer(circle(3.15, 16), 1.5, 10, [circle(1.1, 12)]), facing.front(28, y, z), fine),
  ];
}

export function euroPlug(x: number, z: number): Piece[] {
  return trailing([
    pushed("plastic-char", roundRect(32, 12.7, 4, 3), 29, 1, facing.front(x, 6.35, z), fine, 1),
    bar("rubber", 8, 7.6, 12, 1, place(x, 6.35, z - 6), fine, 1),
    ...[-9.5, 9.5].flatMap(u => [
      stud(black, 2, 9, 0.2, facing.front(x + u, 6.35, z + 29), fine, 12),
      stud("steel", 2, 10, 0.6, facing.front(x + u, 6.35, z + 38), fine, 12),
    ]),
  ]);
}

// AC-D50. The narrow shoe runs under the player between its feet.
export function acD50(): Gadget {
  const run = PLAYER_WIRES[dock];
  const lead = layWire({
    from: [0, 16, -37], out: [0, -1], to: [125, 6.35, 24], into: [0, 1],
    coil: [124, -85], length: run.length, thick: run.thick,
  });
  return { pieces: [
    pushed(black, roundRect(127, 51.8, 1.9, 3), 39.8, 1.45, facing.top(0, 0, 0), { plain: true }, 2),
    slats("player-bay", 21, 2.3, 1.05, 123, 0, facing.top(0, 39.8, 0).multiply(place(0, 0, 0, 0, 0, 90)), { ...detail, lift: 0.05 }),
    seam([[-62, 0], [62, 0]], 0.6, facing.back(0, 9, -25.9), fine),
    sheet("player-silver", roundRect(44, 16, 1, 2), facing.back(-36, 21, -25.9), detail),
    ...pinJack("wire-red", 5.3, 2.6, facing.back(48, 16, -25.9)).map(piece => ({ ...piece, ...detail })),
    ...pinJack("plastic-white", 5.3, 2.6, facing.back(31, 16, -25.9)).map(piece => ({ ...piece, ...detail })),
    ...pins(14.5, 26).map(piece => ({ ...piece, ...detail })),
    solid(black, layer(plate(-40, -146, 40, -25, 2, 2), 0, 4), facing.top(0, 0, 0), fine),
    ...[-1, 1].map(s => bar("player-bay", 1.4, 1.5, 94, 0.2, place(36 * s, 3.2, 74), detail, 1)),
    bar("rubber", 8, 7, 12, 1.1, place(0, 16, -31), fine, 1),
    cable("rubber", lead, run.thick),
    ...euroPlug(125, 36),
  ] };
}

export function batteryDoor(): Gadget {
  return { pieces: [
    pushed(black, roundRect(129, 79, 2, 3), 2.2, 0.6, facing.top(0, 0, 0), fine, 1),
    bar("player-bay", 17, 1, 6, 0.3, place(48, 2.4, -32), fine, 1),
    slats("player-bay-rib", 6, 1.8, 0.65, 5, 0, facing.top(48, 2.9, -32), detail),
  ] };
}

// The sleeve's window is centred over the disc. The battery end is shown empty.
// The cell spacing and the cover's short slide are provisional until its interior is visible.
export function batteryCase(_lay?: Lay, state?: DeviceState): Doored {
  const shell = roundRect(137, 198, 4.6, 4);
  const sleeve = [...shell.slice(0, 14), [-64.2, -99], [-64.2, 37], [64.2, 37], [64.2, -99], ...shell.slice(16)] as const;
  const slots = [-1, 1].flatMap(s => [-26, 0, 26].flatMap(v => {
    const x = 27.5 * s;
    return [
      bar("player-bay-rib", 51, 1.3, 24.6, 0.4, place(x, 2.6, 15 + v), detail, 1),
      stud("steel", 3.8, 1.2, 0.15, facing.right(x - 26, 15, v + 15), detail, 12),
      stud("steel", 4.3, 1.2, 0.15, facing.left(x + 26, 15, v + 15), detail, 12),
    ];
  }));
  return {
    pieces: [
      solid(black, layer(shell, 0, 2, [plate(-63, -23, 63, 53, 1, 2)]), facing.top(0, 0, 0), fine),
      solid(black, layer(shell, 2, 30, [plate(-64.6, -56, 64.6, 26, 1, 2)]), facing.top(0, 0, 0), fine),
      ...slots,
      ...[-1, 1].map(s => bar("player-bay", 1, 26, 80, 0, place(s * 55, 15, 15), fine)),
      solid(black, layer(sleeve, 30, 74), facing.top(0, 0, 0), fine),
      bar(black, 128, 1, 133, 0, place(0, 30.5, 30), fine),
      solid(black, layer(shell, 74, 76, [circle(56.4, 48, 0, -29)]), facing.top(0, 0, 0), fine),
      ...pins(41.5, -37).slice(4),
      ...[-1, 1].flatMap(s => [
        slats("player-bay-rib", 9, 1.45, 0.55, 183, 0, (s > 0 ? facing.right(68.5, 39, 0) : facing.left(-68.5, 39, 0)).multiply(place(0, 0, 0, 0, 0, 90)), { ...detail, lift: 0.05 }),
        stud("plastic-char", 5, 2.4, 0.7, s < 0 ? facing.left(-68.5, 52, -73) : facing.right(68.5, 52, -73), fine, 16),
      ]),
      bar("player-bay", 14, 9, 2.3, 0.4, facing.right(69, 41, -59), { ...fine, press: { names: ["release"], travel: 0.9 } }, 1),
    ],
    doors: state?.with?.door === "none" ? [] : [doorOf(carrier, "door", state, {
      pieces: batteryDoor().pieces.map(p => ({ ...p, at: place(0, 0, 15).multiply(p.at) })),
    })],
  };
}
