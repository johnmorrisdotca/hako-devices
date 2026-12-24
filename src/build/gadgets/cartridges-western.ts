// The cartridges of the consoles as they were sold in the West, standing on their edge with a label of our own to the front.
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, circle, facing, type Gadget, type Piece, type Point, place, pushed, roundRect, sheet, type Solid, solid, stud, surface } from "../solid.ts";
import { above, board, fascia, inMesh, type Level, PAPER, type Plan, shell, straight, sunkIn } from "./cartridge-shell.ts";
import { balloonsOverHills, fishInABowl, lighthouse } from "./label-art-western.ts";
import { seam } from "./parts.ts";

const moved = (points: readonly Point[], x: number, y: number): Point[] => points.map(([u, v]) => [x + u, y + v]);
/** The strip of a label that turns over the top edge of its cartridge: round the edge's bevel and flat behind it. */
export const overTheTop = (x0: number, x1: number, top: number, front: number, bevel: number, deep: number): Solid => {
  const row = (y: number, z: number): Vec3[] => [[x0, y, z], [x1, y, z]];
  return solid("ink-paper", surface([row(top - bevel, front + 0.08), row(top + 0.08, front - bevel), row(top + 0.08, front - deep)], 60), place(), { tint: true, weight: 0.4 });
};

/**
 * The American cartridge of 1985: 120 mm wide, 134 high and 17 thick, narrower at the foot. Ribs run down a channel on the left, with a notch for the thumb at the top of it, and the label lies on the right and turns over the
 * top edge. Traced from a public-domain photograph of the front; the back is measured from a photograph that may only be looked at.
 */
