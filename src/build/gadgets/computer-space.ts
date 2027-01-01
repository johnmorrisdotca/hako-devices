import * as THREE from "three";
import type { Material, Vec3 } from "../kit.ts";
import { bar, circle, facing, type Gadget, moveAll, type Piece, place, pushed, roundRect, sheet, skin, solid, stud } from "../solid.ts";
import { button, coinSlot, tube } from "./arcade.ts";
import { printed } from "./printed.ts";

// Estimated in mm from the side and front views. Each section runs from the front
// edge (height, depth, half width) to the back, then gives both corner radii
// and the crown across the front. As the back rolls over the roof it becomes
// the upper edge of the hood. The last sections turn back inside the opening.
type Section = [number, number, number, number, number, number, number, number, number];
const mould: Section[] = [
  [0, 778, 337, 0, 0, 308, 30, 18, 12],
  [15, 781, 338, 10, 0, 309, 31, 18, 12],
  [105, 748, 335, 74, 0, 303, 42, 20, 17],
  [265, 645, 286, 140, 0, 266, 50, 22, 26],
  [437, 568, 207, 218, 0, 233, 52, 22, 31],
  [610, 654, 170, 291, 0, 213, 33, 21, 16],
  [775, 767, 173, 352, 0, 201, 20, 21, 5],
  [843, 802, 184, 390, 0, 198, 13, 21, 1],
  [850, 790, 185, 407, 0, 198, 12, 21, 0],
  [922, 698, 185, 450, 0, 198, 12, 21, 0],
  [994, 606, 185, 482, 0, 199, 12, 21, 0],
  [1001, 597, 184, 500, 0, 200, 13, 21, 1],
  [960, 530, 175, 524, 0, 201, 22, 21, 6],
  [922, 457, 185, 590, 0, 204, 39, 21, 11],
  [955, 423, 194, 741, 0, 209, 60, 23, 19],
  [1036, 472, 212, 973, 0, 220, 73, 25, 23],
  [1124, 554, 235, 1280, 0, 277, 87, 33, 20],
  [1162, 601, 263, 1564, 0, 349, 107, 52, 12],
  [1173, 620, 276, 1680, 0, 362, 117, 86, 8],
  [1180, 631, 281, 1700, 72, 365, 118, 105, 5],
  [1187, 641, 281, 1700, 416, 367, 119, 121, 4],
  [1196, 649, 280, 1700, 733, 367, 120, 130, 3],
  [1207, 653, 277, 1683, 797, 362, 120, 133, 2],
  [1224, 650, 263, 1650, 805, 331, 114, 120, 0],
  [1237, 633, 249, 1619, 779, 302, 105, 109, 0],
  [1240, 608, 242, 1611, 720, 292, 102, 103, 0],
  [1237, 574, 235, 1609, 622, 281, 97, 98, 0],
  [1232, 476, 221, 1608, 439, 261, 86, 88, 0],
];

// A cubic spline keeps the highlights continuous through the changing slopes.
function section(i: number, t: number): Section {
  const s = 1 - t;
  const weights = [s ** 3, 4 - 6 * t * t + 3 * t ** 3, 4 - 6 * s * s + 3 * s ** 3, t ** 3];
  return mould[0].map((_, j) => weights.reduce((sum, weight, k) =>
    sum + weight * mould[Math.min(mould.length - 1, Math.max(0, i + k - 1))][j], 0) / 6) as Section;
}

function ring([fy, fz, fw, by, bz, bw, r, q, crown]: Section, steps: number): Vec3[] {
  const span = Math.hypot(by - fy, bz - fz);
  const half: Vec3[] = [];
  const add = (x: number, along: number, rise = 0) => {
    half.push([x + (bw - fw) * along, fy + (by - fy) * along, fz + (bz - fz) * along + rise]);
  };
  for (const f of [0.25, 0.5, 0.75]) add((fw - r) * f, 0, -crown * f * f);
  for (let k = 0; k <= steps; k++) {
    const a = Math.PI * k / (2 * steps);
    add(fw - r * (1 - Math.sin(a)), r * (1 - Math.cos(a)) / span, -crown);
  }
  for (const t of [0.25, 0.5, 0.75]) {
    add(fw + 6 * Math.sin(Math.PI * t), (r + t * (span - r - q)) / span, -crown * (1 - t));
  }
  for (let k = 0; k <= steps; k++) {
    const a = Math.PI * k / (2 * steps);
    add(fw - q * (1 - Math.cos(a)), 1 - q * (1 - Math.sin(a)) / span);
  }
  return [[0, fy, fz], ...half, ...half.reverse().map(([x, y, z]): Vec3 => [-x, y, z])];
}

function shell(steps: number, slices: number) {
  const sections = [ring(mould[0], steps)];
  for (let i = -1; i < mould.length; i++) {
    for (let k = 1; k <= slices; k++) sections.push(ring(section(i, k / slices), steps));
  }
  return skin(sections, 65);
}

