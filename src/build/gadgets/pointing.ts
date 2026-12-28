// Keyboards and mice.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Vec3 } from "../kit.ts";
import { type CapLayout, caps } from "../caps.ts";
import { facingOut } from "./controllers.ts";
import { atHeight, bar, circle, type Gadget, facing, inset, moveAll, place, type Point, roundRect, sheet, skin, solid, stud, surface, torusRing, turned, wire } from "../solid.ts";

const { cos, PI, sin } = Math;

/**
 * The first Macintosh's keyboard: 340 by 146 mm (Computer History Museum). A thin case tilted 12 degrees on a narrower wedge, its rim bevelled all round, 58 tall caps in a stepped well and a
 * telephone jack in a housing under its back edge. Angles, bevels and the housing measured from photographs of its side, top, bottom and back.
 */
export function macKeyboard(): Gadget {
  const [W, D, TILT] = [340, 149, 11.9];
  const LAYOUT: CapLayout = {
    unit: 19.05,
    gap: 1.3,
    across: 14.5,
    mat: "key-taupe",
    shape: { high: 11, side: 2.9, front: 3.6, back: 1.4, dish: 0.9, lean: 0.8, round: 1.2 },
    // how far a key goes down is an estimate: nobody states it for this keyboard
    travel: 3.5,
    legends: "compact",
    rows: [
      { y: 38.1, keys: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], names: ["backquote", ..."1234567890", "minus", "equal", "backspace"] },
      { y: 19.05, keys: [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], names: ["tab", ..."qwertyuiop", "bracket-left", "bracket-right", "backslash"] },
      { y: 0, keys: [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75], names: ["caps-lock", ..."asdfghjkl", "semicolon", "quote", "return"] },
      { y: -19.05, keys: [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25], names: ["shift", ..."zxcvbnm", "comma", "period", "slash", "shift-right"] },
      { y: -38.1, from: 0.75, keys: [1, 1.5, -8, 1.5, 1], names: ["option", "command", "enter", "option-right"] },
      { y: -38.1, from: 3.25, keys: [8], shape: { high: 10.5, side: 2.2, front: 3.4, back: 2.6, dish: -0.8, round: 1.2 }, names: ["space"] },
    ],
  };
  const plan = roundRect(W, D, 11, 5);
  // the rim is wider at the front and the back than at the sides
  const flat = roundRect(W - 23, D - 33, 4, 5);
  const wall = (y: number, by = 0) => atHeight(inset(plan, by), y);
  const lower = skin([wall(0, 4), wall(1.4, 1.2), wall(4, 0), wall(11.6, 0), wall(12.2, 0.7)], 30);
  const upper = skin([wall(13, 0.7), wall(13.6, 0), wall(20, 0), wall(21, 0.5), atHeight(flat, 26.5)], 24);
  const case_ = (g: typeof lower) => solid("case-beige", g, place(), { weight: 1.7, crease: 18 });
  const [wellW, wellD] = [14.5 * 19.05 + 2.6, 5 * 19.05 + 2.6];
  const step = 0.75 * 19.05;
  const [l, r, b, t, s] = [-wellW / 2, wellW / 2, -wellD / 2, wellD / 2, -wellD / 2 + 19.05];
  const well: Point[] = [[l + step, b], [r - step, b], [r - step, s], [r, s], [r, t], [l, t], [l, s], [l + step, s]];
  // the keys sit a little towards the back of the case
  const keysAt = facing.top(1, 26.5, -4);
  // the frame of the tilted case: it turns about its low front edge
  const frame = place(0, 0.9, 71, TILT, 0, 0).multiply(place(0, 0, -D / 2));
  const wedge: Point[] = [[54, 0], [66, 3.6], [-58, 28.5], [-56, 5], [-53, 0.6], [-50, 0]];
  const back = (x: number, y: number, z = -66.6) => facing.back(x, y, z);
  return {
    pieces: [
      solid("case-beige", skin([wedge.map(([z, y]): Vec3 => [-152, y, z]), wedge.map(([z, y]): Vec3 => [152, y, z])], 30), place(), { weight: 1.2 }),
      ...moveAll(frame, [
        case_(lower),
        solid("hole", skin([wall(11.9, 0.9), wall(13.3, 0.9)], 35, [false, false]), place(), { weight: 0 }),
        case_(upper),
        sheet("plastic-char", well, keysAt, { weight: 0.8 }),
        ...caps(LAYOUT, keysAt),
      ]),
      // the housing of the jack, under the back edge: a slot to lock it, and the jack
      bar("case-beige", 78, 15, 15, 2.5, place(-69, 17.5, -59), { weight: 1 }),
      sheet("hole", roundRect(36, 6.6, 0.4, 1), back(-54, 17)),
      sheet("plastic-char", roundRect(13.4, 12.4, 0.6, 1), back(-94, 18.4)),
      sheet("hole", [[4.8, -4.6], [4.8, 3.6], [-4.8, 3.6], [-4.8, -4.6], [-2, -4.6], [-2, -5.8], [2, -5.8], [2, -4.6]], back(-94, 18.6, -66.7)),
      ...[[-134, 40], [134, 40], [-134, -42], [134, -42]].map(([x, z]) => stud("plastic-grey", 7.4, 1.2, 0.3, facing.bottom(x, 0.2, z), {}, 20)),
      ...[-84, -52, -20, 22, 54, 86].map((x) => sheet("hole", roundRect(21, 2, 0.6, 1), facing.bottom(x, 0, 48.5), { weight: 0, only: "mesh" })),
    ],
    prints: [{ id: "front", at: [0, 27.6, 53], turn: [-90 + TILT, 0, 0], w: 120, h: 9 }],
  };
}

