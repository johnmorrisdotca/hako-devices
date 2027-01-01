import { openingsOf } from "../../moving.ts";
import { rock } from "../../screen/arcade.ts";
import { type Door, doorOf, type Making, opens } from "../doors.ts";
import { bar, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, stud } from "../solid.ts";
import { button, coinSlot, recess, tube, upright } from "./arcade.ts";
import { strokes } from "./calculator-parts.ts";
import { body, crossScrew } from "./pocket-parts.ts";
import { printed } from "./printed.ts";

const key = "atari-asteroids-arcade";
const black = "matte-black";
const steel = "brushed-silver";
const mesh = { only: "mesh" } as const;
const plain = { plain: true, weight: 0.7 };

// Estimated side view, from the foot up past the nose, throat and marquee.
const outline = [
  [267, 0, 8], [267, 86, 9], [350, 86, 10], [350, 812, 14],
  [420, 836, 20], [420, 930, 22], [170, 1000, 22], [42, 1490, 22],
  [249, 1586, 18], [208, 1813, 16], [-304, 1830, 14], [-420, 1640, 18], [-420, 0, 8],
] as const;

function marquee(): Piece[] {
  const rocks = [[-243, 42, 24], [-166, -60, 15], [190, 63, 19], [253, -37, 29]];
  return [
    bar("arcade-marquee", 564, 183, 4, 1.6, place(0, 0, 2), { tint: true }, 1),
    ...printed("lite-brite-yellow", "ASTEROIDS", 57, place(0, 0, 4.3), { wide: 417, weight: 0.14, colour: "#ffcb54" }),
    ...rocks.map(([x, y, r], i) => strokes("lite-brite-orange", [rock(x, y, r, i)], 3, place(0, 0, 4.3), { group: "rocks" })),
    ...[-1, 1].flatMap(sign => [
      bar("case-black", 583, 19, 9, 2, place(0, sign * 101, 4.5), plain, 1),
      ...[-246, 246].flatMap(x => crossScrew(place(x, sign * 101, 9), 4)),
    ]),
  ];
}

function controls(): Piece[] {
  const keys = ["left", "right", "hyperspace", "thrust", "fire"];
  return [
    bar("case-black", 573, 222, 4, 1.6, place(0, 0, 2), plain, 1),
    ...moveAll(place(0, 0, 4), [
      ...[-1, 1].flatMap(side => [
        ...[0, 1, 2].map(i => sheet("steel", roundRect(13, 79 - i * 16, 0), place(side * (232 - i * 29), -15 - 8 * i), mesh)),
        ...[-86, 86].flatMap(y => crossScrew(place(side * 267, y), 5)),
        ...button(side < 0 ? "start" : "p2-start", "lite-brite-red", 46 * side, 66, true, "wells"),
      ]),
      ...keys.flatMap((name, i) => {
        const x = [-147, -91, 0, 91, 147][i];
        const y = i === 2 ? -53 : -12;
        return [
          ...printed("plastic-white", name.toUpperCase(), 6, place(x, y + 27, 0.3), { wide: i === 2 ? 68 : 34, ...mesh }),
          ...button(name, "plastic-white", x, y, true, "wells"),
        ];
      }),
    ]),
  ];
}

function coinPanel(upper: boolean): Piece[] {
  const pieces: Piece[] = [
    pushed(steel, roundRect(319, 145, 6, 2), 7, 1.5, place(0, 0, -7), plain, 1),
    stud("steel", 12, 4, 0, place(130, 0), plain, 12),
    sheet("hole", roundRect(3, 14, 0), place(130, 0, 4), { tint: true }),
    bar("case-black", 28, 12, 7, 0, place(144, 0, -10.5), mesh),
  ];
  for (const x of [-73, 52]) {
    if (upper) {
      pieces.push(
        bar("case-black", 77, 61, 4, 1.8, place(x, 9, 2), plain, 1),
        ...coinSlot(place(x - 20, 9, 5), true),
        pushed("lite-brite-red", roundRect(31, 40, 3, 2), 9, 2, place(x + 11, 9, 2),
          { press: { names: [x < 0 ? "reject" : "p2-reject"], travel: 3 }, tint: true }, 1),
        bar("case-black", 66, 101, 74, 2, place(x, 0, -44), mesh, 1),
      );
    } else {
      pieces.push(
        body("steel", roundRect(68, 56, 5, 2), 0, 15, { holes: [roundRect(56, 41, 3, 2)], front: 2 },
          place(x, -12), plain),
        pushed("hole", roundRect(56, 41, 3, 2), 2, 0, place(x, -12), { tint: true, plain: true, weight: 0.6 }),
        bar("case-black", 53, 29, 3, 0, place(x, -7, 5.5, -8), mesh),
      );
    }
  }
  return pieces;
}

export const asteroids: Making = (_, state) => {
  const { sides, faces } = upright(640, outline, black);
  const [foot, step, front, lip, nose, deck, screen, throat, sign, roof, bevel, back, bottom] = faces;
  const window = roundRect(530, 395, 0);
  const cut = roundRect(324, 298, 8, 2);
  const pieces: Piece[] = [
    ...sides, foot.board("rubber"), step.board(black), lip.board(black), nose.board("plastic-gloss"),
    deck.board(black), screen.board(black, [window]), throat.board("console-coal"), sign.board(black),
    roof.board(black), bevel.board(black), back.board(black), bottom.board(black),
    ...moveAll(sign.frame, marquee()),
    ...moveAll(deck.frame, controls()),
    ...moveAll(screen.frame, [
      ...recess("arcade-brass", window, 344, 97),
      ...tube("vectors", 344, place(0, 0, -90)),
      sheet("smoked-glass", window, place(), mesh),
    ]),
    front.board(black, [cut.map(([x, y]): Point => [x, y + 548 - front.frame.elements[13]])]),
    body("steel", roundRect(364, 334, 16, 3), 0, 9, { holes: [cut], front: 3, steps: 2 }, place(0, 548, 344), plain),
    body("case-black", roundRect(342, 315, 10, 2), 0, 140, { holes: [cut] }, place(0, 548, 192), mesh),
    bar("console-coal", 342, 315, 5, 0, place(0, 548, 189.5), mesh),
    bar("case-black", 324, 3, 140, 0, place(0, 548, 262), mesh),
  ];
  const doors: Door[] = [];
  for (const [name, { hinge }] of Object.entries(openingsOf(key))) {
    const y = hinge.at[1];
    pieces.push(bar("steel", 9, 115, 10, 3, place(-163, y, 358), mesh, 1));
    const panel = moveAll(place(0, y, 358), coinPanel(name === "coin-door"));
    if (opens(state, name)) doors.push({ ...doorOf(key, name, state, { pieces: panel }), pressed: state?.pressed ?? [] });
    else pieces.push(...panel);
  }
  return { pieces, doors, compactNormals: true };
};
