// THEC64 of 2019: the Commodore 64 made again in its full size, with a keyboard that works. The case and its keys are those of commodore-64.ts; two photographs of the new machine from above (Wikimedia Commons,
// THEC64 Maxi by Morn and The C64 by M. Strohmeier, both CC0) show the same keys and grooves, the longer stripes, the lamp a little further to the right and, by the two plugs at the back, where its sockets are. The sockets of the
// right side and the heights of those behind were only measured, on a reviewer's pictures. The underside is plain: a raised plate of text and a silver label are on it, and no photograph shows where. No word on the pills
// and no mark on any key.
import type { DeskSpec, onFace, Piece } from "../desk.ts";
import type { Material } from "../kit.ts";
import { back, band, breadbin, GROOVE, RECESS, right, SEAM } from "./commodore-64.ts";

/** The pill at the left, the place of the name left plain between the two ends of the stripes: each stripe's colour, and how far it runs into the round ends. */
const STRIPES: [Material, number][] = [
  ["rainbow-red", 2.2],
  ["rainbow-orange", 0.7],
  ["rainbow-yellow", 0.4],
  ["rainbow-green", 0.7],
  ["rainbow-sky", 2.2],
];
const [FROM, TO] = [-175.4, -67.4];
const pill: Piece[] = [
  band.mark("shell", (FROM + TO) / 2, GROOVE, TO - FROM, 10.4, { r: 5.2, mat: "pill-dusk", over: 2 }),
  ...STRIPES.flatMap(([mat, by], index) =>
    [
      [FROM + 2 + by, -167],
      [-142, TO - 2 - by],
    ].map(([a, b]) => band.mark("shell", (a + b) / 2, GROOVE - 3.4 + index * 1.7, b - a, 1.15, { mat, over: 3, tint: true })),
  ),
];

/** A USB socket: its steel edge, the dark inside and the white tongue. */
const usb = (face: ReturnType<typeof onFace>, x: number, y: number): Piece[] => [
  face.mark("metal", x, y, 14, 6.4, { over: 2 }),
  face.mark("slot", x, y, 12.6, 5, { over: 3, socket: "usb-a" }),
  face.mark("dark", x, y - 0.9, 11.4, 1.9, { mat: "plastic-white", over: 5 }),
];

export const THEC64: DeskSpec = {
  pieces: [
    ...breadbin({ plastic: "plastic-tan", shade: "beige-shade", keys: "key-brown", functions: "key-flint", badge: "pill-dusk", grooves: pill, lamp: 158.3 }),
    // the right side: three USB sockets and the round switch, in the recess across the seam
    RECESS,
    ...[-1.5, 18.7, 37.8].flatMap((x) => usb(right, x, 24.2)),
    right.round("slot", 68.5, 25, 12.4, { over: 1 }),
    right.round("key", 68.5, 25, 11, { mat: "console-rib", over: 2 }),
    // the back, as seen from behind, left to right, on the seam: the current, the picture and a USB socket
    back.mark("metal", -124, SEAM, 8.6, 3, { r: 0.8, over: 1 }),
    back.mark("slot", -124, SEAM, 7.6, 2, { r: 0.6, over: 3, socket: "micro-usb" }),
    back.mark("metal", -103.6, SEAM - 2, 15.4, 5.8, { r: 1.4, over: 1 }),
    back.mark("slot", -103.6, SEAM - 2, 14.2, 4.6, { r: 1, over: 3, socket: "hdmi" }),
    back.mark("dark", -103.6, SEAM - 1.6, 11, 1.4, { mat: "plastic-grey", over: 5 }),
    ...usb(back, -81.5, SEAM - 1.9),
  ],
};
