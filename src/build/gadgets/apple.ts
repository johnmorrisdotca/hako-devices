import type { Making } from "../doors.ts";
import { visionPro, soloBand, lightSeal, sealCushion, visionBattery, powerCable } from "./apple-vision-pro.ts";

export const APPLE_GADGETS: Readonly<Record<string, Making>> = {
  "apple-vision-pro": visionPro,
  "vision-pro-solo-knit-band": soloBand,
  "vision-pro-light-seal": lightSeal,
  "vision-pro-light-seal-cushion": sealCushion,
  "vision-pro-battery": visionBattery,
  "vision-pro-power-cable": powerCable,
};
