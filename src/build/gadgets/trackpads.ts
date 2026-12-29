// The three Magic Trackpads: an aluminium wedge with a pale glass pad. The first stands on the round tube that holds its two cells; the later two are flat wedges with a socket and a switch behind.
import { port } from "../ports.ts";
import { across, circle, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud } from "../solid.ts";

const body = "rack-alu";
const glass = "plastic-stone-grey";

/** A side profile carried across the width, its corners in plan turned on a radius `r`; `rear` is off where the back ends in the tube. */
function wedge(side: readonly Point[], width: number, r: number, rear = true): Piece {
  const middle = side.reduce((sum, [z, y]): Point => [sum[0] + z / side.length, sum[1] + y / side.length], [0, 0] as Point);
  const at = (e: number) => {
    const back = r - Math.sqrt(r * r - (r - e) ** 2);
    return side.map(([z, y]): Point => [z > middle[0] ? z - back : z + (rear ? back : 0), e ? y : middle[1] + (y - middle[1]) * 0.86]);
  };
  const ends = [0, 0.04, 0.16, 0.4, 0.68, 1].map((part) => part * r);
  const rows = [...ends.map((e) => across(at(e), e - width / 2)), ...ends.reverse().map((e) => across(at(e), width / 2 - e))];
  return solid(body, skin(rows, 44), place(), { plain: true, line: skin([rows[2], rows[rows.length - 3]]) });
}

/** The pad lies on the slope from the front edge up to the back. */
function pad(w: number, d: number, r: number, z: number, front: readonly [number, number], back: readonly [number, number]): Piece {
  const slope = Math.atan2(back[1] - front[1], front[0] - back[0]);
  const y = front[1] + (front[0] - z) * Math.tan(slope);
  return pushed(glass, roundRect(w, d, r, 4), 0.5, 0.25, facing.top(0, y - 0.3, z).multiply(place(0, 0, 0, slope * 180 / Math.PI)), { weight: 0.7 }, 1);
}

/** The round tube along the back of the first, which holds its two cells: closed at both ends. */
function tube(width: number, z: number, r: number): Piece {
  const ring = (by: number) => Array.from({ length: 24 }, (_, i): Point => [z + (r - by) * Math.sin((i * Math.PI) / 12), r - (r - by) * Math.cos((i * Math.PI) / 12)]);
  const rows = [across(ring(0.8), -width / 2), across(ring(0), 0.8 - width / 2), across(ring(0), width / 2 - 0.8), across(ring(0.8), width / 2)];
  return solid(body, skin(rows, 44), place(), { line: skin([rows[1], rows[2]]) });
}

function first(): Gadget {
  // front lip, the slope up into the tube, and back along the foot
  const side: Point[] = [[65, 1], [65, 3.6], [63.8, 4.6], [-52, 18.7], [-55.5, 9.6], [-50, 0], [60, 0]];
  const cap = facing.left(-65.5, 9.6, -55.5);
  return {
    pieces: [
      wedge(side, 131, 6, false),
      tube(131, -55.5, 9.6),
      pad(127, 106, 5, 9, [64, 4.7], [-50, 18.5]),
      stud("steel", 5.6, 1.4, 0.4, facing.right(65.5, 9.6, -55.5), { press: { names: ["power"], travel: 0.6 }, weight: 0.5 }, 20),
      sheet("led-power", circle(0.9, 8), facing.right(65.55, 16, -55.5), { lift: 0.1, weight: 0.3 }),
      // the cap over the cells, with the slot a coin turns it by
      sheet("plastic-char", circle(7.8, 24), cap, { lift: 0.05, weight: 0.5 }),
      stud(body, 7.3, 0.7, 0.3, cap, { weight: 0.4 }, 24),
      sheet("plastic-char", roundRect(8, 1.3, 0.5, 2), cap, { lift: 0.75, weight: 0.3 }),
    ],
  };
}

function later(socket: "lightning" | "usb-c"): Gadget {
  const side: Point[] = [[57.45, 0.6], [57.45, 4], [56.4, 4.9], [-56.4, 10.9], [-57.45, 10], [-57.45, 3.6], [-54, 0], [54, 0]];
  const rear = (x: number) => facing.back(x, 6, -57.5);
  return {
    pieces: [
      wedge(side, 160, 9),
      pad(156, 109, 7, 0, [56.4, 4.9], [-56.4, 10.9]),
      ...port(socket, rear(0)),
      pushed("plastic-char", roundRect(10, 3.4, 1.7, 3), 0.4, 0.15, rear(-48), { weight: 0.4 }, 1),
      pushed("plastic-light-grey", circle(1.6, 12), 1, 0.3, rear(-45.6), { press: { names: ["power"], travel: 0.5 }, weight: 0.3 }, 1),
      sheet("led-lime", circle(0.6, 8), rear(-40), { lift: 0.5, weight: 0.2 }),
      // the window the radio looks through
      sheet("plastic-light-grey", roundRect(62, 4.2, 2, 3), rear(36), { lift: 0.1, weight: 0.3 }),
    ],
  };
}

export const TRACKPADS: Readonly<Record<string, () => Gadget>> = {
  "apple-magic-trackpad-1st-generation": first,
  "apple-magic-trackpad-2nd-generation": () => later("lightning"),
  "apple-magic-trackpad-3rd-generation": () => later("usb-c"),
};
