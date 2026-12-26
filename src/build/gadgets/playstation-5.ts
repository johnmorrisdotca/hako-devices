// Launch disc console, upright, in mm. Sony gives 104 × 260 × 390 without the base.
// The taper, sweep and placement rules are our own. The drive side is on the right.
import type { Vec3 } from "../kit.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, turned } from "../solid.ts";
import { ease, part } from "./controllers-gamecube.ts";
import { hdmiSocket, mainsSocket, netSocket, usbSocket } from "./parts.ts";

const mesh = { only: "mesh", weight: 0 } as const;
const white = "pale-glass";
const front = 111;
const back = -124;
const levels = Array.from({ length: 23 }, (_, i) => i * 16);
const waist = (y: number) => (y - 178) / 212;
const flare = (y: number) => waist(y) ** 2;
const drive = (y: number) => 1 - ease(part((y - 160) / 110));

// Each cross-section has a thin return on the inside. At the front the right
// panel wraps around the drive, flattening into the narrow recess for the disc.
function wing(side: -1 | 1) {
  const row = (h: number, inset: number): Vec3[] => {
    const bulge = side > 0 ? drive(h) : 0;
    const edge = 19 + 30 * flare(h);
    const end = 25 + 8 * flare(h) + 5 * bulge;
    const rim = (z: number, x: number): Vec3 => {
      const s = (z + 130) / 260;
      const corner = Math.max(0, (Math.abs(z) - 125) / 5) ** 2;
      const round = corner * (4 * ease(part(h / 10)) * ease(part((h - 378) / 12)) - 4 * (1 - ease(part(h / 10))));
      return [side * x - 3, h - (1 - s) * 19 * ease(part(h / 390)) - round, z];
    };
    const frontX = edge + (37 - edge) * bulge;
    const outside = [-130, -128, -116, -96, -68, -36, 0, 36, 68, 92, 105, 118, 125, 128, 130].map((z) => {
      const s = (z + 130) / 260;
      const x = end + (frontX - end) * s + Math.sin(s * Math.PI) * (6 + 15 * bulge - 5 * flare(h));
      return rim(z - Math.sign(z) * inset, Math.min(55, x) - inset);
    });
    const inner = outside.map(([x, y, z]): Vec3 => [x - side * 3.2, y, z - 5 * bulge * part((z - 112) / 18)]);
    // The return begins at the outer edge, rolls inwards, then runs back
    // along the inside of the panel. It never doubles back across the rim.
    const fold = (x: number, z: number, t: number): Vec3 => {
      const slim = edge - 3.2 * t;
      return rim(130 - (130 - z) * bulge - inset, slim + (x - slim) * bulge - inset);
    };
    const nose = [
      fold(36.6, 129.8, 0.06), fold(34, 128, 0.14), fold(32, 126, 0.22),
      fold(26, 126, 0.3), fold(23, 125, 0.38), fold(21, 121, 0.44),
      fold(21, 116, 0.56), fold(23, 120, 0.62), fold(26, 121, 0.7),
      fold(32, 121, 0.78), fold(33, 122, 0.86), fold(33.5, 124, 0.94),
    ];
    inner[inner.length - 1] = fold(33.8, 125, 1);
    return [...outside, ...nose, ...inner.reverse()];
  };
  const rows = [row(0, 1.3), row(0.8, 0.35), ...levels.slice(1).map((y) => row(y, 0)), row(380, 0), row(388, 0.4), row(390, 1)];
  return solid(white, skin(rows, 28), place(), { crease: 50, weight: 1.5 });
}

// The centre narrows towards the front. The black strip rolls over the
// crown, leaving a narrow channel for the intake on either side.
const half = (y: number) => 13.4 + 6 * flare(y);
function spine() {
  const row = (y: number, z: number, shrink: number): Vec3[] => {
    const w = half(y) - shrink;
    const side = 23 + 5 * flare(y) - shrink;
    const profile: Point[] = [
      [-w + 1, z], [w - 1, z], [w, z - 1.5], [w + 1, z - 7],
      [side, 52], [side, -105], [side - 2, back], [2 - side, back],
      [-side, -105], [-side, 52], [-w - 1, z - 7], [-w, z - 1.5],
    ];
    return profile.map(([x, depth]) => [x - 3, y, depth]);
  };
  const rows = [row(0, front - 4, 1), row(5, front, 0), ...levels.slice(1, 21).map((y) => row(y, front, 0))];
  for (let i = 0; i <= 9; i++) {
    const a = (i * Math.PI) / 18;
    rows.push(row(324 + 43 * Math.sin(a), front - 43 * (1 - Math.cos(a)), 1.4 * (1 - Math.cos(a))));
  }
  return solid("plastic-gloss", skin(rows, 27), place(), { weight: 1.4, crease: 35 });
}

