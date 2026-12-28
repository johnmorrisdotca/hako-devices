// The cartridges of the Atari 2600 and of the Game Boy Advance, with a label of our own to the front.
import type { Lay } from "../placing.ts";
import { biplane, cloudStrip } from "./label-art-classic.ts";
import { circle, facing, type Gadget, inset, type Piece, type Point, place, roundRect, sheet, stud } from "../solid.ts";
import { board, fascia, type Level, PAPER, type Plan, shell, straight, sunkIn } from "./cartridge-shell.ts";
import { cactiAtSundown, catOnAWall, sundownStrip } from "./label-art-pocket.ts";
import { seam } from "./parts.ts";

const moved = (points: readonly Point[], x: number, y: number): Point[] => points.map(([u, v]) => [x + u, y + v]);

/**
 * The cartridge of 1977: 82 mm wide, 98 high and 20 thick, a black box with a label sunk in its front and another across its end. The front's picture is the right way up with the open end at the top, as it is held;
 * in the console it is upside down and turned away, and the label on the end is the one that is read. Traced from photographs under free licences. The dust door inside the open end is not drawn.
 */
export const atari2600Cartridge = (lay?: Lay): Gadget => atariCartridge(cactiAtSundown, sundownStrip, lay);
/** The one of 1986 in the same shell, with a picture of its own: in photographs of one standing in its console its end and its strip are those of the older one. */
export const atari7800Cartridge = (lay?: Lay): Gadget => atariCartridge(biplane, cloudStrip, lay);
function atariCartridge(picture: typeof cactiAtSundown, strip: typeof sundownStrip, lay?: Lay): Gadget {
  const [H, W, F] = [98, 41, 10];
  const sunk = lay?.sunk ?? 0;
  const [DIP, EDGE] = [0.9, 1.3];
  const plan = (dip: number, by = 0): Plan => {
    const [w, f] = [W - by, F - by];
    const right: Point[] = [[w - EDGE, -f], [w, EDGE - f], [w, f - EDGE], [w - EDGE, f], [w - EDGE - 0.1, f - Math.max(0, dip - by)]];
    return [...right, ...[...right].reverse().map(([x, z]): Point => [-x, z])];
  };
  // the place of the label on the end, sunk in the top while the body stands on its open end
  const [across, deep] = [35.9, 7.2];
  const tray: Plan = [[across - 0.6, -deep], [across, 0.6 - deep], [across, deep - 0.6], [across - 0.6, deep], [across - 0.7, deep], [0.7 - across, deep], [0.6 - across, deep], [-across, deep - 0.6], [-across, 0.6 - deep], [0.6 - across, -deep]];
  const TOP = H - EDGE - 0.1;
  const made = (dip: number): Level[] => [{ y: 0, plan: plan(dip) }, { y: TOP, plan: plan(dip) }, { y: TOP + 0.01, plan: plan(0) }, { y: H - 0.4, plan: plan(0, 0.4) }, { y: H, plan: plan(0, EDGE) }, { y: H, plan: tray }, { y: H - 0.6, plan: tray }];
  const LABEL = { y0: 5.4, y1: 93.8, half: 36.3 };
  const cut = sunk > LABEL.y0;
  const middle = (LABEL.y0 + LABEL.y1) / 2;
  const recess = cut ? [[LABEL.half, sunk], [LABEL.half, LABEL.y1], [-LABEL.half, LABEL.y1], [-LABEL.half, sunk]] as Point[] : moved(roundRect(2 * LABEL.half, LABEL.y1 - LABEL.y0, 1.2, 3), 0, middle);
  const face: Point[] = [[W - EDGE, sunk], [W - EDGE, TOP], [EDGE - W, TOP], [EDGE - W, sunk]];
  const over = place(0, middle, F, 0, 0, 180);
  const art = picture(2 * LABEL.half - 1, LABEL.y1 - LABEL.y0 - 1, 1, (pieces) => sunkIn(pieces, DIP - PAPER).map((piece) => ({ ...piece, at: over })));
  const end = strip(2 * across - 1, 2 * deep - 1, 0.8, (pieces) => pieces.map((piece) => ({ ...piece, at: facing.top(0, H - 0.6 + PAPER, 0).multiply(place(0, 0, 0, 0, 0, 180)) })));
  // built standing on its open end, then turned over so that its picture is upright
  const turn = place(0, H, 0, 0, 0, 180);
  const flip = <T extends Piece>(pieces: readonly T[]): T[] => pieces.map((piece) => ({ ...piece, at: turn.clone().multiply(piece.at) }));
  return {
    pieces: flip<Piece>([
      ...shell("plastic-charcoal", "charcoal-shade", made, DIP, straight(33, -6.4, 6.4), 16, sunk),
      // twelve contacts on each side of the board
      ...board([[-15.24, 15.24]], 0, 6, 16, 2.54, sunk),
      ...fascia("plastic-charcoal", face, cut ? [] : [recess], DIP, cut ? [[...recess].reverse()] : []).map((piece) => ({ ...piece, at: facing.front(0, 0, F) })),
      ...(cut ? [] : [sheet("charcoal-shade", recess, facing.front(0, 0, F), { weight: 0.8, only: "drawing" })]),
      sheet("charcoal-shade", roundRect(2 * across, 2 * deep, 0.6, 2), facing.top(0, H, 0), { weight: 0.6, only: "drawing" }),
      ...[1, -1].map((s) => seam([[0, Math.max(0.4, sunk)], [0, H - 1.4]], 0.4, (s > 0 ? facing.right : facing.left)(s * W, 0, 0), { mat: "charcoal-shade", weight: 0.3 })),
    ]),
    // in the console the picture is on the far side of it, half inside: only the strip on its end is there to see
    sticker: { art: flip([...(cut ? [] : art.art), ...end.art]), plain: flip([...(cut ? [] : art.plain), ...end.plain]) },
    prints: cut ? [] : [{ id: "sticker", at: [0, H - middle, F], turn: [0, 0, 0], w: 2 * LABEL.half - 8, h: LABEL.y1 - LABEL.y0 - 8 }],
  };
}

