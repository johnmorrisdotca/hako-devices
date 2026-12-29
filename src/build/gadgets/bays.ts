// Round cells share the same place and travel, including when one is put back by name.
import { type DeviceState, openingsOf, placesOf, plugOf } from "../../moving.ts";
import { cellMake, roundSize } from "../../round-cells.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import { seated } from "../placing.ts";
import { moveAll, place } from "../solid.ts";
import { roundCell } from "./batteries.ts";
import { brandedCell } from "./branded-cells.ts";

export function loadCells(model: Doored, key: string, state?: DeviceState, offset?: Vec3): void {
  const openings = openingsOf(key);
  for (const [name, slot] of Object.entries(placesOf(key))) {
    const size = roundSize(slot.takes[0]);
    const chosen = state?.with?.[name];
    if (!size || (chosen && !slot.takes.includes(chosen))) continue;
    const plug = plugOf(`${size}-battery`);
    if (!plug) continue;
    // a cell behind a shut door is never seen
    if (slot.under && !opens(state, slot.under) && state?.with?.[slot.under] !== "none") continue;
    const make = cellMake(chosen, state?.cells);
    const cell = make === "plain" ? roundCell(size, 12) : brandedCell(make, size, true);
    const frame = seated(slot, plug);
    if (offset) frame.premultiply(place(-offset[0], -offset[1], -offset[2]));
    // The handles open on the back, across the direction in which the cells lie.
    if (slot.takes[0] === "steam-controller-aa-cell") frame.multiply(place(0, 0, 0, 0, 180, 0));
    const pieces = moveAll(frame, cell.pieces);
    if (openings[name] && opens(state, name)) {
      model.doors = [...(model.doors ?? []), { ...doorOf(key, name, state, { pieces }), behind: true }];
    } else {
      model.pieces = [...model.pieces, ...pieces];
    }
  }
}
