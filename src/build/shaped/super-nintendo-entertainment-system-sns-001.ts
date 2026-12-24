// The Super Nintendo Entertainment System of 1991, the North American case (SNS-001): about 200 by 242 by 72 mm (wiki.retrotechcollection.com, "Super Famicom"). Its side outline and the places
// of its parts were judged by eye on public-domain photographs (Wikimedia Commons, Nintendo-Super-NES-Console-FL, -FR, -BL and -BR, by Evan-Amos) against that size. No name and no word on any side.
import { type DeskSpec, onFace, type Piece } from "../desk.ts";
import { filleted } from "../forms.ts";

const W = 200;
const FRONT = 121;
const BACK = -121;
/** The ribbed skirt the case stands on, the low deck at the front, the two rails that run back over it, and the top of the back half. */
const SKIRT = 10;
const DECK = 46;
const RAIL = 52;
const TOP = 72;

/** The case from the side: the low deck at the front, rolling up to the top over the back half. */
const body = filleted(
  [
    [FRONT, SKIRT],
    [FRONT, DECK, 4],
    [34, DECK, 12],
    [-2, TOP, 18],
    [BACK, TOP, 7],
    [BACK, SKIRT],
  ],
  5,
);
/** The middle of the top comes further forward and ends in a steeper slope: the door a cartridge goes through, a step proud of the top. */
const middle = filleted(
  [
    [31, SKIRT + 2],
    [31, RAIL],
    [18, TOP + 0.6, 4],
    [-56, TOP + 0.6],
    [-56, SKIRT + 2],
  ],
  4,
);
const rail = filleted(
  [
    [FRONT + 3, SKIRT + 1],
    [FRONT + 3, RAIL, 4],
    [24, RAIL],
    [24, SKIRT + 1],
  ],
  4,
);

const top = onFace("top", TOP + 0.6);
const deck = onFace("top", DECK);
const front = onFace("front", FRONT);
const nose = onFace("front", FRONT + 3);
const back = onFace("back", BACK);
const right = onFace("right", W / 2 - 3);
const left = onFace("left", -W / 2 + 3);

/** One rail: the purple slide at its far end, and at the front the socket a controller plugs into, under the seam. */
const side = (x: number): Piece[] => [
  { is: "side", mat: "plastic-light-grey", points: rail, x, w: 54, edge: 2.5, round: 3, smooth: true },
  { is: "block", mat: "slider-purple", x, z: 39, w: 50, d: 20, r: 3, y0: RAIL - 0.5, y1: RAIL + 4, fine: true },
  onFace("top", RAIL + 4).mark("dark", x, 39, 38, 8, { r: 4, mat: "slider-purple-dark" }),
  nose.mark("dark", x, 32, 53, 0.6, { mat: "grey-shade" }),
  nose.mark("shell", x, 22, 43, 13, { r: 6.5, mat: "grey-shade" }),
  nose.mark("slot", x - 7, 22, 19, 5.4, { r: 1.2, over: 1 }),
  nose.mark("slot", x + 11.5, 22, 12, 5.4, { r: 2.7, over: 1 }),
];

export const SUPER_NINTENDO_SNS_001: DeskSpec = {
  pieces: [
    // the skirt, with the gaps between its ribs on the two sides and the front
    { is: "block", mat: "plastic-light-grey", x: 0, z: 0, w: W - 6, d: FRONT - BACK - 6, r: 5, y0: 0, y1: SKIRT + 1 },
    right.mark("dark", 0, 4.6, 6, 7.4, { cols: 14, gap: 10, mat: "grey-shade" }),
    left.mark("dark", 0, 4.6, 6, 7.4, { cols: 14, gap: 10, mat: "grey-shade" }),
    onFace("front", FRONT - 3).mark("dark", 0, 4.6, 6, 7.4, { cols: 11, gap: 10, mat: "grey-shade" }),
    { is: "side", mat: "plastic-light-grey", points: body, w: W, edge: 4, round: 3, smooth: true },
    { is: "side", mat: "plastic-light-grey", points: middle, w: 136, edge: 1.2, round: 2, smooth: true },
    ...side(-45),
    ...side(45),
    // between the rails: the darker channel with the eject key in it
    deck.mark("panel", 0, 56, 35, 48, { mat: "grey-shade" }),
    { is: "block", mat: "grey-shade", x: 0, z: 58, w: 32, d: 30, r: 1.5, y0: DECK - 0.5, y1: DECK + 2.4, fine: true },
    // the front of the case itself: the seam, and the lamp at the left
    front.mark("dark", -86.5, 32, 26, 0.6, { mat: "grey-shade" }),
    front.mark("dark", 0, 32, 35, 0.6, { mat: "grey-shade" }),
    front.mark("dark", 86.5, 32, 26, 0.6, { mat: "grey-shade" }),
    front.mark("light", -87, 38, 2.6, 2.6, { mat: "led-red" }),
    onFace("right", W / 2).mark("dark", 0, 32, FRONT - BACK - 12, 0.6, { mat: "grey-shade" }),
    onFace("left", -W / 2).mark("dark", 0, 32, FRONT - BACK - 12, 0.6, { mat: "grey-shade" }),
    // the door on top: the slot a cartridge stands in, closed by its flap
    top.mark("dark", 0, -18, 106, 14, { r: 1, line: 0.5, mat: "grey-shade" }),
    top.mark("slot", 0, -18, 104, 1.2),
    // the back, as seen from behind: the row of vents, and the bay with the picture socket, the aerial socket, its channel switch and power
    back.mark("slot", 0, 49, 3, 22, { cols: 15, gap: 5.5 }),
    back.mark("dark", -52, 32, 90, 0.6, { mat: "grey-shade" }),
    back.mark("panel", 47, 21.5, 100, 20, { r: 1.5, mat: "grey-shade" }),
    back.mark("slot", 14, 22, 26, 9, { r: 1.5 }),
    back.round("metal", 42, 20, 8),
    back.round("slot", 42, 20, 3.6, { over: 1 }),
    back.mark("slot", 56, 19, 6, 3),
    back.round("slot", 80, 19, 8),
  ],
};
