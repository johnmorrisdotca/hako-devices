// The wireless controller of the white console of 2020 (CFI-ZCT1W): 160 mm across, 106 mm from its far edge to the ends of its grips and 66 mm through with its sticks, as its maker states it.
// The places and sizes on it are measured on photographs taken straight at its face and its back, which may only be looked at and measured. The curves through those places are our own, a few smooth
// ones, and the body is built along them the way the Dreamcast's controller is. How far the grips fall away is set against a CC0 photograph seen from the same side (Wikimedia Commons, DualSense Wireless
// Controller Cobalt Blue, by Sonson2); the other heights, the underside and the lean are estimates. It has no cord: only a socket in its far edge.
// No name and no mark on any side: the key in the middle is a plain one, and the four round keys carry their plain shapes.
import type * as THREE from "three";
import { roundButton } from "../buttons.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import { swell } from "../shell.ts";
import { circle, facing, type Gadget, inset, moveAll, type Piece, type Point, place, pushed, roundRect, sheet, solid, surface, turned } from "../solid.ts";
import { outlineOf, type Post, posts, type Ring, type Shell, within, worked } from "./controllers-dreamcast.ts";
import { curveAt, ease, part } from "./controllers-gamecube.ts";
import { shapeKeys } from "./controllers-sony.ts";
import { seam } from "./parts.ts";

/**
 * The right half from above, the player towards +z, as a few curves: the places each passes [x, z] and the way it heads there in degrees (0 is across to the right, 90 towards the player). The far edge
 * as far as the touch pad's side, the outline round the wing and the outside of its grip to the end of the grip, and from there up the inside of the grip and along the arch to the middle.
 */
type Curve = Parameters<typeof posts>[0];
const FAR: Curve = [[0, -53, 0], [32.8, -52.6, 2]];
const WING: Curve = [[32.8, -52.6, 2], [50, -51.9, 5], [55, -51, 16], [61, -45.4, 62], [66.2, -34.9, 67], [71.6, -18.6, 75], [76.5, 3.3, 80], [80, 30, 90], [76.5, 44.5, 122], [64, 52.4, 168]];
const INNER: Curve = [[64, 52.4, 168], [60, 53, 180], [56.3, 51.6, 235], [55.4, 50, 248], [41, 15, 248], [33.5, 9.6, 182], [0, 10, 180]];
/** The edge of the white shell of a wing, which lies over the dark middle part: along the side of the touch pad, round its corner and round the stick, and down the grip to its end. */
const SEAM: Curve = [[32.8, -52.6, 103], [27.2, -28.8, 103], [28.5, -25.7, 30], [33.6, -21.6, 42], [38.2, -16.4, 52], [44.6, -6.7, 64], [51.5, 11, 70], [57, 29.1, 74], [62, 43.5, 73], [64, 52.4, 80]];
const flip = ([x, z]: Point): Point => [-x, z];
/** Both halves of a row of posts that begins and ends on the middle. */
const both = (half: readonly Post[]): Post[] => [...half, ...half.slice(1, -1).reverse().map(({ at, way }) => ({ at: flip(at), way: flip(way) }))];
const EDGE: Point[] = posts(SEAM, 1.5, 5).map((post) => post.at);
/** How far a place is from the edge of the white shells. */
const fromEdge = (x: number, z: number) => {
  let near = Number.POSITIVE_INFINITY;
  for (let i = 0; i + 1 < EDGE.length; i++) {
    const [[px, pz], [qx, qz]] = [EDGE[i], EDGE[i + 1]];
    const t = part(((Math.abs(x) - px) * (qx - px) + (z - pz) * (qz - pz)) / ((qx - px) ** 2 + (qz - pz) ** 2));
    near = Math.min(near, Math.hypot(Math.abs(x) - px - t * (qx - px), z - pz - t * (qz - pz)));
  }
  return near;
};

