import type { Making } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Material } from "../kit.ts";
import {
  atDepth,
  bar,
  circle,
  facing,
  inset,
  type Piece,
  place,
  type Point,
  pushed,
  roundRect,
  sheet,
  skin,
  solid,
} from "../solid.ts";
import { type Action, modeHole, modes, offset, pin, rim, roundKey, scene, withBack } from "./game-and-watch-parts.ts";
import { gameName, label } from "./game-and-watch-words.ts";

// Seen from the right, the control deck drops towards the player. The two
// mouldings meet down the middle of the waist and continue around the back.
function cabinet(mat: Material): Piece[] {
  const side = filleted([
    [-55, 0, 2], [55, 0, 2], [55, 138, 1.8], [50, 145, 1.8],
    [6, 145, 1.8], [6, 68, 1.6], [14, 62, 1.8], [14, 50, 1.6],
    [8, 38, 1.8], [-9, 28, 1.8], [-53, 17, 1.6], [-55, 13, 1.4],
  ], 2);
  const halves = [-55, 0.3].map((x) =>
    pushed(mat, side, 54.7, 1.1, facing.right(x, 0, 0), { group: "case", weight: 1.4 }, 2),
  );
  return [
    ...halves,
    pushed("plastic-char", inset(side, 1.3), 1.4, 0.4, facing.right(-0.7, 0, 0), { only: "mesh" }, 1),
  ];
}

/** What the key on the right is called. */
const ACTION: Readonly<Record<Action, string>> = { jump: "JUMP", punch: "PUNCH", hit: "HIT", open: "OPEN", arms: "HIT" };

/** The game's name over the screen, the maker's under it, and the words of the deck. */
function words(key: string, action: Action): Piece[] {
  const name = gameName(key);
  const flat = (text: string, x: number, y: number, high: number) => label("plastic-white", text, high, deck(x, y).multiply(place(0, 0, 1.12)));
  return [
    ...label("plastic-white", name, name.length > 15 ? 4.6 : 7, facing.front(0, 139, 13.1)),
    ...label("plastic-white", "Nintendo", 4.4, facing.front(0, 73.6, 13.1)),
    ...flat("TABLE TOP", -29, 13, 3),
    ...["GAME A", "GAME B", "TIME"].flatMap((text, i) => flat(text, 13 + (i - 1) * 11, 7.6, 1.5)),
    ...flat("ACL", 0, -5, 1.3),
    ...flat("ALARM", 0, -14, 1.3),
    ...flat(ACTION[action], 29, -16.5, 2.4),
  ];
}

function hood(mat: Material, trim: Material, action: Action): Piece[] {
  const at = facing.front(0, 106, -6);
  const mouth = roundRect(91, 52, 1.4, 3);
  const glass = roundRect(77, 43, 1.4, 3);
  const roof = facing.top(0, 145, -25);
  const light = roundRect(80, 32, 1.4, 3);
  return [
    ...[-1, 1].map((s) =>
      bar(mat, 4.5, 78, 19, 1.5, place(s * 52.75, 106, 3.5), { weight: 1 }, 1),
    ),
    rim(trim, roundRect(101, 78, 2, 3), mouth, 19, at, 1.2),
    rim("plastic-gloss", mouth, glass, 1.2, at, 0.45),
    sheet("screen-glass", glass, at, { lift: 1.1, tint: true }),
    ...scene(action, facing.front(0, 106, -4.88)),
    rim(mat, roundRect(84, 36, 2, 3), light, 1.1, roof, 0.5),
    sheet("watch-frost", light, roof, { lift: 0.95 }),
    ...[73, 75].map((y) =>
      sheet("watch-satin", roundRect(94, 0.55, 0.25, 1), facing.front(0, y, 13), {
        group: "stripes",
        weight: 0.35,
      }),
    ),
  ];
}

const deck = (x: number, y: number) => place(0, 22.5, 31, -76, 0, 0).multiply(place(x, y));

