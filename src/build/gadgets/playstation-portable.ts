// The 2004 unit, 170 × 23 × 74 mm. The UMD is 64 mm wide, its centre
// 33.6 mm above the curved end. The door and the thin tray turn at the bottom.
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf, type Door } from "../doors.ts";
import type { Lay } from "../placing.ts";
import { atDepth, bar, circle, facing, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, turned } from "../solid.ts";
import { facingOut } from "./controllers.ts";
import { both } from "./handhelds-wide.ts";
import { fitted } from "./organiser-parts.ts";
import { seam } from "./parts.ts";
import { actions, detail, directions, jack, oval, shoulders, socket } from "./playstation-controls.ts";

const key = "psp-psp-1000";
const F = 8.5;
const face = (x: number, y: number, lift = 0) => facing.front(x, y, F + lift);
const back = (x: number, y: number, z: number) => facing.back(x, y, z);
const plan = both([
  [0, -37], [53, -37], [56, -36.7], [60, -32.5], [62, -31], [73, -31],
  [77, -29], [81, -22], [84, -13], [85, -3], [85, 3], [84, 13], [81, 22],
  [77, 29], [73, 31], [62, 31], [59, 33], [56, 36.4], [53, 37], [0, 37],
]);

function shell(): Piece[] {
  const row = (by: number, z: number) => atDepth(inset(plan, by), z);
  const at = place(0, 37);
  const front = skin([row(0, 3.1), row(0, 5.5), row(0.55, 7.7), row(1.45, 8.2), row(2.5, F)], 46);
  const surround = skin([row(0.6, -3), row(0, -2.6), row(0, 3.1)], 32);
  const bezel = roundRect(103.8, 59.4, 1.6, 3);
  return [
    solid("plastic-gloss", front, at, { weight: 1.4, plain: true }),
    solid("case-silver", surround, at, { weight: 0.8, plain: true }),
    solid("plastic-black", skin([row(2.6, -5.8), row(1, -4.6), row(0.6, -3)]), at, { weight: 0.8, plain: true }),
    sheet("bezel", bezel, face(0, 40.6), { weight: 0.5 }),
    sheet("plastic-gloss", roundRect(95.3, 53.6, 0.45, 1), face(0, 40.6, 0.12), { weight: 0.7 }),
    ...[-1, 1].map((s) => sheet("hole", roundRect(4.6, 2, 0.9, 2), face(s * 56, 12.5), { weight: 0.4 })),
    ...[-1, 1].map((s) => sheet("console-night", circle(13.1, 28), face(s * 66, 41), { weight: 0.45, plain: true })),
    sheet("hole", roundRect(13, 4.8, 2.1, 3), face(-68, 10.1), { weight: 0.4 }),
    sheet("console-night", roundRect(110, 5.6, 1.6, 2), face(0, 6.9), { weight: 0.5, plain: true }),
    sheet("button-yellow", roundRect(6, 4.5, 1.2, 2), face(65, 9.1), detail),
    sheet("hole", circle(1.65, 16), face(65, 9.1, 0.1), detail),
    ...[-1, 1].map((s) => sheet("hole", roundRect(3.2, 1.4, 0.6, 1), facing.bottom(s * 48, 0, 0), detail)),
    ...[-1, 1].map((s) => bar("console-night", 13, 5.5, 3.8, 0.5, place(s * 65, 6.8, 3.7), detail, 1)),
    bar("plastic-black", 11, 21, 6, 1, place(78.5, 37, -3.6), detail, 1),
    bar("console-night", 8, 18, 7.9, 0.5, place(79.5, 37, -9.2), detail, 1),
  ];
}

function controls(): Piece[] {
  const pad = face(-66, 41, 0.12);
  const analogue = face(-66, 21.3);
  const at = analogue.clone().multiply(place(0, 0, 0, 90));
  const row = (name: string, x: number, w: number, word?: string) => oval(name, face(x, 7, 0.15), w, 4.3, word);
  const led = (x: number, y: number) => sheet("console-mist", circle(0.8, 10), face(x, y), detail);
  return [
    ...directions(pad, 1.06),
    ...actions(face(66, 41, 0.12), 9.6, 4.6, "console-silver"),
    sheet("hole", circle(6.7, 28), analogue, { weight: 0.55 }),
    turned("rubber", [[5.6, 0], [5.9, 0.5], [6, 1.5], [5.7, 2.1], [4.8, 2.2]], at, { weight: 0.55, plain: true }, 28, 16),
    ...Array.from({ length: 9 }, (_, i) => {
      const y = (i - 4) * 0.95;
      const half = Math.sqrt(23 - y * y);
      return seam([[-half, y], [half, y]], 0.22, face(-66, 21.3, 2.26), { mat: "console-slate", ...detail });
    }),
    ...row("home", -49, 10, "HOME"), ...row("volume-down", -36, 5.5),
    ...row("volume-up", -24, 5.5), ...row("display", 18, 5.5),
    ...row("sound", 26, 5.5), ...row("select", 37, 10, "SELECT"), ...row("start", 48, 10, "START"),
    ...[-36, -24].map((x) => seam([[-1.3, 0], [1.3, 0]], 0.27, face(x, 7, 1.23), { mat: "console-silver", ...detail, press: { names: [x < -30 ? "volume-down" : "volume-up"], travel: 0.5 } })),
    seam([[0, -1.3], [0, 1.3]], 0.27, face(-24, 7, 1.23), { mat: "console-silver", ...detail, press: { names: ["volume-up"], travel: 0.5 } }),
    ...[[-80, 19], [-79, 26], [78, 19], [80, 26]].map(([x, y]) => led(x, y)),
    ...shoulders(66, 31, 2, 20, "pale-glass"),
  ];
}

