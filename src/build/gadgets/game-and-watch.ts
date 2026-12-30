// The Game & Watch wide screens, built from a row (gw-rows.ts): the case and its face plate, the screen in its raised mount, the keys, and on the back the screws, the wire stand and the battery door.
// Upright, the face forward. Places measured from a straight photograph of the front and one of the back.
import { type Mark, type Watch, WATCHES } from "../../gw-rows.ts";
import type { Material } from "../kit.ts";
import { atDepth, bar, circle, facing, type Gadget, inset, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid } from "../solid.ts";
import { badge, gameName, label, ruled } from "./game-and-watch-words.ts";
import { seam } from "./parts.ts";

const [W, D, H] = [112, 12, 66];

/** A mark of a screen picture as an outline. */
export const markShape = ([kind, , , , w, h]: Mark): Point[] => {
  if (kind === "box") return roundRect(w, h, Math.min(w, h) * 0.15, 2);
  if (kind === "peak") return [[-w / 2, -h / 2], [w / 2, -h / 2], [0, h / 2]];
  return Array.from({ length: 20 }, (_, i): Point => [(w / 2) * Math.cos((i * Math.PI) / 10), (h / 2) * Math.sin((i * Math.PI) / 10)]);
};

/** The new wide screens, numbered from 101, carry the maker's name under the screen. */
const later = (watch: Watch) => Number(watch.key.split("-").at(-1)) >= 100;

function screen(watch: Watch): Piece[] {
  const F = D / 2;
  const on = (u: number, v: number, out: number) => facing.front(u, H / 2 + v, F + out);
  return [
    pushed(watch.mount, roundRect(67, 43, 3, 4), 1, 0.5, on(1, 0, 0), { weight: 1.1 }),
    sheet(watch.trim, roundRect(58, 37, 2, 3), on(0.5, 1, 1.05), { weight: 0.6 }),
    sheet("lcd-grey", roundRect(55, 34, 1, 2), on(0.5, 1, 1.15), { weight: 0.8 }),
    ...watch.art.map((mark, i) => sheet(mark[1], markShape(mark), on(0.5 + mark[2], 1 + mark[3], 1.2 + i * 0.004), { weight: 0.2 })),
    // the game's name along the head of the frame, and the line along its foot
    ...ruled("plastic-black", gameName(watch.key), 1.7, 60, on(1, 20.3, 1.06)),
    ...ruled("plastic-black", later(watch) ? "Nintendo" : "WIDE SCREEN", 2.3, 60, on(1, -19.6, 1.06)),
  ];
}

function keys(watch: Watch): Piece[] {
  const F = D / 2;
  const on = (u: number, v: number, out = 0) => facing.front(u, H / 2 + v, F + out);
  const press = (name: string) => ({ weight: 0.8, group: "buttons", press: { names: [name], travel: 0.8 } });
  const big = (name: string, u: number, v: number, r: number): Piece[] => [
    sheet(watch.trim, circle(r + 1.3, 28), on(u, v, 0.05), { weight: 0.5 }),
    pushed(watch.button, circle(r, 28), 1.8, 0.6, on(u, v), press(name)),
  ];
  // the pale faces print their words and arrows dark
  const ink: Material = ["key-sky", "console-yellow", "console-gold", "plate-gold", "brushed-silver", "console-cream"].includes(watch.plate) ? "plastic-black" : "plastic-white";
  const arrow = (u: number, v: number, turn: number): Piece => sheet(ink === "plastic-black" ? ink : "plastic-light-grey", [[-2.4, -1.8], [2.4, 0], [-2.4, 1.8]], on(u, v, 0.1).multiply(place(0, 0, 0, 0, 0, turn)), { weight: 0.3 });
  const word = (text: string, u: number, v: number, high = 2): Piece[] => label(ink, text, high, on(u, v, 0.1));
  const modes = ["key-sky", "button-jade"].includes(watch.plate) ? ["ALARM", "TIME", "GAME"] : ["GAME A", "GAME B", "TIME"];
  // the one button on the right of a cross or a pair, and the word under it
  const one = (): Piece[] => [...big(watch.word!.toLowerCase(), 42, -10, 4.8), ...word(watch.word!, 42, -19)];
  const play: Piece[] =
    watch.keys === "cross"
      ? [...big("up", -43, -7, 2.7), ...big("down", -43, -18, 2.7), ...big("left", -48.5, -12.5, 2.7), ...big("right", -37.5, -12.5, 2.7), ...word("CONTROLLER", -42, -25), ...one()]
      : watch.keys === "pair"
        ? [sheet(watch.trim, roundRect(19, 10, 5, 6), on(-42.5, -10, 0.03), { weight: 0.5 }), ...big("left", -47, -10, 3.2), ...big("right", -38, -10, 3.2), ...word("CONTROL", -42.5, -19), ...one()]
        : watch.keys === "two"
      ? [...big("left", -42, -10, 4.8), ...big("right", 42, -10, 4.8), arrow(-46, -20, 180), ...word("LEFT", -39.5, -20), arrow(46, -20, 0), ...word("RIGHT", 38.5, -20)]
      : watch.keys === "four"
        ? [...big("up-left", -42, -6, 3.8), ...big("down-left", -42, -19, 3.8), ...big("up-right", 42, -6, 3.8), ...big("down-right", 42, -19, 3.8), arrow(-49, -1, -35), arrow(-49, -24, 215), arrow(49, -1, -145), arrow(49, -24, 35), ...(watch.key.includes("fire-attack") ? [-1, 1].flatMap((s) => [...word("HIT", s * 43, 0, 1.8), ...word("HIT", s * 43, -25, 1.8)]) : [])]
        : [...big("hit", -42, -13, 4.8), ...big("up", 42, -6, 3.8), ...big("down", 42, -19, 3.8), arrow(49, -2, 90), arrow(49, -24, -90), ...word("HIT", -42, -20.5), ...word("UP", 41, -0.6, 1.8), ...word("DOWN", 41, -25)];
  return [
    ...play,
    // game A, game B and time, with the two pin holes beside them
    ...[23, 17, 11].flatMap((v, i) => [
      pushed("plastic-mid-grey", roundRect(6.4, 3.6, 1.7, 3), 1.2, 0.4, on(38, v), press(["game-a", "game-b", "time"][i])),
      ...word(modes[i], 38, v - 3, 1.5),
    ]),
    ...[20, 14].map((v) => sheet("hole", circle(1.1, 10), on(45, v, 0.05), { weight: 0.3 })),
    ...word("ALARM", 46.5, 17.4, 1.1),
    ...word("ACL", 46.5, 11.4, 1.1),
  ];
}

