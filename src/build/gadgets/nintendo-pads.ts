import type { Making } from "../doors.ts";
import { proController, proCover, proBattery, leftGrip, rightGrip } from "./switch-pro.ts";
import { wiiRemote, remoteDoor, wristStrap } from "./wii-remote.ts";
import { nunchuk } from "./wii-nunchuk.ts";
import { classicController } from "./wii-classic.ts";
// The Switch Pro and its removable parts await a review of the sleeve joints.
export const SWITCH_PRO_DRAFTS: Record<string, Making> = {
  "nintendo-switch-pro-controller": proController,
  "switch-pro-rear-cover": proCover,
  "switch-pro-battery": proBattery,
  "switch-pro-left-grip": leftGrip,
  "switch-pro-right-grip": rightGrip,
};

export const NINTENDO_PADS: Record<string, Making> = {
  "wii-remote": wiiRemote,
  "wii-remote-battery-door": remoteDoor,
  "wii-remote-strap": wristStrap,
  "wii-classic-controller": classicController,
};

// The nose still needs a rounder transition into the palm rest.
export const WII_DRAFTS: Record<string, Making> = { "wii-nunchuk": nunchuk };
