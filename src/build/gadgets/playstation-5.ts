// Launch disc console, upright, in mm. Sony gives 104 × 260 × 390 without the base.
// The taper, sweep and placement rules are our own. The drive side is on the right.
import type { DeviceState } from "../../moving.ts";
import { PLAYSTATION_PLACES } from "../../playstation-moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Lay } from "../placing.ts";
import type { Vec3 } from "../kit.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, rod, sheet, skin, solid, turned } from "../solid.ts";
import { ease, part } from "./controllers-gamecube.ts";
import { port } from "../ports.ts";
import { mainsSocket } from "./parts.ts";
import { socketC } from "./usb-parts.ts";

const mesh = { only: "mesh", weight: 0 } as const;
const white = "pale-glass";
const front = 111;
const back = -124;
const levels = Array.from({ length: 23 }, (_, i) => i * 16);
const waist = (y: number) => (y - 178) / 212;
const flare = (y: number) => waist(y) ** 2;
const drive = (y: number) => 1 - ease(part((y - 160) / 110));

const key = "playstation-5";
const rearEdge = (y: number, side: number) => 25 + 8 * flare(y) + (side > 0 ? 5 * drive(y) : 0);

// One sweep from the rear to the front, with the same return all the way
// up. The drive-side return widens below the waist to carry the slot.
function wing(side: -1 | 1): Gadget {
  const row = (h: number, inset: number): Vec3[] => {
    const bulge = side > 0 ? drive(h) : 0;
    const end = rearEdge(h, side);
    const edge = 19 + 30 * flare(h);
    const frontX = edge + (37 - edge) * bulge;
    const rim = (z: number, x: number): Vec3 => {
      const s = (z + 130) / 260;
      const corner = Math.max(0, (Math.abs(z) - 125) / 5) ** 2;
      const round = corner * 4 * ease(part((h - 378) / 12));
      return [side * (x - inset) - 3, h - (1 - s) * 19 * ease(part(h / 390)) - round, z - Math.sign(z) * inset];
    };
    const curve = (z: number) => {
      const s = (z + 130) / 260;
      return end + (frontX - end) * s + Math.sin(s * Math.PI) * (6 + 15 * bulge - 5 * flare(h));
    };
    const depths = [-130, -125, -92, -46, 0, 46, 89, 118, 128];
    const outer = depths.map((z) => rim(z, Math.min(55, curve(z))));
    const inner = outer.map(([x, y, z]): Vec3 => [x - side * 3.2, y, z - 2 * part((z - 105) / 23)]);
    const lip = edge - 3.2 + (22 - edge) * bulge;
    return [...outer, rim(130, frontX - 1.2), rim(130, lip), rim(127, lip), ...inner.reverse()];
  };
  const heights = [0, 1, 34, 78, 122, 160, 178, 197, 215, 234, 252, 270, 304, 341, 371, 388, 390];
  const rows = heights.map((h) => row(h, h === 0 ? 0.6 : h === 390 ? 1 : 0));
  const pieces: Piece[] = [solid(white, skin(rows, 34), place(), { weight: 1.5, plain: true })];
  if (side > 0) {
    const at = facing.front(26, 84, 130);
    pieces.push(
      sheet("console-mist", roundRect(8.4, 130, 1.6, 2), at, { weight: 0.4 }),
      sheet("hole", roundRect(4.3, 126, 1.2, 2), at, { weight: 0.65, lift: 0.15 }),
    );
  }
  return { pieces };
}

// The centre narrows towards the front. The black strip rolls over the
// crown, leaving a narrow channel for the intake on either side.
const half = (y: number) => 13.4 + 6 * flare(y);
function spine() {
  const row = (y: number, z: number, shrink: number): Vec3[] => {
    const w = half(y) - shrink;
    const side = 19.5 - shrink;
    const left = rearEdge(y, -1) - 3.25;
    const right = rearEdge(y, 1) - 3.25;
    const base = 10 * (1 - ease(part(y / 135)));
    const profile: Point[] = [
      [-w + 1, z], [w - 1, z], [w, z - 1.5], [w + 1, z - 7],
      [side + base, 66], [side + base, -90], [right, -109], [right, back], [-left, back],
      [-left, -109], [-side - base, -90], [-side - base, 66], [-w - 1, z - 7], [-w, z - 1.5],
    ];
    return profile.map(([x, depth]) => [x - 3, y, depth]);
  };
  const rows = [row(0, front - 2, 0), row(5, front, 0), ...levels.slice(1, 21).map((y) => row(y, front, 0))];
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
      const line: Point[] = [[start, z - 5], [end, z - 18], [end, z - 29]];
      const section = (h: number): Vec3[] => line.map(([x, z]) => [side * x - 3, h, z]);
      fins.push(solid("console-ash", skin([section(y), section(y + 1.8)]), place(), mesh));
    }
  }
  return fins;
}

