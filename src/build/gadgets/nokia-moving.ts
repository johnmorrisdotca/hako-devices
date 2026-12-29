import type { DeviceState } from "../../moving.ts";
import { SLIDERS } from "../../phone-moving.ts";
import { type Doored, doorOf, type Making, opens } from "../doors.ts";
import type { Piece } from "../solid.ts";
import { communicator, COMMUNICATOR_ROWS } from "./nokia-communicators.ts";
import { SLIDER_ROWS } from "./nokia-sliders.ts";


function make(key: string, state?: DeviceState): Doored {
  const slider = SLIDER_ROWS[key];
  const name = slider ? Object.keys(SLIDERS[key as keyof typeof SLIDERS])[0] : "lid";
  const visible = opens(state, name);
  const phone = slider ? slider() : communicator(key, visible);
  const hide = (piece: Piece): Piece =>
    !visible && piece.is === "solid" && piece.press && phone.covered?.(piece.at.elements[13])
      ? { ...piece, only: "mesh" } : piece;
  const fixed = phone.fixed.map(hide);
  const moving = phone.moving.map(hide);
  const door = doorOf(key, name, state, { pieces: moving });
  return {
    pieces: fixed,
    doors: [{ ...door, behind: phone.behind, pressed: state?.pressed ?? (state?.live ? [] : undefined) }],
  };
}

export const NOKIA_MOVING: Readonly<Record<string, Making>> = Object.fromEntries(
  [...Object.keys(SLIDER_ROWS), ...COMMUNICATOR_ROWS].map((key): [string, Making] => [key, (_lay, state) => make(key, state)]),
);
