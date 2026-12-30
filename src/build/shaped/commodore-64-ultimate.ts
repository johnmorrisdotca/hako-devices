// The Commodore 64 Ultimate of 2025, in its beige edition: the 1982 case made again, with two joystick sockets, a square switch and a barrel socket on its right side, and an HDMI, a network
// and two USB sockets where the user port was. The case is the older machine's, measured on its public-domain photographs; the
// new sockets have their standard sizes and stand evenly in the opening, in the order that the maker's pictures show.
import type { DeskSpec } from "../desk.ts";
import { back, breadbin, CARTRIDGE, din, opening, pill, RECESS, right, stick, trayBack, VENTS } from "./commodore-64.ts";
import { newPower, newSockets } from "./commodore-parts.ts";

export const COMMODORE_64_ULTIMATE: DeskSpec = {
  pieces: [
    ...breadbin({ plastic: "putty", shade: "putty-shade", keys: "key-umber", functions: "key-camel", badge: "plastic-grey", grooves: [...VENTS, ...pill("plastic-grey")] }),
    // the right side: two joystick sockets in their steel plates, the square switch and the barrel socket, in the recess across the seam
    RECESS,
    right.mark("shell", 14.9, 19.5, 67.5, 12, { mat: "alu-dark", over: 1 }),
    ...stick(-2.2, 19.5, "alu"),
    ...stick(32, 19.5, "alu"),
    ...newPower(right, 55.6, 19.6),
    // the back, as seen from behind: the long shallow ridge over the sockets, the cartridge slot, the small switch, the round jack, the picture and disk-drive sockets, and the last opening's new sockets
    back.mark("dark", 5, 39, 362, 6, { r: 0.6, line: 0.5, mat: "putty-shade" }),
    ...CARTRIDGE,
    back.mark("slot", -60.3, 24.8, 10, 7.6, { r: 0.6, over: 1 }),
    back.mark("key", -60.3, 25.6, 9, 2, { mat: "plastic-grey", over: 2 }),
    back.round("slot", -35, 24.2, 12, { over: 1 }),
    back.round("dark", -35, 24.6, 7, { mat: "plastic-char", over: 2 }),
    back.round("slot", -35, 24.6, 3.4, { over: 3, open: {} }),
    ...din(0.4, 22.7, "plastic-char", { w: 18, h: 17 }),
    ...din(29.6, 22.7, "plastic-white", { w: 18, h: 17 }),
    opening(74.1, 50.7, 3.9, 19.6, { deep: 8, tongue: [40, 1.6, 3.2, 10] }),
    trayBack.mark("metal", 69, 15, 9, 3.6, { mat: "plastic-beige", over: 2 }),
    trayBack.mark("metal", 83.5, 15, 16, 3.6, { mat: "plastic-beige", over: 2 }),
    opening(147.6, 77.3, 3.9, 19.6),
    ...newSockets(trayBack, 147.6, 18.4),
  ],
};
