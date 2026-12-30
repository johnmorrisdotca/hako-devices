// The pocket players and organisers, by their catalogue keys.
import type { Making } from "../doors.ts";
import { messagePad, messagePadDoor, messagePadPack, messagePadPen, messagePadPorts } from "./messagepad-original-model.ts";
import { palmCover, palmDoor, palmIII, palmStylus } from "./palm-iii.ts";
import { PALM_M, PALM_M_PARTS } from "./palm-m.ts";
import { CRYSTAL_GADGETS } from "./game-and-watch-crystal.ts";
import { visorEdge, visorNeo, visorPrism, visorPro } from "./handspring.ts";
import { LID_BAR_GADGETS } from "./lid-bars.ts";
import { TUNGSTEN_T_GADGETS } from "./tungsten-t.ts";
import { SIDEKICK_GADGETS } from "./sidekick.ts";
import { PALM_COLOUR_GADGETS, PALM_COLOUR_PARTS } from "./palm-colour.ts";
import { PALM_KEYS_GADGETS } from "./palm-keys.ts";
import { EMATE_GADGETS, EMATE_PARTS } from "./emate.ts";
import { pilot1000, pilotDoor, pilotMemory, pilotStylus } from "./pilot-1000.ts";
import { visorCover, visorDeluxe, visorDoor, visorProtector, visorStylus } from "./visor-deluxe.ts";
import { tpsL2, wm2 } from "./cassette-players.ts";
import { nano2005 } from "./players-pocket.ts";
import { shuffleFour, shuffleOne, shuffleThree, shuffleTwo } from "./players-shuffle.ts";
import { COLOUR_PRINTERS } from "./printers-colour.ts";
import { nokia3210 } from "./nokia-3210.ts";
import { nokia5110, nokia5110Battery } from "./nokia-5110.ts";
import { nokia3310, nokiaBack, nokiaBattery, nokiaFront } from "./nokia-3310.ts";
import { egg, eggChain, eggDoor, lr44 } from "./tamagotchi.ts";

export const POCKET_OBJECTS: Readonly<Record<string, Making>> = {
  ...PALM_M_PARTS,
  ...PALM_COLOUR_PARTS,
  ...EMATE_PARTS,
  "messagepad-stylus": messagePadPen,
  "messagepad-battery-door": messagePadDoor,
  "messagepad-battery-pack": messagePadPack,
  "messagepad-port-cover": messagePadPorts,
  "palm-iii-stylus": palmStylus,
  "palm-iii-battery-door": palmDoor,
  "palm-iii-cover": palmCover,
  "pilot-1000-stylus": pilotStylus,
  "pilot-1000-battery-door": pilotDoor,
  "pilot-1000-memory-door": pilotMemory,
  "visor-stylus": visorStylus,
  "visor-battery-door": visorDoor,
  "visor-springboard-cover": visorProtector,
  "visor-screen-cover": visorCover,
};

export const POCKET_GADGETS: Readonly<Record<string, Making>> = {
  "nokia-3210": nokia3210,
  "nokia-5110": nokia5110,
  "nokia-5110-battery": nokia5110Battery,
  "nokia-3310": nokia3310,
  "nokia-3310-front-cover": nokiaFront,
  "nokia-3310-back-cover": nokiaBack,
  "nokia-3310-battery": nokiaBattery,
  ...CRYSTAL_GADGETS,
  ...PALM_M,
  ...PALM_COLOUR_GADGETS,
  "visor-prism": visorPrism,
  "visor-neo": visorNeo,
  "visor-pro": visorPro,
  "visor-edge": visorEdge,
  ...SIDEKICK_GADGETS,
  ...COLOUR_PRINTERS,
  ...LID_BAR_GADGETS,
  ...TUNGSTEN_T_GADGETS,
  ...PALM_KEYS_GADGETS,
  ...EMATE_GADGETS,
  "bandai-tamagotchi": egg,
  "tamagotchi-chain": eggChain,
  "tamagotchi-battery-door": eggDoor,
  "tamagotchi-lr44": lr44,
  "messagepad-original-model": messagePad,
  "palm-iii": palmIII,
  "pilot-1000": pilot1000,
  "visor-deluxe": visorDeluxe,
  "sony-tps-l2": tpsL2,
  "sony-wm-2": wm2,
  "ipod-nano-1st-generation": nano2005,
  "ipod-shuffle-1st-generation": shuffleOne,
  "ipod-shuffle-2nd-generation": shuffleTwo,
  "ipod-shuffle-3rd-generation": shuffleThree,
  "ipod-shuffle-3rd-generation-late-2009": shuffleThree,
  "ipod-shuffle-4th-generation": shuffleFour,
  "ipod-shuffle-4th-generation-late-2012": shuffleFour,
  "ipod-shuffle-4th-generation-mid-2015": shuffleFour,
};
