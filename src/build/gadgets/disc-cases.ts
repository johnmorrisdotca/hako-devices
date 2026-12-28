// The cases discs are kept in, standing on their lower edge with the lid to the viewer: the CD's jewel case, its lid hinged at the left, its tray with a hub, and a booklet with a picture of our own.
import { type Doored, doorOf, type Making, opens } from "../doors.ts";
import type { DeviceState } from "../../moving.ts";
import type { Material } from "../kit.ts";
import { circle, type Piece, type Point, place, roundRect, sheet, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { disc, type Laying, label } from "./label-art.ts";
import { box, line, turn } from "./label-art-discs.ts";
import { seam } from "./parts.ts";
import { toothed } from "./tape-shell.ts";
import type { Label } from "../sticker.ts";

/** A guitar against a wall of evening colours: the booklet of the jewel case. */
function guitar(w: number, h: number, lay: Laying): Label {
  const [R, L, T] = [w / 2, -w / 2, h / 2];
  const band = (from: number, to: number): Point[] => box(L, from, R, to);
  const body = (grow: number): Point[][] => [disc(-10, -22, 27 + grow, 40), disc(5, 6, 19 + grow, 36)];
  const lean = (points: readonly Point[]): Point[] => turn(points, -38, 5, 6);
  return label(roundRect(w, h, 1.5, 4), ["#f0b545", "#e07a35", "#a93f4a", "#4a2754", "#c8862f", "#5a3418", "#f3e7c8", "#241008"], [
    { ink: 1, of: [band(-T, 22)] },
    { ink: 2, of: [band(-T, -10)] },
    { ink: 3, of: [band(-T, -38)] },
    { ink: 4, of: body(0) },
    { ink: 6, of: [disc(-3, -8, 8.5, 32)] },
    { ink: 7, of: [disc(-3, -8, 6.5, 32)] },
    { ink: 5, of: [lean(box(-4.5, 2, 4.5, 48)), lean(box(-6.5, 46, 6.5, 60))] },
    { ink: 7, of: [lean(box(-13, -42, 13, -36))] },
    { ink: 6, of: [-2.4, 0, 2.4].flatMap((dx) => line([lean([[dx, -38]])[0], lean([[dx, 52]])[0]], 0.45)) },
    { ink: 6, of: [50, 53.5, 57].flatMap((at) => [-8.4, 8.4].map((dx) => disc(...lean([[dx, at]])[0], 1.6, 10))) },
    { ink: 7, of: [...[[-40, 40], [-28, 47], [34, -4], [44, 30]].map(([x, y]) => disc(x, y, 0.9, 8))] },
  ], lay);
}

/** The jewel case of 1982: 142 by 125 by 10 millimetres. The disc goes in the well right of the ridged strip along the hinge. */
export function jewelCase(state?: DeviceState): Doored {
  const [W, H] = [142, 125];
  const at = place(-W / 2, 0, 0);
  // the middle of the disc, right of the strip along the hinge
  const [cx, cy] = [78, 62.5];
  const tray: Material = "plastic-char";
  const outline = plate(1, 1, W - 1, H - 1, 1.5, 3);
  const well: Point[] = circle(61, 72, cx, cy);
  const face = (points: readonly Point[], mat: Material, z: number, weight = 0.6): Piece => sheet(mat, points, place(-W / 2, 0, z), { lift: 0.02, weight, tint: true });
  const rule = (points: readonly Point[], z: number, width = 0.5, mat: Material = "plastic-grey", more = {}): Piece => seam(points, width, place(-W / 2, 0, z), { mat, weight: 0.3, ...more });
  /** A clear edge of the case from z0 to z1: in the mesh only, so that a drawing shows what lies behind it. */
  const rim = (z0: number, z1: number, x0 = 0): Piece => solid("clear", layer(plate(x0, 0, W, H, 2, 3), z0, z1, [plate(x0 + 1.4, 1.4, W - 1.4, H - 1.4, 1, 3)]), at, { only: "mesh", weight: 0 });
  const base: Piece[] = [
    solid("clear", layer(plate(0, 0, W, H, 2, 3), -5, -4), at, { only: "mesh", weight: 0 }),
    rim(-4, 0.8),
    // the black tray: a floor, and a face over it with the well of the disc and two places for fingers
    solid(tray, layer(outline, -4, -1.2), at, { weight: 1.2 }),
    solid(tray, layer(outline, -1.2, 0.4, [well]), at, { weight: 0.8 }),
    rule([...well, well[0]], 0.4, 0.6, "plastic-grey"),
    // the hub that holds the disc, with its teeth
    face(circle(16, 48, cx, cy), "matte-black", -1.2),
    solid(tray, layer(toothed(cx, cy, 7.4, 2.6, 12, 1.1), -1.2, 2), at, { weight: 0.6 }),
    face(circle(3.2, 24, cx, cy), "hole", 2),
    ...[0, 180].map((turned) => face(turn([[-9, 57], [-6, 52.5], [6, 52.5], [9, 57]], turned, cx, cy), "matte-black", -1.19, 0.4)),
    // the ridges of the strip along the hinge
    ...Array.from({ length: 30 }, (_, k) => rule([[3, 5 + k * 3.95], [13.4, 5 + k * 3.95]], 0.4, 0.9, "plastic-grey")),
    rule([[14.8, 1.5], [14.8, H - 1.5]], 0.4, 0.7),
    // where the hinge's two pins sit
    ...[3, H - 3].map((y) => solid("plastic-grey", layer(circle(1.6, 16, 3, y), 0.4, 3), at, { weight: 0.5 })),
  ];
  // the booklet lies inside the lid, its picture out and its pages in
  const booklet = { x: 17.5, y: 2.8, w: 120.5, h: 119.4 };
  const [bx, by] = [booklet.x + booklet.w / 2, booklet.y + booklet.h / 2];
  const out: Laying = (pieces) => pieces.map((piece) => ({ ...piece, at: place(bx - W / 2, by, 3.5).multiply(piece.at) }));
  const pages: Piece[] = [
    sheet("ink-paper", roundRect(booklet.w, booklet.h, 1.5, 4), place(bx - W / 2, by, 3.4, 0, 180, 0), { lift: 0, weight: 0.5, tint: true, colour: "#e6e2d6" }),
    ...Array.from({ length: 17 }, (_, k) => sheet("card-ash", plate(-48, 40 - k * 5.6, k % 4 === 3 ? 6 : 44 - ((k * 13) % 17), 42 - k * 5.6), place(bx - W / 2, by, 3.35, 0, 180, 0), { lift: 0, weight: 0, tint: true, only: "mesh" })),
  ];
  const art = guitar(booklet.w, booklet.h, out);
  const sticker: Label = { art: [...art.art, ...(pages as Label["art"])], plain: [...art.plain, pages[0] as Label["plain"][number]] };
  const lid: Piece[] = [
    solid("clear", layer(plate(0, 0, W, H, 2, 3), 4, 5), at, { only: "mesh", weight: 0 }),
    rim(0.9, 4),
    // the light that catches the edge of the clear lid
    ...[-1, 1].map((side) => rule([...plate(0.5, 0.5, W - 0.5, H - 0.5, 2, 3), [W - 0.5, 2.5]], side > 0 ? 4.98 : 0.95, 0.9, "pale-glass", { only: "mesh" })),
    // the lid's edge in a drawing, and the two tabs that hold the booklet
    rule([...plate(0.4, 0.4, W - 0.4, H - 0.4, 2, 3), [W - 0.4, 2.4]], 5, 0.5, "plastic-grey", { only: "drawing" }),
    rule([[16.2, 0.6], [16.2, H - 0.6]], 5, 0.5, "plastic-grey", { only: "drawing" }),
    ...[30, H - 30].map((y) => rule([[W - 1.4, y - 7], [W - 4.4, y - 6], [W - 4.4, y + 6], [W - 1.4, y + 7]], 5.02, 0.4, "pale-glass")),
  ];
  const prints = [{ id: "sticker", at: [bx - W / 2, by, 5.05] as [number, number, number], turn: [0, 0, 0] as [number, number, number], w: 100, h: 24 }];
  if (!opens(state, "lid")) return { pieces: [...base, ...lid], sticker, prints };
  const chosen = state?.sticker === "none" ? [] : (state?.sticker === "plain" ? sticker.plain.map((piece) => ({ ...piece, colour: state.stickerColour })) : sticker.art).map((piece) => ({ ...piece, sticker: true }));
  return { pieces: base, doors: [doorOf("cd-jewel-case", "lid", state, { pieces: [...lid, ...chosen] })] };
}

export const DISC_CASES: Readonly<Record<string, Making>> = {
  "cd-jewel-case": (_lay, state) => jewelCase(state),
};
