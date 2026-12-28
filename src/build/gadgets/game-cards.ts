// Thin game cards, and the clear cartridge that stands among them in a photograph: flat cases (flat-shell.ts) standing with the label to the front.
import type { Material } from "../kit.ts";
import { bar, circle, facing, type Gadget, inset, type Piece, type Point, place, pushed, roundRect, sheet, solid, stud } from "../solid.ts";
import { flatCase, laid, layer, mirrored, onSide, plate, SKIN } from "./flat-shell.ts";
import { beachHuts, campFire, iceLolly, snowman, toadstools } from "./label-art-cards.ts";
import { times } from "./label-art-discs.ts";
import { seam } from "./parts.ts";

const moved = (points: readonly Point[], x: number, y: number): Point[] => points.map(([a, b]) => [a + x, b + y]);

/** The card of 1987, as thin as a bank card: white, with a black field and 38 contacts at the end that goes in. Measured on a photograph of the front; its back is an estimate. */
export function huCard(): Gadget {
  const [W, H, T] = [54, 84, 2];
  const h = T / 2;
  const mat: Material = "game-white";
  const black = plate(1.15, 51.1, 52.7, 82.4, [2.4, 0.3, 0.3, 2.4], 5);
  const front = (points: readonly Point[], material: Material, lift: number, weight = 0.5) => sheet(material, points, place(-W / 2, 0, h), { lift, weight });
  // two halves of nineteen, with a wider contact between them
  const pads = times(39, (k) => 3.1 + k * 1.24).filter((_, k) => k !== 19).map((x) => plate(x, 78, x + 0.74, 81.5));
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline: plate(0, 0, W, H, 1.8, 6), edge: 0.2 }),
      front(black, "card-ink", 0.04, 0.8),
      front(plate(1.3, 77.7, 52.5, 81.9), "card-ink-shade", 0.07, 0.3),
      ...pads.map((points) => front(points, "contact-gold", 0.1, 0)),
      front(plate(26.6, 77.5, 27.4, 82.2), "contact-gold", 0.1, 0),
      // the arrow of raised lines that says which way it goes in
      ...[0, 1, 2, 3].map((i) => seam([[19.4 + (i === 3 ? 2.6 : 0), 1.6 + i * 0.95], [33.6 - (i === 3 ? 2.6 : 0), 1.6 + i * 0.95]], 0.4, place(-W / 2, 0, h), { mat: "game-white-shade", weight: 0.25 })),
      seam([[19.4, 5], [26.5, 6.7], [33.6, 5]], 0.4, place(-W / 2, 0, h), { mat: "game-white-shade", weight: 0.25 }),
    ],
    sticker: beachHuts(48.6, 39.4, 1.2, laid(W, 27, 29, h, 0)),
    prints: [{ id: "sticker", at: [0, 29, h], turn: [0, 0, 0], w: 44, h: 34 }],
  };
}

/** The black card of 1985, 54 by 85.5 mm and 2 thick: the label above, and below it a flat field with 35 contacts in two rows, at the end that goes in. Traced from a public-domain photograph of its front; its back is plain. */
export function myCard(): Gadget {
  const [W, H, T] = [54, 85.5, 2];
  const h = T / 2;
  const front = (points: readonly Point[], material: Material, lift: number, weight = 0.5) => sheet(material, points, place(-W / 2, 0, h), { lift, weight });
  const pads = [{ many: 17, y: 11 }, { many: 18, y: 5 }].flatMap(({ many, y }) => times(many, (k) => {
    const x = W / 2 + (k - (many - 1) / 2) * 2.6;
    return plate(x - 0.75, y, x + 0.75, y + 4.2, 0.6, 3);
  }));
  return {
    pieces: [
      ...flatCase({ mat: "matte-black", wide: W, thick: T, outline: plate(0, 0, W, H, 2.4, 6), edge: 0.25 }),
      front(plate(2.6, 3.4, 51.4, 29.5, 1, 3), "card-ink", 0.04, 0.6),
      ...pads.map((points) => front(points, "contact-gold", 0.08, 0.2)),
    ],
    sticker: beachHuts(48, 49, 1.4, laid(W, 27, 57.5, h, 0)),
    prints: [{ id: "sticker", at: [0, 57.5, h], turn: [0, 0, 0], w: 44, h: 42 }],
  };
}

