// The pocket players and organisers, by their catalogue keys.
import type { Making } from "../doors.ts";
import { visorCover, visorDeluxe, visorDoor, visorProtector, visorStylus } from "./visor-deluxe.ts";
import { tpsL2, wm2 } from "./cassette-players.ts";
import { nano2005 } from "./players-pocket.ts";

export const POCKET_GADGETS: Readonly<Record<string, Making>> = {
  "visor-stylus": visorStylus,
  "visor-battery-door": visorDoor,
  "visor-springboard-cover": visorProtector,
  "visor-screen-cover": visorCover,
  "visor-deluxe": visorDeluxe,
  "sony-tps-l2": tpsL2,
  "sony-wm-2": wm2,
  "ipod-nano-1st-generation": nano2005,
};
