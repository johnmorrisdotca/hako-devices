import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf } from "../doors.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { circle, facing, type Piece, place, type Point, roundRect, sheet, skin, solid } from "../solid.ts";
import { detail } from "./playstation-controls.ts";
import { cap, face, port, well } from "./playstation-faces.ts";

function tower(pro: boolean, state?: DeviceState): Doored {
  const key = pro ? "playstation-5-pro" : "playstation-5-digital-edition";
  const height = pro ? 388 : 390;
  const depth = pro ? 108 : 130;
  const front = depth - 19;
  const back = 6 - depth;
  const flare = (y: number) => ((y - 178) / (height - 178)) ** 2;
  const half = (y: number) => 13.4 + 6 * flare(y);
  const outer = (y: number) => 19 + (pro ? 25.5 : 27) * flare(y);
  const rear = (y: number) => 25 + 8 * flare(y);
  const waist = (z: number) => 0.5 + z / (2 * depth);
  const split = (z: number) => 183 + 29 * waist(z);

  function panel(side: number, top: boolean) {
    const start = top ? 215 : 0;
    const end = pro && !top ? 180 : height;
    const edge = (y: number, z: number) => {
      const s = waist(z);
      return rear(y) * (1 - s) + outer(y) * s + Math.sin(s * Math.PI) * (5 - 4 * flare(y));
    };
    const row = (y: number, inset: number): Vec3[] => {
      const point = (z: number, thickness: number): Vec3 => {
        const s = waist(z);
        const offset = pro && top ? (split(z) - 212) * (height - y) / (height - start)
          : pro ? (split(z) - 212) * y / end : 0;
        const round = Math.max(0, (Math.abs(z) - depth + 6) / 6) ** 2;
        const h = y + offset - (1 - s) * 19 * y / height;
        const corner = (y < 2 ? 1 : y > height - 2 ? -1 : 0) * round * 5;
        return [side * (edge(y, z) - thickness), h + corner, z - Math.sign(z) * inset];
      };
      const depths = [-depth, 6 - depth, -depth * 0.6, -depth * 0.3, 0, depth * 0.4, depth * 0.75, depth - 4, depth];
      const profile = [...depths.map((z) => point(z, inset)), ...depths.reverse().map((z) => point(z, 3.2 - inset))];
      return side > 0 ? profile.reverse() : profile;
    };
    const levels = [start, start + 1, ...Array.from({ length: 10 }, (_, i) => start + (end - start) * (i + 1) / 11), end - 1, end];
    const rows = levels.map((y) => row(y, y === start || y === end ? 0.75 : 0));
    const name = (side < 0 ? "left" : "right") + (pro ? top ? "-upper" : "-lower" : "");
    return doorOf(key, name, state, { pieces: [
      solid(pro ? "tower-blue" : "tower-white", skin(rows, 43), place(), {
        weight: 1.5, plain: true, line: skin(rows.filter((_, i) => i % 3 === 0 || i === rows.length - 1)),
      }),
    ] });
  }

  const spine = (y: number, z: number): Vec3[] => {
    const w = half(y);
    const r = rear(y) - 3.5;
    const outline: Point[] = [
      [-w + 1, z], [w - 1, z], [w, z - 1], [w + 1, z - 6],
      [16, z - 32], [19, -depth * 0.6], [r, back + 12], [r, back + 1], [r - 1, back],
      [-r + 1, back], [-r, back + 1], [-r, back + 12], [-19, -depth * 0.6],
      [-16, z - 32], [-w - 1, z - 6], [-w, z - 1],
    ];
    return outline.map(([x, d]) => [x, y, d]);
  };
  const levels = [0, 1, 30, 70, 110, 150, 178, 210, 250, 290, 323];
  const rows = levels.map((y) => spine(y, front - (y === 0 ? 1 : 0)));
  for (let i = 1; i <= 8; i++) {
    const a = i * Math.PI / 16;
    rows.push(spine(323 + 43 * Math.sin(a), front - 43 * (1 - Math.cos(a))));
  }
  const pieces: Piece[] = [
    solid("plastic-gloss", skin(rows, 35), place(), { weight: 1.4, plain: true, line: skin(rows.filter((_, i) => i % 3 === 0)) }),
    ...port(pro ? "c" : "usb", place(0, 186, front + 1.6, 0, 0, 90)),
    ...port("c", place(0, 164, front + 1.6, 0, 0, 90)),
    sheet("hole", well(0, 39, 3.7, 19, 1.5), facing.front(0, 0, front), detail),
    cap("power", facing.front(0, 39, front), 2.4, 17, "console-slate"),
    sheet("hole", circle(5, 16), facing.bottom(0, 0, -39), { weight: 0.45 }),
  ];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 26; i++) {
      const y = 80 + 10 * i;
      const z = front - Math.max(0, y - 323) * 0.5;
      const w = half(y);
      const edge = outer(y) - 3.5;
      const section = (h: number): Vec3[] => [
        [side * w, h, z - 3], [side * edge, h, z - 17], [side * edge, h, z - 30], [side * w, h, z - 11],
      ];
      const rib = [section(y), section(y + 1.7)];
      if (side < 0) for (const row of rib) row.reverse();
      pieces.push(solid("console-rib", skin(rib), place(), detail));
    }
    const sideFace = (side > 0 ? facing.right : facing.left)(side * 18, 283, -12);
    pieces.push(sheet("hole", circle(56, 32), sideFace, { weight: 0.65 }));
    for (const r of [15, 29, 43, 54]) pieces.push(sheet("steel", circle(r, 24), sideFace, { ...detail, lift: 0.18, holes: [circle(r - 2, 24)] }));
    if (pro) {
      for (const y of [189, 196, 203]) {
        const row = (h: number): Vec3[] => [-depth, -depth / 2, 0, depth / 2, depth].map((z) =>
          [side * (outer(y) + 4 * Math.sin(Math.PI * waist(z))), h + split(z) - 212, z]);
        const rim = row(y);
        const body = [...rim, ...rim.map(([, h, z]): Vec3 => [side * 12, h, z]).reverse()];
        if (side > 0) body.reverse();
        pieces.push(solid("console-ash", skin([body, body.map(([x, h, z]): Vec3 => [x, h + 2.2, z])]), place(), { weight: 0.6 }));
      }
    }
  }
  const rearFace = facing.back(0, 0, back - 2);
  const vents = [-1, 1].flatMap((side) => Array.from({ length: 25 }, (_, i) =>
    roundRect(8, 9.4, 0.9, 1).map(([x, y]): Point => [x + side * 13.5, y + 13 + i * 14])));
  pieces.push(
    face("console-rib", well(0, 181, 39, 354, 2), 2, vents, rearFace, 0.6),
    sheet("hole", well(0, 181, 38, 353, 1.5), rearFace, { ...detail, lift: -1.9 }),
  );
  const socket = (y: number) => place(0, y, back - 2.1, 0, 180, 90);
  pieces.push(...port("power", socket(20)), ...port("hdmi", socket(62)), ...port("net", socket(98)),
    ...port("usb", socket(122)), ...port("usb", socket(146)));
  return { pieces, doors: [-1, 1].flatMap((side) => pro ? [panel(side, false), panel(side, true)] : [panel(side, false)]) };
}

export const ps5Digital = (_lay?: Lay, state?: DeviceState) => tower(false, state);
export const ps5Pro = (_lay?: Lay, state?: DeviceState) => tower(true, state);