// With either cover off, the fan grille and the mounting points are exposed.
// The drive and the narrow expansion cover are on the right.
function inside(): Piece[] {
  const fan = (side: -1 | 1) => {
    const face = (side > 0 ? facing.right : facing.left)(side * 19.5 - 3, 286, -12);
    const rings = [18, 32, 46, 58];
    return [
      sheet("hole", circle(59, 24), face, { weight: 0.7 }),
      ...rings.map((r) => sheet("steel", circle(r, 18), face, { ...mesh, lift: 0.18, holes: [circle(r - 3, 18)] })),
      ...Array.from({ length: 8 }, (_, i) => sheet("steel", roundRect(3, 55, 0), face.clone().multiply(place(0, 0, 0, 0, 0, i * 45)).multiply(place(0, 29, 0)), { ...mesh, lift: 0.25 })),
      sheet("steel", circle(17, 16), face, { ...mesh, lift: 0.5 }),
      ...[-75, 77].flatMap((x) => [32, 157, 344].map((y) => sheet("hole", circle(4, 8), (side > 0 ? facing.right : facing.left)(side * 19.5 - 3, y, x), mesh))),
    ];
  };
  const shield: Point[] = [[-84, 6], [81, 6], [86, 12], [86, 165], [80, 171], [18, 171], [1, 164], [-30, 130], [-84, 130]];
  const cover = facing.right(31.6, 0, 0);
  return [
    ...fan(-1), ...fan(1),
    bar("console-night", 17, 151, 151, 2, place(23, 81, 43), { weight: 0, plain: true }, 1),
    bar("console-night", 13, 130, 13, 0, place(23, 84, 120), { weight: 0, plain: true }),
    sheet("hole", roundRect(4.3, 126, 1.2, 2), facing.front(26, 84, 126.5), { weight: 0.55 }),
    pushed("steel", shield, 1, 0.3, cover, { weight: 0.65, plain: true }, 1),
    ...[[-53, 30], [-7, 64], [43, 41], [24, 140]].map(([x, y]) => sheet("hole", circle(4, 12, x, y), cover, { ...mesh, lift: 1.1 })),
    pushed("steel", roundRect(24, 114, 3, 2), 1, 0.25, facing.right(16.5, 224, 77), { weight: 0.6 }, 1),
  ];
}

function controls(): Piece[] {
  const socket = (y: number) => place(-3, y, front, 0, 0, 90);
  const key = (name: string, y: number, h: number) => [
    sheet("hole", roundRect(3.6, h + 1, 1.1, 2), facing.front(-3, y, front), { weight: 0.4 }),
    pushed("console-slate", roundRect(2.2, h, 0.9, 2), 0.85, 0.2, facing.front(-3, y, front), { weight: 0.5, press: { names: [name], travel: 0.45 } }, 1),
  ];
  return [
    ...port("usb-a", socket(186), "plastic-black", false, 16),
    ...socketC(socket(164)),
    ...key("power", 39, 18), ...key("eject", 69, 12),
  ];
}