function connections(): Piece[] {
  const top = (x: number, z = 0) => facing.top(x, 74, z);
  const low = (x: number, z = 0) => facing.bottom(x, 1.2, z);
  const side = (s: number, y: number) => (s < 0 ? facing.left : facing.right)(s * 84, y, 0);
  const slider = (name: string, at: ReturnType<typeof place>, w: number) => {
    const outline = roundRect(w, 4.4, 1.4, 2);
    const press = { names: [name], travel: 1.4 };
    const cap = pushed("case-silver", outline, 1.2, 0.3, at, { weight: 0.5, press }, 1);
    const axis = at.clone().multiply(place(0, 0, 0, 0, 90));
    return [
      sheet("hole", roundRect(w + 4, 5.4, 1.3, 2), at, { weight: 0.45 }),
      facingOut(cap, axis),
      ...[-1.8, 0, 1.8].map((x) => facingOut(seam([[x, -1.5], [x, 1.5]], 0.3, at.clone().multiply(place(0, 0, 1.25)), { ...detail, press }), axis)),
    ];
  };
  return [
    ...socket(top(0), 8.2, 3.2),
    sheet("hole", roundRect(12, 4.2, 1.8, 2), top(-40), { weight: 0.5 }),
    ...[-20, 20].map((x) => sheet("hole", circle(2.3, 14), top(x), detail)),
    ...[-6, 6].map((x) => sheet("gold", roundRect(1.6, 2, 0.3, 1), top(x), detail)),
    ...slider("open", top(38), 12),
    ...slider("wireless", side(-1, 25).multiply(place(0, 0, 0, 0, 0, 90)), 10),
    ...slider("power", side(1, 25).multiply(place(0, 0, 0, 0, 0, 90)), 12),
    bar("plastic-black", 17, 6, 7.5, 0.8, place(-67, 6.4, -4), detail, 1),
    ...jack(facing.bottom(-64, 3.4, -3.5)),
    ...socket(facing.bottom(-71, 3.4, -3.5), 7, 3.4),
    bar("button-yellow", 8.5, 5.2, 6.8, 0.6, place(65, 3.8, 0), detail, 1),
    sheet("console-yellow", roundRect(8.5, 6.8, 1.1, 2), low(65), { weight: 0.65 }),
    sheet("hole", circle(2.5, 20), low(65, -0.2), { weight: 0.5, lift: 0.15 }),
    sheet("gold", circle(0.7, 10), low(65, -0.2), { ...detail, lift: 0.2 }),
    ...[61, 69].map((x) => sheet("gold", roundRect(2, 3, 0.4, 1), low(x), detail)),
  ];
}

function well(): Piece[] {
  const plate = back(0, 37, -5.8);
  const spindle = back(0, 37, -6.1);
  return [
    sheet("console-night", roundRect(72, 70, 2.2, 3), plate, { weight: 0.6 }),
    bar("console-night", 72, 2.2, 5.6, 0.5, place(0, 1.9, -8.5), detail, 1),
    bar("console-night", 72, 2.4, 5.4, 0.5, place(0, 72, -8.4), detail, 1),
    sheet("alu-dark", roundRect(67, 66, 2.4, 2), back(0, 37, -5.9), { weight: 0.5 }),
    sheet("hole", circle(30.6, 40), back(0, 37, -6.05), { weight: 0.65 }),
    ...[-1, 1].map((s) => bar("steel", 2.5, 64, 3.6, 0.4, place(s * 33.8, 37, -7.1), { weight: 0.45 }, 1)),
    turned("console-slate", [[11, 0], [11, 0.4], [8.4, 0.7], [7, 1.2], [7, 3], [5.7, 3.3]], spindle.clone().multiply(place(0, 0, 0, 90)), { weight: 0.6 }, 24),
    stud("steel", 5.6, 0.65, 0.15, back(0, 37, -9.35), { weight: 0.4 }, 18),
    sheet("hole", roundRect(22, 12, 1.4, 2), back(-18.4, 37, -6.1), { weight: 0.4 }),
    ...[32, 42].map((y) => bar("steel", 20, 0.9, 0.9, 0, place(-18, y, -6.5), detail)),
    stud("screen-glass", 2.8, 0.9, 0.35, back(-19, 37, -6.2), { weight: 0.45 }, 14),
  ];
}