function stick(trim: Material, four: boolean): Piece[] {
  const base = deck(-29, -5);
  const at = base.clone().multiply(place(0, 0, 0, 0, 0, four ? 0 : 90));
  const ring = (r: number, z: number) => atDepth(circle(r, 16), z);
  const shaft = skin([
    ring(3.1, 0), ring(3.1, 5.4), ring(3.4, 5.8), ring(4.1, 6),
    ring(4.5, 6.5), ring(4.5, 15.4), ring(4.2, 15.85), ring(3.8, 16),
    ring(2.6, 16), ring(2.2, 15.6), ring(2.2, 11),
  ], 45, [false, true]);
  const line = skin([ring(3.1, 0), ring(3.1, 6), ring(4.5, 6), ring(4.5, 16), ring(2.2, 16), ring(2.2, 11)]);
  return [
    rim(trim, circle(7.3, 20), circle(5.6, 20), 1.8, base, 0.55),
    sheet("hole", circle(5.6, 20), base, { only: "mesh" }),
    solid("watch-crimson", shaft, at, {
      line,
      weight: 0.85,
      press: { names: four ? ["up", "down", "left", "right"] : ["left", "right"], travel: 2.1, tilt: 0.13 },
    }),
  ];
}

function controls(trim: Material, action: Action): Piece[] {
  const plate = roundRect(108, 44, 2.8, 3);
  const face = roundRect(104, 40, 2, 3);
  const holes = [
    circle(7.3, 20, -29, -5),
    circle(8.45, 20, 29, -5),
    ...[2, 13, 24].map((x) => offset(modeHole, x, 13)),
    ...[-1, -10].map((y) => circle(1.1, 12, 0, y)),
  ];
  return [
    // The dark apron curls down from the leading edge of the deck.
    pushed(trim, filleted([
      [-56, 4, 1.6], [-51, 4, 1.2], [-50, 17, 1.4], [-51, 18.5, 0.8],
      [-54, 17.5, 1.2], [-56, 13, 1.7],
    ], 2), 108, 1.3, facing.right(-54, 0, 0), { weight: 1 }, 2),
    rim(trim, plate, face, 1.05, deck(0, 0), 0.5),
    sheet(trim, face, deck(0, 0), { holes, lift: 1.05, weight: 0.7 }),
    ...stick(trim, action === "jump"),
    ...roundKey(action, "watch-crimson", trim, 6.8, deck(29, -5)),
    ...modes("plastic-beige", trim, deck(13, 13), 11),
    ...pin("reset", trim, deck(0, -1), 1.05),
    ...pin("alarm", trim, deck(0, -10), 1.05),
  ];
}

const tabletop = (key: string, mat: Material, action: Action): Making => (_lay, state) => {
  const trim = action === "jump" ? "watch-cocoa" : "plastic-gloss";
  const pieces = [...cabinet(mat), ...hood(mat, trim, action), ...controls(trim, action), ...words(key, action)];
  const screws: Point[] = [[-44, 10], [0, 10], [44, 10], [-44, 123], [0, 123], [44, 123]];
  return withBack({ pieces }, key, state, mat, facing.back(0, 0, -55), screws, [0, 42], 58, 32);
};

export const TABLETOP_GADGETS: Record<string, Making> = {
  "game-and-watch-donkey-kong-jr-cj-71": tabletop("game-and-watch-donkey-kong-jr-cj-71", "watch-ivory", "jump"),
  "game-and-watch-popeye-pg-74": tabletop("game-and-watch-popeye-pg-74", "watch-emerald", "punch"),
  "game-and-watch-snoopy-sm-73": tabletop("game-and-watch-snoopy-sm-73", "watch-amber", "hit"),
  "game-and-watch-mario-s-cement-factory-cm-72": tabletop("game-and-watch-mario-s-cement-factory-cm-72", "watch-crimson", "open"),
};
