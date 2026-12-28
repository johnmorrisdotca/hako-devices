import { across, bar, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, skin, solid } from "../solid.ts";
import { eased } from "./handhelds-wide.ts";
import { fine } from "./wii-u-controls.ts";
import { chargeSocket } from "./wii-u-gamepad.ts";

// The two supports have the same angle. The play stand is a bent
// sheet. The cradle has a heavier base with contact pads in the trough.
function support(cradle: boolean): Gadget {
  const profile: Point[] = cradle
    ? [[-35, 0], [26, 0], [26, 18], [23, 21], [17, 21], [13, 14.8], [-7, 3.8], [-30, 44], [-35, 44]]
    : [[-40, 1], [-28, 42], [-12, 9], [13, 14], [20, 20], [23, 18], [15, 11], [-10, 6], [-27, 36], [-37, 0]];
  const edge = cradle ? profile : eased(profile);
  const runs = [-64, -62, -59, 59, 62, 64].map(x => {
    const d = Math.max(0, Math.abs(x) - 59);
    return across(edge.map(([z, y]): Point => [z * (1 - d * 0.008), y * (1 - d * 0.018)]), x);
  });
  const pieces: Piece[] = [solid("matte-black", skin(runs, 50), place(), { plain: true, weight: 1.1 })];
  const seat = place(0, cradle ? 9 : 6, 2, -30);
  if (cradle) {
    pieces.push(...chargeSocket(facing.back(0, 14, -35)));
    for (const s of [-1, 1]) {
      pieces.push(
        bar("gold", 4.2, 1.3, 4.8, 0.3, seat.clone().multiply(place(s * 16, 0.5, 0)), fine, 1),
        sheet("hole", roundRect(18, 7.5, 3.6, 4), seat.clone().multiply(facing.top(s * 37, 0.2, 0)), fine),
        bar("rubber", 7, 2, 4, 0.65, place(50 * s, 42.5, -28), fine, 1),
      );
    }
    pieces.push(bar("plastic-char", 8, 4, 6, 0.5, seat.clone().multiply(place(0, 1, 0)), fine, 1));
  }
  return { pieces };
}

export const gameStand = () => support(false);
export const gameCradle = () => support(true);
