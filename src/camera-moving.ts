// The action cameras that open: the door over the battery, the battery that slides out after it, and the keys that go down. Distances and angles are estimates.
import type { Opening, Place, Plug, Pressing } from "./moving.ts";

type Triple = readonly [number, number, number];
/** Where a camera's door turns and where its battery lies. `end` is the inner end of the battery, `into` the way it goes in, and `out` the way it comes clear. */
export interface Hatch {
  battery: string;
  /** Left out, with the swing, where the door is a part of the battery and comes out with it. */
  hinge?: { at: Triple; axis: Triple };
  swing?: number;
  /** A cover that slides off instead of turning. */
  slide?: Triple;
  end: Triple;
  into: Triple;
  up: Triple;
  out: Triple;
  /** The door is on a side that the drawing does not see. */
  behind?: boolean;
  /** Other parts of the camera that open. */
  more?: Readonly<Record<string, Opening>>;
}

/** The HD HERO and HERO2: a door comes straight off the back and the battery comes out behind it. */
const goproHd: Hatch = { battery: "gopro-hd-hero-battery", hinge: { at: [-3.7, 21, -15], axis: [1, 0, 0] }, swing: 0, slide: [0, 0, -14], end: [19.6, 21, -10.6], into: [1, 0, 0], up: [0, 0, -1], out: [0, 0, -26], behind: true };

/** The HERO4 and HERO5 Session: the battery is sealed in, and a door on the right side, hinged at its front edge, covers the card and the socket. */
const session: Readonly<Record<string, Opening>> = { "port-door": { hinge: { at: [19.4, 19, 9.1], axis: [0, -1, 0] }, angle: 112, angleFrom: null, sound: "lid" } };
const SESSIONS = ["gopro-hero4-session", "gopro-hero5-session"];

/** The GoPro body of the HERO9 to 13: the door is the left side, hinged along its top. */
const gopro9 = (battery: string): Hatch => ({ battery, hinge: { at: [-34.6, 50, -3.85], axis: [0, 0, -1] }, swing: 112, end: [4.9, 29, -5.8], into: [1, 0, 0], up: [0, 0, 1], out: [-44, 0, 0], behind: true });

/** The two folding tabs turn in opposite directions. Pivot positions and travel are estimates. */
const folding = (battery: string): Hatch => ({
  ...gopro9(battery),
  hinge: { at: [-35.8, 46.8, -3.85], axis: [0, 0, -1] },
  more: {
    "finger-left": { hinge: { at: [-3.4, 1.65, -3.85], axis: [0, 0, 1] }, angle: 90, angleFrom: null, sound: "lid" },
    "finger-right": { hinge: { at: [3.4, 1.65, -3.85], axis: [0, 0, -1] }, angle: 90, angleFrom: null, sound: "lid" },
  },
});

/** The HERO8: the same door on a smaller body. */
const gopro8: Hatch = { battery: "gopro-hero5-battery", hinge: { at: [-31.9, 47.8, -2.7], axis: [0, 0, -1] }, swing: 112, end: [7.7, 27, -3.1], into: [1, 0, 0], up: [0, 0, 1], out: [-43, 0, 0], behind: true };
/** The HERO5 to 7: the door is in the bottom and the battery drops out of it; a small door on the right covers the sockets. */
const gopro5: Hatch = {
  battery: "gopro-hero5-battery", hinge: { at: [4.4, 0.4, -4.2], axis: [0, 0, 1] }, swing: 100, end: [-11.5, 39.9, -4.2], into: [0, 1, 0], up: [0, 0, 1], out: [0, -42, 0],
  more: { "port-door": { hinge: { at: [31.4, 7.6, -4], axis: [0, 0, -1] }, angle: 115, angleFrom: null, sound: "lid" } },
};

/** The HERO3 and 3+: a cover slides off the back and the battery comes out behind it. */
const gopro3: Hatch = { battery: "gopro-hero3-battery", hinge: { at: [-6, 20, -15], axis: [1, 0, 0] }, swing: 0, slide: [0, 0, -14], end: [11, 20, -9], into: [1, 0, 0], up: [0, 0, -1], out: [0, 0, -26], behind: true };
/** The HERO4: a door in the bottom. */
const gopro4: Hatch = { battery: "gopro-hero4-battery", hinge: { at: [7.5, 0.4, -4.7], axis: [0, 0, 1] }, swing: 100, end: [-8.5, 36.4, -4.7], into: [0, 1, 0], up: [0, 0, 1], out: [0, -40, 0] };

