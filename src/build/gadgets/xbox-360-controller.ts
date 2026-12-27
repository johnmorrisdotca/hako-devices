import type { DeviceState } from "../../moving.ts";
import { roundButton } from "../buttons.ts";
import type { Doored } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, circle, facing, type Piece, place, type Press, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { arms, button, dpad, letter } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { arch } from "./label-art-floppies.ts";
import { fitted } from "./organiser-parts.ts";
import { aaHolder, batteryBay } from "./xbox-360-battery.ts";
import { face, padShell, shoulders } from "./xbox-360-shell.ts";

const detail = { only: "mesh", weight: 0 } as const;
const white = "unit-white";
const grey = "rubber-grey";
const sides = [-1, 1] as const;
const top = (x: number, z: number, lift = 0) => facing.top(x, face(x, z) + lift, z);

// The stick collars grow out of the shell. The cap and the ball share the
// five directions of travel used by the Joy-Con, including the centre click.
function stick(x: number, z: number, side: -1 | 1): Piece[] {
  const name = side < 0 ? "l" : "r";
  const press: Press = { names: [`${name}-up`, `${name}-down`, `${name}-left`, `${name}-right`, `${name}3`], travel: 2.2, click: 0.85 };
  const y = face(x, z);
  const upright = place(x, y, z);
  const cap = facing.top(x, 57.3, z);
  return [
    turned(white, [[16.5, -3], [16, 0], [14.5, 3.1], [12.4, 5.5], [11, 6.4], [10.5, 6.3], [10.2, 3]], upright, { weight: 0.65, crease: 180, plain: true }, 32, 18),
    sheet("hole", circle(10.2, 28), top(x, z, 3), { ...detail, lift: 0.07 }),
    solid(grey, roundButton(9.55, 4, { dome: -0.85, edge: 1.45, seg: 18 }), cap, {
      press, weight: 0.7, plain: true, line: skin([atDepth(circle(9.55, 18), 0), atDepth(circle(9.55, 18), 4)]),
    }),
    sheet(grey, circle(9.5, 22), facing.bottom(x, 57.3, z), { ...detail, press, lift: 0 }),
    turned("plug-grey", [[9.3, 2.7], [9.4, 4.5], [8.8, 6.5], [6.8, 8.4], [4.5, 9.4], [4.5, 15]], upright, { ...detail, press }, 16),
    ...sides.flatMap(a => sides.map(b => solid("rubber-ash", roundButton(0.8, 0.35, { dome: 0.22, edge: 0.2, seg: 6 }),
      facing.top(x + a * 4.5, 60.7, z + b * 4.5), { ...detail, press }))),
  ];
}

function direction(): Piece[] {
  const [x, z] = [-24.5, -4.5];
  const press = arms();
  return [
    turned(white, [[17, -2], [16.4, 0], [15.5, 4], [14.6, 6.2], [13.7, 6.9], [12.7, 6.9], [12.4, 3]], place(x, face(x, z), z), { crease: 180, plain: true }, 32, 18),
    sheet("hole", circle(12.4), top(x, z, 3), { ...detail, lift: 0.06 }),
    ...dpad(grey, 22.7, 8.4, 2.7, top(x, z, 7.7), { gap: 0.15, dimple: 0, edge: 0.85, dip: 0 }),
    solid("rubber-ash", roundButton(11.9, 4.9, { edge: 0.9, seg: 24 }), top(x, z, 3), { press, weight: 0.45, plain: true }),
  ];
}

const buttons: readonly [string, Material, Material, number, number][] = [
  ["y", "pad-yellow", "buttercup-shade", 46, -39.5],
  ["b", "button-scarlet", "red-shade", 56.6, -28.5],
  ["a", "pad-green", "button-green-shade", 46, -17],
  ["x", "pad-blue", "pad-azure", 34.5, -28.5],
];

function controls(): Piece[] {
  const centre = top(0, -28.5);
  return [
    ...buttons.flatMap(([name, mat, ink, x, z]) => [
      ...button(name, 1.2, mat, 5.35, 3.2, top(x, z, -0.45), { dome: 0.75, edge: 1.1, seg: 16 }),
      letter(ink, name.toUpperCase(), 4.45, 0.7, top(x, z, 3.45), { ...detail, press: { names: [name], travel: 1.2 } }),
    ]),
    ...sides.flatMap(side => {
      const name = side < 0 ? "back" : "start";
      const at = top(side * 16.5, -28.5);
      return [
        sheet("hole", roundRect(8.7, 6.7, 3, 4), at, { ...detail, lift: 0.08 }),
        bar(white, 8, 6.1, 2.1, 2.9, at, { press: { names: [name], travel: 0.95 }, plain: true }),
        sheet("unit-shade", [[-1.4, -1.7], [1.8, 0], [-1.4, 1.7]], at.clone().multiply(place(0, 0, 2.12, 0, 0, side < 0 ? 180 : 0)),
          { ...detail, lift: 0.05, press: { names: [name], travel: 0.95 } }),
      ];
    }),
    // Four independent windows surround the unmarked guide key.
    solid("hole", layer(circle(9.7, 24), -1.4, 0.09), centre, { weight: 0.5, plain: true }),
    ...[0, 90, 180, 270].map(a => sheet("led-green", arch(0, 0, 8.1, 9.4, a + 4, a + 86, 8), centre, { ...detail, lift: 0.15 })),
    ...button("guide", 1.1, "stick-steel", 7.5, 1.3, centre, { dome: 2.7, edge: 0.7, gap: 0.4, seg: 18 }),
  ];
}

function sockets(): Piece[] {
  const rear = facing.back(0, 32.7, -42.3);
  const front = facing.front(0, 22.4, 18.65);
  return [
    solid("plug-grey", layer(roundRect(21, 6.4, 1.9, 3), 0, 1, [roundRect(19.5, 5, 1.5, 3)]), rear, detail),
    sheet("hole", roundRect(19.5, 5, 1.5, 3), rear, { ...detail, lift: 0.12 }),
    bar("pad-dove", 16.8, 1.5, 0.9, 0, rear.clone().multiply(place(0, 0.3, 0.15)), detail),
    ...button("sync", 0.7, white, 2.2, 1.2, facing.back(-15.5, 33, -42.8), { seg: 14, edge: 0.35 }),
    bar("plug-grey", 19.5, 5.2, 1.25, 1.3, front, { ...detail }),
    sheet("hole", circle(1.45, 14), front, { ...detail, lift: 1.32 }),
    ...sides.flatMap(side => [
      sheet("hole", roundRect(5, 2.7, 0.8, 2), facing.front(side * 5.2, 22.4, 19.9), { ...detail, lift: 0.07 }),
      ...[-1, 1].map(i => sheet("pad-gold", circle(0.45, 8), facing.front(side * 5.2 + i, 22.4, 19.9), { ...detail, lift: 0.12 })),
    ]),
  ];
}

export function xbox360Controller(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = {
    pieces: [...padShell(), ...shoulders(), ...sockets(), ...controls(), ...direction(),
      ...stick(-46, -28.5, -1), ...stick(22.5, -4.5, 1), ...batteryBay()],
  };
  const fittedState = state?.with?.battery === "xbox-360-aa-holder" ? { ...state, live: true, with: undefined } : state;
  fitted(model, place(0, 0, -11), aaHolder(), "battery", fittedState, "xbox-360-controller");
  for (const door of model.doors ?? []) {
    door.behind = true;
    door.pressed = state?.pressed;
  }
  return model;
}
