// The small players with no screen: the iPod shuffle of 2006, 2009 and 2010. Each stands with its face on z = 0, its back behind it and a clip behind that.
// Sizes are the listed ones, clip included; where the controls are is read from photographs.
import type { Doored } from "../doors.ts";
import type { Material } from "../kit.ts";
import { bar, circle, facing, type Piece, place, type Point, pushed, roundRect, sheet, solid } from "../solid.ts";
import { flats, words } from "./calculator-parts.ts";
import { plate } from "./flat-shell.ts";
import { body, eased } from "./pocket-parts.ts";
import { earphones } from "../bore.ts";
import { printed } from "./printed.ts";

const mesh = { weight: 0, only: "mesh" } as const;

/** The round control: a pale ring of four keys, `out` in radius, and a key of the body's own metal in its middle, `mid` in radius. */
function control(x: number, y: number, out: number, mid: number, [ringOf, keyOf, inkOf]: readonly [Material, Material, Material] = ["player-white", "alu", "player-silver"]): Piece[] {
  const front = facing.front(x, y, 0);
  const wheel = { names: ["volume-up", "volume-down", "previous", "next"], travel: 0.35 };
  const ring = { mesh: eased(circle(out - 0.12, 72), -0.6, 0.12, { holes: [circle(mid + 0.12, 48)], front: 0.15, steps: 1 }), line: eased(circle(out - 0.12, 56), -0.6, 0, { holes: [circle(mid + 0.12, 40)] }) };
  const at = (out + mid) / 2;
  const s = out * 0.065;
  const strip = (u: number, v: number, w: number, h: number): Point[] => plate(u - w / 2, v - h / 2, u + w / 2, v + h / 2, 0);
  const arrow = (u: number, way: number): Point[] => (way > 0 ? [[u - s / 2, -s], [u + s / 2, 0], [u - s / 2, s]] : [[u + s / 2, s], [u - s / 2, 0], [u + s / 2, -s]]);
  const signs: Point[][] = [
    strip(0, at, s * 2.4, s * 0.45), strip(0, at, s * 0.45, s * 2.4), strip(0, -at, s * 2.4, s * 0.45),
    arrow(at - s * 0.6, 1), arrow(at + s * 0.4, 1), strip(at + s * 1.1, 0, s * 0.3, s * 2),
    arrow(-at + s * 0.6, -1), arrow(-at - s * 0.4, -1), strip(-at - s * 1.1, 0, s * 0.3, s * 2),
  ];
  const play: Point[][] = [[[-mid * 0.34, -mid * 0.22], [-mid * 0.02, 0], [-mid * 0.34, mid * 0.22]], strip(mid * 0.13, 0, mid * 0.1, mid * 0.44), strip(mid * 0.31, 0, mid * 0.1, mid * 0.44)];
  return [
    sheet("player-bay", circle(out + 0.05, 56), facing.front(x, y, -0.62), { ...mesh, lift: 0 }),
    solid(ringOf, ring.mesh, front, { weight: 0.6, press: wheel, line: ring.line }),
    flats(inkOf, signs, facing.front(x, y, 0.13), { tint: true, lift: 0.03, press: wheel }),
    pushed(keyOf, circle(mid, 48), 0.8, 0.25, facing.front(x, y, -0.66), { weight: 0.6, press: { names: ["play"], travel: 0.35 }, line: eased(circle(mid, 40), -0.6, 0) }),
    flats("player-silver-shade", play, facing.front(x, y, 0.15), { tint: true, lift: 0.03, press: { names: ["play"], travel: 0.35 } }),
  ];
}

/** A switch that slides along its end: `up` for the top end, `wide` the slot it runs in. It moves towards the left as seen from the front. */
function slider(name: string, x: number, y: number, z: number, up: 1 | -1, wide: number, material: Material = "alu"): Piece[] {
  const face = up > 0 ? facing.top(x, y, z) : facing.bottom(x, y, z);
  const knob = wide * 0.55;
  return [
    sheet("player-bay", roundRect(wide, 2.6, 1.3, 6), face, { weight: 0.4, lift: 0.05 }),
    // its own +Z runs along the end, so that it goes "down" towards -x
    bar(material, 2, 0.7, knob, 0.3, place(x + (wide - knob) / 2 - 0.1, y + up * 0.3, z, 0, 90, 0), { weight: 0.5, press: { names: [name], travel: wide - knob - 0.2 } }),
  ];
}

const jack = (x: number, y: number, z: number): Piece[] => [
  sheet("steel", circle(2.3, 24), facing.top(x, y, z), { weight: 0.5, lift: 0.05 }),
  earphones(sheet("hole", circle(1.75, 20), facing.top(x, y, z), { weight: 0.3, lift: 0.09 })),
];