/** The Osmo Action 3, 4 and 5 Pro: the battery door is the left side, hinged along its foot; a small door on the right covers the socket. */
const osmo: Hatch = {
  battery: "dji-osmo-action-battery", hinge: { at: [-35.25, 4, -3.5], axis: [0, 0, 1] }, swing: 100, end: [1.8, 22.2, -3.5], into: [1, 0, 0], up: [0, 0, 1], out: [-40, 0, 0], behind: true,
  more: { "port-door": { hinge: { at: [35.6, 6, -3], axis: [0, 0, -1] }, angle: 110, angleFrom: null, sound: "lid" } },
};

/** The Insta360 X3: the battery and the left side's door over it are one, drawn straight out; a small door above it covers the socket, hinged at its top. */
const x3: Hatch = {
  battery: "insta360-x3-battery", end: [11.45, 34.1, 0], into: [1, 0, 0], up: [0, 0, -1], out: [-46, 0, 0], behind: true,
  more: { "port-door": { hinge: { at: [-23.2, 82.3, 0], axis: [0, 0, -1] }, angle: 110, angleFrom: null, sound: "lid" } },
};

/** The ONE X2: the same arrangement on its own places. */
const x2: Hatch = {
  battery: "insta360-one-x2-battery", end: [14.2, 37.8, 0], into: [1, 0, 0], up: [0, 0, -1], out: [-46, 0, 0], behind: true,
  more: { "port-door": { hinge: { at: [-23.3, 88.7, 0], axis: [0, 0, -1] }, angle: 110, angleFrom: null, sound: "lid" } },
};

/** The ONE X: the battery door is a long plate on the right side, hinged at its top. */
const oneX: Hatch = { battery: "insta360-one-x-battery", hinge: { at: [24.6, 82, 0], axis: [0, 0, 1] }, swing: 100, end: [-11, 58.5, 0], into: [-1, 0, 0], up: [0, 0, 1], out: [46, 0, 0] };

/** The X4: the same arrangement, taller. */
const x4: Hatch = {
  battery: "insta360-x4-battery", end: [14.2, 40.45, 0], into: [1, 0, 0], up: [0, 0, -1], out: [-46, 0, 0], behind: true,
  more: { "port-door": { hinge: { at: [-23.3, 93.2, 0], axis: [0, 0, -1] }, angle: 110, angleFrom: null, sound: "lid" } },
};

export const HATCHES: Readonly<Record<string, Hatch>> = {
  "dji-osmo-action-3": { ...osmo, end: [2.6, 22.2, -3.5] },
  "dji-osmo-action-4": osmo,
  "dji-osmo-action-5-pro": osmo,
  "gopro-hd-hero": goproHd,
  "gopro-hd-hero2": goproHd,
  "gopro-hero3-black": gopro3,
  "gopro-hero3-plus-black": gopro3,
  "gopro-hero4-black": gopro4,
  "gopro-hero4-silver": gopro4,
  "gopro-hero5-black": gopro5,
  "gopro-hero6-black": gopro5,
  "gopro-hero7-black": gopro5,
  "gopro-hero-2018": gopro5,
  "gopro-hero8-black": gopro8,
  "gopro-hero9-black": gopro9("gopro-hero9-battery"),
  "gopro-hero10-black": gopro9("gopro-hero9-battery"),
  "gopro-hero11-black": folding("gopro-enduro-battery"),
  "gopro-hero12-black": gopro9("gopro-enduro-battery"),
  "gopro-hero13-black": folding("gopro-hero13-battery"),
  "insta360-x3": x3,
  "insta360-one-x2": x2,
  "insta360-one-x": oneX,
  "insta360-x4": x4,
};

