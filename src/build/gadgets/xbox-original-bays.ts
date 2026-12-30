import { bays, cardDepth, DUKE } from "../../xbox-original-moving.ts";
import { own } from "../ports-own.ts";
import { bar, facing, type Piece, place, type Point, roundRect, sheet, solid, turned } from "../solid.ts";
import { layer } from "./flat-shell.ts";
import { seam } from "./parts.ts";

const mesh = { only: "mesh", weight: 0 } as const;
const housing = "console-soot";

// Each mouth has a shallow arch across its top and a narrower contact
// socket at the far end. Both openings have the same key and guide rails.
const roof = (x: number) => 6.9 - 1.05 * (x / 15) ** 2;
export function cardMouth(y = 0): Point[] {
  const arch: Point[] = Array.from({ length: 9 }, (_, k) => {
    const x = 15 - 3.75 * k;
    return [x, y + roof(x)];
  });
  return [[-18.4, y - 5.2], [-16, y - 6.4], [16, y - 6.4], [18.4, y - 5.2],
    [18.4, y + 2.9], [17.6, y + 4.1], ...arch, [-17.6, y + 4.1], [-18.4, y + 2.9]];
}

// The large pad's arch sweeps out to the shoulders. On the smaller pad
// the sides are upright and the crown follows the upper opening.
function surround(large: boolean, lower: number, upper: number): Point[] {
  const foot = lower - 7.8;
  const half: Point[] = large
    ? [[37,foot+3],[36,foot+9],[33,foot+16],[29,foot+22],[23,foot+27],[16,foot+31],[8,foot+33.5],[0,foot+34.5]]
    : [[24.5,foot+2],[24.5,upper+3],[21,upper+5.3],[16,upper+7.2],[9,upper+8.6],[0,upper+9.2]];
  const width = half[0][0];
  return [[-width+2,foot],[width-2,foot], ...half, ...half.slice(0,-1).reverse().map(([x,y]): Point => [-x,y])];
}

function ribs(lower: number, upper: number, edge: number): Piece[] {
  const at = facing.back(0,0,edge-0.65);
  const ribs: Piece[] = [];
  for (let x = -32; x <= 32; x += 4) {
    const a = Math.abs(x);
    const top = upper + 10.1 - 0.018*x*x;
    const bottom = lower - 7.3;
    if (a >= 20) {
      ribs.push(seam([[x,bottom+Math.max(0,a-29)*0.25],[x,top]],0.85,at,{ ...mesh, mat:"console-iron" }));
    } else {
      const rise = a > 15 ? 5.85 - (a-15)*0.68 : roof(a);
      ribs.push(...[[bottom,lower-6.6],[lower+rise+0.3,upper-6.6],[upper+rise+0.3,top]]
        .map(([y0,y1]) => seam([[x,y0],[x,y1]],0.85,at,{ ...mesh, mat:"console-iron" })));
    }
  }
  return ribs;
}

export function sockets(key: keyof typeof bays): Piece[] {
  const { edge, lower, upper, sleeve } = bays[key];
  const at = facing.back(0, 0, edge);
  const panel = surround(key === DUKE,lower,upper);
  const mouths = [lower, upper].map(cardMouth);
  const sleeveAt = place(0, sleeve, edge, -90, 0, 0);
  const profile: Point[] = [[6.1, -3], [6, 1], [5.4, 2], [5.1, 4], [4.9, 4.4],
    [5.1, 5.3], [4.4, 5.8], [4.3, 7.6], [4.6, 8.3], [3.9, 8.8], [3.8, 10.3],
    [4, 11], [3.3, 11.6], [3.2, 13], [3.4, 13.6], [2.6, 15.8], [2.25, 16]];
  return [
    solid(housing, layer(panel, -cardDepth, 0.5, mouths), at, mesh),
    // The cheeks seal the corner where the casing curves away.
    ...[-1, 1].map(side => bar("console-cinder", 3.1, 23, 6, 0,
      facing.back(side * 23, (upper + lower) / 2, edge + 6), mesh)),
    sheet(housing, panel, at, { only: "drawing", weight: 0.6, holes: mouths }),
    ...[lower, upper].flatMap(y => {
      const back = facing.back(0, y, edge + cardDepth);
      return [
        sheet("hole", cardMouth(), back, { ...mesh, lift: 0.15 }),
        sheet("hole", cardMouth(), facing.back(0,y,edge-0.55), { only:"drawing", weight:0.45 }),
        bar("plastic-black", 18.6, 6.3, 2.2, 0, back, mesh),
        ...own(roundRect(16, 3.4, 0.9, 2), back, { pins: [8], ...mesh, lift: 2.26 }),
        ...[-1, 1].map(side => bar("console-cinder", 1.5, 1.9, cardDepth - 4.5, 0,
          facing.back(side * 15.8, y - 4.95, edge + cardDepth), mesh)),
      ];
    }),
    ...key === DUKE ? ribs(lower,upper,edge) : [],
    turned("rubber", profile, sleeveAt, { ...mesh, plain: true }, 12),
    turned("rubber", [[6.1, -3], [5.4, 2], [2.25, 16]], sleeveAt, { only: "drawing", weight: 0.5, plain: true }, 12, 10),
  ];
}
