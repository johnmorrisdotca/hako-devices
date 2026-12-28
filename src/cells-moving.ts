// The battery doors of the small things, and the cells behind them. How far each door goes is an estimate: nobody states it.
import type { Opening, Place, Plug } from "./moving.ts";

/** A thing that lies or stands as its host does: its own origin goes to the point named for it. */
const flat: Plug = { at: [0, 0, 0], into: [0, -1, 0], up: [0, 0, 1] };
const seat = (at: Place["at"], takes: string, sound: Place["sound"], more: Partial<Place> = {}): Place => ({ ...flat, at, takes: [takes], own: true, refit: true, sound, ...more });

export const CELL_PLUGS: Readonly<Record<string, Plug>> = {
  "cr2032-battery": flat,
  "apple-airtag-battery-cover": flat,
  // the drawer lies on its back on its own, so its point turns with it
  "apple-remote-battery-drawer": { at: [0, 2.9, 11], into: [0, 0, 1], up: [0, 1, 0] },
};

export const CELL_PLACES: Readonly<Record<string, Readonly<Record<string, Place>>>> = {
  "apple-airtag-1st-generation": {
    back: seat([0, 4.9, 0], "apple-airtag-battery-cover", "lid"),
    battery: seat([0, 2.65, 0], "cr2032-battery", "plug", { under: "back" }),
  },
  "apple-remote-1st-generation": {
    drawer: seat([0, 0, 0], "apple-remote-battery-drawer", "lid"),
    battery: { at: [0, 13, -1.6], into: [0, 0, -1], up: [0, -1, 0], takes: ["cr2032-battery"], own: true, refit: true, under: "drawer", sound: "plug" },
  },
};

export const CELL_OPENINGS: Readonly<Record<string, Readonly<Record<string, Opening>>>> = {
  // Apple's page: press the steel cover and turn it anticlockwise until it stops (https://support.apple.com/en-us/102600)
  "apple-airtag-1st-generation": {
    back: { hinge: { at: [0, 6, 0], axis: [0, 1, 0] }, angle: 40, angleFrom: null, slide: [26, 13, -4], sound: "lid" },
    battery: { hinge: { at: [0, 4, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [-24, 12, 6], after: "back", sound: "plug" },
  },
  // a pin lets the tray out of the foot (https://en.wikipedia.org/wiki/Apple_Remote)
  "apple-remote-1st-generation": {
    drawer: { hinge: { at: [0, 0, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, -24, 0], lift: [33, 24, 12], sound: "lid" },
    battery: { hinge: { at: [0, 13, 0], axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: [0, 24, 4], after: "drawer", sound: "plug" },
  },
};