function intake(): Piece[] {
  const fins: Piece[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 27; i++) {
      const y = 75 + 10 * i;
      const start = half(y) + 0.5;
      const end = start + 3.8 + 6 * flare(y);
      const z = front - 4 - 39 * ease(part((y - 320) / 49));
      const line: Point[] = [[start, z - 5], [end, z - 18], [end, z - 32], [start, z - 15]];
      const section = (h: number): Vec3[] => line.map(([x, z]) => [side * x - 3, h, z]);
      fins.push(solid("console-ash", skin([section(y), section(y + 1.8)]), place(), mesh));
    }
  }
  return fins;
}

function driveFace(): Piece[] {
  return [
    // The drive housing closes the gap between the spine and the panel.
    // The disc sits inside it, clear of both the front lip and the rear grille.
    bar("console-night", 17, 151, 151, 2, place(23, 81, 43), { weight: 0, plain: true }, 1),
    bar("console-night", 13, 130, 9, 0, place(23, 84, 115), { weight: 0, plain: true }),
    sheet("console-mist", roundRect(7.6, 130, 1.6, 2), facing.front(26, 84, 126), { weight: 0.5 }),
    sheet("hole", roundRect(4.3, 126, 1.2, 2), facing.front(26, 84, 126.1), { weight: 0.75 }),
  ];
}

function controls(): Piece[] {
  const socket = (y: number) => place(-3, y, front, 0, 0, 90);
  const key = (name: string, y: number, h: number) => [
    sheet("hole", roundRect(3.6, h + 1, 1.1, 2), facing.front(-3, y, front), { weight: 0.4 }),
    pushed("console-slate", roundRect(2.2, h, 0.9, 2), 0.85, 0.2, facing.front(-3, y, front), { weight: 0.5, press: { names: [name], travel: 0.45 } }, 1),
  ];
  return [
    ...usbSocket(socket(186)),
    sheet("steel", roundRect(9.8, 4.2, 2, 4), socket(164), { weight: 0.45 }),
    sheet("hole", roundRect(8.6, 3, 1.4, 3), socket(164), { weight: 0, lift: 0.15 }),
    bar("console-grey", 6.7, 0.75, 0.25, 0, socket(164).multiply(place(0, 0, 0.23)), mesh),
    ...key("power", 39, 18), ...key("eject", 69, 12),
  ];
}

function rear(): Piece[] {
  const sockets = (y: number) => place(0, y, back - 1.3, 0, 180, 90);
  const vents: Piece[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 32; i++) {
      const y = 10 + 11 * i;
      const a = side < 0 ? -24 : 9;
      const b = side < 0 ? -9 : 19;
      const w = 4 * flare(y);
      const x0 = a - (side < 0 ? w : 0);
      const x1 = b + (side > 0 ? w : 0);
      const section = (h: number): Vec3[] => [[x0, -116], [x1, -116], [x1, -125], [x0, -125]].map(([x, z]) => [x, h, z]);
      vents.push(solid("console-slate", skin([section(y), section(y + 2.4)]), place(), { weight: 0.35, group: "grille" }));
    }
  }
  return [
    bar("hole", 46, 358, 2, 0, place(-3, 182, back), { weight: 0.5 }),
    ...vents,
    bar("console-night", 17, 174, 2, 0, place(0, 89, back - 0.3), { weight: 0.55 }),
    ...mainsSocket(sockets(20)), ...hdmiSocket(sockets(62)), ...netSocket(sockets(98)),
    ...[122, 146].flatMap((y) => usbSocket(sockets(y), "console-blue")),
    sheet("hole", roundRect(3, 7, 0.7, 2), facing.back(0, 197, back - 1.1), { weight: 0.4 }),
  ];
}

export function ps5(): Gadget {
  return {
    pieces: [
      spine(), wing(-1), wing(1), ...intake(), ...driveFace(), ...controls(), ...rear(),
      sheet("hole", circle(5, 16), facing.bottom(-3, 0, 0), mesh),
    ],
  };
}

// The detachable vertical base, with the screw and rubber arcs on its underside.
export function ps5Stand(): Gadget {
  const foot = (angle: number) => {
    const arc = (r: number): Point[] => Array.from({ length: 15 }, (_, i) => {
      const a = (angle + 4 * i) * Math.PI / 180;
      return [r * Math.cos(a), r * Math.sin(a)];
    });
    return pushed("rubber", [...arc(68), ...arc(62).reverse()], 0.8, 0.2, facing.bottom(0, 0, 0), mesh, 1);
  };
  return {
    pieces: [
      turned("console-night", [[76, 0], [77.5, 1], [77.5, 3], [76, 4], [72, 14], [71, 14.5]], place(), { weight: 1.2 }, 56),
      ...[22, 142, 262].map(foot),
      sheet("steel", circle(5, 24), facing.bottom(0, 0, 0), mesh),
      sheet("hole", roundRect(8, 1, 0.2, 1), facing.bottom(0, -0.1, 0), mesh),
      sheet("hole", roundRect(20, 29, 1.5, 2), facing.bottom(48, 0, 0), mesh),
      bar("console-ash", 66, 14, 10, 1, place(0, 9, -76), { weight: 0.6 }, 1),
      ...[-30, 30].map((x) => bar("console-night", 6, 20, 9, 1, place(x, 17, -78), { weight: 0.65 }, 1)),
    ],
  };
}