function lid(state?: DeviceState): Door {
  const profile = roundRect(73.6, 72.4, 2.3, 3);
  const at = back(0, 37, -11.25);
  const ring = sheet("brushed-silver", circle(26.5, 48), back(0, 37, -13.4), { holes: [circle(19.8, 48)], weight: 0.7 });
  const edge = (x: number) => bar("console-ash", 2.8, 66, 4.8, 0.6, place(x, 37, -9.8), { weight: 0.5 }, 1);
  return doorOf(key, "lid", state, {
    pieces: [
      pushed("plastic-black", profile, 2.1, 0.75, at, { weight: 1.2, plain: true }, 2),
      ring, edge(-35.3), edge(35.3),
      ...[-31, 31].map((x) => bar("steel", 7, 3, 3.2, 0.4, place(x, 2.6, -10), { weight: 0.45 }, 1)),
      ...[-1, 1].map((s) => bar("steel", 8, 56, 0.6, 0, place(s * 29, 37, -10.95), detail)),
      bar("steel", 63, 2, 0.6, 0, place(0, 2.4, -10.95), detail),
      sheet("console-slate", roundRect(57, 53, 5, 3), facing.front(0, 37, -11.25), { weight: 0.6 }),
    ],
  });
}

// Both grips swell towards the outer corners. The battery cover carries
// the entire right-hand bulge and its release, with the cell beneath.
function grip(side: number): Piece[] {
  const curve: Point[] = [
    [37, 5], [56, 5], [61, 6], [72, 7], [76, 9], [80, 15], [83, 23],
    [84.5, 30], [85, 37], [84.5, 44], [83, 51], [80, 59], [76, 65],
    [72, 67], [61, 68], [56, 69], [37, 69],
  ];
  const shape = curve.map(([x, y]): Point => [side * x, y]);
  const roll = (by: number, z: number) => atDepth(inset(shape, by), z);
  const rows = [roll(0, -4.8), roll(0, -8.4), roll(0.7, -10.5), roll(1.5, -12.4), roll(3.4, -13.45)];
  if (side > 0) rows.unshift(roll(3.8, -12.65), roll(2.2, -11.95), roll(1, -8.4), roll(1, -4.8));
  const back = skin(rows, 46);
  return [solid("plastic-black", back, place(), { weight: 1, plain: true })];
}

// The pack's depth is estimated from the space under the curved cover.
export function pspBattery(): Doored {
  const shape: Point[] = [[-16, 0], [16, 0], [17, 1], [17, 50], [14, 50], [14, 54], [-14, 54], [-17, 51], [-17, 1]];
  return { pieces: [
    pushed("plastic-black", shape, 6.6, 0.5, place(0, 0, -3.3), { weight: 0.8 }, 1),
    sheet("console-ash", roundRect(30, 39, 1.5, 2), back(0, 24, -3.3), { weight: 0.5 }),
    sheet("console-slate", roundRect(30, 39, 1.5, 2), facing.front(0, 24, 3.3), detail),
    bar("console-night", 10, 3.6, 0.5, 0.2, place(-8, 51.5, 3.3), detail, 1),
    ...[-11, -8, -5].map((x) => sheet("gold", roundRect(1.6, 2.4, 0.3, 1), facing.front(x, 51.5, 3.55), detail)),
  ] };
}

function battery(state?: DeviceState): Door {
  return doorOf(key, "battery", state, {
    pieces: [
      ...grip(1),
      sheet("hole", roundRect(6, 15.8, 1.4, 2), back(79.5, 37, -13.45), detail),
    ],
  });
}

function memory(state?: DeviceState): Door {
  const at = facing.left(-83, 24, -7);
  return doorOf(key, "memory", state, {
    pieces: [pushed("plastic-black", roundRect(8.2, 23, 1.3, 2), 1.6, 0.4, at, { weight: 0.55 }, 1)],
  });
}

export function psp(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = {
    pieces: [
      ...shell(), ...controls(), ...connections(), ...well(), ...grip(-1),
      sheet("hole", roundRect(38, 59, 3, 3), back(58, 37, -5.8), { weight: 0.6 }),
      ...[47, 50, 53].map((x) => sheet("gold", roundRect(1.6, 2.4, 0.3, 1), back(x, 61.5, -5.8), detail)),
      pushed("console-ash", roundRect(4.5, 14, 1.3, 2), 0.85, 0.3, back(79.5, 37, -13.25), { weight: 0.5, press: { names: ["release"], travel: 0.34 } }, 1),
      bar("console-night", 5, 25, 7, 0.8, place(-79.8, 24, -7), detail, 1),
      sheet("hole", roundRect(5, 22, 1, 2), facing.left(-82.4, 24, -7), { weight: 0.5 }),
      ...[12, 62].map((y) => sheet("hole", circle(1.7, 12), back(-65, y, -13.5), detail)),
    ],
    doors: [lid(state), battery(state), memory(state)],
  };
  fitted(model, place(58, 10, -9.3), pspBattery(), "pack", state, key);
  for (const door of model.doors ?? []) if (door.name === "pack") door.behind = true;
  return model;
}
