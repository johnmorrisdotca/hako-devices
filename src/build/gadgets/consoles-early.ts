// The first home consoles with cartridges. Places are read off photographs of all four corners, set against each machine's own published size.
import { across, atHeight, bar, circle, dots, facing, type Gadget, inset, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { leftSlope, pinJack, rightSlope, seam } from "./parts.ts";

/**
 * The first front-loading console sold in America: 255 by 202 by 85 mm. A pale upper half on a darker lower one whose sides lean in, a flap across the front, a black band with a ribbed grille that
 * runs over the top, two buttons and two sockets.
 */
export function nes(): Gadget {
  const [W, D, H, PART] = [255, 202, 86, 43];
  const [w, d, foot] = [W / 2, D / 2, 114];
  const LEAN = (Math.atan((w - foot) / PART) * 180) / Math.PI;
  const plan = roundRect(W, D, 1.2, 2);
  const front = (x = 0, y = 0, out = 0) => facing.front(x, y, d + out);
  const top = (x = 0, z = 0, out = 0) => facing.top(x, H + out, z);
  const back = (x = 0, y = 0, out = 0) => facing.back(x, y, -d - out);
  const [b0, b1] = [55, 97];
  const band = (points: Point[]) => solid("bezel", skin([across(points, b0), across(points, b1)], 30), place(), { weight: 1 });
  const port = (x: number) => {
    const at = front(x, 25.4, 1);
    const hole: Point[] = [[-5, -8.4], [1.6, -8.4], [5.2, -4.8], [5.2, 3.6], [0.4, 8.4], [-5, 8.4]];
    return [
      sheet("plastic-grey", roundRect(15.4, 21.4, 2, 2), at, { weight: 0.5 }),
      sheet("hole", hole, at, { weight: 0.5, lift: 0.12 }),
      dots("plastic-grey", 1.25, [...[-5.4, -1.8, 1.8, 5.4].map((y): Point[] => [[-2.4, y]]), ...[-3.6, 0, 3.6].map((y): Point[] => [[2, y]])], at.clone().multiply(place(0, 0, 0.12)), { seg: 10 }),
    ];
  };
  const button = (x: number) => [seam([[-12.6, -5.8], [12.6, -5.8], [12.6, 5.8], [-12.6, 5.8], [-12.6, -6.1]], 0.7, front(x, 20.4)), bar("console-grey", 24, 10.4, 9, 1.4, front(x, 20.4, 0.6), { weight: 0.8 })];
  const notch = (z: number, flip = 1): Point[] => [[z, 0], [z + 11 * flip, 0], [z, 22]];
  return {
    pieces: [
      pushed("console-grey", [[-foot, 0], [foot, 0], [w - 0.6, PART - 0.4], [-w + 0.6, PART - 0.4]], D - 0.6, 0.9, place(0, 0, -d + 0.3), { weight: 1.4 }),
      solid("hole", skin([atHeight(inset(plan, 0.9), PART - 0.6), atHeight(inset(plan, 0.9), PART + 0.6)], 35, [false, false]), place(), { weight: 0 }),
      solid("console-pale", skin([atHeight(plan, PART + 0.4), atHeight(plan, H - 1.6), atHeight(inset(plan, 0.5), H - 0.5), atHeight(inset(plan, 1.6), H)], 40), place(), { weight: 1.8, line: skin([atHeight(plan, PART + 0.4), atHeight(plan, H)]) }),
      // the band: black down the front and the back, a grille between
      band([[d + 1, 0], [d + 1, H + 0.6], [71, H + 0.6], [71, H - 1], [d - 1, H - 1], [d - 1, 0]]),
      band([[-d - 0.8, H - 1], [-d - 0.8, H + 0.6], [-60, H + 0.6], [-60, H - 1]]),
      band([[-d - 0.8, PART], [-d - 0.8, H - 1], [-d + 0.4, H - 1], [-d + 0.4, PART]]),
      ...[86, -79].map((z) => seam([[b0, 0], [b1, 0]], 0.8, top(0, z, 0.6))),
      ...[75.5, 50.5, 40, 10].map((y) => seam([[b0, y], [b1, y]], 0.8, front(0, 0, 1))),
      ...[75.5, 51].map((y) => seam([[-b1, y], [-b0, y]], 0.8, back(0, 0, 0.8))),
      sheet("console-grey", roundRect(b1 - b0, 131, 0, 1), top(76, 5.5), { weight: 0 }),
      ...Array.from({ length: 20 }, (_, i) => bar("console-pale", b1 - b0, 2, 4.7, 0.5, place(76, H - 0.2, 67 - i * 6.5), { weight: 0.5, group: "ribs", crease: 180 }, 1)),
      // the flap over the cartridge
      seam([[-94, -d], [-94, -69], [b0, -69]], 0.7, top()),
      seam([[-94, H], [-95.5, 53.6], [b0, 53.6]], 0.7, front()),
      bar("console-pale", 27, 1.9, 3.4, 0.6, front(-20, 53, 0.6), { weight: 0.6 }),
      // light, buttons and sockets
      seam([[-101, 28], [-101, 10.6], [-37, 10.6], [-37, 28], [-101, 28]], 0.4, front(), { only: "mesh" }),
      sheet("led-red", roundRect(3.6, 3.6, 0.2, 1), front(-95, 20.4), { weight: 0.5 }),
      ...button(-76.6),
      ...button(-49.6),
      ...port(66),
      ...port(84.6),
      // the back: a bay for the power socket, the channel switch and the aerial, and the slot under it
      sheet("shell-graphite", roundRect(56, 29, 0.5, 1), back(83, 21.6), { weight: 0.7 }),
      sheet("hole", roundRect(8.6, 8.6, 0.5, 1), back(101, 29.4), { weight: 0.5, lift: 0.1 }),
      sheet("hole", roundRect(9, 6.6, 0.5, 1), back(84, 30), { weight: 0.5, lift: 0.1 }),
      ...pinJack("plastic-white", 4.4, 5, back(67, 28)),
      sheet("hole", [[10, 0], [28, 0], [28, 11], [23, 15], [10, 15]], back(), { weight: 0.5 }),
      // the right side: sound and picture, and the vents cut in both slopes
      ...[rightSlope, leftSlope].flatMap((slope, side) => {
        const at = slope((side ? -1 : 1) * foot, 0, 0, LEAN);
        const flip = side ? -1 : 1;
        return [-92, -78, 62].map((z) => sheet("hole", (side ? notch(z, flip) : notch(-z, -flip)).map(([x, y]): Point => [x, y + 12]), at, { weight: 0.5 }));
      }),
      sheet("shell-graphite", roundRect(48, 17, 1, 1), rightSlope(foot, 0, 0, LEAN).multiply(place(48, 25, 0)), { weight: 0.6 }),
      ...pinJack("wire-red", 4.6, 2.4, rightSlope(foot, 0, 0, LEAN).multiply(place(37, 27, 0.1))),
      ...pinJack("usb-amber", 4.6, 2.4, rightSlope(foot, 0, 0, LEAN).multiply(place(59, 27, 0.1))),
      // four feet and the ribs of the underside
      ...[[-100, 84], [100, 84], [-100, -84], [100, -84]].map(([x, z]) => sheet("rubber", circle(6, 18), facing.bottom(x, 0, z), { only: "mesh" })),
      ...Array.from({ length: 7 }, (_, i) => sheet("hole", roundRect(120, 3, 1, 1), facing.bottom(-10, 0, -40 + i * 12), { weight: 0, only: "mesh" })),
    ],
    prints: [{ id: "front", at: [-58, 65, d + 0.2], turn: [0, 0, 0], w: 62, h: 12 }],
  };
}
