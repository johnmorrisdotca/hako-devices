// Single board computers, game consoles, trackpads and round speakers, with the later sisters of boxes drawn before.
import type { Making } from "../doors.ts";
import { bananaR1, bananaR2, bananaR64, bananaW2 } from "./banana-routers.ts";
import { beagleAhead, beagleBoneAi64 } from "./beagle-boards64.ts";
import { jetsonTk1 } from "./jetson-tk1.ts";
import { odyssey } from "./odyssey.ts";
import { picoWireless } from "./pico-w.ts";
import { neoPocket, neoPocketColour } from "./pocket.ts";
import { shieldTvPro } from "./shield-tv.ts";
import { ROUND_SPEAKERS } from "./speakers-round.ts";
import { swanCrystal, wonderSwan, wonderSwanColour } from "./swan.ts";
import { fz1, fz10 } from "./three-do.ts";
import { TRACKPADS } from "./trackpads.ts";
import { xbox360E, xbox360S } from "./xbox-360-later.ts";

/** The boards looked at from above, because their face is their top. */
export const LATER_FROM_ABOVE: readonly string[] = [
  "nvidia-jetson-tk1", "beagleboard-org-beaglev-ahead", "beagleboard-org-beaglebone-ai-64",
  "banana-pi-bpi-r1", "banana-pi-bpi-r2", "banana-pi-bpi-r64", "banana-pi-bpi-w2",
  "nvidia-shield-tv-2017", "rpi-pico-2-w",
];

export const LATER_GADGETS: Readonly<Record<string, Making>> = {
  "nvidia-jetson-tk1": jetsonTk1,
  "beagleboard-org-beaglev-ahead": beagleAhead,
  "beagleboard-org-beaglebone-ai-64": beagleBoneAi64,
  "banana-pi-bpi-r1": bananaR1,
  "banana-pi-bpi-r2": bananaR2,
  "banana-pi-bpi-r64": bananaR64,
  "banana-pi-bpi-w2": bananaW2,
  "xbox-360-s": xbox360S,
  "xbox-360-e": xbox360E,
  "3do-panasonic-fz-1": fz1,
  "3do-panasonic-fz-10": fz10,
  "neo-geo-pocket": neoPocket,
  "neo-geo-pocket-color": neoPocketColour,
  "wonderswan": wonderSwan,
  "wonderswan-color": wonderSwanColour,
  "swancrystal": swanCrystal,
  "magnavox-odyssey": odyssey,
  // the same case as the 2019 Pro, and the same board outline as the first Pico W
  "nvidia-shield-tv-2017": shieldTvPro,
  "rpi-pico-2-w": picoWireless,
  ...ROUND_SPEAKERS,
  ...TRACKPADS,
};
