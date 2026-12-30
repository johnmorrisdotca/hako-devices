// The first Amazon Echo and the two full-size HomePods: speakers that are the same all the way round, each turned from its side profile.
import { port } from "../ports.ts";
import { mainsSocket } from "./parts.ts";
import { circle, facing, type Gadget, type Piece, place, type Point, sheet, torusRing, solid, turned } from "../solid.ts";

/** A tall black tube, its lower half full of small holes and a ring of light round the top. */
function echo(): Gadget {
  const r = 41.75;
  const pieces: Piece[] = [
    turned("tube-black", [[0, 0], [r - 2, 0], [r, 2], [r, 196], [r - 0.7, 197], [r - 0.7, 198.4], [r, 199.4], [r, 232], [r - 1.4, 234.2], [r - 3, 235], [0, 235]], place(), {}, 40, 24),
    solid("led-blue", torusRing(r - 4.2, 0.9, 40), place(0, 234.8, 0), { weight: 0.5 }),
    turned("matte-black", [[r - 5.5, 235], [r - 6, 235.8], [0, 235.8]], place(), { weight: 0.5 }, 36, 20),
  ];
  for (const x of [-9, 9]) pieces.push(turned("plastic-char", [[4.2, 0], [4.2, 1], [3.4, 1.6], [0, 1.6]], place(x, 235.6, 0), { press: { names: [x < 0 ? "mute" : "action"], travel: 0.6 }, weight: 0.4 }, 16, 12));
  // the holes of the speaker cover, set out round the lower part
  for (let row = 0; row < 11; row++) {
    for (let col = 0; col < 40; col++) {
      const a = (col + (row % 2) / 2) * Math.PI / 20;
      pieces.push(sheet("hole", circle(1.5, 6), place(Math.sin(a) * (r + 0.05), 20 + row * 8, Math.cos(a) * (r + 0.05), 0, a * 180 / Math.PI), { only: "mesh", weight: 0 }));
    }
  }
  pieces.push(...port("barrel", facing.back(0, 8, -r - 0.1)));
  return { pieces };
}

/** A rounded drum of woven mesh with a flat dark disc of glass on top. */
function homePod(height: number, second: boolean): () => Gadget {
  return () => {
    const profile: Point[] = [[0, 0], [52, 0], [61, 2], [68, 9], [70.6, 22], [71, height / 2], [70.6, height - 26], [68, height - 13], [60, height - 3.5], [50, height - 0.6], [46, height - 0.3]];
    const pieces: Piece[] = [
      turned("plastic-char", profile, place(), { plain: true }, 44, 28),
      turned("plastic-gloss", [[46, height - 0.3], [44, height], [0, height]], place(), { weight: 0.6 }, 36, 24),
    ];
    // the weave: small diamonds in rings round the drum
    for (let y = 18; y < height - 20; y += 7) {
      const odd = Math.round(y / 7) % 2;
      for (let col = 0; col < 48; col++) {
        const a = (col + odd / 2) * Math.PI / 24;
        pieces.push(sheet("leather-grey", circle(2.4, 4), place(Math.sin(a) * 71.05, y, Math.cos(a) * 71.05, 0, a * 180 / Math.PI), { only: "mesh", weight: 0 }));
      }
    }
    for (const x of [-14, 14]) pieces.push(sheet("plastic-mid-grey", circle(3.4, 4), facing.top(x, height + 0.1, 0), { weight: 0.3, lift: 0.05 }));
    // the mains lead leaves low down at the back: on the second a plug that pulls out, on the first a fixed one
    if (second) pieces.push(...mainsSocket(facing.back(0, 16, -70.4)));
    else pieces.push(turned("plastic-char", [[6, 0], [6, 3], [3.4, 6], [3.4, 8], [0, 8]], facing.back(0, 14, -69), { weight: 0.6 }, 16, 12));
    return { pieces };
  };
}

export const ROUND_SPEAKERS: Readonly<Record<string, () => Gadget>> = {
  "amazon-echo": echo,
  "homepod-1st-generation": homePod(172, false),
  "homepod-2nd-generation": homePod(168, true),
};
