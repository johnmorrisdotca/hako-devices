import type { Material } from "./build/kit.ts";
import type { Opening, Place, Plug, Pressing } from "./moving.ts";

export interface Organiser {
  key: string;
  shape: "round" | "slim" | "white" | "blue";
  height: number;
  half: number;
  depth: number;
  face: Material;
  sides: Material;
  keys: Material;
  screen: number;
  strip: number;
  foot: number;
}

const rounded: Omit<Organiser, "key" | "face" | "sides" | "keys"> = {
  shape: "round", height: 118, half: 39.5, depth: 17, screen: 51.6, strip: 18, foot: 34,
};
const slim: Omit<Organiser, "key" | "face" | "sides" | "keys"> = {
  shape: "slim", height: 114, half: 38.35, depth: 10.35, screen: 54.4, strip: 20.2, foot: 23.4,
};
const white: Omit<Organiser, "key" | "face" | "sides" | "keys"> = {
  shape: "white", height: 115, half: 37, depth: 15, screen: 51, strip: 19, foot: 29,
};

export const ORGANISERS: readonly Organiser[] = [
  { ...rounded, key: "palm-m100", face: "organiser-graphite", sides: "plastic-char", keys: "plastic-black" },
  { ...rounded, key: "palm-m105", face: "organiser-silver", sides: "organiser-blue", keys: "plastic-char" },
  { ...rounded, key: "palm-m125", face: "organiser-graphite", sides: "plastic-black", keys: "plastic-black" },
  { ...rounded, key: "palm-m130", face: "organiser-silver", sides: "organiser-blue", keys: "hub-grey" },
  { ...slim, key: "palm-m505", face: "organiser-silver", sides: "plastic-char", keys: "visor-silver" },
  { ...white, key: "zire-m150", face: "organiser-pearl", sides: "case-silver", keys: "organiser-keys" },
  { ...white, key: "zire-21", face: "unit-white", sides: "usb-white-shade", keys: "plastic-grey" },
  {
    key: "zire-31", shape: "blue", height: 114, half: 37, depth: 16, screen: 51, strip: 19, foot: 29,
    face: "organiser-azure", sides: "organiser-pearl", keys: "connector-blue",
  },
];

export const stylusSeat = (m: Organiser): [number, number, number] => [
  m.half - 5.1,
  m.shape === "round" ? 21 : 10,
  -m.depth + 2.5,
];

export const PALM_OPENINGS: Record<string, Record<string, Opening>> = {};
export const PALM_PLACES: Record<string, Record<string, Place>> = {};
export const PALM_PLUGS: Record<string, Plug> = {};
export const PALM_PRESSINGS: Record<string, Pressing> = {};

for (const m of ORGANISERS) {
  PALM_PRESSINGS[m.key] = { sound: "thumb-key" };
  const stylus: Place = {
    at: stylusSeat(m), into: [0, -1, 0], up: [0, 0, 1], takes: [`${m.key}-stylus`],
    own: true, behind: true, sound: "stylus",
  };
  const places: Record<string, Place> = { stylus };
  PALM_PLACES[m.key] = places;
  PALM_PLUGS[stylus.takes[0]] = { at: [0, 0, 0], into: stylus.into, up: stylus.up };

  if (m.shape === "round") {
    PALM_OPENINGS[m.key] = {
      cover: { hinge: { at: [0, 116, -1.5], axis: [-1, 0, 0] }, angle: 168, angleFrom: null, sound: "lid" },
      battery: {
        hinge: { at: [0, 29, -17], axis: [1, 0, 0] }, angle: 0, angleFrom: null,
        slide: [0, -4, 0], lift: [0, 0, -26], sound: "battery-door",
      },
    };
    places.cover = {
      at: [0, 4, 1.6], into: [0, 0, -1], up: [0, 1, 0], takes: [`${m.key}-cover`],
      own: true, refit: true, sound: "plug",
    };
    places.battery = {
      at: [0, 12, -17], into: [0, 0, 1], up: [0, 1, 0], takes: [`${m.key}-battery-door`],
      own: true, refit: true, behind: true, sound: "battery-door",
    };
    for (const part of [places.cover, places.battery]) {
      PALM_PLUGS[part.takes[0]] = { at: [0, 0, 0], into: part.into, up: part.up };
    }
  }
}
