// The machines whose form is their own: a wedge, a hump, a keyboard of real keys. Each is described as data, by its catalogue key, and drawn by the pieces of build/desk.ts.
import type { DeviceState } from "../../moving.ts";
import type { DeskSpec } from "../desk.ts";
import { AMIGA_500 } from "./amiga-500.ts";
import { AMIGA_1200 } from "./amiga-1200.ts";
import { AMIGA_600 } from "./amiga-600.ts";
import { COMMODORE_64 } from "./commodore-64.ts";
import { COMMODORE_64C } from "./commodore-64c.ts";
import { COMMODORE_64_ULTIMATE } from "./commodore-64-ultimate.ts";
import { COMMODORE_64C_ULTIMATE } from "./commodore-64c-ultimate.ts";
import { COMMODORE_128 } from "./commodore-128.ts";
import { COMMODORE_PET_2001 } from "./commodore-pet-2001.ts";
import { COMMODORE_SX_64, COMMODORE_SX_64_KEYBOARD } from "./commodore-sx-64.ts";
import { COMMODORE_VIC_20 } from "./commodore-vic-20.ts";
import { GAME_BOY_DMG_01 } from "./game-boy-dmg-01.ts";
import { MEGA_DRIVE_MODEL_1 } from "./mega-drive-genesis-model-1.ts";
import { NINTENDO_64 } from "./nintendo-64.ts";
import { NINTENDO_64_CONTROLLER } from "./nintendo-64-controller.ts";
import { PLAYSTATION_SCPH_1000, playstationLive } from "./playstation-scph-1000.ts";
import { SUPER_NINTENDO_SNS_001, superNintendoLive } from "./super-nintendo-entertainment-system-sns-001.ts";
import { THEA1200 } from "./thea1200.ts";
import { THEC64 } from "./thec64.ts";

export const SHAPED: Readonly<Record<string, DeskSpec>> = {
  "amiga-500": AMIGA_500,
  "amiga-500-plus": AMIGA_500,
  "amiga-1200": AMIGA_1200,
  thea1200: THEA1200,
  "amiga-600": AMIGA_600,
  "commodore-64": COMMODORE_64,
  thec64: THEC64,
  "commodore-64c": COMMODORE_64C,
  "commodore-128": COMMODORE_128,
  "commodore-pet-2001": COMMODORE_PET_2001,
  "commodore-sx-64": COMMODORE_SX_64,
  "commodore-sx-64-keyboard": COMMODORE_SX_64_KEYBOARD,
  "commodore-vic-20": COMMODORE_VIC_20,
  "commodore-64c-ultimate": COMMODORE_64C_ULTIMATE,
  "commodore-64-ultimate": COMMODORE_64_ULTIMATE,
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
  "super-nintendo-entertainment-system-sns-001": superNintendoLive,
};
