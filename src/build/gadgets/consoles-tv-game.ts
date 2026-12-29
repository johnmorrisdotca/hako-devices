import { Vector3 } from "three";
import { type DeviceState, openOf } from "../../moving.ts";
import { doorOf, type Door, type Doored, type Making, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import {
  across,
  atHeight,
  bar,
  circle,
  facing,
  inset,
  type Piece,
  place,
  type Point,
  pushed,
  roundRect,
  sheet,
  skin,
  solid,
  stood,
  turned,
  wire,
} from "../solid.ts";
import { button } from "./controllers.ts";
import { layer, plate } from "./flat-shell.ts";
import { ribbons } from "./parts.ts";

const six = "color-tv-game-6";
const fifteen = "color-tv-game-15";
const breaker = "color-tv-game-block-breaker";
const fine = { only: "mesh", weight: 0 } as const;
const black = "tv-enamel";
const ivory = "tv-ivory";
const brass = "tv-brass";
const sides = [-1, 1] as const;

function movingPart(model: Doored, key: string, name: string, state: DeviceState | undefined, pieces: Piece[], on?: Door) {
  if (opens(state, name) || on) {
    const door = doorOf(key, name, state, { pieces });
    if (on) door.on = on;
    model.doors = [...(model.doors ?? []), door];
    return door;
  }
  model.pieces = [...model.pieces, ...pieces];
}

function base(w: number, d: number, colour: Material): Piece[] {
  const plan = roundRect(w, d, 11, 4);
  const ring = (y: number, by: number) => atHeight(inset(plan, by), y);
  return [
    solid(black, skin([ring(0, 9), ring(0.7, 8), ring(12, 2), ring(13, 1.6)], 42), place(), {
      weight: 1.5,
      line: skin([ring(0, 9), ring(13, 1.6)]),
    }),
    stood("hole", inset(plan, 1.4), 1.2, 0.35, place(0, 12.6, 0), { weight: 0.45 }, 1),
    stood(colour, plan, 3, 1.1, place(0, 13.5, 0), { weight: 0.9 }, 2),
  ];
}

function dial(model: Doored, key: string, name: string, state: DeviceState | undefined, x: number, y: number, z: number, on?: Door) {
  const pale = key === breaker;
  const colour = pale ? ivory : "plastic-black";
  const at = place(x, y, z);
  const top = facing.top(x, y + 18.5, z);
  const skirt = pale ? 18 : 16;
  const grip = pale ? 11 : 10.5;
  const ribs = Array.from({ length: 16 }, (_, i): Vec3[] => {
    const a = (i * Math.PI) / 8;
    const r = grip + 0.08;
    const u = x + r * Math.cos(a);
    const v = z + r * Math.sin(a);
    return [[u, y + 3.7, v], [u, y + 17.4, v]];
  });
  const pieces: Piece[] = [
    turned(colour, [
      [skirt - 0.7, 0], [skirt, 0.6], [skirt - 0.3, 1.3], [grip + 1, 2.6],
      [grip, 3.6], [grip, 17.6], [grip - 0.3, 18.2], [grip - 0.9, 18.5],
    ], at, { weight: 0.9, plain: true }, 32, 14),
    ribbons(pale ? "key-ivory" : black, ribs, 0.45, ([u, , v]) => new Vector3(u - x, 0, v - z).normalize(), fine),
    pushed("stick-steel", circle(grip - 1.4, 16), 0.65, 0.3, top, { weight: 0.5, plain: true }, 1),
    sheet("alu-dark", roundRect(0.45, 3, 0.2, 1), facing.top(x, y + 19.15, z - grip + 3.5), fine),
  ];
  movingPart(model, key, name, state, pieces, on);
}

type Slider = readonly [name: string, x: number, z: number, travel: number, width: number, depth: number];

function panel(model: Doored, key: string, state: DeviceState | undefined, y: number, shape: Point[], slots: Slider[]) {
  const metal = key === fifteen;
  const top = facing.top(0, y, 0);
  const holes = slots.map(([, x, z, travel, w, d]) => {
    const long = travel > 0;
    const cx = x + (long ? 0 : travel / 2);
    const cz = z + (long ? travel / 2 : 0);
    const halfW = (w + 1.4 + (long ? 0 : -travel)) / 2;
    const halfD = (d + 1.4 + (long ? travel : 0)) / 2;
    return plate(cx - halfW, -cz - halfD, cx + halfW, -cz + halfD, Math.min(halfW - 0.1, halfD - 0.1, 3), 2);
  });
  const buttons = key === breaker
    ? [plate(-85, -8, -55, 8, 7.9, 5), circle(5.6, 16, -27)]
    : [circle(4.4, 16, metal ? -12 : -7, -15), ...(metal ? [circle(5, 16, 6, -15)] : [])];
  model.pieces = [
    ...model.pieces,
    solid(metal ? "tv-silver" : "plate-ink", layer(shape, -1.25, 0, [...holes, ...buttons]), top, { weight: 1, plain: true }),
    sheet(metal ? black : "tv-silver", inset(shape, 1.6), top, { holes: [inset(shape, 2.1)], weight: 0, tint: true }),
  ];
  for (const [i, [name, x, z, travel, w, d]] of slots.entries()) {
    const vertical = travel > 0;
    const cap = metal ? black : ivory;
    const tall = key === six || (metal && name !== "game");
    const h = tall ? 5.8 : 3;
    const at = facing.top(x, y - 1.25, z);
    const track = holes[i];
    if (metal || key === breaker || name === "power") {
      const rim = key === six ? "button-red" : brass;
      model.pieces = [
        ...model.pieces,
        solid(rim, layer(inset(track, -0.85), -0.15, 0.55, [track], [0, 0.3]), top, { weight: 0.45, plain: true }),
      ];
    }
    const parts: Piece[] = [
      pushed(cap, roundRect(w, d, Math.min(w, d) * 0.38, 2), h + 0.85, 0.75, at, { weight: 0.65, plain: true }, 2),
    ];
    const ribs = vertical ? [-1, 0, 1] : [0];
    for (const n of ribs) {
      const ridge = vertical ? [w - 0.9, 0.5] : [0.9, d - 0.6];
      parts.push(bar(cap, ridge[0], 0.7, ridge[1], 0.25, place(x, y + h - 0.25, z + n * 1.35), fine, 1));
    }
    movingPart(model, key, name, state, parts);
  }
}

function paddle(model: Doored, side: number, state?: DeviceState) {
  const name = side < 0 ? "controller-1" : "controller-2";
  const x = side * 94;
  const outline = filleted([
    [-37, 21, 1.6], [57, 21, 1.6], [57, 40, 1.6], [41, 44, 2],
    [15, 44, 1.5], [10, 49, 1.3], [-37, 49, 1.6],
  ], 2);
  const end = (u: number, by: number) => across(inset(outline, by), x + u);
  const pieces: Piece[] = [
    solid(black, skin([end(-23, 1.4), end(-22.4, 0.3), end(-21.6, 0), end(21.6, 0), end(22.4, 0.3), end(23, 1.4)], 42), place(), {
      weight: 1.1,
      line: skin([end(-23, 0.6), end(23, 0.6)]),
    }),
    stood("plastic-black", roundRect(45, 93, 3, 3), 1.2, 0.4, place(x, 23, 10), fine, 1),
    pushed("plastic-black", circle(4, 12), 4, 0.7, facing.front(x, 32, 56.5), { weight: 0.5 }, 1),
  ];
  const lift = movingPart(model, fifteen, name, state, pieces);
  dial(model, fifteen, side < 0 ? "left-dial" : "right-dial", state, x, 49, -9, lift);
  if (state?.wire === "none") return;
  const up = openOf(state, name) * 38;
  const lead: Vec3[] = [
    [x, 32 + up, 60], [x, 37 + up, 60.5], [x, 44 + up, 63], [x, 55 + up, 66],
    [side * 103, 53 + up, 82], [side * 128, 29, 98], [side * 151, 6, 96], [side * 167, 3, 83],
  ];
  for (let i = 0; i <= 20; i++) {
    const a = (i * Math.PI) / 5;
    lead.push([side * (167 + 19 * Math.sin(a)), 2 + 0.18 * i, 59 + 24 * Math.cos(a)]);
  }
  lead.push([side * 168, 9, 30], [side * 155, 18, 7], [side * 140, 23, 3]);
  model.pieces = [...model.pieces, wire("rubber", lead, 1.55, { trails: true, cordOf: name, weight: 0.6 }, 28, 5)];
}

function television(wired: boolean, state?: DeviceState): Doored {
  const key = wired ? fifteen : six;
  const colour = wired ? "tv-orange" : "tv-amber";
  const w = wired ? 280 : 244;
  const d = wired ? 164 : 150;
  const h = wired ? 51 : 45;
  const edge = w / 2 - 4;
  const front = d / 2 - 5;
  const notch = wired ? 63 : 47;
  const lower = roundRect(w - 1, d - 1, 8, 4);
  const upper = roundRect(edge * 2, front * 2, 7, 4);
  const crown = filleted([
    [-edge, -front, 7], [-notch, -front, 5], [-notch, wired ? 49 : 50, 5], [notch, wired ? 49 : 50, 5],
    [notch, -front, 5], [edge, -front, 7], [edge, front, 7], [-edge, front, 7],
  ], 4);
  const wells = sides.map((s) => {
    const x = s * 94;
    return filleted([
      [x - 25, -60, 4], [x - 3.5, -60, 1.5], [x - 3.5, -69, 1.5], [x + 3.5, -69, 1.5],
      [x + 3.5, -60, 1.5], [x + 25, -60, 4], [x + 25, 40, 4], [x - 25, 40, 4],
    ], 3);
  });
  const floor = wired ? 20 : 27;
  const model: Doored = {
    pieces: [
      ...base(w, d, colour),
      solid(colour, skin([atHeight(lower, 16), atHeight(upper, floor - 1), atHeight(inset(upper, 1), floor)], 40), place(), {
        weight: 1.1,
      }),
      wired
        ? solid(colour, layer(crown, 0, h - floor, wells, [1, 1.6]), facing.top(0, floor, 0), { weight: 1.4 })
        : solid(colour, skin([atHeight(crown, floor), atHeight(inset(crown, 2), h - 1.6), atHeight(inset(crown, 2.5), h - 0.5), atHeight(inset(crown, 3.6), h)], 46), place(), {
            weight: 1.4,
            line: skin([atHeight(crown, floor), atHeight(inset(crown, 3), h)]),
          }),
    ],
  };
  const deck = wired ? 45 : 39;
  const width = wired ? 120 : 87;
  const depth = wired ? 83 : 95;
  const centre = wired ? -4 : 1;
  const top = facing.top(0, deck, 0);
  const face = roundRect(width - 12, depth - 15, 3, 3);
  model.pieces = [
    ...model.pieces,
    solid(colour, layer(roundRect(width, depth, 4, 3), 0, deck - floor, [face], [0, 1.4]), facing.top(0, floor, centre), { weight: 1 }),
    stood("hole", face, 1.1, 0.4, place(0, deck - 2.3, centre), fine, 1),
  ];
  const shift = wired ? 8 : 0;
  const slots: Slider[] = [
    ["left-size", -21 - shift, -11, 5, 4.4, 4.4],
    ["right-size", -7 - shift, -11, 5, 4.4, 4.4],
    ["speed", 7 - shift, -11, 5, 4.4, 4.4],
    ["players", 21 - shift, -11, 5, 4.4, 4.4],
    ["power", -21 - shift, 17, 5, 4.4, 4.4],
    wired ? ["game", 35, 12, 34, 4.5, 5] : ["game", 20, 15, -12, 4.4, 4.4],
  ];
  panel(model, key, state, deck, face.map(([x, v]): Point => [x, v - centre]), slots);
  model.pieces = [
    ...model.pieces,
    ...button("reset", 1.4, "pad-green", 3.9, 4.65, facing.top(wired ? -12 : -7, deck - 1.25, 15), { edge: 0.65, seg: 16 }),
    ...(wired ? [
      solid(brass, layer(circle(5.35, 16), -0.15, 0.55, [circle(4.4, 16)], [0, 0.3]), facing.top(-12, deck, 15), fine),
      solid(brass, layer(circle(5.95, 16), -0.15, 0.55, [circle(5, 16)], [0, 0.3]), facing.top(6, deck, 15), fine),
      ...button("serve", 1.4, "tv-copper", 4.4, 4.65, facing.top(6, deck - 1.25, 15), { edge: 0.65, seg: 16 }),
    ] : []),
    sheet(wired ? "plastic-char" : "tv-silver", roundRect(wired ? 60 : 61, 0.5, 0.2, 1), top, { lift: 0.1, weight: 0 }),
  ];
  for (const side of sides) {
    const x = side * (wired ? 94 : 85);
    const ribs = Array.from({ length: 6 }, (_, i) =>
      bar(colour, wired ? 48 : 58, 1.7, 2.2, 0.75, place(x, h, -front + 7 + 3.4 * i), wired ? fine : { group: "ribs", weight: 0.4, plain: true }, 1),
    );
    model.pieces = [...model.pieces, ...ribs];
    if (wired) {
      const socket = side < 0 ? facing.left : facing.right;
      model.pieces = [
        ...model.pieces,
        stood("console-soot", roundRect(49.8, 99.8, 4, 3), 1.1, 0.4, place(x, 20, 10), { weight: 0.7 }, 1),
        pushed(black, circle(3.6, 12), 4.6, 0.7, socket(side * 135.8, 23, 3), fine, 1),
        sheet("hole", circle(1.7, 12), socket(side * 140.4, 23, 3), fine),
      ];
      paddle(model, side, state);
    } else {
      model.pieces = [
        ...model.pieces,
        stood(colour, roundRect(51, 80, 5, 4), 2.4, 1, place(x, h - 0.4, 4), { weight: 0.7 }, 2),
      ];
      dial(model, key, side < 0 ? "left-dial" : "right-dial", state, x, h + 2.3, 4);
    }
  }
  return model;
}

function blockBreaker(_lay?: Parameters<Making>[0], state?: DeviceState): Doored {
  const colour = "tv-apricot";
  const outline = filleted([
    [-72, 3, 2], [72, 3, 2], [72, 22, 10], [64, 37, 12], [51, 45, 12],
    [-51, 45, 12], [-64, 37, 12], [-72, 22, 10],
  ], 5);
  const end = (x: number, by: number) => across(inset(outline, by), x);
  const capsule = roundRect(193, 56, 27.9, 8);
  const top = facing.top(0, 45, 0);
  const model: Doored = {
    pieces: [
      solid(colour, skin([end(-126, 1.8), end(-125.5, 0.5), end(-124, 0), end(124, 0), end(125.5, 0.5), end(126, 1.8)], 45), place(), {
        weight: 1.6,
        line: skin([end(-126, 0.8), end(126, 0.8)]),
      }),
      stood("tv-enamel", roundRect(249, 140, 7, 3), 3.5, 1, place(), { weight: 0.8 }, 2),
      solid(colour, layer(roundRect(248, 98, 5, 3), -0.1, 1.8, [capsule], [0, 0.8]), top, { weight: 0.8 }),
      stood("hole", capsule, 0.5, 0.2, place(0, 45, 0), fine, 1),
    ],
  };
  panel(model, breaker, state, 46.75, inset(capsule, 0.65), [
    ["power", -43, 3, 6, 5, 5],
    ["game", -11, 0, -23, 8, 5],
    ["balls", 29, 0, -9, 8, 5],
  ]);
  const serve = facing.top(-70, 46.75, 0);
  const press = { names: ["serve"], travel: 1.8 };
  model.pieces = [
    ...model.pieces,
    solid(brass, layer(roundRect(30, 16, 7.9, 5), -0.5, 0.6, [roundRect(28, 14, 6.9, 5)], [0, 0.35]), serve, { weight: 0.5 }),
    pushed(ivory, roundRect(27, 13, 6.4, 5), 3.1, 0.8, facing.top(-70, 45.5, 0), { weight: 0.65, press }, 2),
    pushed("key-chalk", roundRect(23, 10, 4.9, 5), 2.1, 0.9, facing.top(-70, 48.5, 0), { weight: 0.55, press }, 2),
    solid(brass, layer(circle(6.3, 18), -0.4, 0.65, [circle(5.6, 16)], [0, 0.35]), facing.top(-27, 46.75, 0), { weight: 0.45 }),
    ...button("reset", 1.6, "button-scarlet", 5, 5.05, facing.top(-27, 45.5, 0), { seg: 18, edge: 0.9 }),
  ];
  dial(model, breaker, "dial", state, 74, 47, 0);
  return model;
}

export const COLOR_TV_GAMES: Record<string, Making> = {
  [six]: (_lay, state) => television(false, state),
  [fifteen]: (_lay, state) => television(true, state),
  [breaker]: blockBreaker,
};
