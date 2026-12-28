// Small discs that live in a shell of their own, standing on their lower edge with the label to the front.
import type { DeviceState } from "../../moving.ts";
import { doorOf, type Doored, type Making, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { circle, type Gadget, inset, type Piece, type Point, place, roundRect, sheet, solid } from "../solid.ts";
import { ringed } from "./discs.ts";
import { flatCase, laid, layer, mirrored, onSide, plate, SKIN } from "./flat-shell.ts";
import { disc, type Laying, label, oval, under } from "./label-art.ts";
import { below, box, line, times, turn } from "./label-art-discs.ts";
import { seam } from "./parts.ts";

const round = (x: number, y: number, r: number, seg = 40): Point[] => circle(r, seg, x, y);

/** The moon over a calm sea: the MiniDisc. */
const moonlight = (w: number, h: number, r: number, lay: Laying) => {
  const [R, L] = [w / 2, -w / 2];
  return label(roundRect(w, h, r, 4), ["#20315c", "#32497f", "#f4ecc6", "#14233f", "#8fa6c9", "#0c1629"], [
    { ink: 1, of: [under(w, h, r, [[R, -3], [L, -3]])] },
    { ink: 2, of: [disc(3.4, 11.5, 5, 36), ...[[-11, 19], [-7, 12.6], [-12.6, 6], [11.6, 18.6], [12.4, 5], [-2.8, 19.8], [-4, 4.2]].map(([x, y], i) => disc(x, y, i % 2 ? 0.32 : 0.22, 8))] },
    { ink: 3, of: [under(w, h, r, [[R, -3.6], [L, -3.6]]), [[-R, -3.7], [-4, -3.7], [-7.4, -1.6], [-10, -1.9], [-13, 0.4], [-R, 0]]] },
    { ink: 4, of: times(9, (i) => oval(3.4 + (i % 2 ? 0.9 : -0.7), -5.4 - i * 1.95, 3.6 + i * 0.42, 0.42, 0, 16)) },
    { ink: 5, of: [[[-9.6, -14.6], [-1.8, -14.6], [-0.4, -12.6], [-11.4, -12.6]], box(-6.4, -12.8, -6, -5.6), [[-5.6, -12], [-1.4, -12], [-5.6, -6]], [[-6.8, -12], [-9.6, -12], [-6.8, -7.4]]] },
  ], lay);
};

/** Fireworks over a river: the film disc of the handheld console. */
const fireworks = (r: number, lay: Laying) => {
  const burst = (x: number, y: number, size: number, count: number, from: number) => times(count, (i) => turn([[size * 0.3, -0.16], [size, -0.42], [size * 1.08, 0], [size, 0.42], [size * 0.3, 0.16]], (360 * i) / count + from, x, y));
  return label(circle(r, 72), ["#151a3c", "#e8b53c", "#e2574c", "#7fc4c9", "#0b0f24", "#2c3566"], [
    { ink: 5, of: [below(r, [[r, -14], [0, -13], [-r, -14]])] },
    { ink: 1, of: burst(-13.5, 14.5, 8, 14, 0) },
    { ink: 2, of: [...burst(15.5, 12.5, 7.4, 12, 9), disc(-13.5, 14.5, 1.1, 14)] },
    { ink: 3, of: [...burst(1.5, 21.6, 5, 10, 4), disc(15.5, 12.5, 1, 14)] },
    { ink: 4, of: [[[r, -14.4], [r, -9], [22, -9.4], [22, -11], [17.6, -11], [17.6, -7.6], [14.8, -5.8], [12, -7.6], [12, -11.6], [-15, -11.6], [-15, -9], [-20, -9], [-20, -7], [-r, -7], [-r, -14.4]]] },
    { ink: 1, of: [...line([[-19, -17], [-13, -17]], 0.45), ...line([[13, -18], [18, -18]], 0.45), ...line([[-14, -20.4], [-9, -20.4]], 0.4), ...line([[8, -22], [12, -22]], 0.4)] },
  ], lay);
};

/** The disc of 1992 in its clear blue shell, with a shutter that runs along one edge on both sides. Measured on photographs of both sides. */
export function miniDisc(state?: DeviceState): Doored {
  const [W, H, T] = [72, 68, 5];
  const h = T / 2;
  const mat: Material = "md-blue";
  const outline = plate(0, 0, W, H, [2, 2.6, 2.6, 2], 6);
  // the shutter's lane is open on the right edge of both skins
  const [X, Y0, Y1] = [43.2, 3.8, 43.6];
  const notched = (points: readonly Point[], by: number): Point[] => [...points.slice(0, 7), [W - by, Y0], [X, Y0], [X, Y1], [W - by, Y1], ...points.slice(7)];
  const field = plate(7.8, 9.3, 40.2, 55.6, 0.8, 3);
  const [mx, my] = [35.6, 34];
  const live = opens(state, "shutter");
  const gap = plate(47, 26.4, 69.6, 41.4, 0.6, 2);
  const shutter: Piece[] = [
    ...([1, -1] as const).map((side) => onSide("shutter-metal", W, T, side, plate(43.6, 24.4, W, 43.4, [0, 0, 1.8, 1.8], 4), -SKIN + 0.04, 0.02)),
    solid("shutter-metal", layer(plate(W - 0.05, 24.4, W + 0.25, 43.4), -h + 0.05, h - 0.05), place(-W / 2, 0, 0), { weight: 0.6 }),
    seam([...plate(46, 26.6, 69.8, 41.2, 1.2, 3), [69.8 - 1.2, 26.6]], 0.35, place(-W / 2, 0, h + 0.02), { mat: "hub-metal", weight: 0.3 }),
  ];
  const back = (points: readonly Point[], material: Material, out: number) => sheet(material, mirrored(points, W), place(W / 2, 0, -h, 0, 180, 0), { only: "mesh", lift: out, weight: 0 });
  const silver = (only: "mesh" | "drawing", z: number) => [
    sheet("disc-mirror", round(mx, my, 31.6, 72), place(-W / 2, 0, z), { only, weight: only === "mesh" ? 0 : 0.6, lift: 0 }),
    sheet("disc-navy", round(mx, my, 10.6, 40), place(-W / 2, 0, z), { only, weight: only === "mesh" ? 0 : 0.5, lift: 0.02 }),
  ];
  return {
    ...(live ? { doors: [doorOf("minidisc", "shutter", state, { pieces: shutter })] } : {}),
    pieces: [
      // the disc itself, seen where the shutter has gone
      ...(live ? [solid("disc-mirror", layer(round(mx, my, 32, 72), -0.6, 0.6), place(-W / 2, 0, 0), { only: "mesh", weight: 0 })] : []),
      ...flatCase({ mat, wide: W, thick: T, outline, edge: 0.3, through: live ? [gap] : [], open: [], front: { outline: notched(outline, 0), holes: [field] }, back: { outline: notched(outline, 0) } }),
      ...silver("mesh", h - 1.2),
      ...silver("drawing", h + 0.01),
      ...(live ? [sheet("disc-mirror", gap, place(-W / 2, 0, h + 0.05), { only: "drawing", weight: 0.7 })] : []),
      ...(live ? [] : shutter),
      seam([[2.4, 2.4], [2.4, H - 2.4], [W - 2.4, H - 2.4], [W - 2.4, Y1 + 1.4]], 1.7, place(-W / 2, 0, h), { mat: "disc-silver", weight: 0.3 }),
      sheet("disc-silver", [[mx - 1.5, H - 6.4], [mx + 1.5, H - 6.4], [mx, H - 3.6]], place(-W / 2, 0, h), { weight: 0.3, lift: 0.02 }),
      // the back is dark and not clear, with the metal hub in its window
      onSide("card-ink", W, T, -1, notched(inset(outline, 0.25), 0.25), 0, 0.12, [round(mx, my, 9)]),
      back(round(mx, my, 9), "card-ink-shade", 0.02),
      back(round(mx, my, 8.2), "hub-metal", 0.05),
      back(round(mx, my, 5.4), "disc-silver", 0.07),
      back(round(mx, my, 1.1, 20), "hole", 0.09),
      ...[[66, 62], [4, 4.2]].map(([x, y]) => back(round(x, y, 1.6, 20), "card-ink-shade", 0.15)),
    ],
    sticker: moonlight(31.8, 45.7, 0.7, laid(W, 24, 32.45, h)),
    prints: [{ id: "sticker", at: [24 - W / 2, 32.4, h], turn: [0, 0, 0], w: 28, h: 40 }],
  };
}

/** The film and game disc of 2004 in its clear shell with a white rim, round above and nearly square below. Measured on photographs of both sides. */
export function filmDisc(lay?: Lay): Gadget {
  const T = 4.2;
  const h = T / 2;
  const cover = h - SKIN;
  // In the PSP, show the label on the clear face, within the rim of the shell.
  const labelZ = lay ? cover + 0.05 : 0.5;
  const cy = 33.6;
  const arc = (cx: number, y: number, r: number, from: number, to: number, count: number): Point[] => times(count + 1, (k): Point => [cx + r * Math.cos(((from + ((to - from) * k) / count) * Math.PI) / 180), y + r * Math.sin(((from + ((to - from) * k) / count) * Math.PI) / 180)]);
  const right: Point[] = [...times(9, (k): Point => [(28 * k) / 8, 6.2 * ((28 * k) / 8 / 28) ** 2]).slice(1), [30.6, 7.6], [31.9, 9.8], [32, 13], ...arc(0, cy, 31.6, 0, 90, 22)];
  const outline: Point[] = [[0, 0], ...right, ...right.slice(0, -1).reverse().map(([x, y]): Point => [-x, y])];
  const at = place(0, cy, 0);
  const behind = (z: number) => place(0, cy, -z, 0, 180, 0);
  const lens = 29.7;
  const window = box(-28.6, -7.6, -8, 7.6);
  return {
    pieces: [
      solid("plastic-white", layer(outline, -h, h, [round(0, cy, lens, 72)], [0.7, 0.7]), place(), { weight: 1.6, line: layer(outline, -h, h) }),
      solid("disc-silver", layer(round(0, 0, 29.4, 72), -0.4, 0.4), at, { weight: 0.7, line: sheet("disc-silver", round(0, 0, lens, 48), place(), { lift: h + 0.02 }).mesh }),
      sheet("disc-band", round(0, 0, 28.4, 60), place(0, cy, 0.4), { only: "mesh", weight: 0, lift: 0.03 }),
      solid("plastic-white", layer(round(0, 0, 13.4, 48), 0.4, 0.9), at, { weight: 0.6, line: sheet("plastic-white", round(0, 0, 13.4, 40), place(), { lift: h + 0.3 }).mesh }),
      // the side that is read, seen from behind through the shell, with the opening for the lens
      sheet("disc-bronze", round(0, 0, 28.6, 60), behind(0.4), { only: "mesh", weight: 0, lift: 0.03 }),
      ...[24, 96, 200, 285].map((a, i) => sheet((["sheen-gold", "sheen-rose", "sheen-mint", "disc-warm"] as const)[i], turn([[12.6, -1.6], [28.4, -4.4], [28.4, 4.4], [12.6, 1.6]], a), behind(0.4), { only: "mesh", weight: 0, lift: 0.06 })),
      sheet("disc-band", round(0, 0, 12.4, 48), behind(0.4), { only: "mesh", weight: 0, lift: 0.09 }),
      sheet("hub-metal", round(0, 0, 8.4, 40), behind(0.4), { only: "mesh", weight: 0, lift: 0.13 }),
      sheet("hole", round(0, 0, 1, 16), behind(0.4), { only: "mesh", weight: 0, lift: 0.17 }),
      sheet("clear", round(0, 0, lens, 60), place(0, cy, cover), { only: "mesh", weight: 0, lift: 0 }),
      sheet("clear", round(0, 0, lens, 60), behind(cover), { only: "mesh", weight: 0, lift: 0, holes: [window, round(0, 0, 7.4)] }),
      seam([...window, window[0]], 0.4, behind(h - 0.33), { mat: "disc-silver", weight: 0, only: "mesh" }),
    ],
    sticker: fireworks(28, (all) => ringed(all, 13.6, 28).map((piece) => ({
      ...piece,
      mesh: piece.mesh.clone().scale(1, 1, 0.5).translate(0, 0, labelZ),
      line: (piece.line ?? piece.mesh).clone().translate(0, 0, h + 0.05),
      at,
    }))),
    prints: [{ id: "sticker", at: [0, cy + 21, 0.9], turn: [0, 0, 0], w: 24, h: 9 }],
  };
}

export const DISC_SHELLS: Readonly<Record<string, Making>> = {
  minidisc: (_lay, state) => miniDisc(state),
  umd: filmDisc,
};
