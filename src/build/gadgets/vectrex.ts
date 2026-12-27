// GCE's North American HP 3000 of 1982, measured on the bare cabinet.
// The service manual gives 9¾ x 11½ x 14½ inches. The two rotary
// controls, catch and reset travel are estimates from the photographs.
import { type DeviceState, openOf } from "../../moving.ts";
import { type Door, doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { bar, facing, type Gadget, moveAll, type Piece, place, roundRect, sheet, stud, turned } from "../solid.ts";
import { button } from "./controllers.ts";
import { seam } from "./parts.ts";
import { base, rear } from "./vectrex-cabinet.ts";
import { panel } from "./vectrex-pad.ts";
import { sockets } from "./vectrex-ports.ts";
import { screen } from "./vectrex-screen.ts";
import { lead, storedLead, storedPanel } from "./vectrex-wire.ts";

export function vectrexController(lay?: Lay): Gadget {
  return { pieces: [...panel(), ...lead(lay)] };
}

const key = "vectrex";
const detail = { weight: 0, only: "mesh" } as const;

function controls(state: DeviceState | undefined) {
  const volume: Piece[] = [
    turned("plastic-black", [[5.5, 0], [5.5, 7], [7.8, 7.5], [7.8, 13], [7.1, 14]], place(36, 28, 61, 90), { weight: 0.65, plain: true }, 16, 8),
    seam([[0, 3.5], [0, 6.5]], 0.85, place(36, 28, 75), { mat: "console-mist", weight: 0.35 }),
  ];
  const brightness: Piece[] = [
    stud("plastic-black", 4.2, 2.5, 0.25, facing.back(55, 234, -143.55), detail, 12),
    seam([[-3.6, 0], [3.6, 0]], 0.8, facing.back(55, 234, -146.05), { ...detail, mat: "console-mist" }),
  ];
  const model = {
    pieces: [
      ...sockets(),
      stud("plastic-black", 8.6, 2, 0, place(15, 28, 61), detail, 12),
      ...button("reset", 1.6, "console-night", 6.7, 8, place(15, 28, 62.5), { edge: 0.8, seg: 14 }),
      // The central tongue holds the notch in the controller's underside.
      sheet("hole", roundRect(18, 7, 1.2, 2), place(0, 79, 115), detail),
      bar("plastic-black", 16, 7.6, 6.8, 0.5, place(0, 78.5, 115), { weight: 0.55, press: { names: ["release"], travel: 2.4 } }, 1),
    ] as Piece[],
    doors: [] as Door[],
  };
  for (const [name, pieces] of Object.entries({ volume, brightness })) {
    if (opens(state, name)) model.doors.push(doorOf(key, name, state, { pieces }));
    else model.pieces.push(...pieces);
  }
  return model;
}

export function vectrex(_lay?: Lay, state?: DeviceState): Doored {
  const model = controls(state);
  model.pieces.push(...screen(), ...rear(), ...base());
  if (state?.with?.storage === "none") return model;
  const pieces = moveAll(storedPanel, panel()).map((piece) => ({ ...piece, gives: "storage" }));
  if (opens(state, "storage")) {
    const door = doorOf(key, "storage", state, { pieces });
    door.pressed = state?.pressed;
    model.doors.push(door);
  } else model.pieces.push(...pieces);
  if (state?.wire !== "none") {
    model.pieces.push(...storedLead(openOf(state, "storage")));
  }
  return model;
}
