// The Commodore 64 Ultimate of 2025, in its beige edition: the 1982 case made again, with two joystick sockets, a square switch and a barrel socket on its right side, and an HDMI, a network
// and two USB sockets where the user port was. The case is the older machine's, measured on its public-domain photographs; the
// new sockets have their standard sizes and stand evenly in the opening, in the order that the maker's pictures show.
import type { DeskSpec, Piece } from "../desk.ts";
import { back, breadbin, CARTRIDGE, din, opening, right, stick, trayBack } from "./commodore-64.ts";

/** A steel frame round a dark mouth, hanging under the edge of its opening. */
const framed = (x: number, y: number, w: number, h: number, r = 0.6): Piece[] => [trayBack.mark("metal", x, y, w, h, { r, over: 2 }), trayBack.mark("slot", x, y, w - 1.6, h - 1.6, { r: r * 0.7, over: 3 })];

export const COMMODORE_64_ULTIMATE: DeskSpec = {
  pieces: [
    ...breadbin("putty", "putty-shade", "key-umber", "key-camel", "plastic-grey"),
    // the right side: two joystick sockets in their steel plates, the square switch and the barrel socket, in the recess across the seam
    right.mark("panel", 34, 18, 106, 21, { r: 3, mat: "plastic-char" }),
    right.mark("shell", 15.75, 15, 31, 12, { cols: 2, gap: 0.5, mat: "alu-dark", over: 1 }),
    ...stick(0, 15, "alu"),
    ...stick(31.5, 15, "alu"),
    right.mark("shell", 54.5, 15, 12.5, 13, { mat: "plastic-grey", over: 1 }),
    right.mark("slot", 54.5, 15, 10.5, 11, { over: 2 }),
    right.mark("dark", 54.5, 17.4, 9.4, 5, { mat: "plastic-char", over: 3 }),
    right.mark("shell", 71, 15, 9, 11, { mat: "plastic-grey", over: 1 }),
    right.round("slot", 71, 15.6, 6.6, { over: 2 }),
    // the back, as seen from behind: the long shallow ridge over the sockets, the cartridge slot, the small switch, the round jack, the picture and disk-drive sockets, and the last opening's new sockets
    back.mark("dark", 5, 31, 362, 6, { r: 0.6, line: 0.5, mat: "putty-shade" }),
    ...CARTRIDGE,
    back.mark("slot", -64.3, 16.6, 10, 7.6, { r: 0.6, over: 1 }),
    back.mark("key", -64.3, 17.4, 9, 2, { mat: "plastic-grey", over: 2 }),
    back.round("slot", -38.8, 17, 12, { over: 1 }),
    back.round("dark", -38.8, 17.4, 7, { mat: "plastic-char", over: 2 }),
    back.round("slot", -38.8, 17.4, 3.4, { over: 3 }),
    ...din(-3.3, 16.2, "plastic-char"),
    ...din(27, 16.2, "plastic-white"),
    opening(73.2, 50, 3.2, 13),
    trayBack.mark("metal", 69, 10.4, 9, 3.6, { mat: "plastic-beige", over: 2 }),
    trayBack.mark("metal", 83.5, 10.4, 16, 3.6, { mat: "plastic-beige", over: 2 }),
    opening(148.5, 78, 3.2, 13),
    ...framed(120.6, 9.8, 15, 5.5, 1.4),
    ...framed(139.7, 8.2, 16, 9.4),
    trayBack.mark("light", 134.2, 12.2, 2.6, 1, { mat: "led-power", over: 3 }),
    ...framed(158.6, 9.4, 14.5, 6),
    ...framed(176.7, 9.4, 14.5, 6),
  ],
};
