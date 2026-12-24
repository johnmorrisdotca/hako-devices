// What a device does besides standing there: it is picked up, things go into it, it opens, its keys go down. Data beside each device, with no three.js, for the build and for the element.
import { deviceByKey } from "./catalogue.ts";
import { GADGET_PLACES, GADGET_PLUGS } from "./gadget-rows.ts";
import type { MachineTagId } from "./machine-tags.ts";

/** The kinds of device a person holds in the hand, which a reader may turn nearly right round to see underneath. Everything else stands on a table and keeps its ground. */
export const HELD_KINDS: readonly MachineTagId[] = ["phone", "tablet", "pda", "pager", "handheld-console", "game-accessory", "e-reader", "calculator", "wearable", "music-player"];
/** Held in the hand too, though their kind is not: a mouse among the peripherals. */
export const HELD_KEYS: readonly string[] = ["apple-usb-mouse"];

/** Whether a device is held in the hand. */
export const isHeld = (key: string): boolean => HELD_KEYS.includes(key) || (deviceByKey(key)?.tagIds.some((id) => HELD_KINDS.includes(id)) ?? false);

/** How far down the 3D view's camera may go, in degrees from straight above: nearly right round for what is held, and a little under the table's edge for what stands on it. */
export const lowestView = (held: boolean): number => (held ? 175 : 108);

/** A cord's own numbers, in millimetres, each with the page that states it. A number nobody states is an estimate: its page is null, and it is never given as a fact. */
export interface WireFacts {
  length: number;
  lengthFrom: string | null;
  thick: number;
  thickFrom: string | null;
}

/** The cords of the wired devices, by key. Both lengths are one owner's own measurements, which he calls approximate (6 ft 2 in and 7 ft 6.75 in); the thicknesses are judged from photographs. */
export const WIRES: Readonly<Record<string, WireFacts>> = {
  "nintendo-64-controller": { length: 1880, lengthFrom: "https://tasvideos.org/Forum/Posts/326288", thick: 4, thickFrom: null },
  "snes-controller": { length: 2305, lengthFrom: "https://tasvideos.org/Forum/Posts/326288", thick: 4.4, thickFrom: null },
};

/** What a device is doing, besides standing there shut and empty with its wire on. Everything left out is as it is when nothing is said. */
export interface DeviceState {
  /** How far what opens is open, from 0 (shut) to 1: one number for a device with one such part, or a number for each part's name. */
  open?: number | Readonly<Record<string, number>>;
  /** The keys, buttons and switches that are held down, by name. */
  pressed?: readonly string[];
  /** What is in the device's places: a place's name and the key of the object in it. */
  with?: Readonly<Record<string, string>>;
  /** The cord of a wired device: "full", or "none" to show it clean, with only the sleeve where its wire begins. */
  wire?: "full" | "none";
}

/** A state with everything that says nothing taken out, or undefined when nothing is left: shut, nothing pressed, nothing in its places, the wire on. A device in that state is built exactly as one with no state at all. */
export function stateOf(state: DeviceState | null | undefined): DeviceState | undefined {
  if (!state) return undefined;
  const out: { -readonly [K in keyof DeviceState]: DeviceState[K] } = {};
  if (typeof state.open === "number" ? state.open > 0 : state.open && Object.values(state.open).some((value) => value > 0)) out.open = state.open;
  if (state.pressed?.length) out.pressed = state.pressed;
  if (state.with && Object.keys(state.with).length) out.with = state.with;
  if (state.wire === "none") out.wire = "none";
  return Object.keys(out).length ? out : undefined;
}

/** The kinds of sound a moving part makes, one for each kind of part. */
export type SoundKind = "rubber-key" | "click-key" | "flat-key" | "mouse-button" | "wheel" | "pad-button" | "slide-switch" | "lid" | "cartridge" | "plug" | "tray";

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
  sound?: SoundKind;
}

/** The point of an object that goes into a place. `wired` says the point is on its plug, in the plug's own millimetres (the plug's shoulder at 0, its nose towards +z), and that the object itself stays outside on its wire. */
export interface Plug extends Join {
  wired?: boolean;
}

const PLACES: Readonly<Record<string, Readonly<Record<string, Place>>>> = {
  // each socket's own middle on the front of its raised deck, 22 mm over the table; the slot across the ridge, where a cartridge stands with its label to the front
  "super-nintendo-entertainment-system-sns-001": {
    "controller-1": { at: [-42, 22, 124], into: [0, 0, -1], up: [0, 1, 0], takes: ["snes-controller"], rest: { at: [-78, 262], turn: 8, coil: [-150, 176] }, sound: "plug" },
    "controller-2": { at: [43, 22, 124], into: [0, 0, -1], up: [0, 1, 0], takes: ["snes-controller"], rest: { at: [92, 262], turn: -8, coil: [164, 176] }, sound: "plug" },
    cartridge: { at: [0, 71.5, -30], into: [0, -1, 0], up: [0, 0, 1], takes: ["snes-cartridge"], depth: 24, sound: "cartridge" },
  },
};

const PLUGS: Readonly<Record<string, Plug>> = {
  "snes-controller": { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0], wired: true },
  "snes-cartridge": { at: [0, 24, 0], into: [0, -1, 0], up: [0, 0, 1] },
};

/** The places of a device, by name: none for most. */
export function placesOf(key: string): Readonly<Record<string, Place>> {
  // the places written beside the rows of the solids take the object of the same number
  const docks = Object.fromEntries(Object.entries(GADGET_PLACES[key] ?? {}).map(([name, join]) => [name, { ...join, takes: Object.keys(GADGET_PLUGS).filter((object) => object.endsWith(name.replace(/^[a-z]+/, ""))) }]));
  return { ...docks, ...PLACES[key] };
}

/** The point of an object that goes into a place, or undefined for a thing that goes into nothing. */
export const plugOf = (key: string): Plug | undefined => PLUGS[key] ?? GADGET_PLUGS[key];

/** The keys of every device that has places. */
export const HOSTS: readonly string[] = [...new Set([...Object.keys(GADGET_PLACES), ...Object.keys(PLACES)])];
