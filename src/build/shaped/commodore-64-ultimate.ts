// The Commodore 64 Ultimate of 2025, in its beige edition: the 1982 case made again, with two joystick sockets, a square switch and a barrel socket on its right side, and an HDMI, a network
// and two USB sockets where the user port was. The case is the older machine's, measured on its public-domain photographs; the
// new sockets have their standard sizes and stand evenly in the opening, in the order that the maker's pictures show.
import type { DeskSpec } from "../desk.ts";
import { back, breadbin, CARTRIDGE, din, opening, right, stick, trayBack } from "./commodore-64.ts";
import { newPower, newSockets } from "./commodore-parts.ts";

export const COMMODORE_64_ULTIMATE: DeskSpec = {
  pieces: [
    ...breadbin("putty", "putty-shade", "key-umber", "key-camel", "plastic-grey"),
    // the right side: two joystick sockets in their steel plates, the square switch and the barrel socket, in the recess across the seam
    right.mark("panel", 34, 18, 106, 21, { r: 3, mat: "plastic-char" }),
    right.mark("shell", 15.75, 15, 31, 12, { cols: 2, gap: 0.5, mat: "alu-dark", over: 1 }),
    ...stick(0, 15, "alu"),
    ...stick(31.5, 15, "alu"),
    ...newPower(right, 54.5, 15),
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
    ...newSockets(trayBack, 148.5, 12.9),
  ],
};
