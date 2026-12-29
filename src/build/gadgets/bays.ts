// Round cells share the same place and travel, including when one is put back by name. They are drawn in the device and are not in its mesh: the view loads each cell's own model into its place.
import * as THREE from "three";
import { type DeviceState, openingsOf, openOf, placesOf, plugOf } from "../../moving.ts";
import { cellMake, ROUND_SIZES, roundSize } from "../../round-cells.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import { seated } from "../placing.ts";
import { type Gadget, moveAll, type Piece, place } from "../solid.ts";
import { BUTTON, buttonCell, roundCell } from "./batteries.ts";
import { brandedCell } from "./branded-cells.ts";

/** A cell's pieces for the drawing only, with the mark that says where its own model goes: `frame` is where the cell stands, `across` and `high` what it takes, and `under` the door that hides it. */
export function heldCell(pieces: readonly Piece[], key: string, frame: THREE.Matrix4, across: number, high: number, under?: string): Piece[] {
  const room = new THREE.CylinderGeometry(across / 2, across / 2, high, 24).translate(0, high / 2, 0);
  return [
    ...pieces.map((piece): Piece => (piece.is === "solid" ? { ...piece, held: {} } : piece)),
    { is: "solid", mat: "steel", mesh: room, at: frame, weight: 0, crease: 180, only: "mesh", held: { key, under } },
  ];
}

/** The coin cell that keeps a calculator's memory, standing on z = 0 behind the cover `under`. */
export function backupCell(kind: "cr2032" | "cr1616" | "sr44sw", under: string, state?: DeviceState): Gadget {
  const { across, high } = BUTTON[kind];
  return { pieces: heldCell(unseen(buttonCell(kind, 16).pieces, under, state), `${kind}-battery`, place(), across, high, under) };
}

/** Pieces left out of the drawing: behind a shut door the drawing only paints them over. */
export function unseen(pieces: readonly Piece[], under: string | undefined, state?: DeviceState): Piece[] {
  if (under === undefined || openOf(state, under) > 0 || state?.with?.[under] === "none") return [...pieces];
  return pieces.map((piece): Piece => (piece.is === "solid" ? { ...piece, only: "mesh" } : piece));
}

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
    const { across, high } = ROUND_SIZES[size];
    const pieces = heldCell(unseen(moveAll(frame, cell.pieces), slot.under, state), make === "plain" ? `${size}-battery` : `${make}-${size}`,
      // a cell on its own shows its print turned to the side it is first seen from, and in a place its print faces the front
      frame.clone().multiply(place(0, 0, 0, 0, -26, 0)), across, high, slot.under);
    if (openings[name] && opens(state, name)) {
      model.doors = [...(model.doors ?? []), { ...doorOf(key, name, state, { pieces }), behind: true }];
    } else {
      model.pieces = [...model.pieces, ...pieces];
    }
  }
}
