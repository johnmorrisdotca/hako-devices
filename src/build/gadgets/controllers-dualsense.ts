// The wireless controller of the white console of 2020 (CFI-ZCT1W): 160 mm across, 106 mm from its far edge to the ends of its grips and 66 mm through with its sticks, as its maker states it.
// The places and sizes on it are measured on photographs taken straight at its face and its back, which may only be looked at and measured. The curves through those places are our own, a few smooth
// ones, and the body is built along them the way the Dreamcast's controller is. How far the grips fall away is set against a CC0 photograph seen from the same side (Wikimedia Commons, DualSense Wireless
// Controller Cobalt Blue, by Sonson2); the other heights, the underside, how thick the far end is and how the shoulder keys and the triggers are rounded are estimates. It has no cord: only a socket in its far edge.
// No name and no mark on any side: the key in the middle is a plain one, and the four round keys carry their plain shapes.
import * as THREE from "three";
import { roundButton } from "../buttons.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import { swell } from "../shell.ts";
import { circle, facing, type Gadget, inset, moveAll, type Piece, type Point, place, pushed, roundRect, sheet, skin, solid, surface, turned } from "../solid.ts";
import { chain, cut, mended, outlineOf, type Post, posts, type Ring, type Shell, within, worked } from "./controller-shell.ts";
import { facingOut } from "./controllers.ts";
import { curveAt, ease, part } from "./controllers-gamecube.ts";
import { shapeKeys } from "./controllers-sony.ts";
import { seam } from "./parts.ts";
import { earphones } from "../bore.ts";

/**
 * The right half from above, the player towards +z, as a few curves: the places each passes [x, z] and the way it heads there in degrees (0 is across to the right, 90 towards the player). The far edge
 * as far as the touch pad's side, the outline round the wing and the outside of its grip to the end of the grip, and from there up the inside of the grip and along the arch to the middle.
 */
type Curve = Parameters<typeof posts>[0];
const FAR: Curve = [[0, -53, 0], [32.8, -52.6, 2]];
const WING: Curve = [[32.8, -52.6, 2], [50, -51.9, 5], [56.5, -50.6, 18], [63.5, -45, 60], [68.3, -34.9, 69], [73.6, -18.6, 76], [78.3, 3.3, 84], [80, 28, 90], [76.5, 44.5, 122], [64, 52.4, 168]];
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
/**
 * The underside along the middle, and under a wing and its grip, which hangs down to where the controller is thickest. Both runs end past the ends of the grips. At the far end the body is about as thick
 * under a wing as in the middle, because the triggers are let into its far corners and stand out of them only a little.
 */
const MIDDLE: readonly Point[] = [[-53, 32], [-40, 27], [-20, 25.5], [0, 27], [10, 34], [20, 39], [54, 40]];
const BACK: readonly Point[] = [[-53, 28], [-42, 25], [-30, 24.5], [-15, 23.5], [5, 19], [25, 10], [40, 3.6], [47, 2.75], [54, 5.4]];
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
/** The hollow a trigger stands in, let into the underside at the far corner of a wing: from where to where across, how far towards the player it goes, and how deep it is. Its walls are upright. */
const CAVE = [38.5, 61.5, -24, 6] as const;
interface Hull {
  /** The lower shell with the two hollows cut out of it, the hollows themselves, and the lower shell whole, for a drawing. */
  lower: THREE.BufferGeometry;
  hollows: THREE.BufferGeometry;
  whole: THREE.BufferGeometry;
  dark: THREE.BufferGeometry;
  wings: THREE.BufferGeometry[];
  /** The top of a wing and the underside as they are built, and where the far edge is at a place across. */
  over: (x: number, z: number) => number;
  under: (x: number, z: number) => number;
  far: (x: number) => number;
}
/**
 * The body as four parts that meet point for point: the lower shell, the dark middle part of the top, and the white shell of each wing. Each is drawn from above inside its own row of posts, and the
 * rows share their posts where two parts meet, along the outline and along the edge of the white shells. The hollows of the triggers are cut out of the lower shell along straight lines, and their
 * roofs and walls are a part of their own, which is dark. A drawing gets the lower shell whole.
 */