/** The clip behind: a plate of the body's metal from `y0` to `y1`, `wide` across, on a bridge at `hinge` [x, y]. */
function clip(wide: number, y0: number, y1: number, body0: number, deep: number, r: number, hinge: readonly [x: number, y: number, w: number, h: number], holes: readonly (readonly Point[])[] = []): Piece[] {
  const gap = deep - body0 - 1.2;
  const [x, y, w, h] = hinge;
  return [
    body("alu", plate(-wide / 2, y0, wide / 2, y1, r), -deep, -deep + 1.2, { front: 0.25, back: 0.45, holes }, place(), { weight: 1 }),
    bar("steel", w, h, gap + 0.4, 0.3, place(x, y, -body0 - gap / 2), { weight: 0.6 }),
  ];
}

/**
 * 2005: a white stick 25 by 8.4 by 84 mm with its cap on the USB plug: a grey ring round a white key near the top, the headphone socket on the top end, and on the back a three-way switch in its well, showing
 * green when it is on, over a key that lights the battery lamp.
 */
export function shuffleOne(): Doored {
  const [W, H, D] = [25, 84, 8.4];
  const outline = plate(-W / 2, 0, W / 2, H, 3.5);
  const mid = -D / 2;
  const well = plate(-7.3, H - 26.5, 7.3, H - 4.5, 2.2);
  const back = (x: number, y: number, z: number) => facing.back(x, y, z);
  // seen from behind, across runs the other way
  const sign = (x: number, y: number, points: Point[][]) => flats("player-silver", points, back(x, y, -D - 0.02), { tint: true, lift: 0.03 });
  return {
    pieces: [
      body("plastic-white", outline, -D, 0, { front: 1.4, back: 1.4, steps: 5 }, place(), { weight: 1.6, line: eased(outline, -D, 0) }),
      ...control(0, H - 22.6, 10.3, 6.4, ["player-white", "plastic-white", "player-silver-shade"]),
      // the line where the cap comes off, round both faces
      sheet("player-silver", plate(-W / 2 + 0.3, 14.85, W / 2 - 0.3, 15.15, 0), facing.front(0, 0, 0), { ...mesh, lift: 0.04 }),
      sheet("player-silver", plate(-W / 2 + 0.3, 14.85, W / 2 - 0.3, 15.15, 0), facing.back(0, 0, -D), { ...mesh, lift: 0.04 }),
      sheet("player-bay", circle(0.45, 10), facing.front(0, H - 6, 0), { ...mesh, lift: 0.04 }),
      ...jack(0, H + 0.02, mid),
      sheet("player-white", well, back(0, 0, -D), { weight: 0.5, lift: 0.04 }),
      sheet("console-green", plate(-6.7, H - 9, 6.7, H - 5.1, 1.4), back(0, 0, -D), { ...mesh, lift: 0.07 }),
      // the switch's plate, which slides down towards the plug: its own +Z runs up the back, so that it goes "down" the stick
      bar("plastic-white", 13.2, 0.7, 17, 0.3, place(0, H - 14, -D - 0.1, -90), { weight: 0.6, press: { names: ["power"], travel: 4 } }),
      pushed("plastic-white", plate(-7.3, -1.7, 7.3, 1.7, 1.7), 0.8, 0.2, back(0, H - 29.6, -D + 0.5), { weight: 0.5, press: { names: ["battery"], travel: 0.3 } }),
      sheet("player-bay", circle(0.55, 10), back(5.6, H - 29.6, -D - 0.3), { ...mesh, lift: 0.04, press: { names: ["battery"], travel: 0.3 } }),
      ...words([{ word: "OFF", x: 0, y: 0, high: 1.6, thick: 0.28, ink: "player-silver" }], back(10, H - 8, -D - 0.03)),
      ...printed("player-silver-shade", "iPod", 4.4, back(0, 21.5, -D - 0.03)),
      sign(10, H - 14, [plate(-1.3, 0.35, 1.3, 0.75, 0), plate(-1.3, -0.75, 1.3, -0.35, 0), [[0.6, 1.4], [1.7, 0.55], [0.6, -0.1]]]),
      sign(10, H - 20, [plate(-1.5, -0.2, 0.9, 0.2, 0), [[0.6, 0.9], [1.8, 0], [0.6, -0.9]], plate(-1.5, 0.9, -0.3, 1.3, 0)]),
      sign(10, H - 29.6, [plate(-1.3, -0.9, 1.1, -0.55, 0), plate(-1.3, 0.55, 1.1, 0.9, 0), plate(-1.3, -0.55, -0.95, 0.55, 0), plate(0.75, -0.55, 1.1, 0.55, 0), plate(1.1, -0.35, 1.5, 0.35, 0)]),
    ],
  };
}

