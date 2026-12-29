// What a device does besides standing there: it is picked up, things go into it, it opens, its keys go down. Data beside each device, with no three.js, for the build and for the element.
import { APPLE_OPENINGS, APPLE_PLACES, APPLE_PLUGS, APPLE_WIRES } from "./apple-moving.ts"; import { IBOOK_OPENINGS, IBOOK_PLACES, IBOOK_PLUGS, IBOOK_WIRES } from "./ibook-moving.ts"; import { QUICKTAKE_OPENINGS, QUICKTAKE_PLACES, QUICKTAKE_PLUGS } from "./quicktake-moving.ts"; import { CABLE_PLUGS, CABLE_WIRES } from "./cables-moving.ts";
import { deviceByKey } from "./catalogue.ts"; import { CAMERA_KEYS, CAMERA_OPENINGS, CAMERA_PLACES, CAMERA_PLUGS } from "./camera-moving.ts";
import { DUALSHOCK_PLACES, DUALSHOCK_PLUGS, DUALSHOCK_WIRES } from "./dualshock-moving.ts"; import { GADGET_PLACES, GADGET_PLUGS } from "./gadget-rows.ts";
import type { MachineTagId } from "./machine-tags.ts";
import { NINTENDO_OPENINGS, NINTENDO_PLACES, NINTENDO_PLUGS } from "./nintendo-movement.ts"; import { STEAM_OPENINGS, STEAM_PLACES, STEAM_PLUGS, STEAM_WIRES } from "./steam-moving.ts";
import { SURFACE_OPENINGS } from "./surface-moving.ts"; import { PRINTER_OPENINGS } from "./printer-moving.ts";
import { PAD_OPENINGS, PAD_PLACES, PAD_PLUGS } from "./nintendo-pads-moving.ts"; import { PLAYSTATION_OPENINGS, PLAYSTATION_PLACES, PLAYSTATION_PLUGS } from "./playstation-moving.ts";
import { POCKET_OPENINGS, POCKET_PLACES, POCKET_PLUGS } from "./pocket-moving.ts";
import { POWER_MAC_OPENINGS, POWER_MAC_PLACES, POWER_MAC_PLUGS } from "./power-mac-moving.ts";
import { type CellMake, ROUND_PACKS, ROUND_PLUGS, roundPlaces, roundSize } from "./round-cells.ts";
import { EARPHONE_PLUGS, EARPHONE_WIRES, SOCKET_HOSTS, socketPlaces } from "./socket-places.ts";
import { VECTREX_OPENINGS, VECTREX_PLACES, VECTREX_PLUGS, vectrexState } from "./vectrex-moving.ts";
import { WII_U_OPENINGS, WII_U_PLACES, WII_U_PLUGS, WII_U_WIRES } from "./wii-u-moving.ts";
import { XBOX_OPENINGS, XBOX_PLACES, XBOX_PLUGS } from "./xbox-moving.ts"; import { COMPUTER_OPENINGS, COMPUTER_PLACES } from "./computer-moving.ts";
import { ORIGINAL_OPENINGS, ORIGINAL_PLACES, ORIGINAL_PLUGS, ORIGINAL_WIRES } from "./xbox-original-moving.ts"; import { MINI_PLACES, MINI_PLUGS, MINI_WIRES } from "./retro-minis-moving.ts"; import { MEDIA_OPENINGS, MEDIA_PLACES } from "./media-moving.ts"; import { BAY_OPENINGS, BAY_PLACES, CELL_OPENINGS, CELL_PLACES, CELL_PLUGS } from "./cells-moving.ts"; import { CLASSIC_OPENINGS, CLASSIC_PLACES, CLASSIC_PLUGS, CLASSIC_WIRES } from "./classic-moving.ts"; import { NAS_OPENINGS } from "./nas-moving.ts"; import { PACK_OPENINGS, PACK_PLACES, PACK_PLUGS } from "./laptop-moving.ts"; import { PHONE_OPENINGS } from "./phone-moving.ts";
export { type Pressing, pressingOf } from "./pressings.ts";
/** The kinds of device a person holds in the hand, which a reader may turn nearly right round to see underneath. Everything else stands on a table and keeps its ground. */
export const HELD_KINDS: readonly MachineTagId[] = ["phone", "tablet", "pda", "pager", "handheld-console", "game-accessory", "e-reader", "calculator", "wearable", "music-player", "usb-stick", "usb-adapter", "security-key"];
/** Held in the hand too, though their kind is not: a mouse among the peripherals. */
export const HELD_KEYS: readonly string[] = ["apple-usb-mouse", "apple-lisa-mouse", "apple-macintosh-mouse", "apple-mouse-ii", "apple-mouse-iie", "apple-desktop-bus-mouse", "apple-desktop-bus-mouse-ii", "apple-pro-mouse", "apple-mighty-mouse", "apple-magic-mouse-1st-generation", "apple-magic-mouse-2nd-generation", "apple-magic-mouse-3rd-generation", "amiga-1000-mouse", "nintendo-switch", "nintendo-switch-lite", ...CAMERA_KEYS];
/** Whether a device is held in the hand. */
export const isHeld = (key: string): boolean => key === "apple-quicktake-100" || HELD_KEYS.includes(key) || (deviceByKey(key)?.tagIds.some((id) => HELD_KINDS.includes(id)) ?? false);
/** How far down the 3D view's camera may go, in degrees from straight above: nearly right round for what is held, and a little under the table's edge for what stands on it. */
export const lowestView = (held: boolean): number => (held ? 175 : 108);
/** A cord's own numbers, in millimetres, each with the page that states it. A number nobody states is an estimate: its page is null, and it is never given as a fact. */
export interface WireFacts {
  length: number;
  lengthFrom: string | null;
  thick: number;
  thickFrom: string | null;
}
/** The cords of the wired devices, by key. The first two lengths are one person's own measurements of his own controllers, which he calls approximate (6 ft 2 in and 7 ft 6.75 in); the thicknesses are judged from photographs. */
export const WIRES: Readonly<Record<string, WireFacts>> = {
  ...APPLE_WIRES, ...EARPHONE_WIRES,
  ...DUALSHOCK_WIRES, ...ORIGINAL_WIRES, ...CABLE_WIRES,
  ...Object.fromEntries(Object.entries({ ...WII_U_WIRES, ...IBOOK_WIRES, ...STEAM_WIRES, ...MINI_WIRES, ...CLASSIC_WIRES }).filter(([key]) => deviceByKey(key))),
  "wii-classic-controller": { length: 900, lengthFrom: "https://support.nintendo.com/jp/manual/wiiu/accessories/pdf/RVL-A-R-JPN.pdf#page=6", thick: 3.5, thickFrom: null },
  "nintendo-64-controller": { length: 1880, lengthFrom: "https://tasvideos.org/Forum/Posts/326288", thick: 4, thickFrom: null },
  "snes-controller": { length: 2305, lengthFrom: "https://tasvideos.org/Forum/Posts/326288", thick: 4.4, thickFrom: null },
  // nobody states the Japanese pad's: people who had one remember two to three feet, so this is an estimate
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
/** The ways a label can be shown. */
export const STICKERS = ["art", "plain", "none"] as const;
export type Sticker = (typeof STICKERS)[number];
/** The things with a label that comes off. */
export const STICKERED: readonly string[] = ["super-famicom-cartridge", "game-boy-cartridge", "famicom-cartridge", "nes-cartridge", "snes-cartridge", "nintendo-64-cartridge", "mega-drive-cartridge", "master-system-cartridge", "game-gear-cartridge", "atari-2600-cartridge", "game-boy-advance-cartridge", "compact-disc", "cd-r", "mini-cd", "video-cd", "dvd", "hd-dvd", "blu-ray-disc", "laserdisc", "gd-rom", "gamecube-game-disc", "wii-u-optical-disc", "wii-optical-disc", "vinyl-lp", "vinyl-single-7-inch", "shellac-78-rpm", "floppy-disk-3-5-inch", "floppy-disk-5-25-inch", "floppy-disk-8-inch", "famicom-disk-card", "zip-disk", "compact-floppy-3-inch", "playstation-memory-card", "playstation-2-memory-card", "gamecube-memory-card", "xbox-memory-unit", "sd-card", "microsd-card", "compactflash-card", "smartmedia-card", "memory-stick", "parallel-port-dongle", "minidisc", "umd", "hucard", "nintendo-ds-game-card", "nintendo-3ds-game-card", "nintendo-switch-game-card", "game-boy-color-cartridge", "intellivision-cartridge", "sg-1000-cartridge", "neo-geo-aes-cartridge", "neo-geo-pocket-cartridge", "virtual-boy-cartridge", "atari-5200-cartridge", "atari-7800-cartridge", "atari-jaguar-cartridge", "colecovision-cartridge", "vectrex-cartridge", "odyssey-2-cartridge", "channel-f-videocart", "commodore-64-cartridge", "playstation-vita-game-card", "compact-cassette", "vhs-cassette", "betamax-cassette", "video8-cassette", "minidv-cassette", "dat-cassette", "microcassette", "digital-compact-cassette", "elcaset", "eight-track-cartridge", "dimm-ddr4", "so-dimm-ddr4", "simm-30-pin", "simm-72-pin", "dimm-sdram", "dimm-ddr", "dimm-ddr2", "dimm-ddr3", "dimm-ddr5", "so-dimm-ddr5", "rimm-rdram", "dimm-heat-spreader", "m-2-ssd-2280", "m-2-ssd-2230", "ssd-2-5-inch", "xd-picture-card"];
export const hasSticker = (key: string): boolean => STICKERED.includes(key);
/** What a device is doing, besides standing there shut and empty with its wire on. Everything left out is as it is when nothing is said. */
export interface DeviceState {
  cells?: CellMake; // A named cell in a place takes priority.
  /** How far what opens is open, from 0 (shut) to 1: one number for a device with one such part, or a number for each part's name. */
  open?: number | Readonly<Record<string, number>>;
  /** The keys, buttons and switches that are held down, by name. */
  pressed?: readonly string[];
  /** What is in the device's places: a place's name and the key of the object in it, or "none" to leave it empty also of what the device has there from the start. */
  with?: Readonly<Record<string, string>>;
  /** The cord of a wired device: "full", or "none" to show it clean, with only the sleeve where its wire begins. */
  wire?: "full" | "none";
  /** The label of a cartridge, a disc or a card: "art", our own picture, which is what it has when nothing is said; "plain", an empty one; or "none", with the bare recess it lies in. */
  sticker?: Sticker;
  /** The colour of a plain label, as #rrggbb. */
  stickerColour?: string;
  /** Built with every part that moves as a part of its own and its inside drawn, even while it is shut and nothing is pressed, so that a view can move them without building it again. */
  live?: boolean;
}
/** How far a part of a device is open in a state, from 0 to 1. One number is for every part that opens. */
export function openOf(state: DeviceState | undefined, name: string): number {
  const open = typeof state?.open === "number" ? state.open : (state?.open?.[name] ?? 0);
  return Number.isFinite(open) ? Math.min(1, Math.max(0, open)) : 0;
}
/** A state with everything that says nothing taken out, or undefined when nothing is left: shut, nothing pressed, nothing in its places, the wire and the label on. A device in that state is built exactly as one with no state at all. */
export function stateOf(state: DeviceState | null | undefined): DeviceState | undefined {
  if (!state) return undefined;
  const out: { -readonly [K in keyof DeviceState]: DeviceState[K] } = {};
  if (typeof state.open === "number" ? state.open > 0 : state.open && Object.values(state.open).some((value) => value > 0)) out.open = state.open;
  if (state.pressed?.length) out.pressed = state.pressed;
  if (state.with && Object.keys(state.with).length) out.with = state.with;
  if (state.cells === "plain" || state.cells === "energizer") out.cells = state.cells;
  if (state.wire === "none") out.wire = "none";
  if (state.sticker === "plain" || state.sticker === "none") out.sticker = state.sticker;
  if (state.sticker === "plain" && state.stickerColour) out.stickerColour = state.stickerColour;
  if (state.live) out.live = true;
  return Object.keys(out).length ? out : undefined;
}
/** The kinds of sound a moving part makes, one for each kind of part. */
export type SoundKind = "rubber-key" | "click-key" | "flat-key" | "desk-key" | "spring-key" | "tactile-key" | "dome-key" | "laptop-key" | "thin-key" | "old-laptop-key" | "metal-board-key" | "thumb-key" | "phone-key" | "metal-pad-key" | "calculator-key" | "old-mouse" | "shell-mouse" | "quiet-mouse" | "trackpad" | "office-mouse" | "ball-roll" | "mouse-button" | "wheel" | "pad-button" | "slide-switch" | "lid" | "cartridge" | "plug" | "disc" | "tray" | "tape-key" | "flip" | "laptop-lid" | "card-click" | "memory-clip" | "battery-door" | "stylus" | "magnet" | "usb-plug" | "floppy" | "player-wheel" | "player-select" | "scroll-tick";
type Triple = readonly [number, number, number];
/** Where two things meet, in the millimetres of the one that says it (from the middle of its foot): the point, the way in, and which way is up. The way in and the way up are at right angles and one long. */
export interface Join {
  at: Triple;
  into: Triple;
  up: Triple;
}
/** A place on a device that an object goes into. */
export interface Place extends Join {
  /** The keys of the objects that fit it. */
  takes: readonly string[];
  /** For an object on a wire, whose plug goes in here: where the object itself lies on the table ([x, z] of its middle and its turn in degrees), and the middle of the coil its wire makes on the way. */
  rest?: { at: readonly [number, number]; turn: number; coil: readonly [number, number] };
  /** How much of the object is inside the device once it is in, in millimetres along the way in. */
  depth?: number;
  /** The device has an object of its own there from the start, which is left out when something else, or "none", is named for the place. */
  own?: boolean;
  refit?: boolean; // Returning the original part uses the host's moving assembly.
  /** A plugged-in controller can respond to presses on the host. */
  controls?: boolean;
  /** On the device's back, or on the side away from the eye of the drawing, which looks at its front and its right: the drawing paints what is in the place first, and the device over it. */
  behind?: boolean;
  /** The cord of what is in the place runs under or behind the device: the drawing paints that cord first, and the device over it. */
  tucked?: boolean;
  /** A slot loader encloses its contents even with the other covers open. */
  enclosed?: boolean;
  /** The part that covers the place while it is shut. */
  under?: string;
  /** The host builds the guest into its moving panel at the shut position. */
  carried?: boolean;
  /** That part has a window: what is in the place shows through it while it is shut. */
  window?: boolean;
  /** The part that something in the place holds open: a door over a slot, for as long as a cartridge stands in it. */
  holds?: string;
  sound?: SoundKind;
}
/** A part that opens. It turns about a hinge: a point, the axis it turns round (one long), and the degrees it has turned when it is fully open. An angle nobody states is an estimate: its page is null. */
export interface Opening {
  hinge: { at: Triple; axis: Triple };
  angle: number;
  angleFrom: string | null;
  /** Travel in millimetres. With a nonzero angle the part first tips free of its catch, then slides. */
  slide?: Triple;
  /** A sliding cover can lift away after its short run along the case. */
  lift?: Triple;
  /** The catch depressed before the cover slides or tips. */
  release?: string;
  /** The cover that must clear this part first. */
  after?: string;
  sound?: SoundKind;
}
export function openingTravel(open: number, combined: boolean, release?: string) {
  if (!combined) return [open, open];
  const turn = release ? Math.max(0, (open - 0.1) / 0.15) : 4 * open;
  return [Math.min(1, turn), Math.max(0, (4 * open - 1) / 3)];
}
/** A sliding catch goes down first, stays down along the rail and springs back as the cover lifts. */
export function coverTravel(open: number) {
  const slide = Math.min(1, Math.max(0, (open - 0.1) / 0.2));
  const lift = Math.max(0, (open - 0.3) / 0.7);
  return { slide, lift, release: Math.min(1, 10 * open, 10 * (1 - lift)) };
}
/** The point of an object that goes into a place. `wired` says the point is on its plug, in the plug's own millimetres (the plug's shoulder at 0, its nose towards +z), and that the object itself stays outside on its wire. */
export interface Plug extends Join {
  wired?: boolean;
}
const PLACES: Readonly<Record<string, Readonly<Record<string, Place>>>> = {
  ...NINTENDO_PLACES, ...PAD_PLACES, ...WII_U_PLACES, ...STEAM_PLACES,
  ...PLAYSTATION_PLACES, ...COMPUTER_PLACES,
  ...DUALSHOCK_PLACES,
  ...POWER_MAC_PLACES, ...XBOX_PLACES, ...ORIGINAL_PLACES, ...APPLE_PLACES, ...IBOOK_PLACES, ...QUICKTAKE_PLACES,
  ...POCKET_PLACES, ...VECTREX_PLACES, ...MEDIA_PLACES, ...CELL_PLACES, ...PACK_PLACES, ...CAMERA_PLACES,
  "messagepad-original-model": {
    stylus: { at: [52.6,45,-8.5], into: [0,-1,0], up: [0,0,1], takes: ["messagepad-stylus"], own: true, sound: "stylus" },
    battery: { at: [-14.5,0,-17], into: [0,0,1], up: [0,1,0], takes: ["messagepad-battery-door"], own: true, behind: true, sound: "battery-door" },
    pack: { at: [-14.5,4,-16.3], into: [0,0,1], up: [0,1,0], takes: ["messagepad-battery-pack"], under: "battery", own: true, behind: true, sound: "plug" },
    ports: { at: [46.5,5,-8.5], into: [-1,0,0], up: [0,1,0], takes: ["messagepad-port-cover"], own: true, sound: "plug" },
  },
  "palm-iii": {
    stylus: { at: [34.4,15,-10.8], into: [0,-1,0], up: [0,0,1], takes: ["palm-iii-stylus"], own: true, behind: true, sound: "stylus" },
    battery: { at: [0,16,-14.5], into: [0,0,1], up: [0,1,0], takes: ["palm-iii-battery-door"], own: true, behind: true, sound: "battery-door" },
    cover: { at: [0,1,1.5], into: [0,0,-1], up: [0,1,0], takes: ["palm-iii-cover"], own: true, sound: "plug" },
  },
  "pilot-1000": {
    stylus: { at: [36.5,17.6,-8.5], into: [0,-1,0], up: [0,0,1], takes: ["pilot-1000-stylus"], depth: 102.4, own: true, sound: "stylus" },
    battery: { at: [-13,21,-16.5], into: [1,0,0], up: [0,1,0], takes: ["pilot-1000-battery-door"], own: true, behind: true, sound: "battery-door" },
    memory: { at: [0.4,72,-16.5], into: [0,-1,0], up: [0,0,1], takes: ["pilot-1000-memory-door"], own: true, behind: true, sound: "plug" },
  },
  "visor-deluxe": {
    stylus: { at: [33.6,16,-12.9], into: [0,-1,0], up: [0,0,1], takes: ["visor-stylus"], own: true, behind: true, sound: "stylus" },
    battery: { at: [0,5,-17.8], into: [0,0,1], up: [0,1,0], takes: ["visor-battery-door"], own: true, behind: true, sound: "battery-door" },
    springboard: { at: [0,76,-17.8], into: [0,-1,0], up: [0,0,1], takes: ["visor-springboard-cover"], own: true, behind: true, sound: "plug" },
    cover: { at: [0,0,2.7], into: [0,0,-1], up: [0,1,0], takes: ["visor-screen-cover"], sound: "plug" },
  },
  // each socket's own middle on the front of its raised deck, 22 mm over the table; the slot across the ridge, where a cartridge stands with its label to the front
  "super-nintendo-entertainment-system-sns-001": {
    "controller-1": { at: [-42, 22, 124], into: [0, 0, -1], up: [0, 1, 0], takes: ["snes-controller"], rest: { at: [-78, 262], turn: 8, coil: [-150, 176] }, sound: "plug" },
    "controller-2": { at: [43, 22, 124], into: [0, 0, -1], up: [0, 1, 0], takes: ["snes-controller"], rest: { at: [92, 262], turn: -8, coil: [164, 176] }, sound: "plug" },
    cartridge: { at: [0, 71.2, -29.6], into: [0, -1, 0], up: [0, 0, 1], takes: ["snes-cartridge"], depth: 24, holds: "door", sound: "cartridge" },
  },

  // a disc lies on the hub in the middle of the well, its printed side up, under the lid
  "playstation-scph-1000": {
    disc: { at: [0, 50.6, 4.5], into: [0, -1, 0], up: [0, 0, 1], takes: ["compact-disc"], under: "lid", sound: "disc" },
    "controller-1": { at: [-33, 21.5, 94], into: [0, 0, -1], up: [0, 1, 0], takes: ["playstation-controller", "dualshock"], rest: { at: [-84, 281], turn: 8, coil: [-178, 150] }, sound: "plug" },
    "controller-2": { at: [33, 21.5, 94], into: [0, 0, -1], up: [0, 1, 0], takes: ["playstation-controller", "dualshock"], rest: { at: [84, 281], turn: -8, coil: [178, 150] }, sound: "plug" },
    // a memory card lies in the slot over each controller's socket, its label up; how far in it goes is judged from photographs
    "memory-card-1": { at: [-33, 34.5, 94], into: [0, 0, -1], up: [0, 1, 0], takes: ["playstation-memory-card"], depth: 26.5, sound: "cartridge" },
    "memory-card-2": { at: [33, 34.5, 94], into: [0, 0, -1], up: [0, 1, 0], takes: ["playstation-memory-card"], depth: 26.5, sound: "cartridge" },
  },

  // a small disc lies on the hub under the lid; each controller lies on the table before the console, its plug in one of the four sockets. A memory card goes into each of the two slots under the sockets, its label up, 25 mm deep (how deep is judged: nobody states it)
  "nintendo-gamecube": {
    disc: { at: [0, 93, 5.5], into: [0, -1, 0], up: [0, 0, 1], takes: ["gamecube-game-disc"], under: "lid", sound: "disc" },
    "memory-card-1": { at: [-34.5, 33, 80.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["gamecube-memory-card"], depth: 25, sound: "cartridge" },
    "memory-card-2": { at: [21.5, 33, 80.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["gamecube-memory-card"], depth: 25, sound: "cartridge" },
    "controller-1": { at: [-48.5, 61.5, 80.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["nintendo-gamecube-controller"], rest: { at: [-265, 200], turn: 22, coil: [-330, 40] }, sound: "plug" },
    "controller-2": { at: [-20.5, 61.5, 80.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["nintendo-gamecube-controller"], rest: { at: [-95, 245], turn: 8, coil: [-180, 120] }, sound: "plug" },
    "controller-3": { at: [7.5, 61.5, 80.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["nintendo-gamecube-controller"], rest: { at: [80, 245], turn: -8, coil: [165, 120] }, sound: "plug" },
    "controller-4": { at: [35.5, 61.5, 80.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["nintendo-gamecube-controller"], rest: { at: [250, 200], turn: -22, coil: [335, 40] }, sound: "plug" },
  },
  // the disc lies on the hub under the lid; each controller lies on the table before the console, its plug in one of the four sockets, and its cord, which leaves it at the player's end, comes round to the console
  dreamcast: {
    disc: { at: [0, 64.7, 0], into: [0, -1, 0], up: [0, 0, 1], takes: ["gd-rom"], under: "lid", sound: "disc" },
    "controller-1": { at: [-49.5, 24.5, 96.8], into: [0, 0, -1], up: [0, 1, 0], takes: ["dreamcast-controller"], rest: { at: [-330, 235], turn: 12, coil: [-235, 300] }, sound: "plug" },
    "controller-2": { at: [-19.5, 24.5, 96.8], into: [0, 0, -1], up: [0, 1, 0], takes: ["dreamcast-controller"], rest: { at: [-115, 300], turn: 6, coil: [-12, 400] }, sound: "plug" },
    "controller-3": { at: [10.5, 24.5, 96.8], into: [0, 0, -1], up: [0, 1, 0], takes: ["dreamcast-controller"], rest: { at: [115, 300], turn: -6, coil: [40, 480] }, sound: "plug" },
    "controller-4": { at: [40.5, 24.5, 96.8], into: [0, 0, -1], up: [0, 1, 0], takes: ["dreamcast-controller"], rest: { at: [330, 235], turn: -12, coil: [235, 300] }, sound: "plug" },
  },
  // a cartridge stands in the door of a console with its label to the front, and in the back of a handheld with its label outwards
  "super-famicom": {
    cartridge: { at: [0, 58.4, -18.2], into: [0, -1, 0], up: [0, 0, 1], takes: ["super-famicom-cartridge"], depth: 24, holds: "door", sound: "cartridge" },
  },
  // here it lies on its back in the bay behind the flap, its label up and its top to the front, and the flap shuts over it
  "nintendo-entertainment-system-nes-001": {
    cartridge: { at: [-19.5, 67, 69], into: [0, 0, -1], up: [0, 1, 0], takes: ["nes-cartridge"], depth: 114, under: "door", sound: "cartridge" },
  },
  "nintendo-64": {
    cartridge: { at: [0, 72.4, -24], into: [0, -1, 0], up: [0, 0, 1], takes: ["nintendo-64-cartridge"], depth: 22, sound: "cartridge" },
  },
  "family-computer-famicom": {
    cartridge: { at: [0, 38, -31.2], into: [0, -1, 0], up: [0, 0, 1], takes: ["famicom-cartridge"], depth: 17, holds: "door", sound: "cartridge" },
  },
  "mega-drive-genesis-model-1": {
    cartridge: { at: [0, 63, -33], into: [0, -1, 0], up: [0, 0, 1], takes: ["mega-drive-cartridge"], depth: 30, sound: "cartridge" },
  },
  "master-system-original": {
    cartridge: { at: [65, 66.8, -33.8], into: [0, -1, 0], up: [0, 0, 1], takes: ["master-system-cartridge"], depth: 22, sound: "cartridge" },
  },
  // The plug is 43 mm from the open end. With 21 mm in the well its plug stands 22 mm out along the panel normal.
  "atari-2600-four-switch": {
    cartridge: { at: [0, 85.0526, -32], into: [0, -0.8660254, -0.5], up: [0, -0.5, 0.8660254], takes: ["atari-2600-cartridge"], depth: 21, sound: "cartridge" },
  },
  "playstation-2-fat": {
    "memory-card-1": { at: [-108.4, 61.6, 88.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["playstation-2-memory-card", "playstation-memory-card"], depth: 26.5, sound: "cartridge" },
    "memory-card-2": { at: [-56, 61.6, 88.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["playstation-2-memory-card", "playstation-memory-card"], depth: 26.5, sound: "cartridge" },
  },
  // the cap over the plug of the card that is a small console
  "dreamcast-controller": {
    "memory-unit-1": { at: [0, 59, -0.9], into: [0, 0, 1], up: [0, 1, 0], takes: ["dreamcast-vmu"], depth: 76, sound: "plug" },
    "memory-unit-2": { at: [0, 38.6, -0.9], into: [0, 0, 1], up: [0, 1, 0], takes: ["dreamcast-vmu"], depth: 76, behind: true, sound: "plug" },
  },
  "dreamcast-vmu": {
    cap: { at: [0, 68.15, 0], into: [0, -1, 0], up: [0, 0, 1], takes: ["dreamcast-vmu-cap"], own: true, sound: "plug" },
  },
  "usb-flash-drive": {
    cap: { at: [13.75, 4.5, 0], into: [-1, 0, 0], up: [0, 1, 0], takes: ["usb-flash-drive-cap"], own: true, sound: "plug" },
  },
  // cards lie in the slots with their label up
  "usb-c-hub": {
    "sd-card": { at: [3, 6.5, 21], into: [0, 0, -1], up: [0, 1, 0], takes: ["sd-card"], depth: 24, sound: "card-click" },
    "microsd-card": { at: [29, 6.5, 21], into: [0, 0, -1], up: [0, 1, 0], takes: ["microsd-card"], depth: 11, sound: "card-click" },
  },
  "usb-card-reader": {
    "compactflash-card": { at: [-26, 11.6, 28.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["compactflash-card"], depth: 24, sound: "card-click" },
    "sd-card": { at: [23.5, 11.8, 28.5], into: [0, 0, -1], up: [0, 1, 0], takes: ["sd-card"], depth: 24, sound: "card-click" },
  },
  "vinyl-single-7-inch": {
    adapter: { at: [0, 87.3, 0], into: [0, 0, -1], up: [0, 1, 0], takes: ["record-adapter-45-rpm"], sound: "plug" },
  },
  "atari-jaguar": {
    cartridge: { at: [0, 51, -80], into: [0, -1, 0], up: [0, 0, 1], takes: ["atari-jaguar-cartridge"], depth: 22, sound: "cartridge" },
  },
  "atari-7800": {
    cartridge: { at: [0, 70.3, -42.3], into: [0, -0.9699, -0.2436], up: [0, -0.2436, 0.9699], takes: ["atari-2600-cartridge", "atari-7800-cartridge"], depth: 19, sound: "cartridge" },
  },
  // it stands in the deep slot across the deck, its label to the front; how far down is judged from a photograph of one in it
  "atari-5200-four-port": {
    cartridge: { at: [0, 83, -33], into: [0, -1, 0], up: [0, 0, 1], takes: ["atari-5200-cartridge"], depth: 44, sound: "cartridge" },
  },
  // it lies in the back of the computer with its label up; how far in is judged
  "commodore-64": {
    cartridge: { at: [119.4, 17.8, -101.1], into: [0, 0, 1], up: [0, 1, 0], takes: ["commodore-64-cartridge"], depth: 20, behind: true, sound: "cartridge" },
  },
  "game-gear": {
    cartridge: { at: [0, 86, -13.4], into: [0, -1, 0], up: [0, 0, -1], takes: ["game-gear-cartridge"], depth: 41.2, behind: true, sound: "cartridge" },
  },
  "game-boy-advance-agb-001": {
    battery: { at: [0, 2.7, -16.8], into: [0, 0, 1], up: [0, 1, 0], takes: ["game-boy-advance-battery-door"], own: true, behind: true, sound: "battery-door" },
    cartridge: { at: [0, 82, -6], into: [0, -1, 0], up: [0, 0, -1], takes: ["game-boy-advance-cartridge"], depth: 28.4, behind: true, sound: "cartridge" },
  },
  "game-boy-dmg-01": {
    cartridge: { at: [0, 127, -11.9], into: [0, -1, 0], up: [0, 0, -1], takes: ["game-boy-cartridge", "game-boy-color-cartridge"], behind: true, sound: "cartridge" },
  },
  "game-boy-pocket-mgb-001": {
    cartridge: { at: [0, 107.1, -6.25], into: [0, -1, 0], up: [0, 0, -1], takes: ["game-boy-cartridge", "game-boy-color-cartridge"], behind: true, sound: "cartridge" },
  },
  "game-boy-color-cgb-001": {
    cartridge: { at: [0, 114, -6.9], into: [0, -1, 0], up: [0, 0, -1], takes: ["game-boy-cartridge", "game-boy-color-cartridge"], behind: true, sound: "cartridge" },
  },
  // the thin card slides in over the floor of the bay, label up, as far as its picture; the two handhelds take theirs whole, from behind
  "pc-engine": {
    card: { at: [0, 26.3, 12.6], into: [0, 0, -1], up: [0, 1, 0], takes: ["hucard"], depth: 33, sound: "cartridge" },
  },
  "nintendo-ds-ntr-001": {
    card: { at: [-0.7, 3.7, -10], into: [0, 0, 1], up: [0, 1, 0], takes: ["nintendo-ds-game-card"], depth: 34, behind: true, sound: "cartridge" },
  },
  "nintendo-3ds-ctr-001": {
    card: { at: [0, 4.6, -9.2], into: [0, 0, 1], up: [0, 1, 0], takes: ["nintendo-3ds-game-card", "nintendo-ds-game-card"], depth: 34, behind: true, sound: "cartridge" },
  },

  // the keyboard's socket is at the back and its cord runs under the case: the keyboard lies in front of the case, or in the room under it; the mouse goes into the first socket on the right side
  ...MINI_PLACES, ...CLASSIC_PLACES, "amiga-1000": {
    keyboard: { at: [210.8, 55, -165], into: [0, 0, 1], up: [0, 1, 0], takes: ["amiga-1000-keyboard"], rest: { at: [0, 268], turn: 0, coil: [40, -60] }, tucked: true, sound: "plug" },
    garage: { at: [210.8, 55, -165], into: [0, 0, 1], up: [0, 1, 0], takes: ["amiga-1000-keyboard"], rest: { at: [0, 84], turn: 0, coil: [60, -120] }, behind: true, tucked: true, sound: "plug" },
    mouse: { at: [225.5, 52.5, 122], into: [-1, 0, 0], up: [0, 1, 0], takes: ["amiga-1000-mouse"], rest: { at: [312, 262], turn: 0, coil: [336, 96] }, sound: "plug" },
  },
  // the cassette lies on its two hubs, its tape towards the heads, and is seen through the window of the shut door
  "sony-tps-l2": {
    cassette: { at: [-7.6, 55.5, -12.15], into: [0, 0, -1], up: [-1, 0, 0], takes: ["compact-cassette"], under: "door", window: true, sound: "cartridge" },
  },
  "sony-wm-2": {
    cassette: { at: [-4.1, 54.5, -15.9], into: [0, 0, 1], up: [-1, 0, 0], takes: ["compact-cassette"], under: "door", window: true, sound: "cartridge" },
  },
};
const OPENINGS: Readonly<Record<string, Readonly<Record<string, Opening>>>> = {
  ...PRINTER_OPENINGS,
  ...NINTENDO_OPENINGS, ...PAD_OPENINGS, ...WII_U_OPENINGS, ...STEAM_OPENINGS, ...PLAYSTATION_OPENINGS, ...POWER_MAC_OPENINGS, ...XBOX_OPENINGS, ...ORIGINAL_OPENINGS, ...APPLE_OPENINGS,
  ...IBOOK_OPENINGS, ...QUICKTAKE_OPENINGS, ...POCKET_OPENINGS, ...VECTREX_OPENINGS, ...MEDIA_OPENINGS, ...CELL_OPENINGS, ...CLASSIC_OPENINGS, ...CAMERA_OPENINGS, ...NAS_OPENINGS, ...PACK_OPENINGS, ...SURFACE_OPENINGS, ...PHONE_OPENINGS, ...COMPUTER_OPENINGS,
  "hp-200lx": { lid: { hinge: { at: [0, 13, -38.2], axis: [1, 0, 0] }, angle: -140, angleFrom: null, sound: "laptop-lid" } },
  // The first Lynx has a sliding battery cover and a hinged card door at the left end. Travel estimated.
  "atari-lynx": {
    battery: { hinge: { at: [-26, 54, -17], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [61, 0, 0], sound: "battery-door" },
    card: { hinge: { at: [-94, 54, -17], axis: [0, -1, 0] }, angle: 88, angleFrom: null, sound: "lid" },
  },
  // The travel of the removable panels and the hinge stops on these four handhelds are estimates.
  "messagepad-original-model": {
    battery: { hinge: { at: [-14.5,0,-17], axis: [1,0,0] }, angle: 0, angleFrom: null, slide: [0,-75,0], sound: "battery-door" },
    ports: { hinge: { at: [46.5,5,-8.5], axis: [0,0,1] }, angle: -103, angleFrom: null, sound: "lid" },
  },
  "palm-iii": {
    battery: { hinge: { at: [0,28,-14.5], axis: [1,0,0] }, angle: 0, angleFrom: null, slide: [0,0,-26], sound: "battery-door" },
    cover: { hinge: { at: [0,113,-6], axis: [-1,0,0] }, angle: 197, angleFrom: null, sound: "lid" },
    port: { hinge: { at: [0,4,-14], axis: [1,0,0] }, angle: 0, angleFrom: null, slide: [0,7.7,0], sound: "slide-switch" },
    contrast: { hinge: { at: [-33,56,-11.1], axis: [0,0,1] }, angle: 105, angleFrom: null, sound: "wheel" },
  },
  "pilot-1000": {
    battery: { hinge: { at: [-13,21,-16.5], axis: [1,0,0] }, angle: 0, angleFrom: null, slide: [-54,0,0], sound: "battery-door" },
    memory: { hinge: { at: [0.4,72,-16.5], axis: [1,0,0] }, angle: 0, angleFrom: null, slide: [0,50,0], sound: "slide-switch" },
  },
  "visor-deluxe": {
    battery: { hinge: { at: [0,19,-17.8], axis: [1,0,0] }, angle: 0, angleFrom: null, slide: [0,0,-25], sound: "battery-door" },
    springboard: { hinge: { at: [0,76,-17.8], axis: [1,0,0] }, angle: 0, angleFrom: null, slide: [0,50,0], sound: "slide-switch" },
  },
  // the round lid turns up about its back edge; how far is judged from a photograph of an open one (about 55 degrees), since nobody states it
  "playstation-scph-1000": { lid: { hinge: { at: [0, 54, -80.5], axis: [-1, 0, 0] }, angle: 55, angleFrom: null, sound: "lid" } },
  // the square lid turns up about its back edge; how far (about 60 degrees) is judged from a photograph of an open one
  "nintendo-gamecube": { lid: { hinge: { at: [0, 107.2, -39], axis: [-1, 0, 0] }, angle: 60, angleFrom: null, sound: "lid" } },
  // the round lid with its tail turns up about the back edge; how far (about 60 degrees) is judged from a photograph of an open one
  dreamcast: { lid: { hinge: { at: [0, 65.5, -95.9], axis: [-1, 0, 0] }, angle: 60, angleFrom: null, sound: "lid" } },
  // the doors over the slots of consoles: the way each turns is seen in photographs of open ones, how far it goes is judged from them
  "family-computer-famicom": { door: { hinge: { at: [0, 42.2, -42.2], axis: [-1, 0, 0] }, angle: 180, angleFrom: null, sound: "lid" } },
  "super-famicom": { door: { hinge: { at: [0, 60.6, -28.4], axis: [1, 0, 0] }, angle: 82, angleFrom: null, sound: "lid" } },
  "super-nintendo-entertainment-system-sns-001": { door: { hinge: { at: [0, 70.8, -19.4], axis: [-1, 0, 0] }, angle: 88, angleFrom: null, sound: "lid" } },
  "nintendo-entertainment-system-nes-001": { door: { hinge: { at: [0, 85, 69.5], axis: [-1, 0, 0] }, angle: 100, angleFrom: null, sound: "lid" } },
  // the cover goes half way round its pin, as in photographs of such sticks
  "usb-stick-swivel": { cover: { hinge: { at: [-13, 0, 0], axis: [0, 1, 0] }, angle: 180, angleFrom: null, sound: "lid" } },
  // the doors of pocket cassette players open like a book; how far is judged from photographs of open ones
  "sony-tps-l2": { door: { hinge: { at: [-42, 0, -5.6], axis: [0, -1, 0] }, angle: 60, angleFrom: null, sound: "lid" } },
  "sony-wm-2": { door: { hinge: { at: [35.6, 0, -22.7], axis: [0, -1, 0] }, angle: 50, angleFrom: null, sound: "lid" } },
  // parts that slide: how far each goes is measured from the room beside it in photographs of shut ones
  "usb-stick-slider": { plug: { hinge: { at: [0, 4.5, 0], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [12.5, 0, 0], sound: "slide-switch" } },
  "floppy-disk-3-5-inch": { shutter: { hinge: { at: [0, 78, 0], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [-10.8, 0, 0], sound: "slide-switch" } },
  "zip-disk": { shutter: { hinge: { at: [0, 92, 0], axis: [1, 0, 0] }, angle: 0, angleFrom: null, slide: [-12.2, 0, 0], sound: "slide-switch" } },
  minidisc: { shutter: { hinge: { at: [21, 34, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, -20, 0], sound: "slide-switch" } },
  "vhs-cassette": { lid: { hinge: { at: [0, 82.4, 6.5], axis: [1, 0, 0] }, angle: 90, angleFrom: null, sound: "lid" } },
  "betamax-cassette": { lid: { hinge: { at: [0, 74.1, 6.5], axis: [1, 0, 0] }, angle: 90, angleFrom: null, sound: "lid" } },
  "video8-cassette": { lid: { hinge: { at: [0, 46.9, 1.5], axis: [1, 0, 0] }, angle: 90, angleFrom: null, sound: "lid" } },
  "minidv-cassette": { lid: { hinge: { at: [0, 35, 0.1], axis: [1, 0, 0] }, angle: 90, angleFrom: null, sound: "lid" } },
  "dat-cassette": { lid: { hinge: { at: [0, 48.85, 0], axis: [1, 0, 0] }, angle: 90, angleFrom: null, sound: "lid" } },
};
const PLUGS: Readonly<Record<string, Plug>> = {
  ...CELL_PLUGS, ...PACK_PLUGS, ...NINTENDO_PLUGS, ...PAD_PLUGS, ...WII_U_PLUGS, ...STEAM_PLUGS, ...ROUND_PLUGS, ...CAMERA_PLUGS, ...EARPHONE_PLUGS,
  ...PLAYSTATION_PLUGS,
  ...DUALSHOCK_PLUGS, ...CABLE_PLUGS,
  ...POWER_MAC_PLUGS, ...XBOX_PLUGS, ...ORIGINAL_PLUGS, ...APPLE_PLUGS, ...IBOOK_PLUGS, ...QUICKTAKE_PLUGS,
  ...POCKET_PLUGS, ...VECTREX_PLUGS,
  "messagepad-stylus": { at: [0,0,0], into: [0,-1,0], up: [0,0,1] },
  "messagepad-battery-door": { at: [0,0,0], into: [0,0,1], up: [0,1,0] },
  "messagepad-battery-pack": { at: [0,0,0], into: [0,0,1], up: [0,1,0] },
  "messagepad-port-cover": { at: [0,0,0], into: [0,0,-1], up: [0,1,0] },
  "palm-iii-stylus": { at: [0,0,0], into: [0,-1,0], up: [0,0,1] },
  "palm-iii-battery-door": { at: [0,0,0], into: [0,0,1], up: [0,1,0] },
  "palm-iii-cover": { at: [0,0,0], into: [0,0,-1], up: [0,1,0] },
  "pilot-1000-stylus": { at: [0,0,0], into: [0,-1,0], up: [0,0,1] },
  "pilot-1000-battery-door": { at: [0,0,0], into: [1,0,0], up: [0,1,0] },
  "pilot-1000-memory-door": { at: [0,0,0], into: [0,-1,0], up: [0,0,1] },
  "visor-stylus": { at: [0,0,0], into: [0,-1,0], up: [0,0,1] },
  "visor-battery-door": { at: [0,0,0], into: [0,0,1], up: [0,1,0] },
  "visor-springboard-cover": { at: [0,0,0], into: [0,-1,0], up: [0,0,1] },
  "visor-screen-cover": { at: [0,0,0], into: [0,0,-1], up: [0,1,0] },
  "snes-controller": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "super-famicom-controller": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  ...MINI_PLUGS, ...CLASSIC_PLUGS, "amiga-1000-keyboard": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "amiga-1000-mouse": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "playstation-controller": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  dualshock: { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "nintendo-gamecube-controller": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "dreamcast-controller": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "dreamcast-vmu": { at: [0, 76.4, 0], into: [0, 1, 0], up: [0, 0, 1] },
  "snes-cartridge": { at: [0, 24, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "super-famicom-cartridge": { at: [0, 24, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "nes-cartridge": { at: [0, 114, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "nintendo-64-cartridge": { at: [0, 22, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "mega-drive-cartridge": { at: [0, 30, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "master-system-cartridge": { at: [0, 22, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "game-gear-cartridge": { at: [0, 41.2, 0], into: [0, -1, 0], up: [0, 0, 1] },
  // it stands on its end, its open end up, and goes in the other way up with its back to the front
  "atari-2600-cartridge": { at: [0, 55, 0], into: [0, 1, 0], up: [0, 0, -1] },
  "atari-7800-cartridge": { at: [0, 55, 0], into: [0, 1, 0], up: [0, 0, -1] },
  "atari-jaguar-cartridge": { at: [0, 22, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "atari-5200-cartridge": { at: [0, 44, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "commodore-64-cartridge": { at: [0, 20, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "game-boy-advance-cartridge": { at: [0, 28.4, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "famicom-cartridge": { at: [0, 17, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "game-boy-cartridge": { at: [0, 45, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "game-boy-color-cartridge": { at: [0, 45, 0], into: [0, -1, 0], up: [0, 0, 1] },
  hucard: { at: [0, 51, 0], into: [0, 1, 0], up: [0, 0, 1] },
  "nintendo-ds-game-card": { at: [0, 34, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "nintendo-3ds-game-card": { at: [0, 34, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "compact-cassette": { at: [0, 31.9, -4.35], into: [0, 0, -1], up: [0, 1, 0] },
  "compact-disc": { at: [0, 60, 0], into: [0, 0, -1], up: [0, -1, 0] },
  "gamecube-game-disc": { at: [0, 40, 0], into: [0, 0, -1], up: [0, -1, 0] },
  "gd-rom": { at: [0, 60, 0], into: [0, 0, -1], up: [0, -1, 0] },
  // its upper end goes in as far as the label
  "playstation-memory-card": { at: [0, 28.7, 0], into: [0, 1, 0], up: [0, 0, 1] },
  "playstation-2-memory-card": { at: [0, 28.7, 0], into: [0, 1, 0], up: [0, 0, 1] },
  "gamecube-memory-card": { at: [0, 15.1, 0], into: [0, 1, 0], up: [0, 0, 1] },
  "sd-card": { at: [0, 8, 0], into: [0, 1, 0], up: [0, 0, 1] },
  "microsd-card": { at: [0, 4, 0], into: [0, 1, 0], up: [0, 0, 1] },
  "compactflash-card": { at: [0, 12.4, 0], into: [0, 1, 0], up: [0, 0, 1] },
  "usb-flash-drive-cap": { at: [-9.75, 4.5, 0], into: [-1, 0, 0], up: [0, 1, 0] },
  "dreamcast-vmu-cap": { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, 1] },
  "record-adapter-45-rpm": { at: [0, 19, 0], into: [0, 0, -1], up: [0, 1, 0] },
};
/** The places of a device, by name: none for most. */
export function placesOf(key: string): Readonly<Record<string, Place>> {
  // the places written beside the rows of the solids: the Famicom's take its own controller of the same number, which stands in its bay from the start, and the others take nothing until their objects are drawn
  const own = key === "family-computer-famicom" ? "famicom-" : null;
  const docks = Object.fromEntries(Object.entries(GADGET_PLACES[key] ?? {}).map(([name, join]) => [name, { ...join, takes: own && GADGET_PLUGS[own + name] ? [own + name] : [], ...(own ? { own: true, sound: "plug" as const, behind: name === "controller-1" } : {}) }]));
  return roundPlaces({ ...docks, ...PLACES[key], ...ROUND_PACKS[key], ...BAY_PLACES[key], ...socketPlaces(key, deviceByKey(key)?.size) });
}
/** A cartridge can hold a door open. A part behind a sliding cover can only move once the cover has cleared it. */
export function settled(key: string, state: DeviceState | undefined): DeviceState | undefined {
  if (key === "vectrex" && state) return vectrexState(state);
  const places = placesOf(key);
  const held = Object.entries(places).flatMap(([name, place]) => (place.holds && (state?.with?.[name] ?? "none") !== "none" ? [place.holds] : []));
  const openings = openingsOf(key);
  const sequences = Object.entries(openings).filter(([, part]) => part.after);
  if (state && sequences.length) {
    const open = Object.fromEntries(Object.keys(openings).map(part => [part, state.with?.[part] === "none" ? 0 : openOf(state, part)]));
    // A single fraction runs through the whole removal. A named request
    // for the part underneath first clears the cover in full.
    const chains = sequences.map(([name]) => {
      const chain = [name];
      let cover = openings[name].after;
      while (cover && state.with?.[name] !== "none" && !chain.includes(cover)) {
        if (state.with?.[cover] !== "none") chain.unshift(cover);
        cover = openings[cover]?.after;
      }
      return chain;
    });
    for (const chain of chains) {
      if (chain.length === 1 || !openOf(state, chain[chain.length - 1])) continue;
      if (typeof state.open === "number") {
        // Parallel cells share the same first step as the deeper backup cell.
        const steps = Math.max(...chains.filter(other => other[0] === chain[0]).map(other => other.length));
        const travel = steps * openOf(state, chain[0]);
        chain.forEach((part, i) => { open[part] = Math.max(0, Math.min(1, travel - i)); });
      } else {
        for (const cover of chain.slice(0, -1)) open[cover] = 1;
      }
    }
    // An explicitly refitted part moves with the same door as the original.
    const withParts = { ...state.with };
    for (const part of Object.keys(openings)) {
      if ((state.live || open[part]) && !roundSize(places[part]?.takes[0]) && withParts[part] === places[part]?.takes[0]) delete withParts[part];
    }
    return { ...state, open, with: withParts };
  }
  if (!held.length) return state;
  return { ...state, open: Object.fromEntries(Object.keys(openings).map((name) => [name, held.includes(name) ? 1 : openOf(state, name)])) };
}
/** The point of an object that goes into a place, or undefined for a thing that goes into nothing. */
export const plugOf = (key: string): Plug | undefined => PLUGS[key] ?? GADGET_PLUGS[key];
/** The parts of a device that open, by name: none for most. */
export const openingsOf = (key: string): Readonly<Record<string, Opening>> => ({ ...OPENINGS[key], ...BAY_OPENINGS[key] });
/** The keys of every catalogue device that has places. */
export const HOSTS: readonly string[] = [...new Set([...Object.keys(GADGET_PLACES), ...Object.keys(PLACES), ...Object.keys(ROUND_PACKS), ...Object.keys(BAY_PLACES), ...SOCKET_HOSTS])].filter((key) => deviceByKey(key));
