// The cartridges of the Mega Drive, the Master System and the Game Gear, standing on their edge with a label of our own to the front.
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, type Point, place, pushed, roundRect, sheet, solid, stud, surface } from "../solid.ts";
import { above, board, fascia, inMesh, type Level, PAPER, type Plan, shell, straight, sunkIn } from "./cartridge-shell.ts";
import { overTheTop } from "./cartridges-western.ts";
import { streetAtNight, teapot, windmill } from "./label-art-sega.ts";
import { seam } from "./parts.ts";

const BODY = "plastic-charcoal";
const SHADE = "charcoal-shade";
const moved = (points: readonly Point[], x: number, y: number): Point[] => points.map(([u, v]) => [x + u, y + v]);
/** A screw in its well on the back of a cartridge. */
const screw = (x: number, y: number, back: number, r = 2.9): Piece[] => [sheet("hole", circle(r, 24), facing.back(x, y, back), { weight: 0.5, lift: 0.1 }), stud("steel", r * 0.66, 0.3, 0.1, facing.back(x, y, back), { weight: 0 }, 12)];

/**
 * The Western cartridge of the Mega Drive: 118 mm wide, 68 high and 15 thick, both ends round, and a notch in its left side. The label fills the flat between the ends and turns over the top edge. The upper half is
 * traced from a public-domain photograph of six of them and one under a free licence; how far down the label goes, the notch and the foot are judged from pictures that may only be looked at.
 */
export function megaDriveCartridge(lay?: Lay): Gadget {
  const [H, W, F] = [68, 59, 7.5];
  const sunk = lay?.sunk ?? 0;
  const [DIP, FLAT, ROUND, NOTCH] = [0.6, 42.6, 6, 3.6];
  const [y0, y1] = [24.6, 29.6];
  const plan = (y: number, dip: number, cut = false): Plan => {
    // the upper corners are round seen from the front, and the top edge is eased all the way round
    const up = Math.max(0, y - (H - ROUND));
    const w = W - ROUND + Math.sqrt(ROUND * ROUND - up * up);
    const by = Math.max(0, y - (H - 1.3)) ** 2 * 0.7;
    const end = Array.from({ length: 9 }, (_, k): Point => {
      const a = (Math.PI * (k - 4)) / 8;
      return [FLAT + 1 + (w - by - FLAT - 1) * Math.cos(a) ** 0.8, (F - by) * Math.sin(a)];
    });
    const right: Point[] = [...end, [FLAT + 0.1, F - by], [FLAT, F - Math.max(dip, by)]];
    return [...right, ...[...right].reverse().map(([x, z]): Point => [cut ? Math.max(-x, NOTCH - W) : -x, z])];
  };
  const made = (dip: number): Level[] => [
    { y: 0, plan: plan(0, dip) }, { y: y0, plan: plan(0, dip) }, { y: y0 + 0.01, plan: plan(0, dip, true) }, { y: y1, plan: plan(0, dip, true) }, { y: y1 + 0.01, plan: plan(0, dip) },
    ...[H - ROUND, H - 4, H - 2.4, H - 1.3, H - 0.8, H - 0.4, H].map((y) => ({ y, plan: plan(y, dip) })),
  ];
  const onFace = (x: number, y: number, z = 0) => facing.front(x, y, F + z);
  const LABEL = { y0: 14.4 };
  const LOW = Math.max(sunk, LABEL.y0);
  const middle = (LABEL.y0 + H - 1.3) / 2;
  const BACK = { y: 40, w: 62, h: 30 };
  const art = windmill(2 * FLAT - 1, H - 1.3 - LABEL.y0 - 0.5, 1, { w: BACK.w, h: BACK.h }, (pieces) => sunkIn(sunk > LABEL.y0 ? above(pieces, sunk - middle) : pieces, DIP - PAPER).map((piece) => ({ ...piece, at: onFace(0, middle) })), () => []);
  const fold = overTheTop(0.5 - FLAT, FLAT - 0.5, H, F - DIP, 1.3, 6);
  return {
    pieces: [
      ...shell(BODY, SHADE, made, DIP, straight(47, -4.8, 4.8), 13, sunk),
      // thirty-two contacts on each side of the board
      ...board([[-40.64, 40.64]], 0, 2, 13, 2.54, sunk),
      // under the label the front is one with the two ends
      ...(sunk > LABEL.y0 ? [] : [bar(BODY, 2 * FLAT + 0.4, LABEL.y0 - sunk, DIP, 0, onFace(0, (LABEL.y0 + sunk) / 2, -DIP / 2), { ...inMesh })]),
      sheet(SHADE, moved(roundRect(2 * FLAT, H - 1.4 - LOW, 0.6, 2), 0, (H - 1.4 + LOW) / 2), onFace(0, 0), { weight: 0.7, only: "drawing" }),
      // where the two halves meet
      ...[1, -1].map((s) => seam([[0, Math.max(0.4, sunk)], [0, H - ROUND]], 0.35, (s > 0 ? facing.right : facing.left)(s * W, 0, 0), { mat: SHADE, weight: 0.3 })),
      ...(sunk > 12 ? [] : [-46, 46].flatMap((x) => screw(x, 14, -F * 0.985))),
    ],
    sticker: { art: [...art.art, { ...fold, mat: `ink-${art.fold.ink}`, colour: art.fold.colour }], plain: [...art.plain, fold] },
    prints: [{ id: "sticker", at: [0, (LOW + H - 1.4) / 2, F], turn: [0, 0, 0], w: 2 * FLAT - 8, h: H - 1.4 - LOW - 6 }],
  };
}

