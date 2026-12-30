// Motorola's V70 of 2002: a round head with the screen, the keypad below it, and a cover that swings half round the head, down over the keys and up again. Places are
// measured in the pixels of the photograph of it open named in data/drawn-from.json, its sides from the one edge on.
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { circle, facing, moveAll, type Piece, place, type Point, sheet, solid, stud } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { body } from "./pocket-parts.ts";
import { printed } from "./printed.ts";
import { seam } from "./parts.ts";

const MM = 0.5875;
const x = (u: number) => (u - 121.5) * MM;
const y = (v: number) => (222 - v) * MM;
/** The middle of the round head, which the cover turns about. */
export const V70_PIVOT = y(100);

/** A slanted bar key, `wide` by 2.4 mm, with its seam. */
const bar = (name: string, u: number, v: number, wide: number, z: number, lean = 8, mat: Material = "nas-silver"): Piece[] => {
  const at = place(x(u), y(v), z, 0, 0, lean);
  const outline = plate(-wide / 2, -1.2, wide / 2, 1.2, 1.1);
  return [
    seam([...outline, outline[0]], 0.4, at.clone().multiply(place(0, 0, 0.02)), { mat: "hole", only: "mesh", weight: 0 }),
    solid(mat, layer(outline, 0, 0.9, [], [0, 0.4]), at, { weight: 0.6, line: layer(plate(-wide / 2, -1.2, wide / 2, 1.2, 1.1, 2), 0, 0.9), press: { names: [name], travel: 0.5 } }),
  ];
};

const arcOf = (cy: number, r: number, from: number, to: number, seg: number): Point[] => Array.from({ length: seg + 1 }, (_, i): Point => {
  const a = ((from + ((to - from) * i) / seg) * Math.PI) / 180;
  return [r * Math.cos(a), cy + r * Math.sin(a)];
});

export function motorolaV70(_lay?: unknown, state?: DeviceState): Doored {
  const [R, half, head] = [39 * MM, 32 * MM, V70_PIVOT];
  const low = 3;
  // the keypad's part: straight sides and a round foot, running up under the head
  const tongue: Point[] = [...arcOf(13, half, 180, 360, 12).map(([u, v]): Point => [u, 13 + (v - 13) * (13 / half)]), [half, head], [-half, head]];
  const face = 9;
  const keys: Piece[] = [
    ...bar("end", 102, 149, 6.6, low, -10), ...bar("send", 138, 149, 6.6, low, 10),
    ...[["1", "2", "3"], ["4", "5", "6"], ["7", "8", "9"], ["star", "0", "hash"]].flatMap((row, i) =>
      row.flatMap((name, j) => bar(name, [101, 121.5, 142][j], 167 + i * 12 + (j === 1 ? 1.5 : 0), 6.6, low, (j - 1) * 9))),
    // the key with two ends between them, up and down
    ...[["up", 144], ["down", 156]].map(([name, v]) => stud("nas-steel", 1.7, 1.1, 0.6, place(x(121), y(v as number), low), { weight: 0.6, press: { names: [name as string], travel: 0.5 } }, 20)),
    sheet("nas-steel", plate(-0.8, -3, 0.8, 3, 0.7), place(x(121), y(150), low + 0.3), { weight: 0.3, lift: 0 }),
    ...["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].flatMap((sign, i) => {
      const j = i % 3;
      return printed("case-ink", sign, 1.7, place(x([96, 118, 137][j]), y(160.5 + Math.floor(i / 3) * 12 + (j === 1 ? 1.5 : 0)), low + 0.05), { only: "mesh" });
    }),
    ...printed("case-ink", "V70", 2.6, place(0, y(214), low + 0.06), { weight: 0.18 }),
  ];
  // the cover, drawn as it stands open, above the head
  const tip = head + 68;
  const flap: Point[] = [
    ...arcOf(head, R - 0.4, 144, 36, 10),
    ...arcOf(tip - 13, half, 0, 180, 12).map(([u, v]): Point => [u, tip - 13 + (v - (tip - 13)) * (13 / half)]),
  ];
  const lid: Piece[] = [
    body("shell-silver", flap, low + 0.4, low + 5.2, { front: 1.6, back: 0.8 }, place(), { weight: 1.3 }),
    // the dome over the earpiece and its three slots
    solid("brushed-silver", layer(circle(13.5, 28, 0, tip - 16.5), low + 5, low + 6.4, [], [0, 1.2]), place(), { weight: 0.4 }),
    ...[-8.5, 0, 8.5].map((u, i) => sheet("hole", plate(u - 0.6, tip - 14 + (i === 1 ? -3 : -0.5), u + 0.6, tip - 8 + (i === 1 ? -3 : -0.5), 0.6), place(0, 0, low + 6.45), { weight: 0.3 })),
    ...[-2.2, 2.2].map((v) => stud("nas-steel", 1.9, 1.4, 0.8, place(0, head + R + 8 + v, low + 5.1), { weight: 0.5 }, 20)),
  ];
  const fixed: Piece[] = [
    body("shell-silver", tongue, -8, low, { front: 1.2, back: 3 }, place(), { weight: 1.6 }),
    body("shell-silver", circle(R, 48, 0, head), -9, face, { front: 1.2, back: 3 }, place(), { weight: 1.6 }),
    // the two bright rings and the round screen
    solid("nas-steel", layer(circle(R - 0.8, 64, 0, head), face - 0.2, face + 0.9, [circle(R - 3.6, 56, 0, head)], [0, 0.8]), place(), { weight: 0.8, line: layer(circle(R - 0.8, 32, 0, head), face - 0.2, face + 0.9, [circle(R - 3.6, 32, 0, head)]) }),
    solid("nas-silver", layer(circle(19, 64, 0, head), face - 0.2, face + 0.4, [circle(17.2, 56, 0, head)], [0, 0.4]), place(), { weight: 0, only: "mesh" }),
    sheet("black-glass", circle(17.2, 40, 0, y(98) - 0.2), facing.front(0, 0, face + 0.2), { tint: true, weight: 0.7 }),
    ...printed("console-white", "MOTOROLA", 2.3, place(x(121), y(80), face + 0.35), { wide: 17, weight: 0.16, only: "mesh" }),
    ...bar("soft-left", 104, 128, 7.4, face + 0.5, -28, "brushed-silver"), ...bar("menu", 121, 134, 7.4, face + 0.5, 0, "brushed-silver"), ...bar("soft-right", 138, 128, 7.4, face + 0.5, 28, "brushed-silver"),
    // the aerial behind the head's right shoulder, and the charger's socket in the foot
    body("shell-silver", plate(x(144), y(82), x(153), y(32), 2.4), -7, -2, { front: 2.2, back: 2.2 }, place(), { weight: 1 }),
    sheet("hole", plate(-4.5, -1.1, 4.5, 1.1, 0.8), facing.bottom(0, -0.02, -2.5), { weight: 0.4 }),
  ];
  const shut = moveAll(place(0, 2 * head, 0, 0, 0, 180), lid);
  if (!opens(state, "lid")) return { pieces: [...fixed, ...keys, ...shut] };
  return { pieces: [...fixed, ...keys], doors: [{ ...doorOf("v70", "lid", state, { pieces: shut }), pressed: state?.pressed }] };
}
