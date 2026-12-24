// The small machines described as solids, by their catalogue keys. Each is made when it is asked for.
import type { Lay } from "../placing.ts";
import type { Gadget } from "../solid.ts";
import { amiga1000, amigaKeyboard, amigaMouse } from "./amiga-1000.ts";
import { famicomCartridge, gameBoyCartridge, superFamicomCartridge } from "./cartridges.ts";
import { nintendo3ds, nintendoDs } from "./clamshells.ts";
import { intellivision } from "./consoles-american.ts";
import { atari5200, atari7800 } from "./consoles-atari.ts";
import { amigaCd32 } from "./consoles-commodore.ts";
import { famicom, nes } from "./consoles-early.ts";
import { xboxOne, xboxSlab, xboxTower } from "./consoles-modern.ts";
import { pcEngine, turboGrafx } from "./consoles-nec.ts";
import { superFamicom, wii } from "./consoles-nintendo.ts";
import { masterSystem, saturn } from "./consoles-sega.ts";
import { ps2, ps4 } from "./consoles-sony.ts";
import { famicomControllerOne, famicomControllerTwo } from "./controllers-famicom.ts";
import { nesController, snesController, superFamicomController } from "./controllers-nintendo.ts";
import { gameGear } from "./handhelds-wide.ts";
import { gameBoyColor, gameBoyPocket } from "./handhelds.ts";
import { plainCartridge, plainDisc } from "./media.ts";
import { macKeyboard, roundMouse } from "./pointing.ts";
import { kindle } from "./readers.ts";
import { chromecast } from "./streaming.ts";

export const GADGETS: Readonly<Record<string, (lay?: Lay) => Gadget>> = {
  "google-chromecast-1st-generation": chromecast,
  "macintosh-keyboard": macKeyboard,
  "apple-usb-mouse": roundMouse,
  "amazon-kindle": kindle,
  "nintendo-entertainment-system-nes-001": nes,
  "family-computer-famicom": famicom,
  "super-famicom": superFamicom,
  "xbox-one": xboxOne,
  "xbox-series-x": xboxTower,
  "xbox-series-s": xboxSlab,
  "wii-rvl-001": wii,
  "playstation-2-fat": ps2,
  "playstation-4-original": ps4,
  "game-boy-pocket-mgb-001": gameBoyPocket,
  "game-boy-color-cgb-001": gameBoyColor,
  "nintendo-ds-ntr-001": nintendoDs,
  "nintendo-3ds-ctr-001": nintendo3ds,
  "game-gear": gameGear,
  "master-system-original": masterSystem,
  "saturn-model-1": saturn,
  "pc-engine": pcEngine,
  "turbografx-16": turboGrafx,
  intellivision,
  "atari-5200-four-port": atari5200,
  "atari-7800": atari7800,
  "amiga-cd32": amigaCd32,
  "amiga-1000": amiga1000,
  "amiga-1000-keyboard": amigaKeyboard,
  "amiga-1000-mouse": amigaMouse,
  "nes-controller": nesController,
  "snes-controller": snesController,
  "super-famicom-controller": superFamicomController,
  "famicom-controller-1": famicomControllerOne,
  "famicom-controller-2": famicomControllerTwo,
  "super-famicom-cartridge": superFamicomCartridge,
  "game-boy-cartridge": gameBoyCartridge,
  "famicom-cartridge": famicomCartridge,
};

/** What goes into a place of a device and has no drawing of its own in the catalogue yet: built only where it is put. */
export const OBJECTS: Readonly<Record<string, (lay?: Lay) => Gadget>> = {
  "snes-cartridge": plainCartridge,
  "compact-disc": plainDisc,
};
