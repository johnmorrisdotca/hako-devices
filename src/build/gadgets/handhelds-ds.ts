import type { Door, Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { circle, dots, facing, moveAll, type Piece, place, pushed, roundRect, sheet } from "../solid.ts";
import { letter } from "./controllers.ts";
import { press, word } from "./folding-handhelds.ts";
import {
  barrel, bore, cover, cross, glass, housing, keyWell, padWell, roundKey, slider, slot, socket, vents,
} from "./handheld-parts.ts";

interface DS {
  key: string;
  w: number;
  d: number;
  base: number;
  high: number;
  shell: Material;
  face: Material;
  crown: Material;
  ink: Material;
  front: number;
  back: number;
  screen: number;
  speaker: number;
  cross: number;
  buttons: number;
  spread: number;
  card: number;
  charge: number;
  jack: number;
  sd?: number;
}

const models: readonly DS[] = [
  {
    key: "nintendo-ds-lite-usg-001", w: 133, d: 73.9, base: 12.7, high: 21.5,
    shell: "handheld-porcelain", face: "console-white", crown: "handheld-porcelain", ink: "console-grey",
    front: 4.5, back: 3.4, screen: 61.4, speaker: 47, cross: 46.5, buttons: 47, spread: 7.2, card: 5.8, charge: -28, jack: 48,
  },
  {
    key: "nintendo-dsi-twl-001", w: 136.9, d: 74.9, base: 11.2, high: 18.8,
    shell: "handheld-slate", face: "handheld-slate", crown: "handheld-slate", ink: "console-pale",
    front: 5.1, back: 3.4, screen: 65, speaker: 49, cross: 48.2, buttons: 48.6, spread: 7.1, card: 5.4, charge: -32, jack: 54, sd: -12,
  },
  {
    key: "nintendo-dsi-xl-utl-001", w: 161, d: 91.4, base: 12, high: 21,
    shell: "handheld-bronze", face: "console-cinder", crown: "handheld-coffee", ink: "console-pale",
    front: 9, back: 5, screen: 86.4, speaker: 63, cross: 60.7, buttons: 60.5, spread: 8.6, card: 5.8, charge: -38, jack: 64, sd: -18,
  },
];

const names = ["x", "y", "a", "b"] as const;
const menu = ["start", "select"] as const;
const small = { weight: 0.45, only: "mesh" } as const;

function deck(m: DS): Piece[] {
  const { w, d, base, high, face, ink, screen, buttons, spread, sd } = m;
  const radius = (high - base) / 2;
  const z = radius + 1.7;
  const top = (x: number, depth: number) => facing.top(x, base, depth);
  const key = sd === undefined ? "handheld-porcelain" : "console-iron";
  const r = spread * 0.52;
  const menuZ = d / 2 - 17;
  const power = -m.cross + 5;
  const positions = [
    [buttons, z - spread], [buttons - spread, z], [buttons + spread, z], [buttons, z + spread],
  ] as const;
  const wells = [
    padWell(-m.cross, -z, spread * 2.45),
    ...positions.map(([x, y]) => keyWell(x, -y, r)),
    ...menu.map((_, i) => keyWell(buttons - 4, -menuZ - 8 * i, 2.3)),
    ...(sd === undefined ? [] : [keyWell(power, -menuZ - 5, 3.2)]),
  ];
  return [
    ...housing({ w, d, low: base - (sd === undefined ? 1.1 : 2.3), high: base,
      back: m.back, front: m.front, edge: sd === undefined ? 0.45 : 0.8, mat: face, top: wells }),
    ...glass(top(0, z), screen, screen * 0.75, 2.7),
    ...cross(top(-m.cross, z), key, spread * 2.45),
    ...positions.flatMap(([x, y], i) => roundKey(top(x, y), names[i], key, r, ink, 1.2)),
    ...menu.flatMap((name, i) => [
      ...roundKey(top(buttons - 4, menuZ + 8 * i), name, key, 2.3, undefined, 0.85),
      word(ink, name.toUpperCase(), 1.65, top(buttons + 5, menuZ + 8 * i)),
    ]),
    ...(sd === undefined ? [] : [
      ...roundKey(top(power, menuZ + 5), "power", key, 3.2, undefined, 0.85),
      word(ink, "POWER", 1.7, top(power - 9.5, menuZ + 5)),
    ]),
  ];
}

function edges(m: DS): Piece[] {
  const { w, d, shell, face, card, jack, charge, sd, base } = m;
  const half = w / 2;
  const end = d / 2;
  const lite = sd === undefined;
  const right = (y: number, z: number) => facing.right(half, y, z);
  const rear = (x: number) => facing.back(x, card, -end);
  const pen = lite ? -15 : 7;
  const sides = lite ? [slot(5, card, 11, 3.6)] : [slot(-sd, card, 26.8, 6.1)];
  sides.push(bore(-pen, card, 2.6, 4.5));
  const nose = [
    bore(jack, card, 1.9, 3.3), slot(jack - 5.6, card, 4.6, 2.8, 2.8),
    ...(lite ? [slot(0, card, 61.2, 9.4, 8.5), slot(-46, card, 13.6, 2.9)] : []),
  ];
  const back = [
    slot(0, card, 34.4, 4.5, 5), slot(-charge, card, lite ? 8.8 : 6.8, 4.1, 2.4),
    ...[29, 35].map((x) => slot(-x, card, 3.1, 3.3, 2.5)),
  ];
  return [
    ...housing({
      w, d, low: 0, high: base - (lite ? 1.2 : 2.4), front: m.front, back: m.back, edge: 0.75, mat: shell,
      nose, rear: back, right: sides, left: lite ? [] : [slot(-4, card, 16, 3.7)],
    }),
    ...socket(rear(charge), lite ? 8.8 : 6.8),
    sheet("steel", circle(2.5, 18), facing.front(jack, card, end), { holes: [circle(2.2, 18)], ...small }),
    ...(lite ? [
      ...slider(facing.front(-46, card, end), face, "volume"),
      ...slider(right(card, -6), face, "power", -2.8),
    ] : [
      ...["volume-up", "volume-down"].map((name, i) =>
        pushed(face, roundRect(7.2, 3.1, 0.9, 3), 1.7, 0.48,
          facing.left(-half + 1.1, card, -7.8 + 7.6 * i), press(name, 0.5), 2)),
      sheet("hole", roundRect(24.6, 2.6, 0.6, 2), right(card, sd ?? 0), { ...small, lift: -1.45 }),
    ]),
  ];
}

function stylus(m: DS): Piece[] {
  const end = m.w / 2;
  const z = m.sd === undefined ? -15 : 7;
  const length = m.w * 0.65;
  const at = (x: number) => facing.right(x, m.card, z);
  return [
    pushed(m.face, circle(1.8, 12), length - 6, 0.4, at(end - length + 4), small, 1),
    pushed(m.shell, roundRect(4.3, 3.7, 1.2, 3), 2.3, 0.55, at(end - 2.1), { weight: 0.55 }, 2),
    pushed("console-grey", circle(0.6, 8), 4.3, 0.3, at(end - length), small, 1),
  ];
}

function lid(m: DS): Piece[] {
  const { w, d, base, high, face, crown, screen, sd } = m;
  const r = (high - base) / 2;
  const under = base + 1.75;
  const end = d / 2;
  const rear = -end + r * 2 + 0.35;
  const mid = (end + rear) / 2;
  const z = r + 1.7;
  const inside = (x: number, depth: number) => facing.bottom(x, under, depth);
  const outside = (x: number, depth: number) => facing.top(x, high, depth);
  const camera = w / 2 - 17;
  const lensZ = end - 16;
  const lens = sd === undefined ? [] : [bore(camera, mid - lensZ, 5.6, 0.8), bore(camera + 9, mid - lensZ, 0.8, 0.5)];
  const holes = [[0, 0], [0, 3.5], [0, -3.5], [3, 1.75], [3, -1.75], [-3, 1.75], [-3, -1.75]] as const;
  const speakers = sd === undefined ? holes.slice(1) : holes;
  const wells = [-1, 1].flatMap((s) => vents(speakers.map(([x, y]) => [s * m.speaker + x, y + z - mid]), 0.64));
  const length = w - (sd === undefined ? 32 : 36);
  if (sd === undefined) wells.push(bore(0, rear + 3 - mid, 0.8));
  else wells.push(bore(0, rear + 3.4 - mid, 2.6, 0.75), bore(5.4, rear + 3.4 - mid, 0.7));
  return [
    ...moveAll(place(0, 0, mid), housing({
      w: w - 0.7, d: end - rear, low: under, high: high - 1.2, front: m.front, back: 1.6, edge: 0.65, mat: face,
      bottom: wells,
    })),
    ...moveAll(place(0, 0, mid), housing({
      w: w - 0.7, d: end - rear, low: high - 1.1, high, front: m.front, back: 1.6, edge: 0.45, mat: crown,
      top: lens,
    })),
    ...glass(inside(0, z), screen, screen * 0.75, 2.7),
    ...[-1, 1].flatMap((s) => [
      dots("hole", 0.64, [speakers], inside(s * m.speaker, z), { only: "drawing" }),
      pushed(face, circle(1.8, 12), 0.65, 0.3, inside(s * (w / 2 - 8), end - 5), small, 1),
    ]),
    barrel(face, 0, base + r, -end + r, r - 0.1, length),
    pushed(face, roundRect(length - 1.8, 4.4, 1, 3), high - under - 0.6, 0.6,
      facing.top(0, under + 0.3, rear - 1.35), small, 2),
    ...(sd === undefined ? [] : [
      sheet("plastic-gloss", circle(2.5, 18), inside(0, rear + 3.4), { ...small, lift: -0.2 }),
      sheet("handheld-glass", circle(1.3, 14), inside(0, rear + 3.4), { ...small, lift: -0.15 }),
      sheet("plastic-gloss", circle(5.45, 24), outside(camera, lensZ), { weight: 0.6, lift: -0.18 }),
      sheet("handheld-glass", circle(2.7, 18), outside(camera, lensZ), { ...small, lift: -0.12 }),
      sheet("steel", circle(0.85, 10), outside(camera, lensZ), { ...small, lift: -0.06 }),
    ]),
  ];
}

function hinge(m: DS): Piece[] {
  const { w, d, base, high, face, shell, sd } = m;
  const r = (high - base) / 2;
  const end = d / 2;
  const length = sd === undefined ? 15.6 : 17.6;
  const x = w / 2 - length / 2;
  return [
    ...[-1, 1].flatMap((s) => {
      const name = s < 0 ? "l" : "r";
      const at = facing.back(s * x, base - 5.7, -end + 1.4);
      return [
        barrel(face, s * x, base + r, -end + r, r, length - 0.4),
        pushed(face, roundRect(length - 0.4, r * 1.8, 1.1, 3), r, 0.7,
          facing.top(s * x, base - 0.4, -end + r), small, 2),
        pushed(shell, roundRect(length - 0.4, 5.6, 1.4, 3), 1.4, 0.65, at, press(name, 0.6), 2),
        letter(m.ink, name.toUpperCase(), 2.4, 0.4, at.clone().multiply(place(0, 0, 1.4)), press(name, 0.6)),
      ];
    }),
    ...[0, 1, 2].map((i) => pushed(i === 0 ? "led-amber" : i === 1 ? "console-mist" : "led-blue",
      roundRect(1.25, 2.6, 0.55, 2), 0.45, 0.21, facing.top(-x - 4 + i * 3.5, high - 0.34, -end + r), small, 1)),
  ];
}

function fold(m: DS): Making {
  return (_lay, state) => {
    const pieces = [...edges(m), ...deck(m), ...hinge(m)];
    const doors: Door[] = [];
    cover(pieces, doors, m.key, "lid", state, lid(m));
    cover(pieces, doors, m.key, "stylus", state, stylus(m));
    if (m.sd === undefined) {
      const at = facing.front(0, m.card, m.d / 2 - 7.5);
      const dust = [
        pushed(m.shell, roundRect(59.8, 8.9, 0.75, 3), 7.5, 0.6, at, { weight: 0.8 }, 2),
        pushed(m.face, roundRect(56, 2.5, 1.1, 3), 0.65, 0.3, facing.front(0, m.card, m.d / 2 - 0.4), small, 1),
      ];
      if (!state?.with?.cartridge) cover(pieces, doors, m.key, "dust", state, dust);
    } else {
      const at = facing.right(m.w / 2 - 1.15, m.card, m.sd);
      const flap = [
        pushed(m.shell, roundRect(26.1, 5.5, 0.8, 3), 1.15, 0.5, at, { weight: 0.65 }, 2),
        pushed("console-iron", roundRect(23.5, 3.5, 0.6, 2), 0.4, 0.19, at.clone().multiply(place(0, 0, -0.35)), small, 1),
      ];
      cover(pieces, doors, m.key, "sd", state, flap);
    }
    return { pieces, doors };
  };
}

export const DS_GADGETS: Record<string, Making> = Object.fromEntries(models.map((m) => [m.key, fold(m)]));