function back(watch: Watch): Piece[] {
  const B = -D / 2;
  const at = (u: number, v: number, out = 0.05) => facing.back(0, 0, B - out).multiply(place(u, H / 2 + v, 0));
  const screws: Point[] = [[-33, 26], [1, 26], [32, 26], [-34, -18], [0, -25], [35, -19]];
  return [
    ...screws.flatMap(([u, v]) => [sheet("hole", circle(2.2, 14), at(u, v), { weight: 0.5 }), sheet("steel", circle(1.5, 12), at(u, v, 0.15), { weight: 0 }), sheet("hole", roundRect(2.2, 0.5, 0.2, 1), at(u, v, 0.2), { weight: 0, only: "mesh" })]),
    // the wire stand, folded into its slot
    sheet("hole", roundRect(25, 4, 1, 2), at(-18, -13), { weight: 0.4 }),
    sheet("hole", roundRect(11, 13, 2, 2), at(-28, -8), { weight: 0.4 }),
    sheet("steel", circle(3.6, 18), at(-28, -5, 0.3), { holes: [circle(2.3, 18)], weight: 0.6 }),
    bar("steel", 22, 1.3, 1.2, 0.5, at(-17, -12.6, 0.5), { weight: 0.5 }),
    // the maker's number behind its window, and the printed label
    sheet("plastic-white", roundRect(25, 4.6, 0.4, 1), at(27, -12), { weight: 0.5 }),
    ...[0, 1, 2, 3].map((i) => sheet("plastic-grey", roundRect(34 - (i % 2) * 6, 1.3, 0.3, 1), at(0, 17 - i * 3), { weight: 0 })),
    // the battery door at the corner
    seam([[41, -3], [41, 27], [55, 27]], 0.7, facing.back(0, H / 2, B - 0.05), { mat: "hole" }),
    seam([[41, -3], [55.5, -3]], 0.7, facing.back(0, H / 2, B - 0.05), { mat: "hole" }),
  ];
}

const watchBody = (watch: Watch): (() => Gadget) => () => {
  const outline = roundRect(W, H, 3.5, 4).map(([x, y]): Point => [x, y + H / 2]);
  const ring = (z: number, by: number) => atDepth(inset(outline, by), z);
  const F = D / 2;
  const front = (u: number, v: number, out = 0) => facing.front(u, H / 2 + v, F + out);
  return {
    pieces: [
      solid(watch.shell, skin([ring(-F, 1), ring(-F + 1, 0), ring(F - 1.2, 0), ring(F, 0.9)], 40), place(), { weight: 1.8 }),
      sheet(watch.plate, roundRect(W - 6, H - 6, 2, 3), front(0, 0), { weight: 0.8, lift: 0.03 }),
      ...(watch.stripes ? [-1, 1].flatMap((s) => [0, 1, 2, 3, 4].map((i) => sheet("console-silver", roundRect(17, 0.6, 0.2, 1), front(s * 43, -8 - i * 3.4, 0.06), { weight: 0.2 }))) : []),
      ...badge(front(-40, 20.5, 0.1), 13, watch.plate === "plastic-gloss" && watch.key.includes("fire-attack") ? "console-gold" : "plastic-light-grey"),
      ...(later(watch) ? [] : label(["plastic-gloss", "console-blue", "console-scarlet"].includes(watch.plate) ? "plastic-white" : "plastic-black", "Nintendo", 2.3, front(-40, 12.2, 0.1))),
      ...screen(watch),
      ...keys(watch),
      ...back(watch),
    ],
    prints: [{ id: "back", at: [0, H * 0.32, -F - 0.3], turn: [0, 180, 0], w: 40, h: 10 }],
  };
};

export const GAME_AND_WATCH_GADGETS: Readonly<Record<string, () => Gadget>> = Object.fromEntries(WATCHES.map((watch) => [watch.key, watchBody(watch)]));
