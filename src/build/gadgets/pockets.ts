// The pocket players and organisers, by their catalogue keys.
import type { Making } from "../doors.ts";
import { tpsL2, wm2 } from "./cassette-players.ts";

export const POCKET_GADGETS: Readonly<Record<string, Making>> = {
  "sony-tps-l2": tpsL2,
  "sony-wm-2": wm2,
};
