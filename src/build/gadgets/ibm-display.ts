// 5151-001. IBM specifies a 12-inch green tube and two captive
// three-foot leads. The glass and the surround lean back together.
import { Vector3 } from "three";
import { displayPower, displaySeat, EARLY_WIRES, supply, videoSlot } from "../../early-computers-moving.ts";
import type { DeviceState, WireFacts } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import {
  across,
  atDepth,
  bar,
  cable,
  facing,
  type Piece,
  place,
  roundRect,
  sheet,
  skin,
  solid,
  surface,
  trailing,
  turned,
} from "../solid.ts";
import { layWire } from "../wire.ts";
import { powerEnd, videoEnd } from "./ibm-leads.ts";
import { seam, slats } from "./parts.ts";

const face = place(0, 144, 154, -9);
const at = (x: number, y: number, z: number) => face.clone().multiply(place(x, y, z));
const frame = "key-chalk";
const fine = { weight: 0, only: "mesh" } as const;

// The front and rear mouldings meet in the hairline just behind
// the surround. The two leads share a notch in the lower rear edge.
function cabinet(): Piece[] {
  const profile = filleted(
    [
      [-175, 11, 15],
      [-175, 255, 16],
      [-154, 270, 6],
      [90, 280, 9],
      [96, 272, 3],
      [137, 10, 3],
    ],
    3,
  );
  const casework = skin([across(profile, -190), across(profile, 190)], 40);
  const rim = roundRect(380, 265, 9, 3);
  const mouth = roundRect(326, 209, 10, 4);
  const edge = roundRect(378, 263, 8, 3);
  return [
    solid(frame, casework, place(), { weight: 1.4, crease: 52 }),
    bar("putty", 312, 7, 267, 2, place(0, 9, -8), { weight: 0.7 }, 1),
    ...[-145, 145].flatMap((x) => [-126, 112].map((z) => bar("rubber", 21, 6, 18, 2, place(x, 3, z), { weight: 0.45 }, 1))),
    solid(frame, skin([atDepth(rim, -42), atDepth(rim, -4), atDepth(edge, 0)], 42, [true, false]), face, { weight: 1.2, plain: true }),
    sheet(frame, edge, face, { holes: [mouth], lift: 0, weight: 0.7 }),
    ...[-1, 1].map((s) =>
      seam(
        [
          [42 * s, -129],
          [42 * s, 129],
        ],
        0.6,
        face.clone().multiply(place(s * 190, 0, 0, 0, 90 * s)),
        { weight: 0.35 },
      ),
    ),
    sheet("putty", mouth, at(0, 0, -15), { weight: 0.5, holes: [roundRect(258, 188, 7, 3).map(([x, y]) => [x - 29, y])] }),
    solid(
      "putty",
      surface(
        [mouth, roundRect(315, 198, 8, 4)].map((pts, i) => atDepth([...pts, pts[0]], -15 * i)),
        40,
      ),
      face,
      { weight: 0.55, plain: true },
    ),
    sheet("hole", roundRect(34, 14, 3, 2), facing.back(120, 15, -175), { weight: 0.5 }),
    ...[111, 129].map((x) =>
      turned(
        "rubber",
        [
          [6, 0],
          [5.2, 4],
          [4.5, 9],
        ],
        place(x, 15, -175, -90),
        { weight: 0.45 },
        12,
        8,
      ),
    ),
  ];
}

// A bank of fore-and-aft slots, divided across the top by the ribs.
function grille(fitted: boolean): Piece[] {
  const top = place(0, 276.7, -24, -87.9);
  return [
    slats("putty-shade", 48, 6.2, 3.4, 145, 0, top, { weight: 0.25, group: "grille", ...(fitted ? { only: "mesh" as const } : {}) }),
    ...(fitted ? [slats("putty-shade", 16, 18.6, 10, 145, 0, top, { only: "drawing", weight: 0.25, group: "grille" })] : []),
    ...Array.from({ length: 12 }, (_, i) =>
      sheet(frame, roundRect(296, 2.2, 0, 1), top.clone().multiply(place(0, 66 - i * 12, 0.12)), fine),
    ),
  ];
}

