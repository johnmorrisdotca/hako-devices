import { DRINK_WIRES } from "./drinks.ts";
// The cords of the wired devices: how long and how thick, and who says so. Pure data, and no three.js.
import { deviceByKey } from "./catalogue.ts";
import { APPLE_WIRES } from "./apple-moving.ts";
import { CABLE_WIRES } from "./cables-moving.ts";
import { CLASSIC_WIRES } from "./classic-moving.ts";
import { DUALSHOCK_WIRES } from "./dualshock-moving.ts";
import { IBOOK_WIRES } from "./ibook-moving.ts";
import { MINI_WIRES } from "./retro-minis-moving.ts";
import { EARPHONE_WIRES } from "./socket-places.ts";
import { STEAM_WIRES } from "./steam-moving.ts";
import { WII_U_WIRES } from "./wii-u-moving.ts";
import { ORIGINAL_WIRES } from "./xbox-original-moving.ts";

/** A cord's own numbers, in millimetres, each with the page that states it. A number nobody states is an estimate: its page is null, and it is never given as a fact. */
export interface WireFacts {
  length: number;
  lengthFrom: string | null;
  thick: number;
  thickFrom: string | null;
}
/** The NES, SNES and Nintendo 64 lengths are approximate, measured on one set of controllers. Their thicknesses are judged from photographs. */
export const WIRES: Readonly<Record<string, WireFacts>> = {
  ...DRINK_WIRES,
  ...APPLE_WIRES, ...EARPHONE_WIRES,
  "hasbro-lite-brite": { length: 1200, lengthFrom: null, thick: 4, thickFrom: null },
  ...DUALSHOCK_WIRES, ...ORIGINAL_WIRES, ...CABLE_WIRES,
  ...Object.fromEntries(Object.entries({ ...WII_U_WIRES, ...IBOOK_WIRES, ...STEAM_WIRES, ...MINI_WIRES, ...CLASSIC_WIRES }).filter(([key]) => deviceByKey(key))),
  "wii-classic-controller": { length: 900, lengthFrom: "https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/RVL-A-R-JPN.pdf#page=6", thick: 3.5, thickFrom: null },
  "nes-controller": { length: 2273, lengthFrom: "https://tasvideos.org/Forum/Posts/326288", thick: 4.2, thickFrom: null },
  "nintendo-64-controller": { length: 1880, lengthFrom: "https://tasvideos.org/Forum/Posts/326288", thick: 4, thickFrom: null },
  "snes-controller": { length: 2305, lengthFrom: "https://tasvideos.org/Forum/Posts/326288", thick: 4.4, thickFrom: null },
  // Owners remember two to three feet, so the length is an estimate.
  "super-famicom-controller": { length: 900, lengthFrom: null, thick: 4.4, thickFrom: null },
  // nobody states the keyboard cord's length: an estimate, of the wound cord as it lies slack, not pulled straight (a museum's own measures 686 mm as it lies)
  "amiga-1000-keyboard": { length: 760, lengthFrom: null, thick: 4.2, thickFrom: null },
  // 45 inches, in the museum's record of the mouse
  "amiga-1000-mouse": { length: 1140, lengthFrom: "https://www.computerhistory.org/collections/catalog/102735326", thick: 3.8, thickFrom: null },
  // nobody who made it, sold it or keeps one in a museum states the first pad's: owners and shops say from 0.9 to 2 m, so this is an estimate
  "playstation-controller": { length: 1200, lengthFrom: null, thick: 5, thickFrom: null },
  // 1.98 m, in a museum's record of the console and its pad with two sticks
  dualshock: { length: 1980, lengthFrom: "https://collections.vam.ac.uk/item/O231535/playstation-video-games-console-sony-computer-entertainment/", thick: 5, thickFrom: null },
  // 2 m, in an encyclopedia's article on the controller (a repair guide says 6 ft); the later white one's is 3 m
  "nintendo-gamecube-controller": { length: 2000, lengthFrom: "https://en.wikipedia.org/wiki/GameCube_controller", thick: 4, thickFrom: null },
  "dreamcast-controller": { length: 2000, lengthFrom: null, thick: 4.4, thickFrom: null },
  // the short cables of adapters, judged from photographs against their plugs
  "usb-ethernet-adapter": { length: 75, lengthFrom: null, thick: 2.4, thickFrom: null },
  "usb-c-hdmi-adapter": { length: 110, lengthFrom: null, thick: 3.6, thickFrom: null },
  "usb-c-hub": { length: 150, lengthFrom: null, thick: 4, thickFrom: null },
};
