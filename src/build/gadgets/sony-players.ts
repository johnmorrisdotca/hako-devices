import type { Making } from "../doors.ts";
import { d50 } from "./sony-d-50.ts";
import { acD50, batteryCase, batteryDoor } from "./sony-player-power.ts";

export const SONY_PLAYERS: Record<string, Making> = {
  "sony-d-50": d50,
  "sony-ac-d50": acD50,
  "sony-ebp-9lc": batteryCase,
  "sony-ebp-9lc-door": batteryDoor,
};