/**
 * The Western cartridge of the Master System: 108 mm wide, 69 high and 17 thick. The label is a long strip over three grooves that run round the front and the sides; the middle of the back stands out over its two edges.
 * The front and the foot are traced from two public-domain photographs, the back is measured from one that may only be looked at.
 */
export function masterSystemCartridge(lay?: Lay): Gadget {
  const [H, W, F, B, SIDE, BLOCK] = [69, 54, 8.5, -8.5, -4.2, 46.8];
  const sunk = lay?.sunk ?? 0;
  const [DIP, LABEL, STEP] = [0.6, { half: 52.5, y0: 53.6 }, 58.8];
  const plan = (dip: number, cut = 0, by = 0, flat = false): Plan => {
    const w = W - cut - by;
    const right: Point[] = [[BLOCK, flat ? SIDE + by : B], [BLOCK + 0.2, SIDE + by], [w - 0.8, SIDE + by], [w, SIDE + 0.8 + by], [w, F - 0.8 - cut - by], [w - 0.8, F - cut - by], [LABEL.half + 0.1 - cut, F - cut - by], [LABEL.half - cut, F - Math.max(dip, cut, by)]];
    return [...right, ...[...right].reverse().map(([x, z]): Point => [-x, z])];
  };
  const made = (dip: number): Level[] => [
    { y: 0, plan: plan(0) },
    ...[46.6, 48.9, 51.2].flatMap((y) => ([[-0.5, 0], [-0.4, 0.8], [0.4, 0.8], [0.5, 0]] as const).map(([up, cut]) => ({ y: y + up, plan: plan(0, cut) }))),
    { y: LABEL.y0, plan: plan(0) }, { y: LABEL.y0 + 0.01, plan: plan(dip) }, { y: STEP - 3, plan: plan(dip) }, { y: STEP, plan: plan(dip, 0, 0, true) }, { y: H - 0.6, plan: plan(dip, 0, 0, true) }, { y: H, plan: plan(dip, 0, 0.6, true) },
  ];
  const middle = (LABEL.y0 + H - 0.7) / 2;
  const [wide, high] = [2 * LABEL.half - 1, H - 0.7 - LABEL.y0 - 0.5];
  const BACK = { y: 35.2, w: 71, h: 25 };
  const onBack = (y: number, z = 0) => facing.back(0, y, B - z);
  const cut = sunk > BACK.y - BACK.h / 2;
  const art = streetAtNight(wide, high, 0.8, { w: BACK.w - 1, h: BACK.h - 1 }, (pieces) => sunkIn(pieces, DIP - PAPER).map((piece) => ({ ...piece, at: facing.front(0, middle, F) })), (pieces) => (cut ? above(pieces, sunk - BACK.y) : pieces).map((piece) => ({ ...piece, at: onBack(BACK.y, 0.12) })));
  const mouth: Plan = [[45.2, -7], [45.2, -2.8], [52.2, -2.8], [52.2, 6.9], [-52.2, 6.9], [-52.2, -2.8], [-45.2, -2.8], [-45.2, -7]];
  return {
    pieces: [
      ...shell(BODY, SHADE, made, DIP, mouth, 15, sunk),
      // the dark at the bottom of the three grooves below the label
      ...[46.6, 48.9, 51.2].filter((y) => y > sunk).map((y) => sheet("hole", moved(roundRect(2 * W - 2, 0.5, 0.2, 1), 0, y), facing.front(0, 0, F - 0.8), { weight: 0, lift: 0.05, only: "mesh" })),
      // twenty-five contacts on each side of the board
      ...board([[-31.75, 31.75]], 0, 5.4, 15, 2.54, sunk),
      sheet(SHADE, moved(roundRect(2 * LABEL.half, H - 0.7 - LABEL.y0, 0.8, 2), 0, middle), facing.front(0, 0, F), { weight: 0.7, only: "drawing" }),
      ...[1, -1].map((s) => seam([[0, Math.max(0.4, sunk)], [0, 45.6]], 0.35, (s > 0 ? facing.right : facing.left)(s * W, 0, 1.6), { mat: SHADE, weight: 0.3 })),
      ...(sunk > BACK.y ? [] : [sheet(SHADE, roundRect(BACK.w + 0.8, BACK.h + 0.8, 1.4, 4), onBack(BACK.y), { weight: 0.5 }), sheet(BODY, roundRect(BACK.w, BACK.h, 1.2, 4), onBack(BACK.y, 0.05), { weight: 0 }), ...[-41, 41].flatMap((x) => screw(x, BACK.y, B))]),
    ],
    sticker: art,
    prints: [{ id: "sticker", at: [0, middle, F], turn: [0, 0, 0], w: wide - 8, h: high - 3 }],
  };
}

