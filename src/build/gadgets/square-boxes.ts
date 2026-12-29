// The flat square boxes that sit by a router or a television: AirPort base stations, Time Capsules and the second and third Apple TV. One row each: size, corner, colour, the split of its lid and what is on its faces.
import { port } from "../ports.ts";
import type { Material } from "../kit.ts";
import { atHeight, circle, facing, inset, type Gadget, type Piece, place, type Point, roundRect, sheet, skin, solid, torusRing } from "../solid.ts";
import { hdmiSocket, mainsSocket, netSocket, seam, usbSocket } from "./parts.ts";
import { earphones } from "../bore.ts";
import { printed } from "./printed.ts";

type Socket = "barrel" | "mains" | "usb" | "usb-up" | "net" | "hdmi" | "micro" | "optical" | "jack" | "reset" | "lock" | "lamp" | "rca";
/** A socket or light on a face: its kind, how far right of the face's middle as one looks at it, and how high from the foot, in millimetres. */
type Part = readonly [Socket, number, number, Material?];
interface Box {
  size: readonly [number, number, number];
  corner: number;
  body: Material;
  top: Material;
  /** how high the groove under the lid runs */
  split?: number;
  /** a pale pad under the foot */
  pad?: boolean;
  front: readonly Part[];
  back: readonly Part[];
  right?: readonly Part[];
  /** the word on the lid: how tall its capitals are and how far right of the middle it stands */
  word?: readonly [string, number, number, Material];
  /** the words over the back's sockets: each word, how far right of the middle and how high */
  says?: readonly (readonly [string, number, number])[];
}

const APPLE_TV: Box = {
  size: [98, 98, 23], corner: 21, body: "matte-black", top: "matte-black", front: [], word: ["tv", 21, 10, "black-glass"],
  back: [["mains", -29, 10], ["hdmi", -6, 14], ["micro", -6, 6], ["optical", 13, 11], ["net", 31, 11]],
};
/** The first Apple TV: a wide aluminium slab with all its picture and sound sockets in a row behind. */
const APPLE_TV_ONE: Box = {
  size: [197, 197, 28], corner: 24, body: "rack-alu", top: "plastic-stone-grey", front: [["lamp", 82, 9]], word: ["tv", 36, 14, "plastic-white"],
  says: [["video", 6, 22], ["audio", 49, 22], ["optical audio", 74, 22]],
  back: [["mains", -75, 14], ["usb", -63, 14], ["net", -49, 14], ["hdmi", -30, 14], ["rca", -11, 14, "print-red"], ["rca", 6, 14, "plastic-blue"], ["rca", 23, 14, "button-green"], ["rca", 41, 14, "plastic-white"], ["rca", 57, 14, "print-red"], ["optical", 74, 14]],
};
const EXPRESS: Box = {
  size: [98, 98, 23], corner: 19, body: "plastic-light-grey", top: "plastic-white", front: [["lamp", 28, 9]],
  back: [["mains", -30, 11], ["net", -9, 11], ["net", 8, 11], ["usb-up", 23, 11], ["reset", 34, 15], ["jack", 34, 8]],
};
const EXTREME: Box = {
  size: [165, 165, 34], corner: 30, body: "plastic-light-grey", top: "plastic-white", split: 19, pad: true, front: [["lamp", 56, 9]],
  back: [["barrel", -55, 10], ["usb", -39, 10], ["net", -18, 10], ["net", 2, 10], ["net", 19, 10], ["net", 36, 10], ["reset", 49, 10], ["lock", 57, 10]],
};
const CAPSULE: Box = {
  size: [197, 197, 36], corner: 34, body: "plastic-light-grey", top: "plastic-white", split: 21, pad: true, front: [["lamp", 66, 10]],
  back: [["mains", -56, 10], ["usb", -35, 10], ["net", -13, 10], ["net", 6, 10], ["net", 23, 10], ["net", 41, 10], ["reset", 55, 10], ["lock", 63, 10]],
};
/** The first AirPort Express has its sockets and its reset hole on one end, its status light on the long side beside them and the plug, folded, on the other end. */
const PLUG: Box = {
  size: [94, 75, 28.5], corner: 13, body: "plastic-light-grey", top: "plastic-white", split: 14, front: [],
  right: [["net", -21, 14], ["usb", -1, 14], ["jack", 15, 14], ["reset", 24, 10]],
  back: [["lamp", 9, 14]],
};

