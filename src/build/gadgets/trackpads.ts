// The three Magic Trackpads: an aluminium wedge with a pale glass pad. The first stands on the round tube that holds its two cells; the later two are flat wedges with a socket and a switch behind.
import { port } from "../ports.ts";
import { across, circle, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud } from "../solid.ts";

const body = "brushed-silver";

/** A side profile carried across the width, its two ends eased by a millimetre. */
function wedge(side: readonly Point[], width: number): Piece {
  const middle = side.reduce((sum, [z, y]): Point => [sum[0] + z / side.length, sum[1] + y / side.length], [0, 0] as Point);
  const eased = side.map(([z, y]): Point => [middle[0] + (z - middle[0]) * 0.985, middle[1] + (y - middle[1]) * 0.86]);
  const rows = [across(eased, -width / 2), across(side, -width / 2 + 1), across(side, width / 2 - 1), across(eased, width / 2)];
  return solid(body, skin(rows, 44), place(), { plain: true, line: skin([rows[1], rows[2]]) });
}

/** The pad lies on the slope from the front edge up to the back. */
function pad(w: number, d: number, z: number, front: readonly [number, number], back: readonly [number, number]): Piece {
  const slope = Math.atan2(back[1] - front[1], front[0] - back[0]);
  const y = front[1] + (front[0] - z) * Math.tan(slope);
  return pushed("plastic-light-grey", roundRect(w, d, 5, 4), 0.5, 0.25, facing.top(0, y - 0.3, z).multiply(place(0, 0, 0, slope * 180 / Math.PI)), { weight: 0.7 }, 1);
}

function first(): Gadget {
  const tube = Array.from({ length: 13 }, (_, i): Point => {
    const a = (100 + i * 20) * Math.PI / 180;
    return [-55.5 + 9.6 * Math.sin(a), 9.6 - 9.6 * Math.cos(a)];
  });
  // front lip, top slope, over the tube and back along the foot
  const side: Point[] = [[65, 1], [65, 3.6], [63.8, 4.6], [-50, 18.4], ...tube.filter(([z, y]) => y > 1 && z < -50).reverse(), [-55.5, 0], [-46, 0], [60, 0]];
  return {
    pieces: [
      wedge(side, 131),
      pad(127, 106, 9, [64, 4.7], [-50, 18.5]),
      stud("steel", 5.6, 1.4, 0.4, facing.right(65.5, 9.6, -55.5), { press: { names: ["power"], travel: 0.6 }, weight: 0.5 }, 20),
      sheet("led-power", circle(0.9, 8), facing.right(65.55, 14.5, -55.5), { lift: 0.1, weight: 0.3 }),
      sheet("plastic-char", circle(6.5, 20), facing.left(-65.55, 9.6, -55.5), { lift: 0.1, weight: 0.5 }),
      sheet("plastic-char", roundRect(8, 1.3, 0.5, 2), facing.left(-65.6, 9.6, -55.5), { lift: 0.2, weight: 0.3 }),
    ],
  };
}

function later(socket: "lightning" | "usb-c"): Gadget {
  const side: Point[] = [[57.45, 0.6], [57.45, 4], [56.4, 4.9], [-56.4, 10.9], [-57.45, 10], [-57.45, 3.6], [-54, 0], [54, 0]];
  const rear = (x: number) => facing.back(x, 6, -57.5);
  return {
    pieces: [
      wedge(side, 160),
      pad(156, 108, 0, [56.4, 4.9], [-56.4, 10.9]),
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
