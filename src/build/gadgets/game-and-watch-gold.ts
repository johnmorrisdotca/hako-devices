import type { Making } from "../doors.ts";
import { atDepth, circle, facing, inset, type Piece, type Point, roundRect, sheet, skin, solid } from "../solid.ts";
import { modeHole, modes, offset, pin, rim, roundKey, withBack } from "./game-and-watch-parts.ts";
import { badge, gameName, label } from "./game-and-watch-words.ts";

const gold = "watch-champagne";
const shell = "watch-wine";
const front = (x: number, y: number, out = 0) => facing.front(x, y, 4.85 + out);
const mount = roundRect(55, 43, 3.6, 3);

function display(four: boolean, lion = false): Piece[] {
  const opening = roundRect(46, 31, 1.8, 3);
  const edge = (by: number, z: number) => atDepth(inset(mount, by), z);
  const at = front(0, 36);
  const face = skin([
    edge(0, 0.9),
    edge(0.3, 1.3),
    edge(2.5, 2.7),
    edge(3.1, 2.9),
    atDepth(opening, 2.9),
  ], 45, [false, false]);
  const line = skin([edge(0, 0.9), edge(3.1, 2.9), atDepth(opening, 2.9)], 35, [false, false]);
  const pane = roundRect(43, 28, 1.2, 3);
  const picture = (x: number, y: number) => front(x, 36 + y, 1.82);
  return [
    solid(gold, face, at, { line, weight: 1.1 }),
    rim(shell, opening, pane, 2.95, at, 0.45, 1.7),
    sheet("phone-lcd", pane, front(0, 36, 1.7), { weight: 0.6, tint: true }),
    ...(lion
      ? [
          ...[-6, -3, 0, 3, 6].map((x) => sheet("watch-wine", roundRect(0.7, 18, 0.3, 1), picture(x, 0), { tint: true, weight: 0.3 })),
          ...[-9, 9].map((y) => sheet("watch-wine", roundRect(14, 0.9, 0.3, 1), picture(0, y), { tint: true, weight: 0.3 })),
          ...[-15, 15].map((x) => sheet("lcd-dark", roundRect(4, 8, 1.2, 2), picture(x, -3), { tint: true, weight: 0.3 })),
          sheet("lcd-dark", circle(4, 14), picture(0, -2), { tint: true }),
        ]
      : four
      ? [
          ...[-1, 1].flatMap((s) =>
            [-6, 5].map((y) =>
              sheet("watch-wine", [[-6, 0], [6, 0], [6, -4], [3, -4], [3, -2], [-6, -2]], picture(s * 14, y), {
                tint: true,
                group: "banks",
                weight: 0.25,
              }),
            ),
          ),
          ...[-8, 0, 8].map((x) =>
            sheet("watch-sea", [[-3, 0], [-1, 1], [2, 1], [3, 0], [0, -0.5]], picture(x, -1), {
              tint: true,
              group: "water",
              weight: 0,
            }),
          ),
          sheet("black-glass", roundRect(8, 1.6, 0.5, 1), picture(1, 4.5), { tint: true }),
        ]
      : [
          sheet("black-glass", [[-6, 0], [-5, 3], [-2, 5], [2, 5], [5, 3], [6, 0], [7, 0], [7, -1], [-7, -1], [-7, 0]], picture(-5, -7), { tint: true }),
          ...[-13, 3, 13].map((x, i) =>
            sheet("lcd-dark", roundRect(3, 6, 0.5, 1), picture(x, 8 - i * 4), {
              group: "drops",
              tint: true,
              weight: 0.3,
            }),
          ),
        ]),
  ];
}

const goldBody = (key: string, four: boolean, lion = false): Making => (_lay, state) => {
  const outline = roundRect(95, 63, 3, 4);
  const level = (z: number, by: number) => atDepth(inset(outline, by), z);
  const body = skin([
    level(-5.75, 1.6),
    level(-5.15, 0.6),
    level(-3.75, 0),
    level(3.8, 0),
    level(4.4, 0.25),
    level(4.85, 0.8),
  ], 40);
  const pins = [-20, -11.5];
  const controls = [-1, 1].flatMap((s) => {
    const x = s * 36;
    const side = s < 0 ? "left" : "right";
    return four
      ? [{ x, y: 22, name: `up-${side}` }, { x, y: 10, name: `down-${side}` }]
      : [{ x, y: 18, name: side }];
  });
  const radius = four ? 3.55 : 4.1;
  const holes = [
    offset(mount, 0, 4.5),
    ...controls.map(({ x, y }) => circle(radius + 1.65, 20, x, y - 31.5)),
    ...[2, 12.5, 23].map((x) => offset(modeHole, x, -21.5)),
    ...pins.map((x) => circle(1.1, 12, x, -21.5)),
  ];
  const pieces: Piece[] = [
    solid(shell, body, front(0, 31.5, -4.85), { weight: 1.8 }),
    rim(shell, roundRect(93, 61, 2.5, 3), roundRect(91, 59, 1.8, 3), 0.9, front(0, 31.5), 0.32),
    sheet(gold, roundRect(91, 59, 1.8, 3), front(0, 31.5), { holes, lift: 0.9, weight: 0.6 }),
    ...display(four, lion),
    ...controls.flatMap(({ x, y, name }) => roundKey(name, "watch-crimson", shell, radius, front(x, y))),
    ...modes("plastic-beige", shell, front(12.5, 10), 10.5),
    ...pins.flatMap((x, i) => pin(i === 0 ? "reset" : "alarm", shell, front(x, 10), 0.9)),
    ...badge(front(-36.5, 51.5, 0.95), 11.5),
    ...label("plastic-black", gameName(key), 2.8, front(35.5, 54.5, 0.95)),
    ...["GAME A", "GAME B", "TIME"].flatMap((word, i) => label("plastic-black", word, 1.5, front(2 + i * 10.5, 13.9, 0.95))),
    ...["ACL", "ALARM"].flatMap((word, i) => label("plastic-black", word, 1.4, front(pins[i], 13.4, 0.95))),
    ...(four ? [] : ["LEFT", "RIGHT"].flatMap((word, i) => label("plastic-black", word, 2, front(i ? 36 : -36, 26.5, 0.95)))),
  ];
  const back = facing.back(0, 31.5, -5.75);
  const screws: Point[] = [[-40, 25], [0, 25], [40, 25], [-40, -24], [0, -24], [40, -24]];
  return withBack({ pieces }, key, state, shell, back, screws, [34, 11], 21, 30);
};

export const GOLD_GADGETS: Record<string, Making> = {
  "game-and-watch-helmet-cn-07": goldBody("game-and-watch-helmet-cn-07", false),
  "game-and-watch-manhole-mh-06": goldBody("game-and-watch-manhole-mh-06", true),
  "game-and-watch-lion-ln-08": goldBody("game-and-watch-lion-ln-08", true, true),
};
