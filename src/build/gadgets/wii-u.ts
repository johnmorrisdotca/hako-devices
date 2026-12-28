import type { Making } from "../doors.ts";
import { gamePad, gameCell, gameDoor, gamePen } from "./wii-u-gamepad.ts";
import { gameCradle, gameStand } from "./wii-u-stands.ts";
import { coinCell, drawer, verticalStand, wiiU } from "./wii-u-console.ts";
import { wiiDisc } from "./wii-u-media.ts";
import { consoleAdapter, gameAdapter, proCable } from "./wii-u-cables.ts";
import { proCell, proDoor, wiiPro } from "./wii-u-pro.ts";

export const WII_U: Record<string, Making> = {
  "wii-u-coin-cell": coinCell,
  "wii-optical-disc": wiiDisc,
  "wii-u-pro-battery": proCell,
  "wii-u-pro-cable": proCable,
  "wii-u-stylus": gamePen,
  "wii-u-gamepad-door": gameDoor,
};

export const WII_U_DRAFTS: Record<string, Making> = {
  "wii-u": wiiU,
  "wii-u-vertical-stand": verticalStand,
  "wii-u-battery-drawer": drawer,
  "wii-u-ac-adapter": consoleAdapter,
  "wii-u-gamepad": gamePad,
  "wii-u-gamepad-battery": gameCell,
  "wii-u-gamepad-adapter": gameAdapter,
  "wii-u-gamepad-cradle": gameCradle,
  "wii-u-gamepad-stand": gameStand,
  "wii-u-pro-controller": wiiPro,
  "wii-u-pro-battery-door": proDoor,
};