/** The level of the face round the keys, over the lowest place of the body as it is described here, its face level. It is leant at the end, as it lies on a table. */
const FACE = 60;
/** The top before its edges are rounded: level round the keys, falling a little to the far edge and to the sides, and with the grips falling away towards their ends. */
const crown = (x: number, z: number) => FACE - 21 * part((z + 22) / 75) ** 2 - 1.6 * part((-38 - z) / 15) ** 2 - 2.5 * part((Math.abs(x) - 52) / 28) ** 2;
/** A white shell ends in a rounded lip 0.9 mm high; the dark part starts under that lip and sinks into a shallow valley between the wings. */
const wingTop = (x: number, z: number) => crown(x, z) - 0.9 * (1 - swell(fromEdge(x, z), 0.9));
const darkTop = (x: number, z: number) => crown(x, z) - 0.9 - 2.4 * ease(part(fromEdge(x, z) / 7));
/** The underside along the middle, and under a wing and its grip, which hangs down to where the controller is thickest. Both runs end past the ends of the grips. */
const MIDDLE: readonly Point[] = [[-53, 40], [-40, 35], [-20, 32], [0, 33], [10, 38], [20, 40], [54, 40]];
const BACK: readonly Point[] = [[-53, 32], [-35, 25.5], [-15, 23.5], [5, 19], [25, 10], [40, 3.6], [47, 2.75], [54, 5.4]];
const belly = (x: number, z: number) => curveAt(MIDDLE, z) + (curveAt(BACK, z) - curveAt(MIDDLE, z)) * ease(part((Math.abs(x) - 28) / 18));
/** How much a place belongs to a grip and not to the wing behind it or to the middle. */
const grip = (x: number, z: number) => ease(part((Math.abs(x) - 30) / 12)) * part((z + 5) / 30);
/**
 * The rim where the upper shells meet the lower one: half way down the side, and on a grip nearer its top, because a grip is widest high up and narrows into a deep belly. The top is rounded into the
 * rim tightly at the far edge, beside the keys and at the arch, and widely on the grips.
 */
const rim = (x: number, z: number) => crown(x, z) - 0.9 - (0.5 - 0.2 * grip(x, z)) * (crown(x, z) - 0.9 - belly(x, z));
const round = (x: number, z: number) => 2.5 + 1.5 * part((z + 20) / 15) + 9 * grip(x, z);

const TOPS: readonly Ring[] = [[0, 0, 1], [0.35, 0.05, 1], [1.1, 0.1, 1], [2.4, 0.15, 1], [4.2, 0.25, 1], [6.5, 0.4, 1], [10, 0.55, 1], [13, 0.8, 1]];
const UNDERS: readonly Ring[] = [[0, 0, 1], [0.5, 0.06, 1], [1.5, 0.14, 1], [3.2, 0.25, 1], [6, 0.4, 1], [10, 0.55, 1]];
/**
 * The body as four parts that meet point for point: the lower shell, the dark middle part of the top, and the white shell of each wing. Each is drawn from above inside its own row of posts, and the
 * rows share their posts where two parts meet, along the outline and along the edge of the white shells.
 */
function hullOf(step: number, turn: number): { lower: THREE.BufferGeometry; dark: THREE.BufferGeometry; wings: THREE.BufferGeometry[] } {
  const [far, wing, inner, edge] = [FAR, WING, INNER, SEAM].map((curve) => posts(curve, step, turn));
  const body = both([...far, ...wing.slice(1), ...inner.slice(1)]);
  const inBody = within(outlineOf(body));
  const rounded =
    (top: (x: number, z: number) => number): Shell =>
    (x, z) =>
      rim(x, z) + (top(x, z) - rim(x, z)) * swell(inBody(x, z), round(x, z));
  const under: Shell = (x, z) => rim(x, z) - (rim(x, z) - belly(x, z)) * swell(inBody(x, z), 12);
  const made = (ring: readonly Post[], rings: readonly Ring[], grid: number, shell: Shell, up: 1 | -1) => {
    const { flat, lift, done } = worked(ring);
    lift(flat(rings, grid), shell, up);
    return done();
  };
  // where the edge of a white shell meets the outline, both parts have a sharp corner: every ring of points passes through the corner itself
  const pinned = (run: readonly Post[]): Post[] => run.map((post, i): Post => (i === 0 || i === run.length - 1 ? { at: post.at, way: [0, 0] } : post));
  const right: Post[] = [...pinned(wing), ...edge.slice(1, -1).reverse().map(({ at, way }): Post => ({ at, way: [-way[0], -way[1]] }))];
  return {
    lower: made(body, UNDERS, 8, under, -1),
    dark: made(both([...far.slice(0, -1), ...pinned(edge), ...inner.slice(1)]), TOPS, 6, rounded(darkTop), 1),
    wings: [right, right.map(({ at, way }): Post => ({ at: flip(at), way: flip(way) }))].map((ring) => made(ring, TOPS, 6, rounded(wingTop), 1)),
  };
}
/** The body is worked out once: every state of the controller has the same one. */
const kept: { hull?: ReturnType<typeof hullOf> } = {};
const hull = () => {
  kept.hull ??= hullOf(3, 8);
  return { lower: kept.hull.lower.clone(), dark: kept.hull.dark.clone(), wings: kept.hull.wings.map((wing) => wing.clone()) };
};

