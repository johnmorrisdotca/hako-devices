// The clear waterproof case of the HERO3+ and 4: a box with a black framed window over the lens, steel keys over the camera's own, a latch on top, mount fingers underneath and a back that swings down. A camera goes in from behind.
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Piece, place, roundRect, sheet, stud } from "../solid.ts";
import { strokes } from "./calculator-parts.ts";
import { fine, main, powerSign } from "./camera-parts.ts";
import { plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";

const outline = plate(-32.5, 7, 32.5, 54, 6, 6);
const inside = plate(-30.2, 9, 30.2, 51.6, 4, 4);
/** Where the lens of the camera inside comes through. */
const [LX, LY] = [14.6, 34.4];

const key = (name: string, at: ReturnType<typeof place>, r: number, high: number): Piece[] => [
  stud("steel", r + 1, 1.2, 0.3, at, fine, 24),
  stud("alu", r, high, 0.6, at, { ...fine, press: { names: [name], travel: 0.8 } }, 24),
];

export function housing(_lay?: Lay, state?: DeviceState): Doored {
  const frame = place(LX, LY, 8);
  const mode = place(-18, 18.6, 8);
  const model: Doored = { pieces: [
    body("clear", outline, -16, 6, { holes: [inside] }, place(), main),
    body("clear", outline, 6, 8, { holes: [circle(12.6, 32, LX, LY)] }, place(), fine),
    // the lens window: a black frame held by six screws, and the pane in it
    body("plastic-black", roundRect(36, 36, 6, 5), 0, 10.6, { front: 1.2, steps: 2, holes: [circle(12.6, 32)] }, frame, main),
    sheet("clear", circle(12.6, 32), place(LX, LY, 18.2), { weight: 0.5, lift: 0.02 }),
    ...[[-14.6, 14.6], [0, 15.4], [14.6, 14.6], [-14.6, -14.6], [0, -15.4], [14.6, -14.6]].map(([x, y]) => stud("steel", 1.5, 0.5, 0.2, frame.clone().multiply(place(x, y, 10.6)), fine, 12)),
    ...key("shutter", facing.top(-17, 54, -3), 4.6, 3.2),
    ...key("mode", mode, 5.4, 2.6),
    strokes("matte-black", powerSign(0, 0, 2), 0.42, mode, { press: { names: ["mode"], travel: 0.8 }, weight: 0 }, 2.64),
    ...key("settings", facing.left(-32.5, 38, -3), 3.6, 2.4),
    // the latch over the top of the back, and the two hinges it and the back turn on
    bar("plastic-black", 30, 4.4, 13, 1.2, place(4, 55.4, -11), fine, 2),
    bar("plastic-black", 20, 3, 4, 1, place(0, 8, -17.5), fine, 1),
    // the two fingers that take a mount
    ...[-4.6, 4.6].map((x) => body("clear", plate(x - 1.5, 0, x + 1.5, 8, [3, 0, 0, 3], 4), -7, 3, {}, place(), fine)),
  ] };
  const back = { pieces: [body("clear", outline, -18.6, -16, { back: 0.8, steps: 2 }, place(), main), body("matte-black", inside, -16.2, -15.9, { holes: [plate(-29, 10.2, 29, 50.4, 3, 4)] }, place(), { plain: true, weight: 0.4 })] };
  if (opens(state, "back-door")) model.doors = [{ ...doorOf("gopro-hero-housing", "back-door", state, back), behind: true }];
  else model.pieces = [...model.pieces, ...back.pieces];
  return model;
}
