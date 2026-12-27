// The two AA cells lie along the handles, with the spring ends towards
// the player. Pushing the ejector inboard releases one cell at a time.
import { type DeviceState, openOf } from "../../moving.ts";
import { type Door, doorOf, opens } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import { seated } from "../placing.ts";
import { bar, circle, facing, type Gadget, moveAll, type Piece, place, pushed, rod, roundRect, sheet, skin, solid, wire } from "../solid.ts";
import { aaCell } from "./steam-accessories.ts";
import { fine, sides } from "./steam-controls.ts";
import { both } from "./handhelds-wide.ts";
import { STEAM_PLACES, STEAM_PLUGS } from "../../steam-moving.ts";

const key = "steam-controller";
const slots = STEAM_PLACES[key];
const shell = both([
  [0, -25], [25, -25], [30, -24.2], [35, -21], [40, -14], [45, -12],
  [50, -12], [52.5, -10], [54, -5], [54.5, 16], [53, 21.5], [50, 24],
  [45, 25], [39, 22], [36, 19.4], [32, 18.7], [0, 18.7],
]);

// A flat bridge and two flexible wings roll around the battery pockets.
// Each wing carries its own switch post and ribs on the inside.
export function batteryCover(): Gadget {
  const rim = (x: number) => 6 - 5 * Math.max(0, (Math.abs(x) - 33) / 21) ** 1.6;
  const section = (offset: number, inset: number): Vec3[] => shell.map(([x, z]) =>
    [x * (1 - inset / 54), 6 + offset, z * (1 - inset / 25)]);
  const plate = solid("plastic-char", skin([section(0, 0.6), section(0.45, 0), section(2.1, 0), section(2.5, 0.55)], 65), place(), { weight: 1.2, plain: true });
  const positions = plate.mesh.getAttribute("position");
  for (let i = 0; i < positions.count; i++) {
    positions.setY(i, positions.getY(i) + rim(positions.getX(i)) - 6);
  }
  const paddles = sides.flatMap(s => {
    const at = facing.bottom(s * 44, 4.5, 5).multiply(place(0, 0, 0, 0, 0, 8 * s));
    const press = { names: [s < 0 ? "left-grip" : "right-grip"], travel: 1.05 };
    return [
      pushed("matte-black", roundRect(17.5, 30, 5.5, 3), 1.25, 0.45, at, { weight: 0.6, press }, 1),
      bar("plastic-char", 3, 4.8, 3.1, 0.4, place(s * 42, 8, 4), { ...fine, press }, 1),
      ...[39, 43, 47].map(x => bar("plastic-black", 0.7, 2.8, 25, 0, place(x * s, rim(x) + 3, 4), fine)),
      bar("plastic-black", 5, 3.4, 1.3, 0.3, place(s * 12, 9, -24), fine, 1),
    ];
  });
  return { pieces: [
    plate, ...paddles,
    bar("plastic-black", 7.6, 3.6, 3, 0.4, place(0, 9.8, 17.2), { plain: true }, 1),
    bar("plastic-black", 7.6, 1.6, 2, 0.3, place(0, 11.2, 19.5), fine, 1),
  ] };
}

function bay(): Piece[] {
  const latch = facing.front(0, 29.9, 23.5);
  const release = { names: ["release"], travel: 1.4 };
  return [
    sheet("hole", roundRect(15, 4.8, 1.1, 2), latch, fine),
    pushed("plastic-char", roundRect(12.5, 3.5, 0.8, 2), 2.4, 0.52, latch, { press: release, weight: 0.45 }, 1),
    ...[-4, -2, 0, 2, 4].map(x => bar("plastic-grey", 0.52, 3, 0.52, 0.2, place(x, 29.9, 26.2), { ...fine, press: release }, 1)),
    sheet("plastic-char", roundRect(76, 45, 9, 4), facing.bottom(0, 27.8, -7), fine),
    ...sides.flatMap(s => [
      sheet("gold", roundRect(4.4, 7.2, 0.4, 2), facing.bottom(6.7 * s, 27.7, -25), fine),
      sheet("hole", circle(1.68, 12), facing.bottom(14 * s, 27.7, -25), fine),
      bar("plastic-black", 17.3, 10.7, 2, 0.6, place(s * 51, 19.9, -30.7), fine, 1),
      bar("plastic-black", 17.3, 10.7, 2, 0.6, place(s * 51, 19.9, 22.6), fine, 1),
      rod("steel", 2.75, 1.2, place(s * 51, 20.4, -29.8, 90), fine),
      wire("steel", Array.from({ length: 16 }, (_, i) => {
        const a = Math.PI * i / 3;
        return [51 * s + 3 * Math.cos(a), 20.4 + 3 * Math.sin(a), 21.5 - 0.1 * i];
      }), 0.5, fine, 18, 5),
      ...[-1, 1].map(k => bar("plastic-char", 1.3, 10.5, 48, 0.4, place(s * 51 + k * 8.1, 21.3, -4), fine, 1)),
      pushed("plastic-grey", roundRect(8, 9, 1.5, 2), 4, 0.55, facing.bottom(s * 39, 23.5, -21), { ...fine, press: { names: [s < 0 ? "eject-left" : "eject-right"], travel: 1.65 } }, 1),
      bar("hole", 4.2, 2, 6.6, 0.3, place(s * 41, 21.1, 0), fine, 1),
    ]),
  ];
}

export function batteries(state?: DeviceState): { pieces: Piece[]; doors: Door[] } {
  const pieces = bay();
  const doors: Door[] = [];
  const cover = doorOf(key, "cover", state, {
    pieces: moveAll(seated(slots.cover, STEAM_PLUGS["steam-controller-battery-cover"]), batteryCover().pieces),
  });
  cover.behind = true;
  cover.pressed = state?.pressed ?? [];
  if (state?.with?.cover === undefined) {
    if (opens(state, "cover")) doors.push(cover);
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
