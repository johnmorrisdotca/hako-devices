import { doorOf, type Making, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { bar, circle, facing, type Piece, place, type Point, rod, roundRect, sheet, stood } from "../solid.ts";
import { dpad, roundCross } from "./controllers.ts";
import { type Action, modes, offset, pin, rim, rocker, roundKey, scene, screw, withBack } from "./game-and-watch-parts.ts";
import { badge, gameName, label } from "./game-and-watch-words.ts";

const deck = (x: number, z: number, up = 0) => facing.top(x, 14 + up, z);
const black = "plastic-gloss";
const hinge = -70.5;

/** What the key on the right is called. */
const ACTION: Readonly<Record<Action, string>> = { jump: "JUMP", punch: "PUNCH", hit: "HIT", open: "OPEN", arms: "RIGHT" };

/** The words of the panel: the screen's kind, the keys' names and the maker's corner. */
function words(key: string, action: Action): Piece[] {
  const on = (text: string, x: number, z: number, high: number, up = 1.22, ink: Material = "plastic-black") => label(ink, text, high, deck(x, z, up));
  return [
    ...on("PANORAMA SCREEN", 0, 16, 2.6),
    ...on(action === "arms" ? "LEFT" : "CONTROLLER", -30, 22, 2, 1.24, "plastic-white"),
    ...on(ACTION[action], 30, 22, 2.2, 1.24, "plastic-white"),
    ...on(gameName(key), 0, 42, 2.2, 1.3, "plastic-white"),
    ...["GAME A", "GAME B", "TIME"].flatMap((text, i) => on(text, 18 + (i - 1) * 11.8, 49.5, 1.5)),
    ...on("ACL", 12, 69.5, 1.4),
    ...on("ALARM", 24, 69.5, 1.4),
    ...badge(deck(-35, 64, 1.22), 10),
    ...on("Nintendo", -19, 65, 3),
  ];
}

function controls(mat: Material, action: Action): Piece[] {
  // the Circus has a round key each side; the others a stick's work on the left and one key on the right
  const arms = action === "arms";
  const cross = action === "jump";
  const cut = cross ? roundCross(22, 9, 1, 2) : roundRect(23, 11, 2.3, 2);
  const holes = [
    arms ? circle(7.85, 20, -30, 9) : offset(cut, -31, 9),
    circle(7.85, 20, 30, 9),
  ];
  const well = roundRect(42, 15, 1.4, 2);
  const face = roundRect(89, 61, 1.5, 2);
  const panel: Point[] = [
    [-43, -13], [43, -13], [43, 11], [41, 13], [19, 13], [17, 10],
    [-17, 10], [-19, 13], [-41, 13], [-43, 11],
  ];
  return [
    rim(mat, roundRect(91, 63, 2, 2), face, 1.1, deck(0, 41), 0.4),
    sheet("watch-satin", face, deck(0, 41), {
      holes: [...holes, offset(well, 18, -14), ...[12, 24].map((x) => circle(1.1, 12, x, -25))],
      lift: 1.1,
      weight: 0.8,
    }),
    sheet(black, panel, deck(0, 32), {
      holes: [arms ? circle(7.85, 20, -30) : offset(cut, -31, 0), circle(7.85, 20, 30)],
      lift: 1.16,
      weight: 0.5,
    }),
    ...(arms
      ? roundKey("left", "watch-crimson", mat, 6.2, deck(-30, 32))
      : cross
      ? [
          rim(mat, cut, roundCross(20, 7, 0.7, 2), 1.3, deck(-31, 32), 0.35),
          ...dpad("watch-crimson", 19, 6, 2.8, deck(-31, 32), { gap: 0.5, travel: 0.85, edge: 0.6 }),
        ]
      : rocker("watch-crimson", mat, deck(-31, 32))),
    ...roundKey(arms ? "right" : action, "watch-crimson", mat, 6.2, deck(30, 32)),
    rim(mat, well, roundRect(37, 10, 1, 2), 1.15, deck(18, 55), 0.45),
    ...modes("plastic-beige", mat, deck(18, 55), 11.8),
    ...pin("reset", mat, deck(12, 66), 1.1),
    ...pin("alarm", mat, deck(24, 66), 1.1),
    ...scene(action, deck(0, 32, 1.2).multiply(place().makeScale(0.51, 0.51, 1))),
  ];
}

function lid(mat: Material, action: Action): Piece[] {
  const outer = roundRect(100, 67, 2.4, 3);
  const inside = roundRect(97, 64, 2, 3);
  const window = roundRect(84, 49, 1.8, 3);
  const display = roundRect(72, 44, 1.5, 3);
  const top = facing.top(0, 25, -36.5);
  const under = facing.bottom(0, 16, -36.5);
  return [
    stood(mat, outer, 9, 1.1, place(0, 16, -36.5), { weight: 1.7 }, 2),
    rim(mat, roundRect(87, 52, 2.2, 3), window, 1, top, 0.4),
    sheet("watch-frost", window, top, { lift: 0.82, weight: 0.7 }),
    bar(mat, 26, 8, 9, 1.3, place(0, 21, -0.5), { weight: 0.9 }, 1),
    rim(black, inside, display, 1.1, under, 0.45),
    sheet("screen-glass", display, under, { lift: 0.95, weight: 0.7, tint: true }),
    ...scene(action, facing.bottom(0, 14.96, -36.5)),
    ...[-1, 1].flatMap((s) => screw(facing.bottom(s * 45.5, 14.9, -7.5))),
    ...[-1, 1].map((s) => rod(mat, 2.8, 17, place(s * 41, 16, hinge, 0, 0, 90), { weight: 0.65 }, 16)),
  ];
}

const panorama = (key: string, mat: Material, action: Action): Making => (_lay, state) => {
  const mirror = roundRect(89, 54, 2.4, 3);
  const pieces: Piece[] = [
    stood(mat, roundRect(106, 153, 3, 3), 14, 1.3, place(), { weight: 1.6 }, 2),
    ...[-1, 1].flatMap((s) => [
      bar(black, 4.5, 23, 152, 1.2, place(s * 53, 11.5, 0), { weight: 1.1 }, 1),
      bar(mat, 4.2, 7, 76, 1, place(s * 48.5, 17, 38), { weight: 0.7 }, 1),
      bar(mat, 33, 7, 6, 1, place(s * 31, 17, 3), { weight: 0.8 }, 1),
    ]),
    bar(mat, 94, 5, 4.5, 1, place(0, 16, 73.5), { weight: 0.8 }, 1),
    rim(black, roundRect(99, 64, 2.8, 3), mirror, 0.75, deck(0, -35), 0.35),
    sheet("watch-mirror", mirror, deck(0, -35), { lift: 0.65, weight: 0.7 }),
    rod("plastic-char", 2, 65, place(0, 16, hinge, 0, 0, 90), { weight: 0.6 }, 16),
    ...Array.from({ length: 25 }, (_, i) =>
      rod("steel", 2.15, 0.55, place((i - 12) * 2.5, 16, hinge, 0, 0, 90), { only: "mesh" }, 10),
    ),
    ...controls(mat, action),
    ...words(key, action),
  ];
  const cover = lid(mat, action);
  const screws: Point[] = [[-44, -65], [0, -65], [44, -65], [-44, 65], [0, 65], [44, 65]];
  const machine = opens(state, "lid")
    ? { pieces, doors: [doorOf(key, "lid", state, { pieces: cover })] }
    : { pieces: [...pieces, ...cover] };
  return withBack(machine, key, state, mat, facing.bottom(0, 0, 0), screws, [36, -31], 24, 34);
};

export const PANORAMA_GADGETS: Record<string, Making> = {
  "game-and-watch-donkey-kong-jr-cj-93": panorama("game-and-watch-donkey-kong-jr-cj-93", "watch-ivory", "jump"),
  "game-and-watch-popeye-pg-92": panorama("game-and-watch-popeye-pg-92", "watch-emerald", "punch"),
  "game-and-watch-snoopy-sm-91": panorama("game-and-watch-snoopy-sm-91", "watch-amber", "hit"),
  "game-and-watch-donkey-kong-circus-mk-96": panorama("game-and-watch-donkey-kong-circus-mk-96", "watch-lilac", "arms"),
  "game-and-watch-mickey-mouse-dc-95": panorama("game-and-watch-mickey-mouse-dc-95", "watch-lilac", "arms"),
  "game-and-watch-mario-s-bombs-away-tb-94": panorama("game-and-watch-mario-s-bombs-away-tb-94", "console-scarlet", "arms"),
};
