// Roku's players of 2011 to 2025: the small square box of the Roku 2, the little bar of the Express, the flat square boxes, the sticks and the Streambar.
// Sizes are the ones data/wishlist.json names; the fronts follow the photographs in data/drawn-from.json, and the places of the sockets are estimates.
import type { Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { port, type PortKind } from "../ports.ts";
import { bar, type Piece, place, roundRect, sheet, stood } from "../solid.ts";
import { printed } from "./printed.ts";

/** A socket on a face: its kind, its place along the face and up from the table. */
type At = readonly [kind: PortKind, along: number, up: number];

interface Puck {
  /** Across, deep, high, and the radius of the corners seen from above. */
  size: readonly [w: number, d: number, h: number, r: number];
  body: Material;
  top: Material;
  /** The height of the maker's name on top, and the word on the front. */
  name: number;
  front?: string;
  /** The model's large letters on top of the Roku 2. */
  model?: string;
  /** Rows of small pits over the back half of the top, as the XDS has. */
  pits?: boolean;
  /** The little cloth loop that hangs out of the left side near the front. */
  tag?: boolean;
  back: readonly At[];
  left?: readonly At[];
  right?: readonly At[];
}

/** The cloth tag: a purple loop with the name on it. */
const tag = (x: number, y: number, z: number): Piece[] => [
  bar("slider-purple", 4, 6.4, 9, 1.4, place(x - 1.6, y, z), { weight: 0.7 }),
  ...printed("plastic-white", "Roku", 2.4, place(x - 3.75, y, z, 0, -90), { weight: 0.18 }),
];

function puck(p: Puck): Piece[] {
  const [w, d, h, r] = p.size;
  const front = d / 2;
  const lid = Math.min(4, h * 0.28);
  return [
    stood(p.body, roundRect(w, d, r, 6), h - lid, 2.2, place(0, 0, 0), { weight: 1.5 }),
    stood(p.top, roundRect(w - 0.6, d - 0.6, r - 0.3, 6), lid, 2, place(0, h - lid, 0), { weight: 1.2 }),
    ...(p.pits ? Array.from({ length: 11 * 7 }, (_, i) => sheet("plastic-char", roundRect(3.2, 3.2, 1.6, 2), place((i % 11 - 5) * 9.4, h + 0.08, -d / 2 + 14 + Math.floor(i / 11) * 8.4, -90), { weight: 0.2, lift: 0.05, only: "mesh" })) : []),
    ...(p.model
      ? printed("plastic-graphite", p.model, d * 0.34, place(0, h + 0.12, 0, -90), { weight: 0.2 })
      : printed(p.body === "slider-purple-dark" ? "grey-shade" : "plastic-graphite", "Roku", p.name, place(0, h + 0.12, 0, -90), { weight: 0.2 })),
    ...(p.front ? printed("plastic-white", p.front, Math.min(5.4, h * 0.26), place(-w * 0.08, h * 0.45, front + 0.12), { weight: 0.15 }) : []),
    sheet("led-white", roundRect(4.6, 1.8, 0.9, 3), place(w / 2 - r - 3, h * 0.55, front + 0.08), { weight: 0.4, lift: 0.1 }),
    ...(p.tag ? tag(-w / 2, h * 0.42, front - r - 5) : []),
    ...p.back.flatMap(([kind, x, y]) => port(kind, place(x, y, -front - 0.06, 0, 180))),
    ...(p.left ?? []).flatMap(([kind, z, y]) => port(kind, place(-w / 2 - 0.06, y, z, 0, -90))),
    ...(p.right ?? []).flatMap(([kind, z, y]) => port(kind, place(w / 2 + 0.06, y, z, 0, 90))),
  ];
}

const TWO: Puck["size"] = [83.8, 83.8, 22.9, 13];
const two = (front: string, model: string | undefined, body: Material, back: readonly At[], more: Partial<Puck> = {}): Puck =>
  ({ size: TWO, body, top: body === "plastic-gloss" ? "plastic-black" : body, name: 17, front, model, tag: true, back, ...more });
const AV: readonly At[] = [["audio", 26, 11], ["hdmi", 2, 11], ["barrel", -26, 11]];

const EXPRESS: Puck = { size: [86, 38, 18, 7], body: "plastic-black", top: "matte-black", name: 12, back: [["hdmi", -9, 9], ["micro-usb", 16, 9]] };

/** The second generation's flat square box: a gloss case with pits over the back of its top and the model's name by the front edge. */
const xds = (front: string, model: string, back: readonly At[], more: Partial<Puck> = {}): Puck =>
  ({ size: [124.5, 124.5, 27, 12], body: "plastic-gloss", top: "plastic-black", name: 17, front, model, pits: true, tag: true, back, ...more });
const XDS_BACK: readonly At[] = [["barrel", 42, 12], ["hdmi", 18, 12], ["audio", -4, 12], ["ethernet", -28, 12]];

/** The rounded square puck of 2013: matte on top, the name large across it. */
const SQUARE: Puck = { size: [86.4, 86.4, 23, 22], body: "plastic-gloss", top: "plastic-char", name: 16, tag: true, back: AV };

/** A stick that plugs straight into a television: its plug at the left end, its power socket at the right. */
function stick(body: Material, power: PortKind): Piece[] {
  const long = 82, h = 11.4, w = 20.3;
  const plug = -long / 2 - 6;
  return [
    bar(body, long, h, w, 4, place(6, h / 2, 0), { weight: 1.4 }),
    bar("steel", 12.5, 4.6, 14, 0.7, place(plug + 6.2, h / 2, 0), { weight: 1 }),
    sheet("hole", roundRect(11.6, 3, 1, 2), place(plug - 0.1, h / 2, 0, 0, -90), { weight: 0.4, lift: 0.1 }),
    ...printed("grey-shade", "Roku", 9, place(2, h + 0.12, 0, -90), { weight: 0.2 }),
    ...port(power, place(long / 2 + 6.06, h / 2, 0, 0, 90)),
    bar("plastic-gloss", 7, 1.4, 2, 0.6, place(long / 2 - 6, h / 2, w / 2), { weight: 0.4 }),
  ];
}

/** The Streambar: a short soundbar with round ends, its front and ends all cloth, its sockets in a row at the back. */
function streambar(): Piece[] {
  const w = 356, d = 107, h = 61, r = 46;
  return [
    stood("matte-black", roundRect(w, d, r, 10), h - 3, 2, place(), { weight: 1.5 }),
    stood("plastic-char", roundRect(w - 8, d - 8, r - 4, 10), 3, 1.4, place(0, h - 3, 0), { weight: 1 }),
    // the weave of the cloth across the front, shown as fine upright ribs
    ...Array.from({ length: 52 }, (_, i) => sheet("plastic-char", roundRect(1.6, h - 14, 0.8, 1), place(-(w / 2 - r) + i * ((w - 2 * r) / 51), h / 2 - 1.5, d / 2 + 0.06), { weight: 0.3, only: "mesh" })),
    ...printed("grey-shade", "Roku", 9, place(0, h * 0.45, d / 2 + 0.2), { weight: 0.2 }),
    sheet("led-white", roundRect(3, 3, 1.5, 4), place(0, h * 0.75, d / 2 + 0.12), { weight: 0.3 }),
    ...([["barrel", 46], ["hdmi", 16], ["usb-a", -14]] as const).flatMap(([kind, x]) => port(kind, place(x, 24, -d / 2 - 0.06, 0, 180))),
  ];
}

const model = (pieces: () => Piece[]): Making => () => ({ pieces: pieces() });

export const ROKUS: Readonly<Record<string, Making>> = {
  "roku-2-hd-3000": model(() => puck(two("Roku 2", "HD", "plastic-gloss", AV, { left: [["microsd", -10, 6]] }))),
  "roku-2-xd-3050": model(() => puck(two("Roku 2", "XD", "plastic-gloss", AV, { left: [["microsd", -10, 6]] }))),
  "roku-2-xs-3100": model(() => puck(two("Roku 2", "XS", "plastic-gloss", [...AV, ["ethernet", -8, 11]].map(([kind, x, y]): At => [kind as PortKind, kind === "hdmi" ? 10 : kind === "audio" ? 29 : kind === "barrel" ? -29 : (x as number), y as number]), { left: [["microsd", -10, 6]], right: [["usb-a", -10, 11]] }))),
  "roku-lt-2400": model(() => puck(two("Roku LT", undefined, "slider-purple-dark", AV))),
  "roku-hd-2500": model(() => puck(two("Roku HD", undefined, "plastic-gloss", AV))),
  "roku-xds-2100": model(() => puck(xds("Roku XD|S", "XD", XDS_BACK, { right: [["usb-a", -14, 12]] }))),
  "roku-xd-2050": model(() => puck(xds("Roku XD", "XD", XDS_BACK))),
  "roku-hd-2000": model(() => puck(xds("Roku HD", "HD", XDS_BACK))),
  "roku-1-se-2710": model(() => puck(SQUARE)),
  "roku-express-3700": model(() => puck(EXPRESS)),
  "roku-express-3710": model(() => puck({ ...EXPRESS, back: [["hdmi", -3, 9], ["micro-usb", 20, 9], ["audio", -24, 9]] })),
  "roku-streaming-stick-hdmi-3500": model(() => stick("slider-purple-dark", "micro-usb")),
  "roku-streaming-stick-3600": model(() => stick("plastic-black", "micro-usb")),
  "roku-streaming-stick-hd-3840": model(() => stick("plastic-black", "usb-c")),
  "roku-streambar-9102": model(streambar),
};