// Scatter tiny bright triangles by surface area. Each sits parallel to its
// own patch of paint, even on the underside of the hood.
function flakes(shell: THREE.BufferGeometry) {
  let seed = 1971;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const pos = shell.getAttribute("position");
  const out: number[] = [];
  const point = (i: number) => new THREE.Vector3().fromBufferAttribute(pos, i);
  let count = 0;
  for (let i = 0; i < pos.count; i += 3) {
    const a = point(i);
    const u = point(i + 1).sub(a);
    const v = point(i + 2).sub(a);
    const n = u.clone().cross(v);
    if (n.z < -0.98 * n.length() || Math.abs(n.y) > 0.99 * n.length()) continue;
    count += n.length() / 4300;
    n.normalize();
    while (count >= 1) {
      count--;
      const t = Math.sqrt(next());
      const s = next();
      const centre = a.clone().addScaledVector(u, t * s).addScaledVector(v, t * (1 - s)).addScaledVector(n, 0.24);
      const ray = u.clone().setLength(0.8 + next() * 1.2).applyAxisAngle(n, next() * Math.PI);
      for (let j = 0; j < 3; j++) out.push(...centre.clone().add(ray.applyAxisAngle(n, 2 * Math.PI / 3)).toArray());
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  g.computeVertexNormals();
  return solid("silver-flake", g, place(), { only: "mesh" });
}

const ink = "hole";
const detail = { only: "mesh" } as const;
function controls(): Piece[] {
  const word = (text: string, x: number, y: number, h: number, wide: number, z = 1) =>
    printed(ink, text, h, place(x, y, z), { wide, only: "mesh" });
  const keys = ["fire", "thrust", "left", "right"];
  const lamps: Material[] = ["lite-brite-red", "lite-brite-green", "lite-brite-yellow", "lite-brite-yellow"];
  return moveAll(place(0, 922, 698, -52), [
    bar("brushed-silver", 322, 190, 5, 2, place(0, 0, -1.5), { weight: 0.8 }, 1),
    sheet(ink, roundRect(229, 95, 2), place(-21, -13, 1), { holes: [roundRect(222, 88, 1)], ...detail }),
    bar("console-yellow", 110, 35, 2, 0.8, place(-21, 57, 2), { tint: true }, 1),
    ...word("COMPUTER", -21, 64, 10, 93, 3),
    ...word("SPACE", -21, 50, 10, 55, 3),
    ...coinSlot(place(114, 58, 2)),
    ...word("25c", 138, 66, 10, 26),
    bar(ink, 1, 12, 0.2, 0, place(148, 64, 1.1, 0, 0, -12), detail),
    ...word("QUARTER", 138, 50, 5, 32),
    ...word("START GAME", 128, -41, 4, 49),
    ...button("start", "plastic-white", 127, -64),
    ...[-106, -55, 13, 64].flatMap((x, i) => {
      const cap = i < 2 ? roundRect(32, 30, 2, 2) : circle(16, 18);
      return [
        pushed(lamps[i], cap, 5, 1, place(x, 6, 1), { plain: true, weight: 0.6 }, 1),
        ...word(keys[i].toUpperCase(), x, i === 0 ? 11 : 6, 4.2, 23, 6),
        ...(i === 0 ? word("MISSILE", x, 2, 4, 23, 6) : []),
        ...button(keys[i], "plastic-gloss", x, -34),
      ];
    }),
    ...[-130, 90].flatMap(x => [-72, 73].map(y => stud("steel", 5, 1.5, 0, place(x, y, 1), detail, 10))),
  ]);
}

export function computerSpace(): Gadget {
  const body = shell(6, 3);
  const rim = [21, 22, 23, 24, 25].map(i => ring(section(i, 0), 5));
  const inside = place(0, 1420, 458, -5.6);
  return {
    compactNormals: true,
    pieces: [
      solid("shell-candy-red", body, place(), { weight: 1.7, crease: 110, line: shell(5, 2), colour: "#ed1b23" }),
      flakes(body),
      ...moveAll(inside, [
        sheet("plastic-black", roundRect(540, 386, 82, 8), place(0, 0, 5), detail),
        ...tube("stars", 340, place(0, 14, 28)),
        sheet("smoked-glass", roundRect(545, 380, 86, 8), place(0, 0, 61), detail),
        ...printed("plastic-white", "COMPUTER SPACE", 9, place(0, -151, 6), { wide: 161, ...detail }),
      ]),
      solid("shell-candy-red", skin(rim, 70, [false, false]), place(), {
        only: "drawing", weight: 0.75, plain: true, tint: true,
      }),
      ...controls(),
      ...moveAll(facing.right(180, 762, 706), [
        stud("steel", 26, 18, 2, place(), { plain: true }, 20),
        stud("plastic-black", 19, 3, 0, place(0, 0, 18), { plain: true }, 18),
        bar("steel", 5, 22, 2, 0, place(0, 0, 21), detail),
      ]),
    ],
  };
}
