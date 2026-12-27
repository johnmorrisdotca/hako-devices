import type { Making } from "../doors.ts";
import { proController, proCover, proBattery, leftGrip, rightGrip } from "./switch-pro.ts";
import { wiiRemote, remoteDoor, wristStrap } from "./wii-remote.ts";
import { nunchuk } from "./wii-nunchuk.ts";
import { classicController } from "./wii-classic.ts";
export const NINTENDO_PADS: Record<string, Making> = {
  "nintendo-switch-pro-controller": proController,
  "switch-pro-rear-cover": proCover,
  "switch-pro-battery": proBattery,
  "switch-pro-left-grip": leftGrip,
  "switch-pro-right-grip": rightGrip,
  "wii-remote": wiiRemote,
  "wii-remote-battery-door": remoteDoor,
  "wii-remote-strap": wristStrap,
  "wii-nunchuk": nunchuk,
  "wii-classic-controller": classicController,
};
