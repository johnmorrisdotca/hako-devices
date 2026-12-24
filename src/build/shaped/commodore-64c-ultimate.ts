// The Commodore 64C Ultimate of 2026, in its beige edition: made in the moulds of 1986, so its case is the Commodore 64C's. The back has an HDMI, a network and two USB sockets where the
// user port was, in the order the maker's pictures show; its right side was drawn from the case of 1986, with no photograph of the new one: its switch and barrel socket are taken from the Commodore 64 Ultimate.
import type { DeskSpec } from "../desk.ts";
import { back, BACK_LEFT, din, opening, right, stick, wedge } from "./commodore-64c.ts";
import { newPower, newSockets } from "./commodore-parts.ts";

export const COMMODORE_64C_ULTIMATE: DeskSpec = {
  pieces: [
    ...wedge({ plastic: "plastic-stone", shade: "stone-groove", keys: "key-stone", functions: "key-ash", plate: "plate-stone" }),
    right.mark("dark", 52.6, 18.1, 101, 18.6, { r: 1, line: 0.6, mat: "plate-stone" }),
    ...stick(17.7, 17.7, "alu"),
    ...stick(49, 17.7, "alu"),
    ...newPower(right, 72, 18.2),
    ...BACK_LEFT,
    ...din(-2.3, 19.8, "plastic-char", { w: 17, h: 17, r: 8.5 }),
    ...din(27.4, 19.8, "plastic-beige", { w: 15.4, h: 15.4, r: 7.7 }),
    opening(72.6, 51, 3.4, 17),
    back.mark("metal", 66, 14, 10, 5, { mat: "plastic-beige", over: 1 }),
    back.mark("metal", 82, 14, 18, 5, { mat: "plastic-beige", over: 1 }),
    opening(146, 78, 3.4, 17),
    ...newSockets(back, 146, 16.4),
  ],
};