function rear(): Piece[] {
  const sockets = (y: number) => place(0, y, back - 1.3, 0, 180, 90);
  const vents: Piece[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 32; i++) {
      const y = 10 + 11 * i;
      const limit = rearEdge(y, side) - 4;
      const x0 = side < 0 ? -3 - limit : 9;
      const x1 = side < 0 ? -9 : limit - 3;
      const section = (h: number): Vec3[] => [[x0, -116], [x1, -116], [x1, -126], [x0, -126]].map(([x, z]) => [x, h, z]);
      vents.push(solid("console-slate", skin([section(y), section(y + 2.4)]), place(), mesh));
    }
  }
  return [
    bar("hole", 46, 358, 2, 0, place(-3, 182, back), { weight: 0.5 }),
    ...vents,
    bar("console-night", 17, 174, 2, 0, place(0, 89, back - 0.3), { weight: 0.55 }),
    bar("console-slate", 2, 163, 2, 0, place(0, 258, back - 0.8), mesh),
    ...mainsSocket(sockets(20), 16), ...port("hdmi", sockets(62), "plastic-black", false, 16), ...port("ethernet", sockets(98), "plastic-black", false, 16),
    ...[122, 146].flatMap((y) => port("usb-a", sockets(y), "console-blue", false, 16)),
    sheet("hole", roundRect(3, 7, 0.7, 2), facing.back(0, 197, back - 1.1), { weight: 0.4 }),
  ];
}

export function ps5(_lay?: Lay, state?: DeviceState): Doored {
  const [x, y, z] = PLAYSTATION_PLACES[key].stand.at;
  return {
    pieces: [
      spine(), ...intake(), ...inside(), ...controls(), ...rear(),
      sheet("hole", circle(5, 16), facing.bottom(x, y, z), { weight: 0.5 }),
    ],
    doors: [doorOf(key, "left", state, wing(-1)), doorOf(key, "right", state, wing(1))],
  };
}

// The detachable vertical base, with the screw and rubber arcs on its underside.
export function ps5Stand(): Gadget {
  const rail = (side: number) => {
    const arc: Point[] = Array.from({ length: 11 }, (_, i) => {
      const a = (i - 5) * Math.PI / 28;
      return [side * 71 * Math.cos(a), 71 * Math.sin(a)];
    });
    return pushed("console-night", arc, 6, 0, facing.top(0, 14.4, 0), { weight: 0.65, plain: true });
  };
  const foot = (angle: number) => {
    const arc = (r: number): Point[] => Array.from({ length: 11 }, (_, i) => {
      const a = (angle + 6 * i) * Math.PI / 180;
      return [r * Math.cos(a), r * Math.sin(a)];
    });
    return pushed("rubber", [...arc(70), ...arc(64).reverse()], 0.8, 0, facing.bottom(0, 0, 0), { weight: 0.5, plain: true });
  };
  return {
    pieces: [
      turned("console-night", [[76, 0], [77.5, 1], [77.5, 3], [76, 4], [72, 14], [71, 14.5]], place(), { weight: 1.2 }, 40),
      ...[-1, 1].map(rail),
      ...[-25, 25].map((x) => sheet("hole", roundRect(1.6, 58, 0.6, 1), facing.top(x, 14.5, -30), { weight: 0.4 })),
      bar("rubber", 48, 1.8, 9, 0.5, place(0, 13.6, -61), { weight: 0.5 }, 1),
      ...[22, 142, 262].map(foot),
      sheet("steel", circle(5, 16), facing.bottom(0, 0, 0), { weight: 0.6 }),
      sheet("hole", roundRect(8, 1, 0.2, 1), facing.bottom(0, -0.1, 0), { weight: 0.35 }),
      sheet("hole", roundRect(22, 32, 1.5, 2), facing.bottom(49, 0, 0), { weight: 0.5 }),
      sheet("console-slate", circle(4.5, 12), facing.bottom(44, -0.1, 1), mesh),
      sheet("hole", circle(5, 16), facing.top(0, 14.5, 0), { weight: 0.5 }),
      rod("steel", 2.2, 12, place(0, 20.5, 0), { weight: 0.5 }, 8),
      pushed("console-ash", [[-17, 64], [17, 64], [33, 83], [33, 90], [-33, 90], [-33, 83]], 5, 0, facing.top(0, 1, 0), { weight: 0.6 }),
      bar("console-ash", 66, 8, 6, 0, place(0, 10, -87), { weight: 0.6 }),
      ...[-30, 30].map((x) => bar("console-night", 6, 13, 6, 0, place(x, 20.5, -87), { weight: 0.65 })),
    ],
  };
}
