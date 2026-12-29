// 2022 64 GB LCD. Face dimensions from Valve, the plan and face layout
// traced by hand from ChrisRebb's CC0 Steamdecklcd.png, with the wider
// near edge scaled back to the far edge. Depths and travel are estimates.
import type { Vec3 } from "../kit.ts";
import { bar, circle, dots, facing, type Gadget, grid, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { button, dpad, roundCross } from "./controllers.ts";
import { layer } from "./flat-shell.ts";
import { both, ease } from "./handhelds-wide.ts";
import { seam, slats } from "./parts.ts";
import { actions, fine, menu, sides, thumb } from "./steam-controls.ts";
import { socketC } from "./usb-parts.ts";
import { earphones } from "../bore.ts";

const black = "matte-black";
const face = (x: number, y: number) => facing.front(x, y, 36.4);
const rear = (x: number, y: number) => facing.back(x, y, 14.8);
const edge = (x: number, h: number) => facing.top(x, 58.5, h);
const plan = both([
  [0, -58.5], [104, -58.5], [118, -58.3], [125, -57.6], [132.5, -55.4],
  [139, -51.1], [144.5, -44.5], [147.6, -36], [149, -26], [149, -9],
  [148.7, 9], [147.8, 24], [146.2, 39], [143.5, 48], [139.5, 53.6],
  [133, 56.7], [124, 58.2], [113, 58.5], [0, 58.5],
]);

// Two palms roll away from the flat window, with the split between the
// mouldings bending down at the heel. The shoulder sits in the upper notch.
const drop = (x: number, y: number) => ease((Math.abs(x) - 115) / 34) * (5 + 3 * ease((15 - y) / 50));
const lip = (x: number, y: number) => 1.7 + 13.3 * ease((Math.abs(x) - 113) / 36) * ease((28 - y) / 70);
const ring = (by: number, z: number, roll = 0): Vec3[] => inset(plan, p => by * lip(...p)).map(([x, y], i) => {
  const [a, b] = plan[i];
  return [x, y, z - drop(a, b) * roll];
});

// Cut the channel through the middle of the case. The fingers of the
// card and the USB tongue lie inside the channel, behind the mouth.
function band(low: number, high: number, notch?: Point[]): Piece {
  const outline = notch ? [...plan] : plan;
  if (notch) outline.splice(notch[0][1] < 0 ? 1 : 18, 0, ...notch);
  const mesh = layer(outline, low, high);
  const pos = mesh.getAttribute("position");
  for (let i = 0; i < pos.count; i++) {
    pos.setZ(i, pos.getZ(i) - drop(pos.getX(i), pos.getY(i)) * ease((pos.getZ(i) - 14.8) / 12));
  }
  return solid(black, mesh, place(), fine);
}

function shell(): Piece[] {
  const front = skin([ring(0, 31.8, 1), ring(0.1, 34.1, 0.86), ring(0.4, 35.6, 0.58), ring(1, 36.4)], 65);
  const back = skin([ring(1, 14.8), ring(0.44, 16.1), ring(0.1, 18.6), ring(0, 20.4, ease(5.6 / 12))], 65);
  const line = skin([ring(0.5, 14.8), ring(0, 23, 1), ring(0, 31, 1), ring(1, 36.4)], 45);
  return [
    solid(black, front, place(), { plain: true, weight: 1.35, line }),
    solid(black, back, place(), fine),
    band(20.4, 22.2),
    band(22.2, 24.6, [[74, -58.5], [74, -43.4], [86, -43.4], [86, -58.5]]),
    band(24.6, 25.2),
    solid("hole", skin([ring(0.12, 25.2, ease(10.4 / 12)), ring(0.12, 25.6, ease(10.8 / 12))]), place(), fine),
    band(25.6, 26.2),
    band(26.2, 29.8, [[59, 58.5], [59, 51.2], [49, 51.2], [49, 58.5]]),
    band(29.8, 31.8),
    ...sides.map(grip),
  ];
}

// Each palm curls under the centre, rising under the index finger.
// The lower rings stop at the rear buttons, leaving their inner edges flush.
function grip(side: number): Piece {
  const contour = [
    [114, -53], [126, -55], [136, -52], [142, -45], [146, -34], [148, -18],
    [147, 4], [145, 24], [143, 36], [139, 42], [130, 44], [122, 41], [120, 28],
    [120, 10], [120, -12], [120, -33], [116, -48],
  ].map(([x, y]): Point => [x * side, y]);
  if (side < 0) contour.reverse();
  const curve = (depth: number, height: number): Vec3[] => inset(contour, depth).map(([x, y]) =>
    [x, y, height + (1 - height / 17) * (6.4 * ease((y - 3) / 24) * ease((35 - y) / 13) + 2.5 * ease((y - 35) / 8))]);
  return solid(black, skin([curve(8.2, 0), curve(5.7, 0.54), curve(3.2, 2.1), curve(1, 5.2), curve(0, 9.5), curve(0, 17)], 65), place(), fine);
}

function display(): Piece[] {
  const width = 7 * 25.4 * 16 / Math.hypot(16, 10);
  const height = width * 10 / 16;
  return [
    pushed("black-glass", roundRect(176, 107, 2.1, 4), 0.4, 0.18, face(0, 0), { weight: 0.85 }, 1),
    sheet("screen-glass", roundRect(width, height, 0.45, 1), facing.front(0, 0, 36.8), { weight: 0.65 }),
    ...sides.map(s => sheet("hole", circle(0.65, 10), face(48 * s, 54.4), fine)),
  ];
}

function controls(): Piece[] {
  const pads = sides.flatMap(s => {
    const f = face(105.5 * s, 1);
    const pad = roundRect(32.5, 32.5, 3.2, 3);
    const tray = s < 0 ? "left-pad" : "right-pad";
    const lower = face(98.6 * s, -24.6);
    return [
      ...thumb(face(104 * s, 34.5), s < 0 ? "l" : "r", "console-white", 8.1, 12.6),
      sheet("hole", inset(pad, -0.65), f, fine),
      pushed("plastic-char", pad, 1.05, 0.45, f, { weight: 0.75, press: { names: [tray], travel: 0.35 } }, 2),
      ...menu(face(115 * s, 52.1), s < 0 ? "view" : "menu", 9.1, 3.9),
      ...menu(lower, s < 0 ? "home" : "quick-access", 17.2, 7.6),
      ...[4, 3, 3].flatMap((count, row) => Array.from({ length: count }, (_, i) => {
        const x = 98.1 + (i - 1.5) * 4.6 + (row ? 2.3 : 0);
        return sheet("hole", roundRect(3.65, 1.65, 0.76, 2), face(s * x, -34.5 - 3.35 * row), { weight: 0.25 });
      })),
      seam([[s * 111, -55.6], [s * 131, -21], [s * 133, -15], [s * 133, 12], [s * 134.4, 15.6], [s * 137, 17], [s * 140, 17]], 0.38, face(0, 0), fine),
    ];
  });
  return [
    ...pads,
    ...dpad("plastic-gloss", 22.8, 7.7, 2.7, face(-132, 39.6), { gap: 0.7, edge: 0.65, travel: 1.05, rise: 0.3 }),
    ...actions(face(132, 39.6), 8.6, 4.36, ["plastic-white", "plastic-white", "plastic-white", "plastic-white"]),
    ...[-2.7, 0, 2.7].map(x => sheet("plastic-white", circle(0.67, 10), facing.front(98.6 + x, -24.6, 37.6), { ...fine, press: { names: ["quick-access"], travel: 0.6 } })),
    ...[-1, 0, 1].map(i => sheet("plastic-white", roundRect(3.3, 0.4, 0.1, 1), facing.front(115, 52.1 + i, 37.6), { ...fine, press: { names: ["menu"], travel: 0.6 } })),
  ];
}

function openings(): Piece[] {
  const slot = facing.bottom(80, -58.5, 23.4);
  const usb = edge(54, 28);
  const jack = edge(-52, 28);
  const vent = (i: number) => edge((i - 5) * 5.25, 28);
  return [
    ...socketC(usb).map(p => ({ ...p, only: "drawing" as const })),
    sheet("steel", roundRect(10.2, 3.8, 1.5, 3), usb, { ...fine, holes: [roundRect(8.7, 2.9, 1.4, 3)] }),
    bar("plastic-char", 6.5, 6.6, 0.65, 0, place(54, 54.5, 28), fine),
    bar("hole", 9.8, 0.5, 3.5, 0, place(54, 51.4, 28), fine),
    sheet("hole", circle(3.5, 18), jack, { weight: 0.4 }),
    sheet("steel", circle(2.64, 18), jack, { ...fine, lift: 0.1 }),
    earphones(sheet("hole", circle(1.83, 18), jack, { ...fine, lift: 0.18 })),
    sheet("plastic-white", circle(0.9, 10), edge(67, 28), fine),
    ...button("power", 0.55, black, 3.3, 1, edge(80, 28), { seg: 12, edge: 0.45 }),
    ...[-85, -73].flatMap((x, i) => {
      const press = { names: [i ? "volume-up" : "volume-down"], travel: 0.6 };
      const mark = i ? roundCross(3.5, 0.6, 0.14, 1) : roundRect(3.5, 0.6, 0.2, 1);
      return [
        ...button(press.names[0], press.travel, black, 3.4, 1.2, edge(x, 28), { seg: 12, edge: 0.45 }),
        sheet("hole", mark, edge(x, 28).multiply(place(0, 0, 1.2)), { ...fine, press }),
      ];
    }),
    ...Array.from({ length: 11 }, (_, i) => [
      sheet("hole", roundRect(3.5, 9, 1.68, 3), vent(i), { weight: 0.3 }),
      dots("plastic-charcoal", 0.46, grid(2, 4, 1.22, 1.8, { stagger: true }), vent(i).multiply(place(0, 0, 0.14)), { seg: 4, only: "mesh" }),
    ]).flat(),
    sheet("steel", roundRect(12.8, 2.7, 1.2, 3), slot, { ...fine, holes: [roundRect(11.7, 1.75, 0.7, 3)] }),
    sheet("hole", roundRect(11.9, 1.85, 0.8, 3), slot, { weight: 0.4, only: "drawing" }),
    bar("hole", 12, 14.7, 0.3, 0, place(80, -51, 22.55), fine),
    bar("hole", 12, 0.5, 2.4, 0, place(80, -43.6, 23.4), fine),
    slats("gold", 8, 1.1, 0.5, 0.25, 0, facing.bottom(80, -44.6, 22.9), fine),
  ];
}

function shoulders(): Piece[] {
  return sides.flatMap(s => {
    const side = s < 0 ? "l" : "r";
    const upper = edge(125 * s, 26.8).multiply(place(0, 0, -1.1));
    const trigger = edge(132 * s, 15.8).multiply(place(0, 0, -4.4));
    const bumper = roundRect(35, 9.5, 4, 3);
    const profile: Point[] = [[-5.8, 1], [-4.4, 3.2], [-1.8, 4.4], [1.4, 4.2], [5, 3.1], [8.2, 0.2], [10, -3.5], [9.5, -8], [6.5, -9], [-4, -8.5]];
    const sections = [-1, -0.92, -0.65, 0, 0.65, 0.92, 1].map(t => {
      const roll = 1 - Math.sqrt(1 - t * t);
      return profile.map(([y, z]): Vec3 => [t * (12.7 - roll * 2.8), y * (1 - 0.23 * roll), z - 2.2 * roll]);
    });
    return [
      sheet("hole", inset(bumper, -0.7), upper, fine),
      pushed(black, bumper, 2.3, 1.05, upper.clone().multiply(place(0, 0, -0.9)), { weight: 0.55, press: { names: [`${side}1`], travel: 1.1 } }, 2),
      solid("plastic-char", skin(sections, 65), trigger, {
        weight: 0.6, plain: true, press: { names: [`${side}2`], travel: 4.4, tips: { at: [0, -5.8], towards: [0, 1], reach: 15.8 } },
      }),
    ];
  });
}

function underside(): Piece[] {
  return [
    ...sides.flatMap(s => {
      const mid = s < 0 ? "l" : "r";
      return [
        ...[[28, 38], [29, -50], [95, -47], [95, 49]].map(([x, y]) => sheet("hole", circle(1.65, 14), rear(s * x, y), fine)),
        ...[-2.2, -25].flatMap((y, i) => {
          const at = facing.back(s * 110, y, 14.1);
          const cap = roundRect(24, 20, 3.4, 2);
          return [
            pushed("hole", inset(cap, -0.8), 3.9, 0.8, facing.back(s * 110, y, 17.8), fine, 1),
            pushed("plastic-char", cap, 2.15, 0.8, at, { weight: 0.5, press: { names: [mid + (4 + i)], travel: 0.9 } }, 1),
          ];
        }),
      ];
    }),
    ...Array.from({ length: 6 }, (_, i) => {
      const at = rear(34 + 9.5 * i, -28);
      return [
        sheet("hole", roundRect(7.3, 24, 3.55, 4), at, { weight: 0.45 }),
        dots("plastic-grey", 0.52, grid(3, 9, 1.9, 2.3, { stagger: true }), at.multiply(place(0, 0, 0.12)), { only: "mesh", seg: 4 }),
      ];
    }).flat(),
  ];
}

export function steamDeck(): Gadget {
  return { pieces: moveAll(place(0, 0, 0, -90), [...shell(), ...display(), ...controls(), ...openings(), ...shoulders(), ...underside()]) };
}