/** The card of the two-screen handhelds, 35 mm high with seventeen contacts in a ribbed bay on its back; `tab` is the ear of the later one, which keeps it out of the older machine. Measured on photographs of both sides. */
function twoScreenCard(mat: Material, shade: Material, tab: boolean, art: typeof snowman): Gadget {
  const [W, H, T] = [33, 35, 3.8];
  const h = T / 2;
  const ear: Point[] = tab ? [[W, 27.3], [W + 1.9, 28.7], ...plate(W, 27, W + 2, H, [0, 0.8, 0, 0], 3).slice(1, 5)] : plate(0, 0, W, H, [0, 1, 0, 0], 3).slice(1, 5);
  const outline: Point[] = [...plate(0, 0, W, H, [0.8, 0, 0, 0], 3).slice(0, 4), ...ear, ...plate(0, 0, W, H, [0, 0, 1, 0], 3).slice(2, 6), [0, 16.4], [1.2, 16.4], [1.2, 13.2], [0, 13.2], [0, 6.6], [0.7, 6], [0.7, 3.6], [1.2, 2.3], [2.3, 1.1], [3.6, 0.5], [4.6, 0]];
  const mid = tab ? (W + 2) / 2 : W / 2;
  const [x0, x1, y0, y1, cut] = [2.9, 30.3, 3.2, 32.8, 2.4];
  const paper: Point[] = [[x0 + cut, y0], ...plate(x0, y0, x1, y1, [0.9, 0.9, 0.9, 0], 4).slice(0, 15), [x0, y0 + cut]];
  const bay = plate(3.6, 0.9, 30.4, 9.6, 0.3, 1);
  const [cx, cy] = [(x0 + x1) / 2, (y0 + y1) / 2];
  const behind = (points: readonly Point[], material: Material, lift: number) => sheet(material, points, place(W - mid, 0, -h + SKIN, 0, 180, 0), { only: "mesh", weight: 0, lift });
  const pitch = 26.4 / 17;
  return {
    pieces: [
      ...flatCase({ mat, wide: 2 * mid, thick: T, outline, edge: 0.25, front: { holes: [inset(paper, -0.25)] }, back: { holes: [bay] } }),
      behind(mirrored(inset(bay, 0.1), W), "pcb-green", 0.03),
      ...times(17, (k) => behind(plate(2.9 + (k + 0.22) * pitch, 1.1, 2.9 + (k + 0.78) * pitch, 8.4), "contact-gold", 0.06)),
      ...times(18, (k) => solid(mat, layer(plate(W - 3.05 - k * pitch, 0.6, W - 2.75 - k * pitch, 8.2), -h, -h + SKIN + 0.02), place(-mid, 0, 0), { only: "mesh", weight: 0 })),
      sheet(shade, [[cx - 1.7, 2.3], [cx, 1], [cx + 1.7, 2.3]], place(-mid, 0, h), { weight: 0.3, lift: 0.03 }),
    ],
    sticker: art(moved(paper, -cx, -cy), laid(2 * mid, cx, cy, h)),
    prints: [{ id: "sticker", at: [cx - mid, cy, h], turn: [0, 0, 0], w: 22, h: 24 }],
  };
}

/** The small card of 2017, its contacts in five open lanes on its back. Measured on photographs of both sides. */
export function switchCard(): Gadget {
  const [W, H, T] = [21.5, 31, 3.3];
  const h = T / 2;
  const mat: Material = "card-ink";
  const field = plate(1.7, 3.8, 19.8, 28.7, 0.9, 4);
  const slit = plate(7.4, 29, 14.2, 29.6);
  // seen from behind, from the left: the lanes, each with two contacts
  const lanes = [[2.3, 4.6], [5.7, 7.9], [8.8, 11], [12, 14.2], [15.2, 18.7]].map(([a, b]) => plate(a, 0.9, b, 16.7, 0.3, 1));
  const behind = (points: readonly Point[], material: Material, lift: number) => sheet(material, points, place(W / 2, 0, -h + SKIN, 0, 180, 0), { only: "mesh", weight: 0, lift });
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline: [...plate(0, 0, W, H, [1.7, 1.7, 1.7, 0], 5).slice(0, 18), [0, 1.7], [0.5, 0.5], [1.7, 0]], edge: 0.3, front: { holes: [field, slit] }, back: { holes: lanes.map((points) => mirrored(points, W)) } }),
      sheet("hole", slit, place(-W / 2, 0, h), { only: "drawing", weight: 0.3 }),
      ...lanes.flatMap((points) => {
        const [a, b] = [Math.min(...points.map(([x]) => x)), Math.max(...points.map(([x]) => x))];
        const half = (b - a) / 2;
        return [behind(inset(points, 0.05), "pcb-green", 0.02), ...[a + half * 0.18, a + half * 1.12].map((x) => behind(plate(x, 1.5, x + half * 0.66, 13.4), "contact-gold", 0.05))];
      }),
      seam([[1.8, 17.7], [19.6, 17.7], [19.6, 28.2], [1.8, 28.2], [1.8, 17.7]], 0.25, place(W / 2, 0, -h, 0, 180, 0), { mat: "card-ink-shade", weight: 0, only: "mesh" }),
      behind(plate(7.1, 29, 13.9, 29.4), "card-ink-shade", SKIN + 0.02),
      behind(plate(0.05, 6.2, 1.2, 9.6, 0.2, 1), "card-ink-shade", SKIN + 0.02),
      sheet("card-ink-shade", [[8.9, 2.7], [10.75, 1.3], [12.6, 2.7]], place(-W / 2, 0, h), { weight: 0.3, lift: 0.03 }),
    ],
    sticker: iceLolly(17.7, 24.5, 0.8, laid(W, 10.75, 16.25, h)),
    prints: [{ id: "sticker", at: [0, 16.25, h], turn: [0, 0, 0], w: 14, h: 20 }],
  };
}