/** The size of each battery, as it lies on its own: long, thick and wide. None is stated by a maker's page that was found, so they are estimates from the openings they go into. */
export const PACKS: Readonly<Record<string, Triple>> = {
  "dji-osmo-action-battery": [36, 12.4, 35.6],
  "gopro-hd-hero-battery": [44, 8, 36],
  "gopro-hero3-battery": [34, 9.6, 30],
  "gopro-hero4-battery": [35.4, 11, 31],
  "gopro-hero5-battery": [36, 13, 30],
  "gopro-hero9-battery": [37.8, 13.8, 34],
  "gopro-enduro-battery": [37.8, 13.8, 34],
  "gopro-hero13-battery": [37.8, 13.8, 34],
  "insta360-x3-battery": [56, 13.6, 34.6],
  "insta360-one-x2-battery": [59.6, 13, 37.4],
  "insta360-one-x-battery": [33, 11, 37],
  "insta360-x4-battery": [65, 14.5, 37.4],
};

/** Batteries that carry their own door, on their +z face, and go in by the other: where that face is. */
const DOORED: Readonly<Record<string, number>> = { "insta360-x3-battery": -16, "insta360-one-x2-battery": -17, "insta360-x4-battery": -17 };

/** The clear case, and the cameras that go into it from behind. */
const HOUSING = "gopro-hero-housing";
const HOUSED = ["gopro-hero3-black", "gopro-hero3-plus-black", "gopro-hero4-black", "gopro-hero4-silver"];

/** Cameras with keys and nothing that opens. */
const KEYED = ["dji-osmo-action", ...SESSIONS, "gopro-max"];

export const CAMERA_PLUGS: Readonly<Record<string, Plug>> = Object.fromEntries([...HOUSED.map((key): [string, Plug] => [key, { at: [0, 0, 0], into: [0, 0, 1], up: [0, 1, 0] }]), ...Object.entries(PACKS).map(([key, [long, thick]]): [string, Plug] => [key, key in DOORED ? { at: [0, thick / 2, DOORED[key]], into: [0, 0, -1], up: [0, 1, 0] } : { at: [long / 2, thick / 2, 0], into: [1, 0, 0], up: [0, 1, 0] }])]);

export const CAMERA_PLACES: Readonly<Record<string, Readonly<Record<string, Place>>>> = Object.fromEntries([...Object.entries(HATCHES).map(([key, { battery, hinge, end, into, up, behind }]): [string, Record<string, Place>] => [
  key, { battery: { at: end, into, up, takes: [battery], own: true, refit: true, ...(hinge ? { under: "battery-door" } : {}), behind, sound: hinge ? "plug" : "battery-door" } },
]), [HOUSING, { camera: { at: [0, 9, 0], into: [0, 0, 1], up: [0, 1, 0], takes: HOUSED, under: "back-door", window: true, sound: "card-click" } }] as [string, Record<string, Place>]]);

export const CAMERA_OPENINGS: Readonly<Record<string, Readonly<Record<string, Opening>>>> = Object.fromEntries([...Object.entries(HATCHES).map(([key, { hinge, swing, slide, end, out, more }]): [string, Record<string, Opening>] => [
  key, {
    ...more,
    ...(hinge ? { "battery-door": { hinge, angle: swing ?? 0, angleFrom: null, ...(slide ? { slide } : {}), sound: "battery-door" as const } } : {}),
    battery: { hinge: { at: end, axis: [0, 1, 0] }, angle: 0, angleFrom: null, slide: out, ...(hinge ? { after: "battery-door" } : {}), sound: hinge ? "plug" : "battery-door" },
  },
]), [HOUSING, { "back-door": { hinge: { at: [0, 8, -17], axis: [1, 0, 0] }, angle: -105, angleFrom: null, sound: "lid" } }] as [string, Record<string, Opening>], ...SESSIONS.map((key): [string, Record<string, Opening>] => [key, session])]);

export const CAMERA_PRESSINGS: Readonly<Record<string, Pressing>> = Object.fromEntries([...Object.keys(HATCHES), HOUSING, ...KEYED].map((key) => [key, { sound: "click-key" }]));

/** The cameras are held in the hand, so a reader may turn them right round. */
export const CAMERA_KEYS: readonly string[] = [...Object.keys(HATCHES), HOUSING, ...KEYED, ...Object.keys(PACKS)];
