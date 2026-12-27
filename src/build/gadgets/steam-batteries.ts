// The two AA cells lie along the handles, with the positive ends towards
// the player. Pushing the ejector inboard releases one cell at a time.
import { type DeviceState, openOf } from "../../moving.ts";
import { type Door, doorOf, opens } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import { seated } from "../placing.ts";
import { bar, circle, facing, type Gadget, moveAll, type Piece, place, pushed, rod, roundRect, sheet, skin, solid, wire } from "../solid.ts";
import { aaCell } from "./steam-accessories.ts";
import { fine, sides } from "./steam-controls.ts";
import { STEAM_PLACES, STEAM_PLUGS } from "../../steam-moving.ts";

const key = "steam-controller";
const slots = STEAM_PLACES[key];
// Cross sections run from the centre of the bridge out to the tips.
// Each row gives the distance from the centre and the two ends along Z.
type Section = [number, number, number];
const half: Section[] = [
  [0, -28, 19.5], [22, -28, 19.5], [28, -27.5, 19.6], [32, -26.2, 19.8],
  [36, -24.5, 21], [39, -24, 24], [42, -24.5, 26.5], [46, -26, 28],
  [50, -26.8, 28.2], [54, -26.6, 27.5], [57, -25, 25.5], [59, -22, 22.5],
  [60.5, -18, 18], [61, -13, 13],
];
const rim = (x: number) => 6 - 12 * (1 - Math.cos(Math.max(0, Math.abs(x) - 34) * Math.PI / 54));

// The paddle follows the same curl at both edges. Its travel is along
// the underside normal, with a little clearance left at full depression.
function paddle(s: number): Piece {
  const rows = half.slice(5, -1).map(([x, back, front]) => {
    const face = 6 - rim(x) + 0.3;
    const section = (z: number, height: number): Vec3 => [s * x, z, face + height];
    return [
      section(back + 1.5, 0), section(front - 1.5, 0),
      section(front - 2, 1.55), section(back + 2, 1.55),
    ];
  });
  const press = { names: [s < 0 ? "left-grip" : "right-grip"], travel: 1.05 };
  return solid("matte-black", skin(rows, 60), facing.bottom(0, 6, 0), { weight: 0.6, plain: true, press });
}

export function batteryCover(): Gadget {
  const sections = [...half.slice(1).reverse().map(([x, back, front]): Section => [-x, back, front]), ...half];
  const rows = sections.map(([x, back, front]): Vec3[] => {
    const y = rim(x);
    return [[x, y, back], [x, y, front], [x, y + 2.4, front], [x, y + 2.4, back]];
  });
  const plate = solid("plastic-char", skin(rows, 60), place(), { weight: 1.2, plain: true });
  const wings = sides.flatMap(s => [
    paddle(s),
    pushed("plastic-char", roundRect(3, 3.1, 0.4, 2), 4.8, 0.35, facing.bottom(s * 43, rim(43) + 6.8, 4), {
      ...fine, press: { names: [s < 0 ? "left-grip" : "right-grip"], travel: 1.05 },
    }, 1),
    ...[43, 48, 53].map(x => bar("plastic-black", 0.7, 2.8, 33, 0, place(x * s, rim(x) + 3.3, 0), fine)),
    bar("plastic-black", 5, 3.4, 1.3, 0.3, place(s * 12, 9, -27), fine, 1),
  ]);
  // The loose part rests with its outer face up. The plug frame turns
  // it back under the controller, with the hook at the release slider.
  return { pieces: moveAll(place(0, 16, 0, 180), [
    plate, ...wings,
    bar("plastic-black", 7.6, 7, 3, 0.4, place(0, 11.6, 18.2), { plain: true }, 1),
    bar("plastic-black", 7.6, 1.6, 2, 0.3, place(0, 14.5, 20.5), fine, 1),
  ]) };
}

function bay(exposed: boolean): Piece[] {
  const latch = facing.front(0, 23.4, 23.5);
  const release = { names: ["release"], travel: 1.4 };
  return [
    bar("plastic-black", 65, 6.6, 8, 1.1, place(0, 21.7, 17.5), fine, 1),
    pushed("hole", roundRect(15, 4.8, 1.1, 2), 2.3, 0.35, facing.front(0, 23.4, 21.3), fine, 1),
    pushed("plastic-char", roundRect(12.5, 3.5, 0.8, 2), 2.4, 0.52, latch, { press: release, weight: 0.45 }, 1),
    ...[-4, -2, 0, 2, 4].map(x => bar("plastic-grey", 0.52, 3, 0.52, 0.2, place(x, 23.4, 26.2), { ...fine, press: release }, 1)),
    sheet("plastic-char", roundRect(76, 45, 9, 4), facing.bottom(0, 27.8, -7), fine),
    ...sides.flatMap(s => [
      sheet("gold", roundRect(4.4, 7.2, 0.4, 2), facing.bottom(6.7 * s, 27.7, -25), fine),
      sheet("hole", circle(1.68, 12), facing.bottom(14 * s, 27.7, -25), fine),
      bar("plastic-black", 17.3, 10.7, 2, 0.6, place(s * 51, 19.9, -30.8), fine, 1),
      bar("plastic-black", 17.3, 10.7, 2, 0.6, place(s * 51, 19.9, 23.1), fine, 1),
      rod("steel", 2.75, 1.2, place(s * 51, 20.4, 21.9, 90), fine),
      wire("steel", Array.from({ length: 16 }, (_, i) => {
        const a = Math.PI * i / 3;
        return [51 * s + 3 * Math.cos(a), 20.4 + 3 * Math.sin(a), -29.7 + 0.1 * i];
      }), 0.5, fine, 18, 5),
      ...[-1, 1].map(k => bar("plastic-char", 1.3, 10.5, 48, 0, place(s * 51 + k * 8.1, 21.3, -4), fine)),
      pushed("plastic-grey", roundRect(8, 9, 1.5, 2), 4, 0.55, facing.bottom(s * 39, 21.5, -21), { ...fine, press: exposed ? { names: [s < 0 ? "eject-left" : "eject-right"], travel: 0.8 } : undefined }, 1),
      bar("hole", 4.2, 2, 6.6, 0.3, place(s * 41, 21.1, 0), fine, 1),
    ]),
  ];
}

export function batteries(state?: DeviceState): { pieces: Piece[]; doors: Door[] } {
  const lifted = openOf(state, "cell-1") || openOf(state, "cell-2");
  const pieces = bay(!!lifted || opens(state, "cover") || state?.with?.cover === "none");
  const doors: Door[] = [];
  const cover = doorOf(key, "cover", state, {
    pieces: moveAll(seated(slots.cover, STEAM_PLUGS["steam-controller-battery-cover"]), batteryCover().pieces),
  });
  // The door's own press node rides on the cover, including in a live
  // view. A cell that is lifted on its own first clears the cover.
  if (lifted && typeof state?.open !== "number") cover.open = 1;
  cover.behind = true;
  cover.pressed = state?.pressed ?? [];
  if (state?.with?.cover === undefined) {
    if (cover.open || state?.live) doors.push(cover);
    else pieces.push(...cover.pieces);
  }
  for (const name of ["cell-1", "cell-2"]) {
    if (state?.with?.[name] !== undefined) continue;
    const cell = doorOf(key, name, state, {
      pieces: moveAll(seated(slots[name], STEAM_PLUGS["steam-controller-aa-cell"]), aaCell().pieces),
    });
    cell.behind = true;
    if (openOf(state, name) || state?.live) doors.push(cell);
    else pieces.push(...cell.pieces);
  }
  return { pieces, doors };
}
