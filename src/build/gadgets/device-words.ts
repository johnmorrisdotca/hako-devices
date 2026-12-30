// The words printed on devices, by where each stands: the face seen straight on ("screen" for the face of a handheld that carries it), the middle of the word from its left and top
// (on a top face, from the far edge), its width and capital height (0 where the width alone sets it), all as fractions of that face, the ink, and a turn in degrees for upright lettering (its width then runs along the
// turned word) and whether the word is left out of the line drawing, which has a size limit. Every word was read on a photograph of the device. No mark or logo.
import { ACCESSORY_WORDS } from "./device-words-accessories.ts";
import { CAMERA_WORDS } from "./device-words-cameras-and-handhelds.ts";
import { CONSOLE_WORDS } from "./device-words-consoles.ts";

export type Face = "top" | "bottom" | "front" | "back" | "left" | "right";
export type Ink = "white" | "silver" | "lightgrey" | "grey" | "dark" | "red" | "orange" | "yellow" | "green" | "blue" | "gold";
export type Spot = readonly [face: Face | "screen", word: string, u: number, v: number, wide: number, high: number, ink: Ink, turn?: number, fine?: boolean];

export const DEVICE_WORDS: Readonly<Record<string, readonly Spot[]>> = { ...CONSOLE_WORDS, ...CAMERA_WORDS, ...ACCESSORY_WORDS };