/** 2006: 41.2 by 10.5 by 27.3 mm with its clip, the ring right of the middle, the headphone socket and a light on the top end, two switches on the bottom end. */
export function shuffleTwo(): Doored {
  const [W, H, D, BODY] = [41.2, 27.3, 10.5, 6.3];
  const outline = plate(-W / 2, 0, W / 2, H, 2);
  const mid = -BODY / 2;
  const cap = (up: 1 | -1) => sheet("player-white", roundRect(W - 2.6, BODY - 2.4, (BODY - 2.4) / 2, 6), up > 0 ? facing.top(0, H, mid) : facing.bottom(0, 0, mid), { weight: 0.5, lift: 0.02 });
  return {
    pieces: [
      body("alu", outline, -BODY, 0, { front: 1.2, back: 1.2, steps: 5, holes: [circle(11.5, 72).map(([x, y]): Point => [x + 4.5, y + H / 2])] }, place(), { weight: 1.6, line: eased(outline, -BODY, 0) }),
      ...control(4.5, H / 2, 11.5, 7),
      cap(1),
      cap(-1),
      ...jack(-12.3, H + 0.02, mid),
      sheet("player-bay", circle(0.55, 10), facing.top(17.2, H, mid), { ...mesh, lift: 0.08 }),
      sheet("player-bay", circle(0.55, 10), facing.bottom(17, 0, mid), { ...mesh, lift: 0.08 }),
      ...slider("power", 11, 0, mid, -1, 6),
      ...slider("shuffle", -12.4, 0, mid, -1, 6),
      ...clip(W - 1.2, 0.6, H - 0.6, BODY, D, 2, [15.5, H / 2, 4, 20]),
      ...printed("calc-print", "iPod", 4.4, facing.back(0, 9, -D - 0.03)),
    ],
  };
}

/** 2009: a bare stick 17.5 by 7.8 by 45.2 mm with its clip: nothing on the face, a three-way switch and the headphone socket on the top end. */
export function shuffleThree(): Doored {
  const [W, H, D, BODY] = [17.5, 45.2, 7.8, 5.2];
  const outline = plate(-W / 2, 0, W / 2, H, 0.8);
  const slot = plate(-5.4, H - 5.6, 5.4, H - 4, 0.8);
  return {
    pieces: [
      body("alu", outline, -BODY, 0, { front: 1.6, back: 1.6, steps: 6 }, place(), { weight: 1.6, line: eased(outline, -BODY, 0) }),
      ...slider("power", -3.9, H, -BODY / 2, 1, 5.2),
      ...jack(4.2, H + 0.02, -BODY / 2),
      ...words([{ word: "OFF", high: 1, thick: 0.16, ink: "calc-print", x: 0, y: 0 }], facing.back(3.9, H - 2, -BODY - 0.02)),
      ...clip(13.4, 3, H - 3.4, BODY, D, 1.6, [0, H - 11, 9, 5], [slot]),
    ],
  };
}

/** 2010: a square 31.6 by 8.7 by 29 mm with its clip: the ring on the face; the switch, the VoiceOver key, a light and the headphone socket on the top end. */
export function shuffleFour(): Doored {
  const [W, H, D, BODY] = [31.6, 29, 8.7, 5.4];
  const outline = plate(-W / 2, 0, W / 2, H, 1.6);
  const mid = -BODY / 2;
  return {
    pieces: [
      body("alu", outline, -BODY, 0, { front: 0.9, back: 0.9, steps: 5, holes: [circle(12.9, 72).map(([x, y]): Point => [x, y + H / 2])] }, place(), { weight: 1.6, line: eased(outline, -BODY, 0) }),
      ...control(0, H / 2, 12.9, 7.8),
      ...slider("power", 10.4, H, mid, 1, 6),
      sheet("player-bay", circle(1.8, 18), facing.top(3.2, H, mid), { weight: 0.3, lift: 0.04 }),
      pushed("alu", circle(1.5, 18), 0.9, 0.3, facing.top(3.2, H - 0.45, mid), { weight: 0.4, press: { names: ["voiceover"], travel: 0.35 } }),
      sheet("player-bay", circle(0.5, 10), facing.top(-8.4, H, mid), { ...mesh, lift: 0.04 }),
      ...jack(-12.6, H + 0.02, mid),
      ...clip(29, 0.8, H - 2, BODY, D, 2.2, [0, 4, 22, 3.4]),
    ],
  };
}
