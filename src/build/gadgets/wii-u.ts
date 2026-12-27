import type { Making } from "../doors.ts";
import { proCable } from "./wii-u-cables.ts";
import { proCell, proDoor, wiiPro } from "./wii-u-pro.ts";

export const WII_U: Record<string, Making> = {
  "wii-u-pro-battery": proCell,
  "wii-u-pro-cable": proCable,
};

export const WII_U_DRAFTS: Record<string, Making> = {
  "wii-u-pro-controller": wiiPro,
  "wii-u-pro-battery-door": proDoor,
};
