import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { atari5200Case } from "./consoles-atari.ts";

export function atari5200TwoPort(_lay?: Lay, state?: DeviceState): Doored {
  const machine = atari5200Case([-78.4, 75.2]);
  if (!opens(state, "lid")) return machine;
  const isLid = (piece: (typeof machine.pieces)[number]) => piece.is === "solid" && piece.group === "lid";
  const lid = machine.pieces.filter(isLid);
  return {
    ...machine,
    pieces: machine.pieces.filter((piece) => !isLid(piece)),
    doors: [doorOf("atari-5200-two-port", "lid", state, { pieces: lid })],
  };
}
