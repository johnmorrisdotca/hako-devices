// The round cells behind a machine's battery door: each a part of its own that stays in its trough until it is lifted out.
import { type DeviceState, placesOf, plugOf } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import { seated } from "../placing.ts";
import { moveAll } from "../solid.ts";
import { roundCell } from "./batteries.ts";

/** Lays the cells of `key` into its troughs, those that are not named for something else. */
export function loadCells(model: Doored, key: string, state?: DeviceState): void {
  for (const [name, slot] of Object.entries(placesOf(key))) {
    if (!name.startsWith("cell-") || state?.with?.[name] !== undefined) continue;
    const plug = plugOf(slot.takes[0]);
    if (!plug) continue;
    // fewer sides than the cell on its own: it is small in its machine
    const pieces = moveAll(seated(slot, plug), roundCell(slot.takes[0] === "aa-battery" ? "aa" : "aaa", 24).pieces);
    if (opens(state, name)) model.doors = [...(model.doors ?? []), { ...doorOf(key, name, state, { pieces }), behind: true }];
    else model.pieces = [...model.pieces, ...pieces.map((piece) => (piece.is === "solid" ? { ...piece, gives: name } : piece))];
  }
}