/** The bite its green side takes out of the white top, as a share of the radius by angle from the right, back edge first (measured from a photograph lit from below). */
const BITE: readonly Point[] = [[47, 1], [40, 0.985], [33, 0.94], [23, 0.77], [14, 0.665], [5, 0.622], [-3, 0.624], [-10, 0.66], [-20, 0.76], [-30, 0.885], [-36, 0.955], [-41, 1]];

const between = (table: readonly Point[], x: number): number => {
  const down = table[0][0] > table[1][0];
  const i = Math.max(0, Math.min(table.length - 2, table.findIndex(([at], k) => k > 0 && (down ? at <= x : at >= x)) - 1));
  const [[x0, y0], [x1, y1]] = [table[i], table[i + 1]];
  return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
};

/** The round mouse of the first iMacs: 75 mm across and 30 mm high (Museums Victoria), milky with two sea-green sides, its insides showing through. */
export function roundMouse(): Gadget {
  const R = 37.5;
  // how high its shell stands by the share of the radius, over the widest part and under it
  const over: readonly Point[] = [[0, 30], [0.1, 29.9], [0.25, 29.3], [0.4, 28.1], [0.55, 26.2], [0.7, 23.4], [0.82, 20.2], [0.91, 16.9], [0.97, 13.6], [1, 10.4]];
  const at = (share: number, angle: number, y: number, out = 0): Vec3 => [(R * share + out * share) * cos(angle), y + out * (1 - share), -(R * share + out * share) * sin(angle)];
  const on = (share: number, angle: number, out = 0) => at(share, angle, between(over, share), out);
  const under: readonly Point[] = [[1, 10.4], [0.995, 7.6], [0.965, 4.6]];
  const steps = (from: number, to: number, n: number) => Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n);
  const deg = PI / 180;
  // a part of the shell over a run of angles, from a share of the radius out to another, and on down under the widest part
  const shell = (angles: readonly number[], inner: (a: number) => number, outer: (a: number) => number, down: boolean, out: number) =>
    surface(angles.map((a) => [...steps(0, 1, 9).map((t) => on(inner(a) + (outer(a) - inner(a)) * t, a * deg, out)), ...(down ? under.slice(1).map(([s, y]) => at(s, a * deg, y, out)) : [])]), 50);
  const bite = (a: number) => between(BITE, a > 90 ? 180 - a : a);
  const right = [...steps(-41, 47, 22)];
  const left = [...steps(133, 221, 22)];
  const white = [
    shell(steps(47, 133, 16), () => 0, () => 1, true, 0),
    shell(left, () => 0, bite, false, 0),
    shell(steps(221, 319, 18), () => 0, () => 1, true, 0),
    shell(right, () => 0, bite, false, 0),
  ];
  const green = [shell(right, bite, () => 1, true, -0.35), shell(left, bite, () => 1, true, -0.35)];
  // the button's edge: a lens under the cable, its near side a shallow bow
  const bow = steps(-1, 1, 24).map((t): Point => [0.69 * t, 0.7 - 0.44 * Math.sqrt(Math.max(0, 1 - Math.abs(t) ** 2.6))]);
  const strip = (half: number) => bow.map(([x, y]): Vec3 => {
    const share = Math.min(0.995, Math.hypot(x, y + half));
    return on(share, Math.atan2(y + half, x), 0.12);
  });
  const top = solid("frosted", mergeGeometries(white), place(), { weight: 1.2 });
  const lathe: Point[] = [[0, 0.8], [26, 0.8], [30, 1.2], [34.4, 3], [36.2, 4.7], [35.4, 4.9], [0.01, 4.9]];
  return {
    pieces: [
      // what shows through: the board, the ball's cage and the white ring round it
      solid("pcb-green", skin([atHeight(circle(32, 32), 9), atHeight(circle(32, 32), 10.4)]), place(), { only: "mesh" }),
      turned("plastic-white", [[27.5, 10], [27, 15], [23, 20], [15, 24], [6, 26], [0, 26]], place(), { only: "mesh" }, 32),
      turned("plastic-platinum", lathe, place(), { weight: 1.2 }, 40, 28),
      solid("frosted-teal", mergeGeometries(green), place(), { weight: 1.2 }),
      // its one button is the far end of the top, which bends down from the middle of the button's edge: how far is an estimate
      { ...top, split: (at) => [{ ...facingOut({ ...top, at }, at.clone().multiply(facing.top(0, 0, 0))), press: { names: ["left"], travel: 1, tips: { at: [0, 0.26 * R], towards: [0, 1], reach: 0.74 * R } } }] },
      solid("band-grey", surface([strip(-0.008), strip(0.008)]), place(), { weight: 0.5 }),
      sheet("band-grey", roundRect(6, 0.9, 0.4, 2), place(0, 22.4, -27.4, -52, 0, 0), { weight: 0.4 }),
      solid("frosted", torusRing(7.4, 0.55), place(0, 29.5, 0), { weight: 0.7 }),
      wire("plastic-platinum", [[0, 8, -35], [0, 8.4, -44], [2, 6, -56], [8, 2.6, -68], [18, 1.8, -78], [31, 1.8, -84]], 1.8, { weight: 1 }),
      // its underside: the ring that holds the ball in
      stud("frosted-teal", 14, 0.5, 0.2, facing.bottom(0, 0.8, 0), { only: "mesh" }, 28),
      sheet("hole", circle(8, 24), facing.bottom(0, 0.3, 0), { only: "mesh" }),
      stud("plastic-white", 6.4, 0.9, 0.7, facing.bottom(0, 0.9, 0), { only: "mesh" }, 20),
    ],
    prints: [{ id: "top", at: [0, 29.3, 12], turn: [-78, 0, 0], w: 24, h: 6 }],
  };
}
