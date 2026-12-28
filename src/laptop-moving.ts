// The battery packs that come out of the back of a laptop: the size of each, and where its middle lies from the laptop's own middle. The shape is build/laptop-battery.ts.
import type { Opening, Place, Plug } from "./moving.ts";

export interface Pack {
  part: string;
  w: number;
  h: number;
  d: number;
  x: number;
}

// measured on a photograph of the underside: https://commons.wikimedia.org/wiki/File:Bottom_view_of_a_closed_Lenovo_ThinkPad_X220_laptop.jpg
const X2: Pack = { part: "lenovo-thinkpad-x220-battery", w: 213, h: 17, d: 43, x: 26 };

// its width and place are estimates from a photograph of the underside taken at a slant: https://commons.wikimedia.org/wiki/File:Lenovo_ThinkPad_T440p_006_(14719893298).jpg
const T440: Pack = { part: "lenovo-thinkpad-t440p-battery", w: 213, h: 17.5, d: 45, x: 0 };

/** Each laptop's pack, and the laptop's depth, at whose back the pack's own back lies. */
export const PACKS: Readonly<Record<string, Pack & { depth: number }>> = {
  "lenovo-thinkpad-x220": { ...X2, depth: 206.5 },
  "lenovo-thinkpad-x230": { ...X2, depth: 206.5 },
  "lenovo-thinkpad-t440p": { ...T440, depth: 229 },
};

const each = <T>(make: (pack: Pack & { depth: number }) => T): Record<string, T> => Object.fromEntries(Object.entries(PACKS).map(([key, pack]) => [key, make(pack)]));
const axis = [1, 0, 0] as const;
const up = [0, 1, 0] as const;
const out = [0, 0, 1] as const;

// it slides straight back out of its bay; how far is an estimate
export const PACK_OPENINGS: Record<string, Record<string, Opening>> = each((p): Record<string, Opening> => ({
  battery: { hinge: { at: [p.x, 0, -p.depth / 2], axis }, angle: 0, angleFrom: null, slide: [0, 0, -p.d - 22], sound: "battery-door" },
}));
export const PACK_PLACES: Record<string, Record<string, Place>> = each((p): Record<string, Place> => ({
  battery: { at: [p.x, 0, -p.depth / 2], into: out, up, takes: [p.part], own: true, refit: true, behind: true, sound: "plug" },
}));
export const PACK_PLUGS: Record<string, Plug> = Object.fromEntries(Object.values(PACKS).map((p) => [p.part, { at: [0, 0, 0], into: out, up }]));