export function nesCartridge(lay?: Lay): Gadget {
  const [H, W, F, B, NARROW, STEP] = [134, 60, 8.5, -8.5, 53.1, 24.5];
  const sunk = lay?.sunk ?? 0;
  const [DIP, X0, X1, NOTCH] = [2.8, -41.4, -15.4, 116.7];
  const [EDGE, TOP] = [1.2, H - 1];
  const plan = (w: number, dip: number, cut: number, by = 0): Plan => [
    [w - 0.8 - by, B + by], [w - by, B + 0.8 + by], [w - by, F - EDGE], [w - EDGE, F - by], [w - EDGE - 0.2, F - Math.max(dip, by)], [X1, F - Math.max(dip, by)], [X1 - 0.1, F - Math.max(dip, cut, by)],
    [X0 + 0.1, F - Math.max(dip, cut, by)], [X0, F - Math.max(dip, by)], [-w + EDGE + 0.2, F - Math.max(dip, by)], [-w + EDGE, F - by], [-w + by, F - EDGE], [-w + by, B + 0.8 + by], [-w + 0.8 + by, B + by],
  ];
  const made = (dip: number): Level[] => [
    { y: 0, plan: plan(NARROW, dip, 0) },
    { y: STEP, plan: plan(NARROW, dip, 0) },
    { y: STEP + 0.01, plan: plan(W - 0.5, dip, 0) },
    { y: STEP + 0.5, plan: plan(W, dip, 0) },
    { y: NOTCH, plan: plan(W, dip, 0) },
    { y: NOTCH + 0.01, plan: plan(W, dip, 8.3) },
    { y: TOP, plan: plan(W, dip, 8.3) },
    { y: TOP + 0.01, plan: plan(W, 0, 8.3) },
    { y: H, plan: plan(W, 0, 8.3, 1) },
  ];
  const onFace = (x: number, y: number, z = 0) => facing.front(x, y, F + z);
  const LABEL = { x0: -12.2, x1: 44.6, y0: 42.5 };
  // in its console, where it lies on its back, all but the last of it is inside, the label's foot too
  const cut = sunk > LABEL.y0;
  const recess: Point[] = cut ? [[LABEL.x0, sunk], [LABEL.x1, sunk], [LABEL.x1, TOP - 0.1], [LABEL.x0, TOP - 0.1]] : [[LABEL.x0 + 1.2, LABEL.y0], [LABEL.x1 - 1.2, LABEL.y0], [LABEL.x1, LABEL.y0 + 1.2], [LABEL.x1, TOP - 0.1], [LABEL.x0, TOP - 0.1], [LABEL.x0, LABEL.y0 + 1.2]];
  const over = (pieces: readonly Solid[], middle: number) => (cut ? above(pieces, sunk - middle) : pieces);
  const channel: Point[] = [[X0, Math.max(14, sunk + 0.6)], [X1, Math.max(14, sunk + 0.6)], [X1, NOTCH - 1], [X0, NOTCH - 1]];
  const side = (s: number): Point[] => {
    const right: Point[] = [[NARROW - EDGE, sunk], [NARROW - EDGE, STEP], [W - EDGE, STEP], [W - EDGE, TOP]];
    return s > 0 ? right : right.map(([x, y]): Point => [-x, y]).reverse();
  };
  const notch: Point[] = [[X1, TOP], [X1, NOTCH], [X0, NOTCH], [X0, TOP]];
  const pitch = 5.06;
  const ribs = Array.from({ length: 20 }, (_, i) => 16.8 + i * pitch).filter((y) => y - 1.4 > sunk);
  const clear = sunk < 13;
  const BACK = { y: 55, w: 82, h: 32.6 };
  const onBack = (x: number, y: number, z = 0) => facing.back(x, y, B - z);
  const art = lighthouse(LABEL.x1 - LABEL.x0 - 1.4, TOP - LABEL.y0 - 1.1, 1, { w: BACK.w - 1.2, h: BACK.h - 1.2 }, (pieces) => sunkIn(over(pieces, (LABEL.y0 + TOP) / 2), 0.8 - PAPER).map((piece) => ({ ...piece, at: onFace((LABEL.x0 + LABEL.x1) / 2, (LABEL.y0 + TOP) / 2) })), (pieces) => over(pieces, BACK.y).map((piece) => ({ ...piece, at: onBack(0, BACK.y, 0.12) })));
  const fold = overTheTop(LABEL.x0 + 0.7, LABEL.x1 - 0.7, H, F, 1, 7.4);
  return {
    pieces: [
      ...shell("plastic-pewter", "pewter-shade", made, DIP, straight(50, -4.6, 4), 14, sunk),
      // thirty-six contacts on each side of the board, 2.5 mm apart
      ...board([[-45, 45]], 0, 2.4, 14, 2.5, sunk),
      ...fascia("plastic-pewter", [...side(1), ...notch, ...side(-1)], [recess, channel], DIP, [notch]).map((piece) => ({ ...piece, at: onFace(0, 0) })),
      // the label's recess is shallower than the ribs' channel
      sheet("plastic-pewter", recess, onFace(0, 0, -0.8), { lift: 0, ...inMesh }),
      sheet("pewter-shade", recess, onFace(0, 0), { weight: 0.7, only: "drawing" }),
      // the floor of the channel lies in the shade of its ribs
      sheet("pewter-shade", channel, onFace(0, 0, -DIP + 0.12), { lift: 0, ...inMesh }),
      ...(cut ? [] : [sheet("pewter-dusk", moved(roundRect(X1 - X0, NOTCH - 15, 0.2, 1), (X0 + X1) / 2, (NOTCH + 13) / 2), onFace(0, 0), { weight: 0.6, only: "drawing" })]),
      ...ribs.map((y) => bar("plastic-pewter", X1 - X0 - 0.8, 2.5, DIP - 0.3, 0.3, onFace((X0 + X1) / 2, y, -DIP / 2 - 0.15), { weight: 0.5, group: "ribs", line: sheet("plastic-pewter", roundRect(X1 - X0 - 0.8, 2.5, 0, 1), place(), { lift: DIP / 2 + 0.25 }).mesh }, 1)),
      // the ribs of the back half, seen in the notch
      ...[0, 1, 2].map((i) => bar("plastic-pewter", X1 - X0 - 0.8, 2.5, 0.8, 0.2, facing.front((X0 + X1) / 2, 119.6 + i * pitch, F - 8.3 + 0.4), { ...inMesh }, 1)),
      sheet("pewter-shade", moved(roundRect(X1 - X0, H - NOTCH - 0.6, 1, 2), (X0 + X1) / 2, (H + NOTCH) / 2), onFace(0, 0), { weight: 0.6, only: "drawing" }),
      // the arrow that shows the way in, and the plate at the foot of the channel
      ...(sunk > 25 ? [] : [sheet("pewter-shade", [[6, 34.7], [-5.2, 34.7], [0.4, 25.2]], onFace(0, 0), { weight: 0.4, holes: [[[4.6, 34], [-3.8, 34], [0.4, 26.8]]] })]),
      ...(clear ? [seam([[X0, 0.4], [X0, 11.8], [X0 + 1, 12.9], [X1 - 1, 12.9], [X1, 11.8], [X1, 0.4]], 0.5, onFace(0, 0), { mat: "pewter-shade", weight: 0.4 })] : []),
      // where the two halves meet
      ...[1, -1].flatMap((s) => [
        seam([[0, Math.max(STEP + 1, sunk)], [0, H - 1]], 0.4, (s > 0 ? facing.right : facing.left)(s * W, 0, 0), { mat: "pewter-shade", weight: 0.3 }),
        ...(sunk > 0 ? [] : [seam([[0, 0.4], [0, STEP - 0.4]], 0.4, (s > 0 ? facing.right : facing.left)(s * NARROW, 0, 0), { mat: "pewter-shade", weight: 0.3 })]),
      ]),
      // the back: three screws in their wells, the place of its own label, and the small plate under it
      ...(sunk > BACK.y ? [] : [sheet("pewter-shade", roundRect(BACK.w + 0.6, BACK.h + 0.6, 1.4, 4), onBack(0, BACK.y), { weight: 0.5 }), sheet("plastic-pewter", roundRect(BACK.w, BACK.h, 1.2, 4), onBack(0, BACK.y, 0.05), { weight: 0 })]),
      ...[[0, 76.5], [-54, 33.5], [54, 33.5]].filter(([, y]) => y > sunk).flatMap(([x, y]): Piece[] => [sheet("hole", circle(2.9, 24), onBack(x, y), { weight: 0.5, lift: 0.08 }), stud("steel", 1.9, 0.3, 0.1, onBack(x, y), { weight: 0 }, 12)]),
      ...(sunk > 0 ? [] : [pushed("plastic-pewter", roundRect(52, 15.5, 0.6, 2), 0.35, 0.1, onBack(0, 18.6), { weight: 0.4 })]),
    ],
    sticker: { art: [...art.art, { ...fold, mat: `ink-${art.fold.ink}`, colour: art.fold.colour }], plain: [...art.plain, fold] },
    prints: [{ id: "sticker", at: [(LABEL.x0 + LABEL.x1) / 2, (LABEL.y0 + TOP) / 2, F], turn: [0, 0, 0], w: LABEL.x1 - LABEL.x0 - 6, h: TOP - LABEL.y0 - 8 }],
  };
}

