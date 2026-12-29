import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Piece, place, pushed, roundRect, stud } from "../solid.ts";
import { fine, offset } from "./atari-case.ts";
import { spot, strokes } from "./calculator-parts.ts";
import { print } from "./classic-keys.ts";
import { jack } from "./player-sockets.ts";
import { body } from "./pocket-parts.ts";

const silver = "recorder-shell";
const black = "player-black";
const chrome = "player-mirror";
const side = facing.left(-41.9, 0, 0);
const top = facing.top(0, 13.45, 37);
const face = facing.front(0, 7, 42.2);

function sockets(): Piece[] {
  const remote = spot(-24, 5.3, 8, 3.3, 0.45, 1);
  const holes = [-31.5, -10, 1.5].map((z) => circle(2.65, 12, z, 5.3));
  const parts: Piece[] = [
    body("recorder-edge", spot(-5, 5.5, 73.6, 10.8, 1.5, 2), -4, 0, {
      front: 0.55, steps: 2, holes: [...holes, remote],
    }, side),
    pushed("hole", remote, 0.6, 0.2, offset(side, 0, 0, -4), fine, 1),
    ...jack(offset(side, -31.5, 5.3), black, 2.65, 3.8),
    ...jack(offset(side, -10, 5.3), "button-scarlet", 2.65, 3.8),
    ...jack(offset(side, 1.5, 5.3), "plastic-white", 2.65, 3.8),
    print(offset(side, -26, 9.2, 0.08), "LINE OUT", 1.1, 9, black),
    strokes(black, [[[-0.7, -0.55], [-0.7, 0.1], [-0.5, 0.55], [0, 0.75], [0.5, 0.55], [0.7, 0.1], [0.7, -0.55]]],
      0.18, offset(side, -32.6, 9.2, 0.08), fine),
    print(offset(side, -10, 9.8, 0.08), "MIC", 1.05, 4, black),
    print(offset(side, -10, 8.6, 0.08), "(PLUG IN POWER)", 0.85, 11, black),
    print(offset(side, 1.5, 9.6, 0.08), "LINE IN", 1.1, 6, black),
    print(offset(side, 1.5, 8.45, 0.08), "(OPT)", 0.95, 4, black),
    print(offset(side, 26, 5.2, 0.08), "PUSH OPEN", 1.25, 10, black),
  ];
  return parts;
}

function controls(): Piece[] {
  const buttons = [[-32, "display"], [-23, "volume-down"], [-15, "volume-up"], [24, "t-mark"]] as const;
  const holes = buttons.map(([x]) => circle(1.92, 12, x, 0));
  const parts: Piece[] = [
    bar(black, 78, 1, 8, 0.4, place(0, 1, 37), fine),
    body("player-glass", roundRect(81.6, 9.3, 1.6, 2), -12.8, 0, {
      holes: [...holes, spot(9, 0, 17.8, 5.4, 0.8, 1)], front: 0.65, back: 0.65, steps: 2,
    }, top),
    pushed("black-glass", roundRect(68, 11.4, 4.2, 2), 1.25, 0.55, offset(face, -5.7, 0, -1.25), {}, 2),
    print(offset(face, -18, -2.9, 0.08), "-12dB", 1.3, 6, "player-key"),
    print(offset(face, -8, -2.9, 0.08), "OVER", 1.3, 6, "player-key"),
    pushed(chrome, roundRect(4.1, 10.8, 1.7, 2), 2.6, 0.8, offset(side, 37, 7, -1.6), {
      press: { names: ["open"], travel: 0.95 },
    }, 2),
  ];
  for (const [x, name] of buttons) {
    parts.push(stud(black, 1.64, 2.1, 0.55, offset(top, x, 0, -1.2), {
      press: { names: [name], travel: 0.65 }, weight: 0.6, crease: 40,
    }, 10));
  }
  for (const [x, name] of [[4.65, "stop"], [13.35, "pause"]] as const) {
    const press = { names: [name], travel: 0.6 };
    const at = offset(top, x, 0, 0.95);
    parts.push(pushed(chrome, roundRect(8.3, 4.9, 0.7, 1), 2.25, 0.42, offset(at, 0, 0, -2.25), { press }, 2));
    const signs = name === "stop" ? [roundRect(1.65, 1.65, 0.32, 1)] : [-0.48, 0.48].map((u) => spot(u, 0, 0.46, 1.8, 0.2, 1));
    for (const sign of signs) parts.push(pushed(black, sign, 0.12, 0.04, at, { ...fine, press }, 1));
  }
  return parts;
}

