// The Commodore VIC-20 of 1980, in the case the Commodore 64 took over: about 403 by 204 by 72 mm (Carleton University's vintage computing collection, item vin141). Its side and its back
// were measured on two photographs taken straight at them (Wikimedia Commons, Commovc20side5580-01 and Commovc20back-01, by Fentriss and MagentaGreen, CC0), the rest on two public-domain
// ones (Commodore-VIC-20-FL and -FR, by Evan-Amos). No badge's words and no mark on any key.
import type { DeskSpec } from "../desk.ts";
import { band, breadbin, din, opening, POWER, RECESS, stick, trayBack } from "./commodore-64.ts";

/** The pill in the grooves: its left two thirds black, its right end gold. */
const PILL = 31.5;

export const COMMODORE_VIC_20: DeskSpec = {
  pieces: [
    ...breadbin({
      plastic: "cream",
      shade: "cream-shade",
      keys: "key-brown",
      functions: "key-caramel",
      badge: "console-gold",
      grooves: [band.mark("shell", -123, PILL, 106, 10.4, { r: 5.2, mat: "console-gold", over: 2 }), band.mark("shell", -140, PILL, 72, 10.4, { r: 5.2, mat: "plastic-black", over: 3 }), band.mark("shell", -113, PILL, 16, 10.4, { mat: "plastic-black", over: 3, line: 0 })],
    }),
    // the right side: one joystick socket, the power switch and the power socket
    RECESS,
    ...stick(7.7, 19.3),
    ...POWER(42.3),
    // the back, as seen from behind, left to right: the wide slot with its blue connector for memory and cartridges, the picture and disk-drive sockets, and the openings for a tape deck and for the user's own things
    opening(-89.5, 142.6, 13, 29.6),
    trayBack.mark("shell", -86.4, 20.7, 106.3, 10, { r: 1.5, mat: "connector-blue", over: 8 }),
    trayBack.mark("slot", -87.5, 20.7, 84, 2.4, { over: 9, open: { deep: 8, pins: [22] } }),
    trayBack.mark("slot", -87.5, 20.7, 1.8, 6.6, { cols: 22, gap: 2.16, over: 9 }),
    trayBack.round("slot", -86.4, 20.7, 3, { cols: 2, gap: 97, over: 9 }),
    ...din(0, 22.7, "plastic-char", { w: 18, h: 17 }),
    ...din(29.2, 22.7, "plastic-char", { w: 18, h: 17 }),
    opening(74.1, 50.7, 3.9, 19.6, { deep: 8, tongue: [48, 2, -0.75, 6] }),
    opening(147.6, 77.3, 3.9, 19.6, { deep: 8, tongue: [74, 2, 0.25, 12] }),
    trayBack.mark("metal", 74.1, 11, 48, 2, { mat: "alu-dark", over: 1 }),
    trayBack.mark("metal", 147.6, 12, 74, 2, { mat: "alu-dark", over: 1 }),
  ],
};