type Frame = ReturnType<typeof place>;
const top = (x: number, z: number, lift = 0) => facing.top(x, wingTop(x, z) + lift, z);
const low = (x: number, z: number, lift = 0) => facing.top(x, darkTop(x, z) + lift, z);
/** A shape drawn from above, [x, z], as a shape on a face that looks up. */
const above = (points: readonly Point[]): Point[] => points.map(([x, z]): Point => [x, -z]);
/** A thin strip lying on the dark part through places [x, z], `wide` across. */
const stripOn = (points: readonly Point[], wide: number): THREE.BufferGeometry =>
  surface(
    [1, -1].map((side) =>
      points.map(([x, z], i): Vec3 => {
        const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
        const half = (side * wide) / 2 / Math.hypot(b[0] - a[0], b[1] - a[1]);
        const [px, pz] = [x - half * (b[1] - a[1]), z + half * (b[0] - a[0])];
        return [px, darkTop(px, pz) + 0.7, pz];
      }),
    ),
  );

/** The touch pad from above: it runs to the far edge, and its sides run in towards the player. Beside each side lies a strip of light. */
const PAD: Point[] = filleted([[-31.3, -53, 1.5], [31.3, -53, 1.5], [25.1, -26.3, 4.5], [-25.1, -26.3, 4.5]], 4);
const LIGHT: Point[] = [[32.05, -52.6], [26.45, -28.9], [26.9, -27.2]];

/** A stick: a low collar round its opening in the dark part, and in it a stem with a dished cap, which goes down when it is pressed. */
const stick = (side: 1 | -1): Piece[] => {
  const at = low(side * 25.6, -13.65);
  const press = { names: [side < 0 ? "l3" : "r3"], travel: 1 };
  return [
    turned("matte-black", [[11.4, -1.5], [11.4, 0.5], [10.9, 1.1], [10.4, 0.7], [10.4, -1.5]], at.clone().multiply(place(0, 0, 0, 90, 0, 0)), { weight: 0, only: "mesh" }, 32, 18),
    sheet("hole", circle(10.4, 24), at.clone().multiply(place(0, 0, -1)), { weight: 0, lift: 0, only: "mesh" }),
    turned("rubber", [[5.2, -1], [5.2, 9.2], [8.4, 10.7]], at.clone().multiply(place(0, 0, 0, 90, 0, 0)), { only: "mesh", press }, 20, 12),
    solid("rubber", roundButton(9.4, 4.2, { dome: -0.9, edge: 1.3 }), at.clone().multiply(place(0, 0, 10.7)), { weight: 0.8, press, line: roundButton(9.4, 4.2, { edge: 0.01, seg: 18 }) }),
    sheet("rubber", circle(9.4, 28), at.clone().multiply(place(0, 0, 10.7, 180, 0, 0)), { weight: 0, lift: 0, only: "mesh", press }),
  ];
};

/** The four keys of the direction pad, each with a round end and a point towards the middle, standing in its own opening. */
const arrows = (mat: Material, at: Frame): Piece[] =>
  (["up", "left", "down", "right"] as const).flatMap((name, i) => {
    const frame = at.clone().multiply(place(0, 0, 0, 0, 0, i * 90));
    const key = filleted([[4.2, 13, 3], [-4.2, 13, 3], [-4.2, 7.4, 1], [0, 3.4, 0.8], [4.2, 7.4, 1]], 3);
    return [
      sheet("hole", inset(key, -0.4), frame, { weight: 0, lift: 0.08, only: "mesh" }),
      pushed(mat, key, 1.8, 0.6, frame, { weight: 0.6, plain: true, press: { names: [name], travel: 1 } }, 2),
      seam([[-1.4, 10.2], [0, 11.6], [1.4, 10.2]], 0.4, frame.clone().multiply(place(0, 0, 1.86)), { mat: "usb-white-shade", weight: 0, only: "mesh", press: { names: [name], travel: 1 } }),
    ];
  });

/** The two keys at the far edge of a wing, seen from behind: the flat upper one, and under it the trigger, which hangs from its upper edge and turns into the body. */
const shoulder = (side: 1 | -1): Piece[] => {
  const under = facing.back(side * 48.5, FACE - 30.3, -39).multiply(place(0, 0, 0, 62, 0, 0));
  return [
    pushed("plastic-black", roundRect(20, 9, 3, 3), 4, 1.2, facing.back(side * 49, FACE - 5.6, -48.4).multiply(place(0, 0, 0, 0, side * -8, 0)), { weight: 0.6, crease: 180, press: { names: [side < 0 ? "l1" : "r1"], travel: 1.2 } }, 2),
    // the dark housing the trigger stands in
    pushed("matte-black", roundRect(31, 27, 9, 4), 8, 2, under.clone().multiply(place(0, 1.5, -5)), { weight: 0, only: "mesh" }, 2),
    pushed("plastic-black", roundRect(25, 22, 7, 4), 13, 5, under, { weight: 0.7, crease: 180, press: { names: [side < 0 ? "l2" : "r2"], travel: 7, tips: { at: [0, 11], towards: [0, -1], reach: 22 } } }, 2),
  ];
};

