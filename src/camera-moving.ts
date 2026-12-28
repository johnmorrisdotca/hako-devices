// The action cameras that open: the door over the battery, the battery that slides out after it, and the keys that go down. Distances and angles are estimates.
import type { Opening, Place, Plug, Pressing } from "./moving.ts";

type Triple = readonly [number, number, number];
/** Where a camera's door turns and where its battery lies. `end` is the inner end of the battery, `into` the way it goes in, and `out` the way it comes clear. */
export interface Hatch {
  battery: string;
  hinge: { at: Triple; axis: Triple };
  swing: number;
  end: Triple;
  into: Triple;
  up: Triple;
  out: Triple;
  /** The door is on a side that the drawing does not see. */
  behind?: boolean;
  /** Other parts of the camera that open. */
  more?: Readonly<Record<string, Opening>>;
}

/** The GoPro body of the HERO9 to 13: the door is the left side, hinged along its top. */
const gopro9 = (battery: string): Hatch => ({ battery, hinge: { at: [-34.6, 50, -3.85], axis: [0, 0, -1] }, swing: 112, end: [4.9, 29, -5.8], into: [1, 0, 0], up: [0, 0, 1], out: [-44, 0, 0], behind: true });

/** The HERO8: the same door on a smaller body. */
const gopro8: Hatch = { battery: "gopro-hero5-battery", hinge: { at: [-31.9, 47.8, -2.7], axis: [0, 0, -1] }, swing: 112, end: [7.7, 27, -3.1], into: [1, 0, 0], up: [0, 0, 1], out: [-43, 0, 0], behind: true };
/** The HERO5 to 7: the door is in the bottom and the battery drops out of it; a small door on the right covers the sockets. */
const gopro5: Hatch = {
  battery: "gopro-hero5-battery", hinge: { at: [4.4, 0.4, -4.2], axis: [0, 0, 1] }, swing: 100, end: [-11.5, 39.9, -4.2], into: [0, 1, 0], up: [0, 0, 1], out: [0, -42, 0],
  more: { "port-door": { hinge: { at: [31.4, 7.6, -4], axis: [0, 0, -1] }, angle: 115, angleFrom: null, sound: "lid" } },
};

export const HATCHES: Readonly<Record<string, Hatch>> = {
  "gopro-hero5-black": gopro5,
  "gopro-hero6-black": gopro5,
  "gopro-hero7-black": gopro5,
  "gopro-hero-2018": gopro5,
  "gopro-hero8-black": gopro8,
  "gopro-hero9-black": gopro9("gopro-hero9-battery"),
  "gopro-hero10-black": gopro9("gopro-hero9-battery"),
  "gopro-hero11-black": gopro9("gopro-enduro-battery"),
  "gopro-hero12-black": gopro9("gopro-enduro-battery"),
  "gopro-hero13-black": gopro9("gopro-hero13-battery"),
};

/** The size of each battery, as it lies on its own: long, thick and wide. None is stated by a maker's page that was found, so they are estimates from the openings they go into. */
export const PACKS: Readonly<Record<string, Triple>> = {
  "gopro-hero5-battery": [36, 13, 30],
  "gopro-hero9-battery": [37.8, 13.8, 34],
  "gopro-enduro-battery": [37.8, 13.8, 34],
  "gopro-hero13-battery": [37.8, 13.8, 34],
};

export const CAMERA_PLUGS: Readonly<Record<string, Plug>> = Object.fromEntries(Object.entries(PACKS).map(([key, [long, thick]]): [string, Plug] => [key, { at: [long / 2, thick / 2, 0], into: [1, 0, 0], up: [0, 1, 0] }]));

export const CAMERA_PLACES: Readonly<Record<string, Readonly<Record<string, Place>>>> = Object.fromEntries(Object.entries(HATCHES).map(([key, { battery, end, into, up, behind }]): [string, Record<string, Place>] => [
  key, { battery: { at: end, into, up, takes: [battery], own: true, refit: true, under: "battery-door", behind, sound: "plug" } },
]));

export const CAMERA_OPENINGS: Readonly<Record<string, Readonly<Record<string, Opening>>>> = Object.fromEntries(Object.entries(HATCHES).map(([key, { hinge, swing, end, out, more }]): [string, Record<string, Opening>] => [
  key, {
    ...more,
    "battery-door": { hinge, angle: swing, angleFrom: null, sound: "battery-door" },
    battery: { hinge: { at: end, axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: out, after: "battery-door", sound: "plug" },
  },
]));

export const CAMERA_PRESSINGS: Readonly<Record<string, Pressing>> = Object.fromEntries(Object.keys(HATCHES).map((key) => [key, { sound: "click-key" }]));

/** The cameras are held in the hand, so a reader may turn them right round. */
export const CAMERA_KEYS: readonly string[] = [...Object.keys(HATCHES), ...Object.keys(PACKS)];