/**
 * The American cartridge of 1991: 136 mm wide, 88 high and 20 thick. A raised block stands down the middle of its front, with the label over a wide hollow for the thumb; five grooves run round the lower sides and
 * the back. Traced from public-domain photographs of the front, the back and the foot.
 */
export function snesCartridge(lay?: Lay): Gadget {
  const [H, BODY, W, F, B, SIDE] = [88, 86.6, 68, 10, -10, 6.8];
  const sunk = lay?.sunk ?? 0;
  const [DIP, BLOCK, IN] = [4.8, 46.6, 45.6];
  const GROOVES = [13.9, 28.2, 41.8, 55.5, 69];
  const plan = (dip: number, cut = 0, by = 0): Plan => {
    const w = W - cut - by;
    const end: Point[] = [[w - 1, B + cut + by], [w, B + 1 + cut + by], [w, SIDE - 1.4 - cut - by], [w - 1.4, SIDE - cut - by], [BLOCK, SIDE - cut - by], [BLOCK - 0.1, F - Math.max(dip, 0.8 + by)], [IN, F - Math.max(dip, by)], [IN - 0.2, F - Math.max(dip, by)]];
    return [...end, ...[...end].reverse().map(([x, z]): Point => [-x, z])];
  };
  const made = (dip: number): Level[] => [
    { y: 0, plan: plan(dip) },
    ...GROOVES.flatMap((y) => ([[-0.55, 0], [-0.35, 0.7], [0.35, 0.7], [0.55, 0]] as const).map(([up, cut]) => ({ y: y + up, plan: plan(dip, cut) }))),
    { y: BODY - 1, plan: plan(dip) },
    { y: BODY, plan: plan(dip, 0, 0.8) },
  ];
  const TOP = H - 1.4;
  const onFace = (x: number, y: number, z = 0) => facing.front(x, y, F + z);
  const LABEL = { half: 43.4, y0: 46 };
  const recess: Point[] = [[LABEL.half - 2, LABEL.y0], [LABEL.half - 0.6, LABEL.y0 + 0.6], [LABEL.half, LABEL.y0 + 2], [LABEL.half, TOP - 0.3], [-LABEL.half, TOP - 0.3], [-LABEL.half, LABEL.y0 + 2], [0.6 - LABEL.half, LABEL.y0 + 0.6], [2 - LABEL.half, LABEL.y0]];
  const [WIDE, HIGH] = [42, 33.4];
  // the block's two rims end a little over the foot
  const RIM = Math.max(1.6, sunk);
  const hollow: Point[] = [[-WIDE, RIM], [-WIDE, HIGH - 2], [-WIDE + 0.6, HIGH - 0.6], [-WIDE + 2, HIGH], [WIDE - 2, HIGH], [WIDE - 0.6, HIGH - 0.6], [WIDE, HIGH - 2], [WIDE, RIM]];
  const edge: Point[] = [[-BLOCK, TOP], [-BLOCK, RIM], ...hollow, [BLOCK, RIM], [BLOCK, TOP]];
  const BACK = { y: 56.8, w: 80.6, h: 31.6 };
  const onBack = (x: number, y: number, z = 0) => facing.back(x, y, B - z);
  // the hollow's floor, and in its middle the thumb's ramp: deepest under the upper edge, level with the floor at its foot
  const [FLOOR, FOOT] = [F - 3.3, Math.max(12, sunk)];
  const floor = (x0: number, x1: number, y1: number): Point[] => [[x0, sunk], [x1, sunk], [x1, y1], [x0, y1]];
  const art = balloonsOverHills(2 * LABEL.half - 1.2, TOP - LABEL.y0 - 1.1, 1.6, { w: BACK.w - 1.2, h: BACK.h - 1.2 }, (pieces) => sunkIn(pieces, 0.6 - PAPER).map((piece) => ({ ...piece, at: onFace(0, (LABEL.y0 + TOP) / 2) })), (pieces) => pieces.map((piece) => ({ ...piece, at: onBack(0, BACK.y, 0.12) })));
  const fold = overTheTop(0.6 - LABEL.half, LABEL.half - 0.6, H, F - 0.1, 1.2, 8);
  return {
    pieces: [
      ...shell("plastic-dove-grey", "pewter-shade", made, DIP, straight(48.5, -5.6, 4.6), 13, sunk),
      // twenty-three contacts on each side of the board
      ...board([[-28.75, 28.75]], -1.6, 2, 13, 2.5, sunk),
      // the top of the block stands a little over the two sides
      bar("plastic-dove-grey", 2 * BLOCK, H - BODY, F - 0.6, 0.5, place(0, (H + BODY) / 2, (F - 0.6) / 2 - 0.1), { weight: 0.8 }),
      ...fascia("plastic-dove-grey", edge, [recess], DIP, [edge]).map((piece) => ({ ...piece, at: onFace(0, 0) })),
      sheet("plastic-dove-grey", recess, onFace(0, 0, -0.6), { lift: 0, ...inMesh }),
      sheet("pewter-shade", recess, onFace(0, 0), { weight: 0.7, only: "drawing" }),
      sheet("pewter-dusk", hollow, onFace(0, 0), { weight: 0.8, only: "drawing" }),
      ...[-1, 1].map((s) => sheet("pewter-shade", s > 0 ? floor(12.4, WIDE, HIGH) : floor(-WIDE, -12.4, HIGH), place(0, 0, FLOOR), { lift: 0, ...inMesh })),
      ...(sunk > 0 ? [] : [-1, 1].map((s) => sheet("plastic-dove-grey", moved(roundRect(BLOCK - WIDE, RIM, 0, 1), (s * (BLOCK + WIDE)) / 2, RIM / 2), place(0, 0, FLOOR), { lift: 0, ...inMesh }))),
      sheet("pewter-shade", floor(-12.4, 12.4, FOOT), place(0, 0, FLOOR), { lift: 0, ...inMesh }),
      solid("pewter-dusk", surface([[[-12.4, FOOT, FLOOR], [12.4, FOOT, FLOOR]], [[-12.4, HIGH, FLOOR - 1.4], [12.4, HIGH, FLOOR - 1.4]]]), place(), { ...inMesh }),
      ...[-1, 1].map((s) => {
        const [low, corner, high]: Vec3[] = [[s * 12.4, FOOT, FLOOR], [s * 12.4, HIGH, FLOOR - 1.4], [s * 12.4, HIGH, FLOOR]];
        return solid("hole", surface(s > 0 ? [[low, high], [low, corner]] : [[low, corner], [low, high]]), place(), { weight: 0.5, line: sheet("pewter-shade", moved(roundRect(0.6, HIGH - FOOT, 0, 1), s * 12.4, (HIGH + FOOT) / 2), place(0, 0, F), { lift: 0.1 }).mesh.applyMatrix4(place(0, 0, F)) });
      }),
      // the two screws
      ...(sunk > 7 ? [] : [-55.8, 55.8].flatMap((x): Piece[] => [sheet("hole", circle(2.9, 24), facing.front(x, 7.1, SIDE), { weight: 0.5, lift: 0.1 }), stud("steel", 1.9, 0.4, 0.1, facing.front(x, 7.1, SIDE), { weight: 0 }, 12)])),
      // where the two halves meet
      ...[1, -1].map((s) => seam([[0, Math.max(0.4, sunk)], [0, BODY - 1]], 0.4, (s > 0 ? facing.right : facing.left)(s * W, 0, -1), { mat: "pewter-shade", weight: 0.3 })),
      // the back: the place of its own label, a round-ended field without words, and two short slots at the foot
      sheet("pewter-shade", roundRect(BACK.w + 0.8, BACK.h + 0.8, 1.4, 4), onBack(0, BACK.y), { weight: 0.5 }),
      sheet("plastic-dove-grey", roundRect(BACK.w, BACK.h, 1.2, 4), onBack(0, BACK.y, 0.05), { weight: 0 }),
      ...(sunk > 15 ? [] : [sheet("pewter-shade", roundRect(30, 7, 3.5, 6), onBack(0, 21.2), { weight: 0.4, holes: [roundRect(28.8, 5.8, 2.9, 6)] })]),
      ...(sunk > 0 ? [] : [-57.8, 57.8].map((x) => sheet("hole", [[x + 3, 0.1], ...Array.from({ length: 7 }, (_, k): Point => [x + 3 * Math.cos((Math.PI * k) / 6), 9.7 + 3 * Math.sin((Math.PI * k) / 6)]), [x - 3, 0.1]], onBack(0, 0), { weight: 0.5 }))),
    ],
    sticker: { art: [...art.art, { ...fold, mat: `ink-${art.fold.ink}`, colour: art.fold.colour }], plain: [...art.plain, fold] },
    prints: [{ id: "sticker", at: [0, (LABEL.y0 + TOP) / 2, F], turn: [0, 0, 0], w: 2 * LABEL.half - 8, h: TOP - LABEL.y0 - 7 }],
  };
}