/** The controller as it lies on a table, on its two triggers and on the undersides of its grips: its face leans 6.9 degrees away from the player, which follows from how deep the triggers and the grips are made here. */
export function dualsense(): Gadget {
  const [white, dark, key]: Material[] = ["plastic-white", "matte-black", "plastic-black"];
  const shell = hull();
  const pieces: Piece[] = [
    solid(white, shell.lower, place(), { weight: 1.3, crease: 180 }),
    solid(dark, shell.dark, place(), { weight: 1.3, crease: 180 }),
    ...shell.wings.map((wing) => solid(white, wing, place(), { weight: 1.3, crease: 180 })),
    ...shoulder(-1),
    ...shoulder(1),
    // the touch pad, which goes down as one key, and the light beside it
    pushed(white, above(PAD).reverse(), 3.8, 0.8, facing.top(0, FACE - 4.1, 0), { weight: 0.8, crease: 180, press: { names: ["touchpad"], travel: 0.6 } }, 2),
    ...([-1, 1] as const).map((side) => solid("led-blue", stripOn(LIGHT.map(([x, z]): Point => [side * x, z]), 1), place(), { weight: 0 })),
    sheet("led-white", roundRect(9, 0.7, 0.3, 2), low(0, -24.6, 0.1), { weight: 0, lift: 0.05 }),
    ...stick(-1),
    ...stick(1),
    ...arrows(white, top(-49.5, -30.6)),
    ...shapeKeys(white, top(49.5, -30.6, -0.4), 11.2, 5.1, 2.4, true, "usb-white-shade").map((piece) => (piece.is === "solid" && piece.line ? { ...piece, plain: true } : piece)),
    ...([-1, 1] as const).map((side) => pushed(white, roundRect(3.6, 7.2, 1.8, 3), 1.2, 0.5, top(side * 36.8, -46.4).multiply(place(0, 0, 0, 0, 0, side * -13)), { weight: 0.5, plain: true, press: { names: [side < 0 ? "create" : "options"], travel: 0.8 } }, 2)),
    // the holes of the loudspeaker, the plain key in the middle, the key that mutes the microphone, and the microphone's hole
    ...[-21.7, -19.6].flatMap((z, row) => Array.from({ length: 5 - row }, (_, i) => sheet("hole", circle(0.7, 8), low((i - (4 - row) / 2) * 2.9, z), { weight: 0, lift: 0.06, only: "mesh" }))),
    pushed(key, roundRect(8.4, 5.8, 2.9, 3), 0.9, 0.4, low(0, -12.2), { weight: 0.5, plain: true, press: { names: ["home"], travel: 0.6 } }, 2),
    pushed(key, roundRect(7.8, 2.1, 1.05, 3), 0.7, 0.3, low(0, -2.2), { weight: 0.4, plain: true, press: { names: ["mute"], travel: 0.5 } }, 2),
    sheet("hole", circle(0.5, 8), low(0, 6.2), { weight: 0, lift: 0.06, only: "mesh" }),
    // the socket in the far edge, and at the player's end the socket for a headset between the contacts it is charged through
    sheet("stick-steel", roundRect(9.6, 3.8, 1.9, 3), facing.back(0, rim(0, -53), -53), { weight: 0, lift: 0.12, only: "mesh" }),
    sheet("hole", roundRect(8.4, 2.6, 1.3, 3), facing.back(0, rim(0, -53), -53), { weight: 0.3, lift: 0.2 }),
    sheet("hole", roundRect(17, 3.6, 1.2, 2), facing.front(0, rim(0, 10), 10), { weight: 0.3, lift: 0.15 }),
    sheet("stick-steel", circle(1.75, 12), facing.front(0, rim(0, 10), 10), { weight: 0, lift: 0.22, only: "mesh" }),
    ...[-5.6, 5.6].map((x) => sheet("pad-gold", roundRect(3, 1.2, 0.3, 1), facing.front(x, rim(0, 10), 10), { weight: 0, lift: 0.22, only: "mesh" })),
  ];
  return { pieces: moveAll(place(0, -10.48, 0, -6.9, 0, 0), pieces), prints: [] };
}
