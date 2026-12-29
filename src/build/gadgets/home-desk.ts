// The home computers, monitors, AirPorts, plainer boxes and the Surface Studio, gathered under their catalogue keys.
import type { Making } from "../doors.ts";
import { DISPLAY_GADGETS } from "./apple-displays.ts";
import { AIRPORTS } from "./airport.ts";
import { PLAIN_BOXES } from "./plain-boxes.ts";
import { HOME_COMPUTERS } from "./home-computers.ts";
import { APPLE_DISPLAYS } from "./apple-tube-displays.ts";
import { APPLE_EASEL_DISPLAYS } from "./apple-easel-displays.ts";
import { APPLE_TWOS } from "./apple-two.ts";
import { ROKUS } from "./roku.ts";
import { SURFACE_STUDIO } from "./surface-studio.ts";

export const HOME_DESK_GADGETS: Readonly<Record<string, Making>> = {
  ...AIRPORTS,
  ...PLAIN_BOXES,
  ...HOME_COMPUTERS,
  ...APPLE_DISPLAYS,
  ...APPLE_EASEL_DISPLAYS,
  ...APPLE_TWOS,
  ...SURFACE_STUDIO,
  ...ROKUS,
  ...DISPLAY_GADGETS,
};