/**
 * The Game Boy Advance's cartridge: 60 mm wide at its shoulders and 57 below them, 35 high, 9 thick and 6 at the foot. A curved step for the thumb lies over the label, and a small mark shows the way in. The front and
 * the foot are traced from a public-domain photograph, the back is measured from one that may only be looked at.
 */
export function gameBoyAdvanceCartridge(lay?: Lay): Gadget {
  const [H, W, LOW, F, B] = [35, 30, 28.5, 4.5, -4.5];
  const sunk = lay?.sunk ?? 0;
  const [DIP, WING, STEP, ROUND, RAIL] = [0.6, 28.4, 12.2, 2.8, 26.4];
  /** The plan at a height: `thin` is how much less deep the middle of the back is, `rail` the edges beside it. */
  const plan = (w: number, dip: number, thin: number, rail: number, by = 0): Plan => {
    const right: Point[] = [[RAIL - 0.1, B + thin + by], [RAIL, B + rail + by], [w - 0.7 - by, B + rail + by], [w - by, B + rail + 0.7 + by], [w - by, F - 1 - by], [w - 1 - by, F - by], [w - 1.1 - by, F - Math.max(dip, by)]];
    return [...right, ...[...right].reverse().map(([x, z]): Point => [-x, z])];
  };
  const round = (y: number) => W - ROUND + Math.sqrt(Math.max(0, ROUND ** 2 - Math.max(0, y - H + ROUND) ** 2));
  const made = (dip: number): Level[] => [
    { y: 0, plan: plan(LOW, dip, 3, 1.6) }, { y: STEP, plan: plan(LOW, dip, 3, 1.6) }, { y: STEP + 0.01, plan: plan(LOW, dip, 0, 0) }, { y: WING, plan: plan(LOW, dip, 0, 0) }, { y: WING + 0.01, plan: plan(W, dip, 0, 0) },
    ...[H - ROUND, H - 1.6, H - 0.7].map((y) => ({ y, plan: plan(round(y), dip, 0, 0) })), { y: H - 0.69, plan: plan(round(H - 0.69), 0, 0, 0) }, { y: H, plan: plan(round(H - 0.5), 0, 0, 0, 0.7) },
  ];
  const LABEL = { y: 16.5, w: 44.6, h: 23.4, r: 1.7 };
  const open = sunk < LABEL.y - LABEL.h / 2;
  const recess = moved(roundRect(LABEL.w, LABEL.h, LABEL.r, 4), 0, LABEL.y);
  const onFace = (x: number, y: number, z = 0) => facing.front(x, y, F + z);
  const shoulder: Point[] = [WING, H - ROUND, H - 1.6, H - 0.7].map((y): Point => [(y === WING ? W : round(y)) - 1.1, y]);
  const flat: Point[] = [[LOW - 1.1, sunk], ...(sunk < WING ? [[LOW - 1.1, WING] as Point] : []), ...shoulder.filter(([, y]) => y >= sunk), ...[...shoulder].reverse().filter(([, y]) => y >= sunk).map(([x, y]): Point => [-x, y]), ...(sunk < WING ? [[1.1 - LOW, WING] as Point] : []), [1.1 - LOW, sunk]];
  // the step for the thumb: a crescent between two arcs, from side to side over the label
  const arc = (rise: number): Point[] => Array.from({ length: 17 }, (_, k): Point => [21.6 - (43.2 * k) / 16, 30 + rise * Math.sin((Math.PI * k) / 16)]);
  const crescent = [...arc(2.9), ...arc(1.1).reverse().slice(1, -1)];
  const mark: Point[] = [[5.8, 3.4], [-5.8, 3.4], [-0.6, 1.5], [0.6, 1.5]];
  const onBack = (x: number, y: number, z = 0) => facing.back(x, y, B - z);
  const PLATE = roundRect(23, 10.8, 1, 3);
  return {
    pieces: [
      ...shell("console-slate", "charcoal-shade", made, DIP, straight(26, -0.6, F - 1.6), 7.5, sunk),
      // thirty-two contacts on one side of the board
      ...board([[-24, 24]], 0.6, 1.2, 7.5, 1.5, sunk, [1]),
      ...fascia("console-slate", flat, open ? [recess] : [], DIP).map((piece) => ({ ...piece, at: onFace(0, 0) })),
      ...(open ? [sheet("slate-shade", recess, onFace(0, 0), { weight: 0.8, only: "drawing" })] : []),
      sheet("slate-shade", crescent, onFace(0, 0), { weight: 0.5, lift: 0.08 }),
      ...(sunk > 0 ? [] : [sheet("slate-shade", inset(mark, -0.3), onFace(0, 0), { weight: 0.4 }), sheet("console-slate", mark, onFace(0, 0), { weight: 0, lift: 0.12 })]),
      ...[1, -1].map((s) => seam([[0, Math.max(0.3, sunk)], [0, WING - 0.2]], 0.25, (s > 0 ? facing.right : facing.left)(s * LOW, 0, 0.8), { mat: "slate-shade", weight: 0.3 })),
      // the back: two smooth bands, the field that carries the maker's words on the real one, the screw and the dimple under it
      ...[-15, 15].map((x) => sheet("slate-shade", roundRect(3, H - 0.9 - Math.max(sunk, STEP + 0.2), 0, 1), onBack(x, (H - 0.9 + Math.max(sunk, STEP + 0.2)) / 2), { weight: 0.3 })),
      ...(sunk > 18 ? [] : [sheet("slate-shade", inset(PLATE, -0.25), onBack(0, 24.2), { weight: 0.4 }), sheet("console-slate", PLATE, onBack(0, 24.2, 0.06), { weight: 0 }), sheet("slate-shade", circle(2, 24), onBack(0, 15.4), { weight: 0.4 })]),
      sheet("hole", circle(2, 24), onBack(0, 31.9), { weight: 0.5, lift: 0.08 }),
      stud("steel", 1.4, 0.3, 0.1, onBack(0, 31.9), { weight: 0 }, 12),
    ],
    sticker: open ? catOnAWall(LABEL.w - 1.6, LABEL.h - 1.6, 1.4, (pieces) => sunkIn(pieces, DIP - PAPER).map((piece) => ({ ...piece, at: onFace(0, LABEL.y) }))) : undefined,
    prints: open ? [{ id: "sticker", at: [0, LABEL.y, F], turn: [0, 0, 0], w: LABEL.w - 6, h: LABEL.h - 6 }] : [],
  };
}