function glass(): Piece[] {
  const rows = [-1, -0.94, -0.8, -0.5, 0, 0.5, 0.8, 0.94, 1];
  const edge = (u: number, v: number): Vec3 => {
    const x = 121 * u * (1 - 0.024 * v * v);
    const y = 83 * v * (1 - 0.049 * u * u);
    return [x, y, -26 - 7 * u * u - 6 * v * v];
  };
  const screen = surface(
    rows.map((v) => rows.map((u) => edge(u, v))),
    50,
  );
  const ring = (w: number, h: number, r: number, z: number) => {
    const points = roundRect(w, h, r, 3);
    return atDepth([...points, points[0]], z);
  };
  const well = roundRect(258, 188, 7, 3);
  return [
    sheet("plastic-tan", well, at(-29, 0, -14.8), { weight: 0.6, holes: [roundRect(248, 178, 5, 3)] }),
    solid("key-stone", surface([ring(248, 178, 5, -14.8), ring(232, 158, 4, -41)]), at(-29, 0, 0), { weight: 0.5, plain: true }),
    sheet("hole", roundRect(247, 174, 4, 3), at(-29, 0, -42), fine),
    solid("unit-glass", screen, at(-29, 0, 0), {
      line: sheet("tube-glass", roundRect(237, 164, 6, 3), place(0, 0, -26)).mesh,
      weight: 0.9,
      plain: true,
    }),
    bar("plastic-tan", 5, 193, 9, 0.8, at(102, 0, -10), { weight: 0.45 }, 1),
  ];
}

function leads(fitted: boolean): Piece[] {
  const line = (power: boolean, run: WireFacts, port: readonly number[], x: number) => {
    // Lay the coiled slack on the desk, then bring both ends up to the
    // two sockets. The floor is lower by the height of the system unit.
    const floor = fitted ? displaySeat[1] : 0;
    const z = fitted ? port[2] - displaySeat[2] : -236;
    const plug = fitted ? place(port[0], port[1] - floor, z, 0, 0, power ? 0 : -90) : place(power ? 186 : -108, 12, z, 0, power ? 45 : -45);
    const end = new Vector3(0, 0, power ? -54 : -43).applyMatrix4(plug);
    const dir = new Vector3(0, 0, 1).transformDirection(plug);
    const path = layWire({
      ...run,
      from: [x, 15 + floor, -184],
      out: [0, -1],
      to: [end.x, end.y + floor, end.z],
      into: [dir.x, dir.z],
      coil: power ? [217, -352] : [-87, -354],
      radius: 56,
    });
    if (fitted && path.coil) {
      const { from, to, per, step } = path.coil;
      path.points = path.points.filter((_, i) => i <= from || i >= to || (i - from) % 2 === 0);
      path.coil = { from, to: from + (to - from) / 2, per: per / 2, step: 2 * step };
    }
    const wire = cable("wire-black", path, run.thick);
    return [{ ...wire, at: place(0, -floor, 0) }, ...trailing(power ? powerEnd(plug, true) : videoEnd(plug, true))];
  };
  return [...line(false, EARLY_WIRES["ibm-5151"], videoSlot, 111), ...line(true, displayPower, supply, 129)];
}

export function ibmDisplay(lay?: Lay, state?: DeviceState): Doored {
  const dial = (name: string, y: number, z: number) =>
    doorOf("ibm-5151", name, state, {
      pieces: [
        turned(
          "plastic-black",
          [
            [8, 0],
            [8, 11],
            [7, 12],
          ],
          place(143, y, z, 81),
          { weight: 0.6 },
          16,
          10,
        ),
        sheet("key-chalk", roundRect(2.4, 6, 0.4, 1), place(143, y + 5, z + 11.5, -9), { weight: 0.3 }),
      ],
    });
  return {
    pieces: [...cabinet(), ...grille(lay?.sunk === 0), ...glass(), ...leads(lay?.sunk === 0)],
    doors: [dial("contrast", 109, 154), dial("brightness", 81, 159)],
  };
}