function socket([kind, , , ring]: Part, at: ReturnType<typeof place>): Piece[] {
  if (kind === "rca") return [...port("rca", at), solid(ring ?? "plastic-white", torusRing(4.6, 0.8, 20), at.clone().multiply(place(0, 0, 0.3, 90)), { weight: 0.4 })];
  if (kind === "net") return netSocket(at);
  if (kind === "usb") return usbSocket(at, "plastic-white");
  if (kind === "usb-up") return usbSocket(at.multiply(place(0, 0, 0, 0, 0, 90)), "plastic-white");
  if (kind === "hdmi") return hdmiSocket(at);
  if (kind === "mains") return mainsSocket(at);
  if (kind === "micro") return port("micro-usb", at);
  if (kind === "optical") return [sheet("plastic-char", roundRect(9.6, 9.6, 1, 2), at, { weight: 0.5, lift: 0.1 }), ...port("toslink", at.clone().multiply(place(0, 0, 0.2)))];
  if (kind === "jack") return [sheet("steel", circle(3.1, 18), at, { weight: 0.4, lift: 0.1 }), earphones(sheet("hole", circle(1.8, 14), at, { weight: 0, lift: 0.16 }))];
  if (kind === "barrel") return port("barrel", at);
  if (kind === "lock") return port("kensington", at.clone().multiply(place(0, 0, 0.02, 0, 0, 90)));
  if (kind === "reset") return [sheet("hole", circle(1.2, 10), at, { weight: 0.3, lift: 0.1 })];
  return [sheet("led-power", circle(1.5, 12), at, { weight: 0.3, lift: 0.1 })];
}

const squareBox = (box: Box): (() => Gadget) => () => {
  const [w, d, h] = box.size;
  const [word, high, right, ink] = box.word ?? ["", 0, 0, "hole" as const];
  const outline = roundRect(w, d, box.corner, 8);
  const ring = (y: number, by = 0) => atHeight(inset(outline, by), y);
  const groove = box.split === undefined ? [] : [ring(box.split - 0.7), ring(box.split - 0.5, 0.9), ring(box.split + 0.5, 0.9), ring(box.split + 0.7)];
  const rings = [ring(0, 2.4), ring(0.8, 0.9), ring(2.2), ...groove, ring(h - 1.8), ring(h - 0.5, 0.7), ring(h, 1.9)];
  const sides = [
    ...box.front.flatMap((p) => socket(p, facing.front(p[1], p[2], d / 2))),
    ...box.back.flatMap((p) => socket(p, facing.back(0, 0, -d / 2).multiply(place(p[1], p[2], 0)))),
    ...(box.right ?? []).flatMap((p) => socket(p, facing.right(w / 2, 0, 0).multiply(place(p[1], p[2], 0)))),
  ];
  // the folded plug: its own square of the case and the two blades lying against the end
  const plug: Piece[] = box.right
    ? [
        seam([[-w / 2 + 1.5, 6], [-w / 2 + 26, 6], [-w / 2 + 26, d / 2 - 2]], 0.7, facing.top(0, h, 0), { mat: "plastic-grey" }),
        ...[-22, -9].map((z) => solid("steel", skin([atHeight(roundRect(1.3, 6, 0.5, 2).map(([x, y]): Point => [x - w / 2 - 0.5, y - z]), 6), atHeight(roundRect(1.3, 6, 0.5, 2).map(([x, y]): Point => [x - w / 2 - 0.5, y - z]), 22)], 30), place(), { weight: 0.8 })),
      ]
    : [];
  return {
    pieces: [
      solid(box.body, skin(rings, 40), place(), { weight: 1.8 }),
      sheet(box.top, inset(outline, 2.1), facing.top(0, h, 0), { weight: 0.7 }),
      ...(box.pad ? [sheet("plastic-light-grey", inset(outline, 9), facing.bottom(0, 0, 0), { weight: 0.6 })] : []),
      ...(word ? printed(ink, word, high, facing.top(right, h, 0), { heavy: true }) : []),
      ...(box.says ?? []).flatMap(([text, x, y]) => printed("plastic-char", text, 3, facing.back(0, 0, -d / 2).multiply(place(x, y, 0)), { only: "mesh" })),
      ...sides,
      ...plug,
    ],
    prints: [{ id: "top", at: [0, h + 0.1, word ? d * 0.27 : 0], turn: [-90, 0, 0], w: w * 0.4, h: d * 0.18 }],
  };
};

const each = (box: Box, keys: readonly string[]) => keys.map((key) => [key, squareBox(box)] as const);
export const SQUARE_BOX_GADGETS: Readonly<Record<string, () => Gadget>> = Object.fromEntries([
  ...each(APPLE_TV, ["apple-tv-2nd-generation", "apple-tv-3rd-generation"]),
  ...each(APPLE_TV_ONE, ["apple-tv-1st-generation"]),
  ...each(PLUG, ["airport-express", "airport-express-802-11n-1st-generation"]),
  ...each(EXPRESS, ["airport-express-802-11n-2nd-generation"]),
  ...each(EXTREME, ["1st", "2nd", "3rd", "4th", "5th"].map((n) => `airport-extreme-802-11n-${n}-generation`)),
  ...each(CAPSULE, ["1st", "2nd", "3rd", "4th"].map((n) => `airport-time-capsule-802-11n-${n}-generation`)),
]);