function record(): Piece[] {
  const at = offset(face, 32.6, 0);
  const parts: Piece[] = [
    body(black, roundRect(17.8, 12.5, 5.2, 2), -1.4, 2.6, {
      front: 0.9, back: 0.5, steps: 2, holes: [circle(3.5, 16)],
    }, at),
    body("button-scarlet", circle(3.5, 16), -1.3, 2.2, { holes: [circle(2.35, 14)], front: 0.32, steps: 1 }, at, fine),
    stud(chrome, 2.1, 4, 0.65, offset(at, 0, 0, -0.65), {
      press: { names: ["record"], travel: 0.65 },
    }, 12),
    print(offset(at, 6, 0, 2.67), "REC", 1.25, 3.8, "button-scarlet"),
    print(offset(at, -6, 0, 2.67), "FF", 1.2, 3, "player-key"),
  ];
  const wheel = facing.right(41.6, 7, 38.5);
  parts.push(stud(chrome, 3.55, 1, 0.32, offset(wheel, 0, 0, -0.3), {}, 12));
  for (let n = 0; n < 12; n++) {
    const angle = n * Math.PI / 6;
    parts.push(bar("player-key", 0.5, 0.65, 0.75, 0.23, offset(wheel, 3.49 * Math.cos(angle), 3.49 * Math.sin(angle), 0.15), fine, 1));
  }
  parts.push(print(facing.right(41.98, 7, 23), "REC LEVEL", 1.25, 10, "button-scarlet"));
  return parts;
}

function lid(): Piece[] {
  const edge = facing.top(0, 14.7, 0);
  const parts: Piece[] = [
    body(silver, roundRect(83.8, 74.5, 2.4, 2), 10.9, 14.7, {
      front: 1.75, back: 0.38, steps: 3,
    }, facing.top(0, 0, -4.95)),
    pushed("player-plate", roundRect(77, 69, 2, 2), 0.75, 0.3, facing.bottom(0, 10.95, -4), fine, 1),
  ];
  for (const [x, z, label, width] of [
    [-32, 28.6, "DISPLAY", 8], [-32, 30, "MENU", 6], [-19, 29.6, "- VOL +", 12],
    [4.65, 29.6, "CANCEL", 7], [24, 29.6, "T MARK", 7],
  ] as const) {
    parts.push(print(offset(edge, x, -z, 0.07), label, 1.05, width, black));
  }
  return parts;
}

export function sonyMzRh1(_lay?: Lay, state?: DeviceState): Doored {
  const well = roundRect(73.2, 69.2, 1.5, 2);
  const pieces: Piece[] = [
    bar(silver, 80, 4.5, 74, 1.6, place(1.8, 2.25, -5.1)),
    body("recorder-edge", roundRect(80, 74, 1.8, 2), 4.4, 10.6, {
      holes: [well], front: 0.35, steps: 2,
    }, facing.top(1.9, 0, -5.1)),
    pushed("player-bay", roundRect(73.2, 69.2, 1.5, 2), 0.45, 0.2, facing.top(1.9, 4.35, -5.1), fine, 1),
    ...sockets(), ...controls(), ...record(),
  ];
  const cover = lid();
  if (opens(state, "lid")) return { pieces, doors: [doorOf("sony-mz-rh1", "lid", state, { pieces: cover })] };
  return { pieces: [...pieces, ...cover] };
}
