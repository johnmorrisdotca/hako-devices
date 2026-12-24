// The machines whose form is their own: a wedge, a hump, a keyboard of real keys. Each is described as data, by its catalogue key, and drawn by the pieces of build/desk.ts.
import type { DeviceState } from "../../moving.ts";
import type { DeskSpec } from "../desk.ts";
import { COMMODORE_64 } from "./commodore-64.ts";
import { GAME_BOY_DMG_01 } from "./game-boy-dmg-01.ts";
import { MEGA_DRIVE_MODEL_1 } from "./mega-drive-genesis-model-1.ts";
import { NINTENDO_64 } from "./nintendo-64.ts";
import { NINTENDO_64_CONTROLLER } from "./nintendo-64-controller.ts";
import { PLAYSTATION_SCPH_1000, playstationLive } from "./playstation-scph-1000.ts";
import { SUPER_NINTENDO_SNS_001 } from "./super-nintendo-entertainment-system-sns-001.ts";

export const SHAPED: Readonly<Record<string, DeskSpec>> = {
  "commodore-64": COMMODORE_64,
  "game-boy-dmg-01": GAME_BOY_DMG_01,
  "mega-drive-genesis-model-1": MEGA_DRIVE_MODEL_1,
  "nintendo-64": NINTENDO_64,
  "nintendo-64-controller": NINTENDO_64_CONTROLLER,
  "playstation-scph-1000": PLAYSTATION_SCPH_1000,
  "super-nintendo-entertainment-system-sns-001": SUPER_NINTENDO_SNS_001,
};

/** The machines with parts that move, as they are when they are doing something: the same machine with those parts as parts of their own, where the state says they are, and its inside. With no state a machine is its description above, unchanged. */
export const SHAPED_LIVE: Readonly<Record<string, (state: DeviceState) => DeskSpec>> = {
  "playstation-scph-1000": playstationLive,
};
