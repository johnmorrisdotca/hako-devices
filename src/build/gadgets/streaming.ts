// Sticks and boxes that play a television's films.
import { port } from "../ports.ts";
import { printed } from "./printed.ts";
import { atDepth, atHeight, bar, dots, type Gadget, facing, inset, patch, place, type Point, roundRect, sheet, skin, solid } from "../solid.ts";

const { cos, PI, sin, sqrt } = Math;

/**
 * The first Chromecast: 72 by 35 by 12 mm with its plug (iFixit). A round end 35 mm across that narrows to a 25 mm bar, the flat of its top and bottom sloping off to the sides, widest at the round
 * end. Places measured from four photographs of one device: the light in the slope, the micro USB socket under it, the button beside it and the gold plug.
 */
export function chromecast(): Gadget {
  const H = 12;
  const [cx, R, half, end] = [-18.5, 17.5, 12.5, 25];
  // the hollow curve between the round end and the bar touches both
  const [bx, B] = [-1, 15.6];
  const meet = Math.atan2(half + B, bx - cx);
  const rim: Point[] = [];
  const flat: Point[] = [];
  const panel = 10.1;
  // where a ray from the round end's middle leaves the flat, a rounded rectangle that ends 7 mm short
  const reach = (a: number): Point => {
    const [dx, dy] = [cos(a), sin(a)];
    const r = 8;
    const left = -29;
    let t = Math.min(dy > 1e-6 ? panel / dy : Infinity, dx < -1e-6 ? (left - cx) / dx : Infinity);
    const [px, py] = [cx + dx * t, dy * t];
    if (px < left + r && py > panel - r) {
      const [ox, oy] = [cx - (left + r), -(panel - r)];
      const b = ox * dx + oy * dy;
      t = -b + sqrt(b * b - (ox * ox + oy * oy - r * r));
    }
    return [cx + dx * t, dy * t];
  };
  const add = (p: Point, q: Point) => {
    rim.push(p);
    flat.push(q);
  };
  add([end, half], [end, panel]);
  for (let k = 0; k <= 8; k++) {
    const a = -PI / 2 - ((PI / 2 - meet) * k) / 8;
    const p: Point = [bx + B * cos(a), half + B + B * sin(a)];
    add(p, [p[0] - (k / 8) * 3, panel]);
  }
  for (let k = 1; k <= 24; k++) {
    const a = meet + ((PI - meet) * k) / 24;
    // the far end is blunter than a circle
    const blunt = a > PI / 2 ? (Math.abs(cos(a)) ** 2.7 + Math.abs(sin(a)) ** 2.7) ** (-1 / 2.7) : 1;
    add([cx + R * blunt * cos(a), R * blunt * sin(a)], reach(a));
  }
  const whole = (list: Point[]): Point[] => [...list, ...list.slice(0, -1).reverse().map(([x, y]): Point => [x, -y])];
  const [outer, top] = [whole(rim), whole(flat)];
  const body = skin([atHeight(top, 0), atHeight(outer, 2.3), atHeight(outer, H - 2.3), atHeight(top, H)], 15);
  const seam = inset(outer, -0.04);
  const plug = (grow: number): Point[] => {
    const [w, h] = [6.95 + grow, 2.23 + grow];
    return [[w, -0.4], [w, h - 0.3], [w - 0.3, h], [-w + 0.3, h], [-w, h - 0.3], [-w, -0.4], [-w + 1.5, -h], [w - 1.5, -h]];
  };
  const shell = [atDepth(plug(0), 0), atDepth(plug(0), 11), atDepth(plug(-0.55), 11), atDepth(plug(-0.55), 3)];
  const out = facing.right(end, 6, 0);
  const under = facing.bottom(31, 6 - 2.23, 0);
  // on the blunt end's wall: the socket in the middle, the button round the corner from it
  const socket = place(cx - R, 6.4, 0, 0, -90, 0);
  const button = place(-33.7, 6.1, 11.45, 0, -58, 0);
  return {
    pieces: [
      solid("bezel", body, place(), { weight: 1.8 }),
      sheet("bezel", top, facing.top(0, H, 0), { weight: 0.8 }),
      solid("hole", skin([atHeight(seam, 2.75), atHeight(seam, 3)], 35, [false, false]), place(), { weight: 0 }),
      sheet("hole", roundRect(15, 5.4, 0.6, 1), facing.right(end, 6, 0), { weight: 0 }),
      solid("gold", skin(shell, 20), out, { weight: 1.4 }),
      sheet("hole", plug(-0.6), facing.right(end + 8.5, 6, 0), { weight: 0 }),
      bar("plastic-char", 10.6, 1.7, 1.8, 0.2, facing.right(end + 9.3, 6.1, 0), { weight: 0.4 }),
      dots("gold", 0.24, [-0.5, 0.5].map((y) => Array.from({ length: 9 }, (_, i): Point => [(i - 4) * 1.1, y])), facing.right(end + 10.2, 6.1, 0), { seg: 6, only: "mesh" }),
      ...[-3.1, 3.1].map((z) => sheet("hole", roundRect(1.7, 1.7, 0.2, 1), under.clone().multiply(place(0, z, 0)), { weight: 0 })),
      sheet("steel", roundRect(0.5, 13.2, 0.2, 1), facing.bottom(27.6, 6 - 2.23, 0), { weight: 0 }),
      // the light lies in the slope
      sheet("led-white", roundRect(4, 1.1, 0.5, 3), place(-32.1, H - 1.06, 0, 0, 0, 17).multiply(place(0, 0, 0, -90, 0, 0)), { weight: 0 }),
      // the word beside the maker's picture, which is not drawn
      ...printed("console-silver", "chrome", 6, facing.top(-4, H, 0), { wide: 21.4, weight: 0.13 }),
      ...port("micro-usb", socket),
      patch("hole", 7.6, 4, 1.9, 15, 0.1, button, { weight: 0 }),
      patch("plastic-char", 7, 3.4, 1.6, 15, 0.45, button, { weight: 0.7 }),
    ],
    prints: [{ id: "top", at: [-3, H + 0.1, 0], turn: [-90, 0, 0], w: 36, h: 10 }],
  };
}
