import { openingsOf } from "../../moving.ts";
import { type Door, doorOf, type Making, opens } from "../doors.ts";
import { bar, circle, facing, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, stud } from "../solid.ts";
import { button, coinSlot, recess, tube, upright, veneer } from "./arcade.ts";
import { body, crossScrew } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const key = "atari-pong-arcade";
const yellow = "arcade-ochre";
const wood = "walnut-veneer";
const black = "plastic-black";
const mesh = { only: "mesh" } as const;

// Estimated from the height of the wooden base and the front view of the deck.
const outline = [
  [305, 0, 8], [305, 565, 10], [105, 665, 12], [-12, 1246, 5],
  [-305, 1246, 5], [-305, 0, 8],
] as const;

function knob(): Piece[] {
  const teeth = circle(15, 64).map(([x, y], i): Point => i % 2 ? [x * 0.91, y * 0.91] : [x, y]);
  return [
    stud(black, 16, 4, 0.8, place(), { plain: true }, 18),
    pushed("plastic-gloss", teeth, 20, 0, place(0, 0, 4), mesh),
    stud(black, 15, 20, 0, place(0, 0, 4), { only: "drawing", plain: true }, 14),
    stud("brushed-silver", 13.6, 2, 0.7, place(0, 0, 24), { plain: true }, 16),
    sheet("hole", roundRect(2, 9, 0), place(0, 7, 26), { tint: true }),
  ];
}

function coinBox(): Piece[] {
  const chute = roundRect(29, 24, 2, 2);
  return moveAll(place(205, 404, 299), [
    bar("case-black", 94, 184, 4, 1.8, place(0, 0, 2), { plain: true }, 1),
    ...coinSlot(place(0, 40, 5), true),
    stud("steel", 9, 2, 0, place(0, -2, 4), { plain: true }, 14),
    sheet("hole", roundRect(2, 11, 0), place(0, -2, 5.94), mesh),
    body("steel", roundRect(36, 32, 3, 2), 4, 6, { holes: [chute], front: 0.8 }, place(0, -57), { plain: true }),
    sheet("hole", chute, place(0, -57, 4), { tint: true }),
    ...[-36, 36].flatMap(x => [-80, 80].flatMap(y => crossScrew(place(x, y, 4), 4))),
  ]);
}

export const pong: Making = (_, state) => {
  const { sides, faces: [base, deck, front, , back, bottom] } = upright(644, outline, wood);
  const window: Point[] = [[179, -161], [225, 161], [-225, 161], [-179, -161]];
  const cut = window.map(([x, y]): Point => [x, y - 45]);
  const pieces: Piece[] = [
    ...sides, base.board(wood), deck.board(yellow), front.board(yellow, [cut]), back.board(wood), bottom.board(black),
    bar(black, 600, 6, 280, 0, place(0, 1243, -158), mesh),
    bar(black, 660, 24, 334, 4, place(0, 1258, -138), { weight: 1.4 }, 2),
    ...moveAll(base.frame, veneer(596, base.length / 2 - 3)),
    ...moveAll(back.frame, veneer(596, back.length / 2 - 3)),
    ...[-1, 1].flatMap(sign => {
      const side = sign > 0 ? facing.right : facing.left;
      const grain = veneer(586, 606, x => {
        const z = -sign * x;
        return Math.min(1246, z < 105 ? 665 + (105 - z) * 581 / 117 : 665 - (z - 105) / 2) - 643;
      });
      return moveAll(side(322 * sign, 623, 0), grain);
    }),
    ...moveAll(front.frame, [
      ...printed("facet-black", "PONG", 85, place(0, 202, 0.4), { wide: 302, weight: 0.16 }),
      ...moveAll(place(0, -45), [
        ...recess("console-coal", window, 260, 76),
        ...tube("bats", 260, place(0, 0, -69)),
        sheet("smoked-glass", window, place(), mesh),
      ]),
      ...[-279, 279].flatMap(x => crossScrew(place(x, 0), 5)),
    ]),
    ...coinBox(),
  ];
  const doors: Door[] = [];
  const plate = place(0, 615, 205, -Math.atan(2) * 180 / Math.PI).multiply(place(0, 0, -2));
  pieces.push(...moveAll(plate, [
    bar("brushed-silver", 514, 140, 4, 1.7, place(0, 0, -2), { weight: 0.8, tint: true, plain: true }, 1),
    ...button("start", "lite-brite-yellow", 0, 41, true),
    ...[-246, 246].flatMap(x => [-59, 59].flatMap(y => [
      ...crossScrew(place(x, y), 5),
      sheet("hole", circle(5, 8), place(x, y), { only: "drawing", plain: true, weight: 0, group: "screws" }),
    ])),
    ...[-176, 176].map(x => stud("steel", 18, 2, 0, place(x, 0), mesh, 20)),
  ]));
  for (const [name, { hinge }] of Object.entries(openingsOf(key))) {
    const grip = moveAll(plate.clone().multiply(place(hinge.at[0], 0, 2)), knob());
    if (opens(state, name)) doors.push(doorOf(key, name, state, { pieces: grip }));
    else pieces.push(...grip);
  }
  return { pieces, doors, compactNormals: true };
};