/**
 * The cartridge of 1996: 116 mm wide, 76.6 high and 18.5 thick, its top one long arc and its sides rounded. Two grooves run down the front beside the label. The front and the foot are traced from a public-domain photograph;
 * the arc, the label's place and the back are measured from others, which may only be looked at.
 */
export function n64Cartridge(lay?: Lay): Gadget {
  const [H, W, F, B, EDGE] = [76.6, 58, 9.25, -9.25, 1.6];
  const sunk = lay?.sunk ?? 0;
  const R = 173;
  const DIP = 0.7;
  /** Half the width of the arc at a height. */
  const arc = (y: number) => (y >= H ? 0 : Math.min(W, Math.sqrt(Math.max(0, R * R - (y - H + R) ** 2))));
  const plan = (y: number, dip: number, low: boolean, corner: boolean): Plan => {
    const w = Math.max(3, arc(y));
    const flat = Math.max(2, arc(y + EDGE));
    const down = Math.max(0, y - (H - EDGE));
    const lead = low ? 1.5 : 0;
    // the outer edge of a side rolls back, as wide as the arc leaves room for
    const roll = ([[0, 7.4], [0.35, 5], [1.5, 2.6], [3.4, 1], [6, 0]] as const).map(([x, z]): Point => [Math.min(W - x, w), Math.min(F, F - z - (W - x > flat ? EDGE - down : 0) - lead)]);
    const back: Point[] = corner ? [[53.5, B], [53.5, B + 6], [W, B + 6]] : [[Math.min(w, W - 3), B + (w < W ? EDGE : 0)], [Math.min(w, W - 0.9), B + 1.2 + (w < W ? 1 : 0)], [w, B + 4]];
    const right: Point[] = [...back, ...roll, [Math.min(W - 8.6, flat), F - down], [Math.min(W - 8.8, flat - 0.1), F - Math.max(dip, down)]];
    return [...right, ...[...right].reverse().map(([x, z]): Point => [-x, z])];
  };
  const level = (y: number, dip: number, low = false, corner = false): Level => ({ y, plan: plan(y, dip, low, corner) });
  const shoulder = H - R + Math.sqrt(R * R - W * W);
  const made = (dip: number): Level[] => [
    level(0, dip, true, true), level(11, dip, true, true), level(11.01, dip, true), level(22.4, dip, true), level(22.9, dip),
    ...[shoulder - EDGE, shoulder, 68.4, 70.4, 72, 73.4, 74.6].map((y) => level(y, dip)),
    level(H - EDGE + 0.01, 0), level(H - 0.7, 0), level(H - 0.1, 0), level(H, 0),
  ];
  const onFace = (x: number, y: number, z = 0) => facing.front(x, y, F + z);
  const LABEL = { half: 28.2, y0: 6, y1: 68.2, rise: 1.2 };
  const cy = (LABEL.y0 + LABEL.y1) / 2;
  /** The label's own outline, its middle at 0: round corners and an arched top. */
  const outline = (by: number): Point[] => {
    const [x, y, r] = [LABEL.half - by, (LABEL.y1 - LABEL.y0) / 2 - by, 3 - by * 0.6];
    const turn = (cx: number, cz: number, from: number): Point[] => [0, 1, 2, 3, 4].map((k) => [cx + r * Math.cos(((from + k * 22.5) * Math.PI) / 180), cz + r * Math.sin(((from + k * 22.5) * Math.PI) / 180)]);
    const top = Array.from({ length: 7 }, (_, k): Point => [x - r - ((k + 1) * 2 * (x - r)) / 8, y]);
    return [...turn(x - r, r - y, -90), ...[...turn(x - r, y - r, 0), ...top, ...turn(r - x, y - r, 90)].map(([u, v]): Point => [u, v + LABEL.rise * (1 - (u / x) ** 2)]), ...turn(r - x, r - y, 180)];
  };
  // in its console the label's foot is inside, and its recess runs down out of sight
  const whole = moved(outline(0), 0, cy);
  const cut = sunk > LABEL.y0;
  const recess: Point[] = cut ? [[LABEL.half, sunk], ...whole.filter(([, y]) => y > sunk), [-LABEL.half, sunk]] : whole;
  const way = cut ? [...recess].reverse() : [];
  // the flat of the front, under the arc
  const face: Point[] = [[W - 8.8, sunk], ...Array.from({ length: 13 }, (_, k): Point => {
    const x = (W - 8.8) * (1 - k / 6);
    return [x, H - EDGE - R + Math.sqrt(R * R - x * x) - 0.05];
  }), [8.8 - W, sunk], ...way];
  const BACK = { y: 34.4, w: 81, h: 40.4 };
  const onBack = (x: number, y: number, z = 0) => facing.back(x, y, B - z);
  const groove = (x: number, y0: number, y1: number, at: typeof onFace) => (y1 - y0 < 1 ? [] : [seam([[x, y0], [x, y1]], 0.8, at(0, 0), { mat: "pewter-shade", weight: 0.4 })]);
  const art = fishInABowl(outline(0.6), { w: BACK.w - 1, h: BACK.h - 1 }, (pieces) => sunkIn(cut ? above(pieces, sunk - cy) : pieces, DIP - PAPER).map((piece) => ({ ...piece, at: onFace(0, cy) })), (pieces) => (cut ? above(pieces, sunk - BACK.y) : pieces).map((piece) => ({ ...piece, at: onBack(0, BACK.y, 0.12) })));
  const crown = H - R + Math.sqrt(R * R - 34.3 ** 2);
  return {
    pieces: [
      ...shell("plastic-pewter", "pewter-shade", made, DIP, straight(38.2, -4.6, 6.6), 11, sunk),
      // twenty-five contacts on each side of the board
      ...board([[-31.25, 31.25]], 1.2, 1.2, 11, 2.5, sunk),
      ...fascia("plastic-pewter", face, cut ? [] : [recess], DIP, cut ? [way] : []).map((piece) => ({ ...piece, at: onFace(0, 0) })),
      sheet("pewter-shade", recess, onFace(0, 0), { weight: 0.7, only: "drawing" }),
      ...[-34.3, 34.3].flatMap((x) => groove(x, Math.max(sunk, 0.3), crown - 1.4, onFace)),
      // the back: its own label's place, two grooves over and under it, two screws and a round-ended field without words
      ...[-34.3, 34.3].flatMap((x) => [...groove(x, 55.2, crown - 1.4, onBack), ...groove(x, Math.max(sunk, 0.3), 13.6, onBack)]),
      sheet("pewter-shade", roundRect(BACK.w + 0.6, BACK.h + 0.6, 2.2, 5), onBack(0, BACK.y), { weight: 0.5 }),
      sheet("plastic-pewter", roundRect(BACK.w, BACK.h, 2, 5), onBack(0, BACK.y, 0.05), { weight: 0 }),
      ...[-34.3, 34.3].flatMap((x): Piece[] => [sheet("hole", circle(2.8, 24), onBack(x, 66.4), { weight: 0.5, lift: 0.1 }), stud("steel", 1.9, 0.3, 0.1, onBack(x, 66.4), { weight: 0 }, 12)]),
      sheet("pewter-shade", roundRect(29, 6.4, 3.2, 6), onBack(0, 65.6), { weight: 0.4, holes: [roundRect(27.8, 5.2, 2.6, 6)] }),
      // where the two halves meet at the sides
      ...[1, -1].map((s) => seam([[0, Math.max(0.4, sunk)], [0, shoulder - 0.6]], 0.4, (s > 0 ? facing.right : facing.left)(s * W, 0, 0), { mat: "pewter-shade", weight: 0.3 })),
    ],
    sticker: art,
    prints: [{ id: "sticker", at: [0, cut ? (sunk + LABEL.y1) / 2 : cy, F], turn: [0, 0, 0], w: 2 * LABEL.half - 8, h: LABEL.y1 - (cut ? sunk : LABEL.y0) - 10 }],
  };
}