/** The clear cartridge of 1998: the case of the Game Boy's without its cut corner, a domed grip above, and the board seen inside. Measured on a photograph of the front; its back is an estimate. */
export function gameBoyColorCartridge(): Gadget {
  const [W, H, T] = [57, 65.5, 7.5];
  const h = T / 2;
  const mat: Material = "game-smoke";
  const [LOW, STEP] = [0.7, 10];
  const outline: Point[] = [[W - LOW, 0], [W - LOW, STEP], [W, STEP], ...times(5, (k): Point => [W - 2.4 + 2.4 * Math.cos((Math.PI * k) / 8), H - 3.4 + 2.4 * Math.sin((Math.PI * k) / 8)]), [W / 2 + 12, H - 0.25], [W / 2, H], [W / 2 - 12, H - 0.25], ...times(5, (k): Point => [2.4 - 2.4 * Math.sin((Math.PI * k) / 8), H - 3.4 + 2.4 * Math.cos((Math.PI * k) / 8)]), [0, STEP], [LOW, STEP], [LOW, 0]];
  const field = plate(6.7, 5.2, 50, 43.3, 1.4, 4);
  const at = (z: number) => place(-W / 2, 0, z);
  const grip: Piece[] = [1, -1].flatMap((side) => times(5, (i) => bar(mat, 0.7, 0.8, T - 1.6, 0.2, place(side * (W / 2 + 0.15), 48.6 + i * 1.7, 0), { weight: 0.3 })));
  const strips = (z: number, back: boolean) => times(32, (k) => sheet("contact-gold", plate(4.7 + k * 1.5, 0.9, 5.7 + k * 1.5, 8.6), back ? place(W / 2, 0, -z, 0, 180, 0) : at(z), { only: "mesh", weight: 0, lift: 0.02 }));
  return {
    pieces: [
      ...flatCase({ mat, wide: W, thick: T, outline, edge: 0.6, skin: 0.6, front: { holes: [field] } }),
      // the domed grip over the label, with its hollow
      pushed(mat, roundRect(48.5, 15.4, 2.6, 5), 1.5, 1, facing.front(0, 53.7, h), { weight: 0.7 }),
      ...[-2, -3.6, -5.2].map((y) => seam([[-14, y], [14, y]], 0.5, facing.front(0, 53.7, h + 1.5), { mat: "game-smoke-shade", weight: 0.3 })),
      ...grip,
      // the board and what is on it
      solid("pcb-green", layer(plate(3, 0.6, W - 3, 61.4, 0.6, 1), -0.5, 0.5), at(0), { only: "mesh", weight: 0 }),
      bar("card-ink", 13, 9, 1.4, 0.2, place(-9, 24, 1.1), { only: "mesh", weight: 0 }),
      bar("card-ink", 8, 7, 1.2, 0.2, place(-15, 53, 1), { only: "mesh", weight: 0 }),
      stud("hub-metal", 7, 1.6, 0.2, facing.front(9.8, 50.4, 0.5), { only: "mesh", weight: 0 }, 32),
      ...strips(0.5, false),
      ...strips(0.5, true),
      onSide("game-smoke-shade", W, T, 1, [[25.6, 3.4], [28.5, 1.5], [31.4, 3.4]], 0, 0.05, [], 0.3),
      sheet("hole", circle(1.7, 20), facing.back(0, 33, -h), { weight: 0, only: "mesh", lift: 0.02 }),
    ],
    sticker: campFire(42.8, 37.6, 1.2, laid(W, 28.35, 24.25, h, 0.6)),
    prints: [{ id: "sticker", at: [0, 24.25, h], turn: [0, 0, 0], w: 38, h: 33 }],
  };
}

export const GAME_CARDS: Readonly<Record<string, () => Gadget>> = {
  hucard: huCard,
  "sega-my-card": myCard,
  "nintendo-ds-game-card": () => twoScreenCard("card-coal", "card-ink-shade", false, toadstools),
  "nintendo-3ds-game-card": () => twoScreenCard("game-white", "game-white-shade", true, snowman),
  "nintendo-switch-game-card": switchCard,
  "game-boy-color-cartridge": gameBoyColorCartridge,
};
