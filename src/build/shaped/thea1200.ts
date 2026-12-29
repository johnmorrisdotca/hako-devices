// THEA1200 of 2026: the Amiga 1200 made again in its full size, without a disk drive. Case and keys are those of amiga-1200.ts. What is new behind was only looked at, on the maker's own picture of the back and a
// reviewer's of its sockets, for their number, order and places: a square switch, one socket for the current, one for the picture and four USB ones. There is no slot for a card on the left, and the slot for a disk is
// closed behind. The underside is plain because no photograph of it was found; it stands on the feet of the first machine. No badge's words and no mark on any key.
import type { DeskSpec } from "../desk.ts";
import { case1200, wall } from "./amiga-1200.ts";
import { back } from "./amiga-parts.ts";

/** Across the back, as seen from behind. */
const USB = [38.4, 57, 75.6, 94.2];

export const THEA1200: DeskSpec = {
  packed: true,
  pieces: [
    ...case1200("stone-groove"),
    // the five catches in the seam behind
    ...[-206, -100, 4.4, 107, 208].map((x) => wall.mark("slot", x, 39.2, 13.6, 1.7)),
    back.mark("slot", -22, 14.5, 11, 11, { r: 1.6, mat: "groove-deep" }),
    back.mark("key", -22, 14.5, 9.4, 9.4, { r: 1.2, mat: "console-cream", over: 2 }),
    back.mark("metal", -5.7, 14.5, 9.4, 3.6, { r: 1.8, mat: "alu-dark" }),
    back.mark("slot", -5.7, 14.5, 8.2, 2.4, { r: 1.2, over: 3, socket: "usb-c" }),
    back.mark("metal", 15, 14.5, 15.4, 6, { r: 1.4, mat: "alu-dark" }),
    back.mark("slot", 15, 14.5, 14, 4.6, { r: 1, over: 3, socket: "hdmi" }),
    back.mark("dark", 15, 14.9, 11, 1.3, { mat: "plastic-char", over: 5 }),
    ...USB.flatMap((x) => [back.mark("slot", x, 15.6, 14.4, 6.8, { r: 0.6 }), back.mark("metal", x, 15.6, 13.4, 5.8, { mat: "alu-dark", over: 2 }), back.mark("slot", x, 15.6, 12.2, 4.6, { over: 3, socket: "usb-a" }), back.mark("dark", x, 16.8, 11, 1.7, { mat: "plastic-white", over: 5 })]),
  ],
};
