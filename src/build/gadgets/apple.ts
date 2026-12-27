import type { Making } from "../doors.ts";
import { visionPro, soloBand, lightSeal, sealCushion, visionBattery, powerCable } from "./apple-vision-pro.ts";

import { airPodsMax, airPodsMaxUSB, canopy, earCushion } from "./airpods-max.ts";

import { anniversaryMac, bassUnit, speakerGrille } from "./twentieth-anniversary-macintosh.ts";

export const APPLE_GADGETS: Readonly<Record<string, Making>> = {
  "twentieth-anniversary-macintosh": anniversaryMac,
  "tam-bass-unit": bassUnit,
  "tam-speaker-grille": speakerGrille,
  "airpods-max": airPodsMax,
  "apple-airpods-max-usb-c": airPodsMaxUSB,
  "airpods-max-headband": canopy,
  "airpods-max-cushion": earCushion,
  "apple-vision-pro": visionPro,
  "vision-pro-solo-knit-band": soloBand,
  "vision-pro-light-seal": lightSeal,
  "vision-pro-light-seal-cushion": sealCushion,
  "vision-pro-battery": visionBattery,
  "vision-pro-power-cable": powerCable,
};
