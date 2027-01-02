import { DRINK_GADGETS } from "./drinks.ts";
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
import { odroidC4, odroidH3, odroidM1, odroidN2L, odroidN2Plus } from "./odroid-boards.ts";
import { bananaD1, bananaG1, bananaM2, bananaM5Pro, beagleX15, orangeAiPro, pineA64, pocketBeagle, rockPro, unoQ } from "./more-boards.ts";
import { cmFourS } from "./compute-modules.ts";
import { jetsonTxOne, jetsonXavierNx } from "./jetson-modules.ts";
import { jetsonAgxXavier, simplyNucFanless } from "./fanless-boxes.ts";

/** The boards looked at from above, because their face is their top. */
export const LATER_FROM_ABOVE: readonly string[] = [
  "nvidia-jetson-tk1", "beagleboard-org-beaglev-ahead", "beagleboard-org-beaglebone-ai-64",
  "banana-pi-bpi-r1", "banana-pi-bpi-r2", "banana-pi-bpi-r64", "banana-pi-bpi-w2",
  "nvidia-shield-tv-2017", "rpi-pico-2-w",
  "odroid-c4", "odroid-h3", "odroid-m1", "odroid-n2l", "odroid-n2-plus", "banana-pi-bpi-d1",
  "banana-pi-bpi-g1", "banana-pi-bpi-m2", "banana-pi-bpi-m5-pro", "beagleboard-org-beagleboard-x15", "beagleboard-org-pocketbeagle", "orange-pi-aipro-20t",
  "pine64-pine-a64", "pine64-rockpro64", "arduino-uno-q", "rpi-cm4s", "nvidia-jetson-tx1", "nvidia-jetson-xavier-nx",
];

export const LATER_GADGETS: Readonly<Record<string, Making>> = {
  ...DRINK_GADGETS,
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
  "odroid-c4": odroidC4,
  "odroid-h3": odroidH3,
  "odroid-m1": odroidM1,
  "odroid-n2l": odroidN2L,
  "odroid-n2-plus": odroidN2Plus,
  "banana-pi-bpi-d1": bananaD1,
  "banana-pi-bpi-g1": bananaG1,
  "banana-pi-bpi-m2": bananaM2,
  "banana-pi-bpi-m5-pro": bananaM5Pro,
  "beagleboard-org-beagleboard-x15": beagleX15,
  "beagleboard-org-pocketbeagle": pocketBeagle,
  "orange-pi-aipro-20t": orangeAiPro,
  "pine64-pine-a64": pineA64,
  "pine64-rockpro64": rockPro,
  "arduino-uno-q": unoQ,
  "rpi-cm4s": cmFourS,
  "nvidia-jetson-tx1": jetsonTxOne,
  "nvidia-jetson-xavier-nx": jetsonXavierNx,
  "nvidia-jetson-agx-xavier": jetsonAgxXavier,
  "simplynuc-nuc7i3dnfe": simplyNucFanless,
  "simplynuc-nuc7i5dnfe": simplyNucFanless,
  "simplynuc-nuc7i7dnfe": simplyNucFanless,
  ...ROUND_SPEAKERS,
  ...TRACKPADS,
};
