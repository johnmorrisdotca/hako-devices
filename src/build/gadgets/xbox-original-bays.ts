import { bays, cardDepth, DUKE } from "../../xbox-original-moving.ts";
import { bar, facing, type Piece, place, type Point, roundRect, sheet, solid, turned } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";

const mesh = { only: "mesh", weight: 0 } as const;
const housing = "console-soot";

// Each mouth has a shallow arch across its top and a narrower contact
// socket at the far end. Both openings have the same key and guide rails.
export function cardMouth(y = 0): Point[] {
  const arch: Point[] = Array.from({ length: 9 }, (_, k) => {
    const x = 15 - 3.75 * k;
    return [x, y + 6.7 - 1.55 * (x / 15) ** 2];
  });
  return [[-18.4, y - 5.2], [-16, y - 6.4], [16, y - 6.4], [18.4, y - 5.2],
    [18.4, y + 2.9], [17.6, y + 4.1], ...arch, [-17.6, y + 4.1], [-18.4, y + 2.9]];
}

export function sockets(key: keyof typeof bays): Piece[] {
  const { edge, lower, upper, sleeve } = bays[key];
  const at = facing.back(0, 0, edge);
  const panel = plate(-24.2, lower - 7.6, 24.2, upper + 7.6, [2.4, 3.3, 3.3, 2.4], 3);
  const mouths = [lower, upper].map(cardMouth);
  const sleeveAt = place(0, sleeve, edge, -90, 0, 0);
  const profile: Point[] = [[6.1, -3], [6, 1], [5.4, 2], [5.1, 4], [4.9, 4.4],
    [5.1, 5.3], [4.4, 5.8], [4.3, 7.6], [4.6, 8.3], [3.9, 8.8], [3.8, 10.3],
    [4, 11], [3.3, 11.6], [3.2, 13], [3.4, 13.6], [2.6, 15.8], [2.25, 16]];
  return [
    solid(housing, layer(panel, -cardDepth, 0, mouths), at, mesh),
    // The two rounded cheeks seal the corner where the casing curves away.
    ...[-1, 1].map(side => bar("console-cinder", 3.1, 23, 6, 0,
      facing.back(side * 23, (upper + lower) / 2, edge + 6), mesh)),
    sheet(housing, panel, at, { only: "drawing", weight: 0.6, holes: mouths }),
    ...[lower, upper].flatMap(y => {
      const back = facing.back(0, y, edge + cardDepth);
      return [
        sheet("hole", cardMouth(), back, { ...mesh, lift: 0.15 }),
        bar("plastic-black", 18.6, 6.3, 2.2, 0, back, mesh),
        sheet("hole", roundRect(16, 3.4, 0.9, 2), back, { ...mesh, lift: 2.26 }),
        ...[-1, 1].map(side => bar("console-cinder", 0.9, 2.2, cardDepth - 1, 0,
          facing.back(side * 17.9, y - 0.8, edge + cardDepth), mesh)),
      ];
    }),
    ...key === DUKE ? [-21, -19.7, -18.4, -13, -9.1, -5.2, -1.3, 2.6, 6.5, 10.4, 14.3, 18.4, 19.7, 21].flatMap(x =>
      [lower - 7.3, lower + 7.1, upper + 6.9].map(y => bar("plastic-gloss", 0.48, 1.3, 0.4, 0,
        facing.back(x, y, edge + 0.1), mesh))) : [],
    turned("rubber", profile, sleeveAt, { ...mesh, plain: true }, 12),
    turned("rubber", [[6.1, -3], [5.4, 2], [2.25, 16]], sleeveAt, { only: "drawing", weight: 0.5, plain: true }, 12, 10),
  ];
}