function hullOf(step: number, turn: number): Hull {
  const [far, wing, inner, edge] = [FAR, WING, INNER, SEAM].map((curve) => posts(curve, step, turn));
  const body = both([...far, ...wing.slice(1), ...inner.slice(1)]);
  const inBody = within(outlineOf(body));
  const rounded =
    (top: (x: number, z: number) => number): Shell =>
    (x, z) =>
      rim(x, z) + (top(x, z) - rim(x, z)) * swell(inBody(x, z), round(x, z));
  const under: Shell = (x, z) => rim(x, z) - (rim(x, z) - belly(x, z)) * swell(inBody(x, z), 12);
  /** The roof of a hollow lies as deep in the body as the hollow is deep, and comes to the rim at the far edge. */
  const roof: Shell = (x, z) => {
    const level = Math.min(under(x, z) + CAVE[3], rim(x, z) - 0.4);
    return level + (rim(x, z) - level) * (1 - part(inBody(x, z) / 0.5));
  };
  const made = (ring: readonly Post[], rings: readonly Ring[], grid: number, shell: Shell, up: 1 | -1) => {
    const { flat, lift, done } = worked(ring);
    lift(flat(rings, grid), shell, up);
    return done();
  };
  // where the edge of a white shell meets the outline, both parts have a sharp corner: every ring of points passes through the corner itself
  const pinned = (run: readonly Post[]): Post[] => run.map((post, i): Post => (i === 0 || i === run.length - 1 ? { at: post.at, way: [0, 0] } : post));
  const right: Post[] = [...pinned(wing), ...edge.slice(1, -1).reverse().map(({ at, way }): Post => ({ at, way: [-way[0], -way[1]] }))];
  const { flat, lift, wall, depth, done } = worked(body);
  const shapes = flat(UNDERS, 8);
  lift(shapes, under, -1);
  const whole = done();
  const cuts: Point[] = [];
  /** The underside with the hollow of one side cut out of it: what lies under the roof of the hollow, and the rest. */
  const hollowed = (those: readonly Point[][], side: 1 | -1) => {
    const across = (parts: readonly Point[][], x: number) => {
      const [before, after] = cut(parts, 0, side * x, cuts);
      return side > 0 ? [before, after] : [after, before];
    };
    const [beyond, near] = cut(those, 1, CAVE[2], cuts);
    const [inside, rest] = across(beyond, CAVE[0]);
    const [roofed, outer] = across(rest, CAVE[1]);
    return { roofed, rest: [...near, ...inside, ...outer] };
  };
  const first = hollowed(shapes, 1);
  const second = hollowed(first.rest, -1);
  // a cut that ends inside the shell or at its rim leaves a point on the side of a shape that was not cut: every shape gets those points
  const loose = [...cuts.filter(([x, z]) => Math.abs(depth(x, z)) < 1e-6), ...[-1, 1].flatMap((side): Point[] => [[side * CAVE[0], CAVE[2]], [side * CAVE[1], CAVE[2]]])].filter(
    (p, i, all) => all.findIndex((q) => q[0] === p[0] && q[1] === p[1]) === i,
  );
  const [rest, left, rightly] = [second.rest, second.roofed, first.roofed].map((part) => mended(part, loose));
  lift(rest, under, -1);
  const lower = done();
  for (const [side, roofed] of [[-1, left], [1, rightly]] as const) {
    lift(roofed, roof, -1);
    wall(chain(rest, 0, side * CAVE[0], -99, CAVE[2]), under, chain(roofed, 0, side * CAVE[0], -99, CAVE[2]), roof, [side, 0]);
    wall(chain(rest, 0, side * CAVE[1], -99, CAVE[2]), under, chain(roofed, 0, side * CAVE[1], -99, CAVE[2]), roof, [-side, 0]);
    const [from, to] = side > 0 ? [CAVE[0], CAVE[1]] : [-CAVE[1], -CAVE[0]];
    wall(chain(rest, 1, CAVE[2], from, to), under, chain(roofed, 1, CAVE[2], from, to), roof, [0, -1]);
  }
  const rear = [...far, ...wing.slice(1)].map((post) => post.at);
  return {
    lower,
    hollows: done(),
    whole,
    dark: made(both([...far.slice(0, -1), ...pinned(edge), ...inner.slice(1)]), TOPS, 6, rounded(darkTop), 1),
    wings: [right, right.map(({ at, way }): Post => ({ at: flip(at), way: flip(way) }))].map((ring) => made(ring, TOPS, 6, rounded(wingTop), 1)),
    over: rounded(wingTop),
    under,
    far: (x) => {
      const i = rear.findIndex((at, k) => k > 0 && at[0] >= Math.abs(x));
      return rear[i - 1][1] + ((Math.abs(x) - rear[i - 1][0]) / (rear[i][0] - rear[i - 1][0])) * (rear[i][1] - rear[i - 1][1]);
    },
  };
}
/** The body is worked out once: every state of the controller has the same one. */
const kept: { hull?: Hull; lay?: THREE.Matrix4 } = {};
const hull = (): Hull => {
  kept.hull ??= hullOf(3, 8);
  const { lower, hollows, whole, dark, wings } = kept.hull;
  return { ...kept.hull, lower: lower.clone(), hollows: hollows.clone(), whole: whole.clone(), dark: dark.clone(), wings: wings.map((wing) => wing.clone()) };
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

/** A height along a run of [place, height], as `curveAt` gives it, which may go under nothing. The run ends past the last place that is asked for. */
const through = (run: readonly Point[], along: number) => curveAt(run.map(([at, high]): Point => [at, high + 20]), along) - 20;
/** The two keys of a far corner are 50 mm from the middle. A key is taken at a few stations across it, closer together at its two ends, which are rounded: how far from its middle, and how much of the rounding is reached there. */
const CORNER = 50;
const stations = (half: number, soft: number): Point[] =>
  [-1, -0.65, -0.3, 0, 0, 0, 0.3, 0.65, 1].map((k, i): Point => [i === 4 ? 0 : Math.sign(i - 4) * (half - soft * (1 - Math.abs(k))), 1 - Math.sqrt(1 - k * k)]);

/**
 * A shoulder key, round the top of the far wall of a wing: its outline from the side as [how far in from the far edge, how far under the top of the wing], from under the edge of the white shell round
 * its back to its foot on the wall. It follows the far edge round the corner of the wing.
 */
const BUMPER: readonly Point[] = [[2, -1], [0, -1.15], [-1.6, -1.7], [-2.7, -2.9], [-3.2, -4.6], [-3.2, -7.5], [-2.9, -9.6], [-2.2, -10.6], [-1, -11], [2.2, -11]];
const bumper = (side: 1 | -1, shell: Hull): Piece => {
  const sections = stations(10.5, 1.5).map(([t, soft]) => {
    const [edge, level] = [shell.far(CORNER + t), shell.over(CORNER + t, shell.far(CORNER + t) + 2.5)];
    return BUMPER.map(([u, down]): Vec3 => [side * (CORNER + t), level - 6 + (down + 6) * (1 - 0.2 * soft), edge + (u < 0 ? u * (1 - 0.5 * soft) : u)]);
  });
  const at = facing.back(side * CORNER, shell.over(CORNER, shell.far(CORNER) + 2.5) - 6, shell.far(CORNER) + 2).multiply(place(0, 0, 0, -20, 0, 0));
  return facingOut(solid("plastic-black", skin(sections, 50), place(), { weight: 0.6, crease: 180, press: { names: [side < 0 ? "l1" : "r1"], travel: 1.2 } }), at);
};

/**
 * A trigger, in the hollow at the far corner of a wing. Its face begins on the far wall under the shoulder key, turns under with the body and ends in a crest, behind which it goes back into its hollow.
 * `ALONG` are the places along it: from -0.3 at its top over 0 at the rim and 1 where the far edge has turned under, to 2.17 at its end, 26 mm from the far edge. `PROUD` is how far its face stands out
 * of the body there. It hangs from its upper edge and turns into the body. Its upper end follows the far edge round the corner of the wing, its lower end is straight.
 */
const PROUD: readonly Point[] = [[-0.3, 2.2], [0, 2.5], [0.5, 2.8], [1, 3], [1.42, 3.4], [1.67, 2.4], [1.92, -0.5], [2.17, -5], [2.5, -5]];
const ALONG = [-0.3, 0, 0.167, 0.333, 0.5, 0.667, 0.833, 1, 1.14, 1.28, 1.42, 1.55, 1.67, 1.8, 1.92, 2.17];
const trigger = (side: 1 | -1, shell: Hull): Piece => {
  const edge = shell.far(CORNER);
  const sections = stations(9.5, 1.6).map(([t, soft]) => {
    const x = CORNER + t;
    const faces = ALONG.map((q): [Vec3, Vec3] => {
      const turn = (part(q) * Math.PI) / 2;
      const u = q <= 1 ? 12 * (1 - Math.cos(turn)) : 12 * q;
      const z = u + edge + (shell.far(x) - edge) * (1 - ease(part(u / 14)));
      const y = q <= 0 ? rim(x, z) - q * 15 : shell.under(x, z);
      const [out, into] = [through(PROUD, q) - 1.6 * soft, -2 - 5 * part(q / 0.25)];
      return [[side * x, y - Math.sin(turn) * out, z - Math.cos(turn) * out], [side * x, y - Math.sin(turn) * into, z - Math.cos(turn) * into]];
    });
    return [...faces.map(([outer]) => outer), ...faces.map(([, inner]) => inner).reverse()];
  });
  const at = facing.back(side * CORNER, rim(CORNER, edge) + 4.5, edge).multiply(place(0, 0, 0, 60, 0, 0));
  return facingOut(solid("plastic-black", skin(sections, 50), place(), { weight: 0.7, crease: 180, press: { names: [side < 0 ? "l2" : "r2"], travel: 7, tips: { at: [0, 0], towards: [0, -1], reach: 28 } } }), at);
};

/** The dark face the two keys of a far corner stand before, on the far wall of a wing: from under the edge of the white shell down to the rim, where the hollow begins. */
const backing = (side: 1 | -1, shell: Hull): Piece => {
  const across = Array.from({ length: 9 }, (_, k) => (side > 0 ? CAVE[0] : -CAVE[1]) + (k * (CAVE[1] - CAVE[0])) / 8);
  return solid("plastic-black", surface([1.7, 1.3, 0.8, 0.4, 0.15, 0.05, 0].map((d) => across.map((x): Vec3 => [x, shell.over(x, shell.far(x) + d) + (d > 0.6 ? 0.12 : 0), shell.far(x) + d - 0.3]))), place(), { weight: 0, only: "mesh" });
};

/** The dark opening a round key stands in, lying on the top of a wing. */
const well = (x: number, z: number, r: number): Piece => {
  const ring = [...circle(r, 24), circle(r, 24)[0]].map(([px, pz]): Vec3 => [x + px, wingTop(x + px, z + pz) + 0.1, z + pz]);
  return solid("hole", surface([ring.map((): Vec3 => [x, wingTop(x, z) + 0.1, z]), ring]), place(), { weight: 0, only: "mesh" });
};

/** The frame in which a thing lies on a table: the lowest line under it from its far end to its near end, found from its solids seen from the side, is laid on the table. */
const laid = (pieces: readonly Piece[]): THREE.Matrix4 => {
  const lowest = new Map<number, Point>();
  const at = new THREE.Vector3();
  for (const piece of pieces) {
    if (piece.is !== "solid") continue;
    const points = piece.mesh.getAttribute("position");
    for (let i = 0; i < points.count; i++) {
      at.fromBufferAttribute(points, i).applyMatrix4(piece.at);
      const slot = Math.round(at.z * 2);
      if ((lowest.get(slot)?.[1] ?? Number.POSITIVE_INFINITY) > at.y) lowest.set(slot, [at.z, at.y]);
    }
  }
  const under: Point[] = [];
  for (const p of [...lowest.values()].sort((a, b) => a[0] - b[0])) {
    while (under.length > 1 && (under[under.length - 1][0] - under[under.length - 2][0]) * (p[1] - under[under.length - 2][1]) <= (under[under.length - 1][1] - under[under.length - 2][1]) * (p[0] - under[under.length - 2][0])) under.pop();
    under.push(p);
  }
  const near = under.findIndex(([z]) => z > 0);
  const [[az, ay], [bz, by]] = [under[near - 1], under[near]];
  const lean = Math.atan2(by - ay, bz - az);
  return place(0, az * Math.sin(lean) - ay * Math.cos(lean), 0, (lean * 180) / Math.PI, 0, 0);
};

/** The controller as it lies on a table, on its two triggers and on the undersides of its grips: its face leans away from the player, by as much as follows from how deep the far end and the grips are made here. */
export function dualsense(): Gadget {
  const [white, dark, key]: Material[] = ["plastic-white", "matte-black", "plastic-black"];
  const shell = hull();
  const pieces: Piece[] = [
    solid(white, shell.lower, place(), { weight: 0, crease: 180, only: "mesh" }),
    solid(key, shell.hollows, place(), { weight: 0, crease: 180, only: "mesh" }),
    solid(white, shell.whole, place(), { weight: 1.3, crease: 180, only: "drawing" }),
    solid(dark, shell.dark, place(), { weight: 1.3, crease: 180 }),
    ...shell.wings.map((wing) => solid(white, wing, place(), { weight: 1.3, crease: 180 })),
    ...([-1, 1] as const).flatMap((side) => [backing(side, shell), bumper(side, shell), trigger(side, shell)]),
    // the touch pad, which goes down as one key, and the light beside it
    pushed(white, above(PAD).reverse(), 3.8, 0.8, facing.top(0, FACE - 4.1, 0), { weight: 0.8, crease: 180, press: { names: ["touchpad"], travel: 0.6 } }, 2),
    ...([-1, 1] as const).map((side) => solid("led-blue", stripOn(LIGHT.map(([x, z]): Point => [side * x, z]), 1), place(), { weight: 0 })),
    sheet("led-white", roundRect(9, 0.7, 0.3, 2), low(0, -24.6, 0.1), { weight: 0, lift: 0.05 }),
    ...stick(-1),
    ...stick(1),
    ...arrows(white, top(-49.5, -30.6)),
    ...[0, 1, 2, 3].map((k) => well(49.5 + 11.2 * Math.sin((k * Math.PI) / 2), -30.6 - 11.2 * Math.cos((k * Math.PI) / 2), 5.8)),
    ...shapeKeys(white, top(49.5, -30.6, -0.25), 11.2, 5.1, 2.4, true, "usb-white-shade").map((piece) => (piece.is === "solid" && piece.line ? { ...piece, plain: true } : piece)),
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
    earphones(sheet("hole", circle(1.75, 16), facing.front(0, rim(0, 10), 10), { weight: 0, lift: 0.22 })),
    ...[-5.6, 5.6].map((x) => sheet("pad-gold", roundRect(3, 1.2, 0.3, 1), facing.front(x, rim(0, 10), 10), { weight: 0, lift: 0.22, only: "mesh" })),
  ];
  kept.lay ??= laid(pieces);
  return { pieces: moveAll(kept.lay, pieces), prints: [] };
}