/**
 * The Game Gear's cartridge: 66 mm wide, 68 high and 10 thick at its hood, which arches over the label with two ribs for the thumb. The front is traced from a photograph under CC0; of the back and the foot no photograph
 * was found, and they are kept plain.
 */
export function gameGearCartridge(lay?: Lay): Gadget {
  const [H, W, F, LOW, B] = [68, 33, 5, 3.2, -5];
  const sunk = lay?.sunk ?? 0;
  const [DIP, HOOD, CROWN] = [0.7, 41.2, 64.4];
  const plan = (z: number, dip: number, by = 0): Plan => {
    const w = W - by;
    return [[w - 0.8, B + by], [w, B + 0.8 + by], [w, z - 0.8], [w - 0.8, z], [w - 0.9, z - dip], [0.9 - w, z - dip], [0.8 - w, z], [-w, z - 0.8], [-w, B + 0.8 + by], [0.8 - w, B + by]];
  };
  const made = (dip: number): Level[] => [{ y: 0, plan: plan(LOW, dip) }, { y: CROWN - 0.01, plan: plan(LOW, dip) }, { y: CROWN, plan: plan(F, 0) }, { y: 66, plan: plan(F - 0.7, 0) }, { y: 67.2, plan: plan(F - 1.8, 0, 0.1) }, { y: H, plan: plan(F - 3.2, 0, 0.7) }];
  /** Half of an arch from the foot of the hood up and round to the middle of the top, its corner of radius r; and the whole of it from left to right. */
  const arch = (x: number, y: number, r: number): Point[] => {
    const right: Point[] = [[x, HOOD], ...Array.from({ length: 9 }, (_, k): Point => [x - r + r * Math.cos((Math.PI * k) / 16), y - r + r * Math.sin((Math.PI * k) / 16)])];
    return [...[...right].map(([u, v]): Point => [-u, v]), ...[...right].reverse()];
  };
  const [outer, inner] = [arch(29.6, 62.4, 7), arch(27.9, 56, 5.8)];
  const LABEL = { half: 27.5, y0: 15.3, y1: 55.9 };
  const corner = (cx: number, cy: number, r: number, from: number, n: number): Point[] => Array.from({ length: n + 1 }, (_, k): Point => [cx + r * Math.cos(((from + (90 * k) / n) * Math.PI) / 180), cy + r * Math.sin(((from + (90 * k) / n) * Math.PI) / 180)]);
  const outline = (by: number, dy = 0): Point[] => {
    const [x, low, top] = [LABEL.half - by, LABEL.y0 + by - dy, LABEL.y1 - by - dy];
    return [...corner(x - 0.8, low + 0.8, 0.8, -90, 3), ...corner(x - 5.6, top - 5.6, 5.6, 0, 7), ...corner(5.6 - x, top - 5.6, 5.6, 90, 7), ...corner(0.8 - x, low + 0.8, 0.8, 180, 3)];
  };
  const middle = (LABEL.y0 + LABEL.y1) / 2;
  // in its machine all but the hood is inside, the label's foot too, and its recess runs down out of sight
  const cut = sunk > LABEL.y0;
  const recess: Point[] = cut ? [[LABEL.half, sunk], ...outline(0).filter(([, y]) => y > sunk), [-LABEL.half, sunk]] : outline(0);
  const way = cut ? [...recess].reverse() : [];
  const at = (points: readonly Point[], z: number): Vec3[] => points.map(([x, y]) => [x, y, z]);
  const onLow = (x: number, y: number, z = 0) => facing.front(x, y, LOW + z);
  const hood: Point[] = [[W, HOOD], [W, CROWN], [-W, CROWN], [-W, HOOD], ...outer];
  const slope = (y: number) => LOW + ((F - LOW) * (y - 56)) / 6.4;
  return {
    pieces: [
      ...shell(BODY, SHADE, made, DIP, straight(30.6, -3.4, 1.4), 9, sunk),
      // forty-five contacts on one side of the board
      ...board([[-28.1, 28.1]], -1.4, 1.6, 9, 1.25, sunk, [1]),
      ...fascia(BODY, [[W - 0.8, sunk], [W - 0.8, CROWN], [0.8 - W, CROWN], [0.8 - W, sunk], ...way], cut ? [] : [recess], DIP, cut ? [way] : []).map((piece) => ({ ...piece, at: onLow(0, 0) })),
      sheet(SHADE, recess, onLow(0, 0), { weight: 0.7, only: "drawing" }),
      pushed(BODY, hood, F - LOW, 0.3, onLow(0, 0), { weight: 1 }),
      // the hood falls to the label all along its arch
      solid(SHADE, surface([at(inner, LOW + 0.05), at(outer, F - 0.3)], 50), place(), { weight: 0.5, line: sheet(SHADE, [...outer, ...[...inner].reverse()], place(0, 0, F), { lift: 0 }).mesh.applyMatrix4(place(0, 0, F)) }),
      ...[59, 61.2].map((y) => bar(BODY, 33, 0.9, 0.9, 0.2, place(0, y, slope(y) + 0.1, -15), { weight: 0.4 }, 1)),
      ...(sunk > 0 ? [] : [sheet(SHADE, roundRect(26.6, 7.2, 3.6, 6), onLow(0, 7.7), { weight: 0.4, holes: [roundRect(25.6, 6.2, 3.1, 6)] })]),
      ...[1, -1].map((s) => seam([[0, Math.max(0.4, sunk)], [0, 66]], 0.3, (s > 0 ? facing.right : facing.left)(s * W, 0, -1), { mat: SHADE, weight: 0.3 })),
      ...(sunk > 20 ? [] : screw(0, 22, B, 2.4)),
    ],
    sticker: teapot(outline(0.5, middle), (pieces) => sunkIn(cut ? above(pieces, sunk - middle) : pieces, DIP - PAPER).map((piece) => ({ ...piece, at: onLow(0, middle) }))),
    prints: [{ id: "sticker", at: [0, cut ? (sunk + LABEL.y1) / 2 : middle, LOW], turn: [0, 0, 0], w: 2 * LABEL.half - 8, h: LABEL.y1 - (cut ? sunk : LABEL.y0) - 8 }],
  };
}
