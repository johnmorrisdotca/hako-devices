// What a device does besides standing there: it is picked up, things go into it, it opens, its keys go down. Data beside each device, with no three.js, for the build and for the element.
import { deviceByKey } from "./catalogue.ts";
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
