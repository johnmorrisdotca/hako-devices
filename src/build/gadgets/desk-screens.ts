// Screens for a computer desk: two that curve, a flat one, a beige picture tube, the arms that hold screens and the light bar on top of one. Our own designs of ordinary kinds, for no maker in
// particular. Millimetres: x across from the middle, y up from the desk, z towards the reader.
import * as THREE from "three";
import { cut, type Frame, on, upTo } from "../clock/parts.ts";
import type { Making } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { port } from "../ports.ts";
import { bar, facing, lit, type Piece, place, type Point, pushed, rod, roundRect, sheet, skin, solid, type SolidOptions, stood, stud, turned, wire } from "../solid.ts";
import { printed } from "./printed.ts";
import { chip, louvres, lying, quiet } from "./projector-parts.ts";

/** How a screen bends: a point `along` its arc and `out` before its glass, for a screen whose eye is `r` away. A flat one has no `r`. */
const bend = (r: number) => (along: number, y: number, out: number): Vec3 => {
  if (!Number.isFinite(r)) return [along, y, out];
  const a = along / r;
  return [(r - out) * Math.sin(a), y, r - (r - out) * Math.cos(a)];
};

/** A slab that bends with the screen: from `x0` to `x1` along the arc, `y0` to `y1` up, between two depths, its edges eased by `ease`. */
function curved(mat: Material, r: number, [x0, x1]: Point, [y0, y1]: Point, [z0, z1]: Point, ease: number, at: Frame, more: SolidOptions = {}, steps = 20): Solid2 {
  const to = bend(r);
  const e = Math.min(ease, (z1 - z0) / 2 - 0.01, (y1 - y0) / 2 - 0.01);
  const plan = roundRect(z1 - z0, y1 - y0, e, 2).map(([z, y]): Point => [z + (z0 + z1) / 2, y + (y0 + y1) / 2]);
  const wide = Number.isFinite(r) ? steps : 1;
  const sections = upTo(wide + 1).map((k) => { const x = x0 + ((x1 - x0) * k) / wide; return plan.map(([z, y]) => to(x, y, z)); });
  return solid(mat, skin(sections, 35), at, { weight: 1.6, ...more });
}
type Solid2 = ReturnType<typeof solid>;

/** A screen's picture on its glass, bent as the glass is. The picture's own proportions are along the arc. */
function picture(w: number, h: number, r: number, at: Frame): Piece {
  if (!Number.isFinite(r)) return lit(w, h, at);
  const g = new THREE.PlaneGeometry(w, h, 36, 1);
  const p = g.getAttribute("position");
  const to = bend(r);
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...to(p.getX(i), p.getY(i), 0));
  g.computeVertexNormals();
  return lit(w, h, at, { face: g });
}

/** An outline with points along its long sides, so that a bend can carry them. */
const flowing = (outline: readonly Point[]): Point[] =>
  outline.flatMap((p, k): Point[] => {
    const q = outline[(k + 1) % outline.length]!;
    const parts = Math.abs(q[0] - p[0]) > Math.abs(q[1] - p[1]) && outline.length > 8 && Math.abs(q[0] - p[0]) > longest(outline) / 2 ? 12 : 1;
    return upTo(parts).map((i): Point => [p[0] + ((q[0] - p[0]) * i) / parts, p[1] + ((q[1] - p[1]) * i) / parts]);
  });
const longest = (outline: readonly Point[]) => Math.max(...outline.map((p, k) => Math.hypot(outline[(k + 1) % outline.length]![0] - p[0], outline[(k + 1) % outline.length]![1] - p[1])));

interface Screen { w: number; h: number; r: number; edge: number; chin: number; middle: number; ring?: boolean }

/** A thin screen about its middle, its glass at z = 0 of its frame: the shell, the black edge, the picture, the hump behind with its sockets and the four screw holes of an arm. */
function panel({ w, h, r, edge, chin, ring }: Screen, at: Frame): Piece[] {
  const [half, low, high] = [w / 2 + edge, -h / 2 - chin, h / 2 + edge];
  const lift = (high + low) / 2;
  const hump = (back: number, wide: number, tall: number): Vec3[] => flowing(roundRect(wide, tall, Math.min(26, tall / 3), 4)).map(([x, y]) => bend(r)(x, y + lift, back));
  const rear = (x: number, y: number, z: number) => at.clone().multiply(place(x, y, z, 0, 180, 0));
  const behind = -56;
  return [
    curved("monitor-shell", r, [-half, half], [low, high], [-14, 1.4], 3, at, { weight: 2 }), curved("black-glass", r, [-half + 1.4, half - 1.4], [-h / 2 - 5, high - 1.4], [0, 1.7], 0.3, at, Number.isFinite(r) ? { only: "mesh" } : { weight: 0.5 }), picture(w, h, r, on(at, 0, 0, Number.isFinite(r) ? 2.4 : 1.9)),
    solid("monitor-shell", skin([...[0.02, 0.2, 0.42].map((k) => hump(-12, w * k, h * k * 1.19)), hump(-12, w * 0.62, h * 0.74), hump(-34, w * 0.56, h * 0.66), hump(behind + 6, w * 0.4, h * 0.5), flowing(roundRect(w * 0.36, h * 0.44, 22, 4)).map(([x, y]): Vec3 => [x, y + lift, behind])], 30), at, { weight: 1.4 }),
    ...louvres("monitor-shell", w * 0.24, 22, 5, rear(0, lift + h * 0.16, behind), { out: 3 }), ...[-50, 50].flatMap((x) => [-50, 50].map((y) => sheet("hole", roundRect(6, 6, 3, 2), rear(x, lift - 12 + y, behind), { weight: 0.3, lift: 0.2 }))),
    // the shelf of the sockets, which look down
    ...([["hdmi", -58], ["hdmi", -34], ["displayport", -8], ["usb-a", 18], ["usb-a", 38]] as const).flatMap(([kind, x]) => port(kind, at.clone().multiply(place(x, lift - h * 0.235, behind + 16, 90, 0, 0)))),
    sheet("led-white", roundRect(5, 1.4, 0.6, 2), on(at, w * 0.44, 0, 0).multiply(place(0, -h / 2 - chin / 2 - 1, 0)).multiply(place(0, 0, Number.isFinite(r) ? bend(r)(w * 0.44, 0, 1.8)[2] : 1.8)), { weight: 0.3, tint: true }), ...[-1, 0, 1].map((k) => chip("plastic-black", roundRect(12, 4, 1.6, 2), 2, 0.5, at.clone().multiply(place(w * 0.3 + 18 * k, low - 1.4, (Number.isFinite(r) ? bend(r)(w * 0.3, 0, 0)[2] : 0) - 8, 90, 0, 0)), { only: "mesh" })),
    ...(ring ? [solid("monitor-ring", new THREE.TorusGeometry(66, 3.4, 8, 64).toNonIndexed(), at.clone().multiply(place(0, lift, behind)), { weight: 0.8, tint: true })] : []),
  ];
}

/** The stand of a desk screen: a foot, a post that the head slides on, and the joint behind the screen. */
function stand(middle: number, foot: "plate" | "legs", z: number): Piece[] {
  const post = middle + 60;
  return [
    ...(foot === "plate" ? [stood("monitor-stand", roundRect(250, 200, 12, 5), 9, 2.4, place(0, 0, z + 20), { weight: 1.6 })] : [-1, 1].map((k) => stood("monitor-stand", [[-14 * 1, -14], [14, -14], [k * 190 + 10, -190], [k * 190 - 10, -196]].map(([x, y]): Point => [x, y + 40]).sort((a, b) => Math.atan2(a[1] + 60, a[0] - k * 80) - Math.atan2(b[1] + 60, b[0] - k * 80)), 12, 3, place(0, 0, z), { weight: 1.4 }))),
    bar("monitor-stand", 54, post, 22, 6, place(0, post / 2 + 4, z), { weight: 1.4 }), sheet("hole", roundRect(12, middle * 0.6, 4, 3), facing.front(0, middle * 0.66, z + 11), { weight: 0.5, lift: 0.2 }), sheet("hole", roundRect(34, 34, 17, 5), facing.back(0, 90, z - 11), { weight: 0.6, lift: 0.2 }),
    bar("monitor-stand", 74, 74, 26, 6, place(0, middle, z + 22), { weight: 1 }), chip("monitor-stand", roundRect(116, 116, 8, 3), 8, 2, place(0, middle, z + 34), { weight: 0.9 }), rod("clock-steel", 6, 88, place(0, middle, z + 22, 0, 0, 90), { only: "mesh" }),
  ];
}

const standing = (screen: Screen, foot: "plate" | "legs"): Making => () => {
  const lift = (screen.edge - screen.chin) / 2;
  return { pieces: quiet([...stand(screen.middle + lift - 12, foot, -98), ...panel(screen, place(0, screen.middle, 0, -3, 0, 0))], 0.7) };
};
export const ultrawide = standing({ w: 880, h: 368, r: 800, edge: 8, chin: 14, middle: 350 }, "plate");
export const gamingScreen = standing({ w: 708, h: 398, r: 900, edge: 8, chin: 16, middle: 350, ring: true }, "legs");
export const flatScreen = standing({ w: 598, h: 336, r: Number.POSITIVE_INFINITY, edge: 6, chin: 14, middle: 330 }, "plate");

/** One arm from a pole at (px, pz) to a head at (x, y, z) that faces the reader: two links with round joints, and the plate a screen is screwed to. */
function arm(x: number, y: number, z: number, elbow: Point): Piece[] {
  const link = (a: Vec3, b: Vec3, wide: number): Piece => {
    const [dx, dz] = [b[0] - a[0], b[2] - a[2]];
    return bar("monitor-stand", Math.hypot(dx, dz), wide, 24, 9, place((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, 0, (-Math.atan2(dz, dx) * 180) / Math.PI, 0), { weight: 1.2 });
  };
  const joint = (at: Vec3, high: number, r = 19): Piece[] => [turned("monitor-stand", [[r - 2, -high / 2], [r, -high / 2 + 2], [r, high / 2 - 2], [r - 2, high / 2]], place(...at), { weight: 1 }, 32, 16), turned("clock-steel", [[r * 0.5, high / 2], [r * 0.5, high / 2 + 1.4], [0.1, high / 2 + 1.6]], place(...at), { only: "mesh" }, 18)];
  const [e, head]: [Vec3, Vec3] = [[elbow[0], y, elbow[1]], [x, y, z - 46]];
  return [
    turned("monitor-stand", [[19, -26], [26, -24], [26, 24], [19, 26]], place(0, y, 0), { weight: 1.1 }, 36, 18), rod("clock-steel", 4, 26, place(0, y, 28, 90, 0, 0), { only: "mesh" }), stud("plastic-black", 9, 9, 2, place(0, y, 34), { weight: 0.5 }, 18),
    link([0, y, 0], e, 34), ...joint(e, 46), link(e, head, 30), ...joint(head, 40, 17),
    // the head tilts on a lying pin and carries the plate
    bar("monitor-stand", 30, 26, 26, 5, place(x, y, z - 26), { weight: 0.8 }), rod("clock-steel", 7, 46, place(x, y, z - 22, 0, 0, 90), { weight: 0.6 }), cut("monitor-shell", roundRect(116, 116, 10, 3), [-50, 50].flatMap((i) => [-37.5, 37.5].map((k) => roundRect(5, 5, 2.5, 2).map(([a, b]): Point => [a + i, b + k]))), 4, place(x, y, z - 12), { weight: 1 }),
  ];
}
/** The pole and what holds it to the desk. */
const pole = (high: number, foot = false): Piece[] => [
  rod("clock-steel", 17.5, high, place(0, high / 2, 0), { weight: 1.3 }, 28), turned("plastic-black", [[18, high], [18, high + 4], [0.1, high + 7]], place(), { weight: 0.6 }, 24, 14),
  ...(foot ? [stood("monitor-stand", roundRect(520, 340, 24, 5), 12, 3, place(0, 0, 40), { weight: 1.6 }), turned("monitor-stand", [[60, 12], [60, 18], [26, 30], [24, 64], [18, 66]], place(), { weight: 1 }, 40, 18)] : [
    // a clamp round the edge of the desk, whose top is at 0
    stood("monitor-stand", roundRect(96, 110, 10, 4), 12, 2, place(0, 0, 14), { weight: 1.4 }), bar("monitor-stand", 60, 92, 10, 2, place(0, -34, -44), { weight: 1 }), bar("monitor-stand", 60, 10, 70, 2, place(0, -76, -14), { weight: 1 }), rod("clock-steel", 6, 44, place(0, -62, 0), { weight: 0.6 }), turned("plastic-black", [[22, -42], [24, -40], [24, -36], [0.1, -36]], place(), { weight: 0.7 }, 28, 14), turned("plastic-black", [[8, -104], [16, -102], [16, -90], [8, -86]], place(), { weight: 0.6 }, 20, 12),
  ]),
];
export const oneArm: Making = () => ({ pieces: quiet([...pole(420), ...arm(60, 340, 330, [210, 120])], 0.7) });
export const twoArms: Making = () => ({ pieces: quiet([...pole(470), ...arm(-310, 380, 210, [-190, 10]), ...arm(310, 380, 210, [190, 10])], 0.7) });
export const fiveArms: Making = () => ({ pieces: quiet([...pole(980, true), ...arm(0, 330, 130, [70, 52]), ...arm(-600, 330, 210, [-320, 20]), ...arm(600, 330, 210, [320, 20]), ...arm(-310, 740, 150, [-170, 10]), ...arm(310, 740, 150, [170, 10])], 0.95, 0.65) });

export const tubeMonitor: Making = () => {
  const [w, h, middle] = [356, 318, 226];
  const front = place(0, middle, 172);
  const [pw, ph] = [268, 201];
  // the glass bulges both ways
  const face = new THREE.PlaneGeometry(pw, ph, 18, 14);
  const p = face.getAttribute("position");
  for (let i = 0; i < p.count; i++) p.setZ(i, 13 * (1 - 0.5 * ((p.getX(i) / pw) * 2) ** 2 - 0.5 * ((p.getY(i) / ph) * 2) ** 2));
  face.computeVertexNormals();
  const ring = (wide: number, tall: number, z: number, up = 0): Vec3[] => roundRect(wide, tall, 12, 3).map(([x, y]) => [x, y + middle + up, z]);
  return {
    pieces: quiet([
      // the foot that tilts and turns
      turned("office-beige", [[112, 0], [116, 3], [116, 12], [104, 20], [70, 26]], place(0, 0, 0), { weight: 1.6 }, 56, 26), turned("office-beige-dark", [[84, 22], [90, 36], [92, 60]], place(0, 0, 0), { weight: 0.8 }, 44, 20),
      // the case: a deep front frame and a shell that narrows to the neck of the tube
      solid("office-beige", skin([ring(w - 6, h - 6, 172), ring(w, h, 168), ring(w, h, 84), ring(w - 8, h - 8, 80)], 30), place(), { weight: 2 }), solid("office-beige", skin([ring(w - 16, h - 16, 82), ring(w - 34, h - 34, 20), ring(250, 226, -90, -8), ring(214, 188, -176, -16), ring(206, 180, -182, -16)], 30), place(), { weight: 1.8 }),
      cut("office-beige", roundRect(w - 6, h - 6, 11, 3), [roundRect(pw + 22, ph + 22, 16, 5).map(([x, y]): Point => [x, y + 20])], 7, on(front, 0, 0, -1), { weight: 1.2 }), sheet("plastic-char", roundRect(pw + 22, ph + 22, 16, 5), on(front, 0, 20, 0.4), { weight: 0.5 }), cut("office-beige-dark", roundRect(pw + 22, ph + 22, 16, 5), [roundRect(pw - 2, ph - 2, 16, 5)], 2, on(front, 0, 20, 1), { weight: 0.8 }),
      lit(pw, ph, on(front, 0, 20, 0.8), { kind: "panel", radius: 14, face }),
      // the wheels under the picture, the switch and its light
      sheet("office-beige-dark", roundRect(150, 14, 3, 2), on(front, -70, -124, 6), { weight: 0.6 }), ...upTo(5).map((k) => solid("office-key-dark", new THREE.CylinderGeometry(9, 9, 16, 20).toNonIndexed(), on(front, -126 + 28 * k, -124, 1.6).multiply(place(0, 0, 0, 0, 0, 90)), { weight: 0.6, plain: true })),
      chip("office-key", roundRect(26, 18, 3, 3), 5, 1.4, on(front, 142, -124, 6), { weight: 0.9, press: { names: ["power"], travel: 2.4 } }), sheet("led-power", roundRect(9, 3, 1, 2), on(front, 112, -124, 6), { weight: 0.4, tint: true }), ...printed("office-beige-dark", "COLOR  SVGA", 5, on(front, 40, -124, 6), { wide: 50 }),
      // the slots that let the heat out: on top, on the sides, on the back
      ...upTo(11).map((k) => sheet("hole", roundRect(200, 3, 1.4, 2), place(0, middle + h / 2 - 18.6 - k * 2.2, 34 - 11 * k, -78.6, 0, 0), { only: k % 3 ? "mesh" : undefined, weight: 0.4, lift: 1.6 })), ...louvres("office-beige", 130, 60, 6, facing.back(0, middle - 16, -182), { out: 3 }), ...port("mains-c14", facing.back(-66, middle - 80, -182.6)), wire("office-beige-dark", [[56, middle - 80, -180], [56, middle - 84, -200], [50, 90, -214], [40, 20, -216], [30, 5, -200], [0, 5, -170]], 4, { weight: 0.8 }, 30, 8),
    ], 0.85, 0.35),
  };
};

export const lightBar: Making = () => {
  const lamp = place(0, 34, 34, -14, 0, 0);
  return {
    pieces: [
      solid("monitor-shell", new THREE.CylinderGeometry(9, 9, 400, 28).rotateZ(Math.PI / 2).toNonIndexed(), lamp, { weight: 1.8 }), ...[-1, 1].map((k) => solid("monitor-stand", new THREE.CylinderGeometry(9.4, 9.4, 12, 28).rotateZ(Math.PI / 2).toNonIndexed(), lamp.clone().multiply(place(k * 206, 0, 0)), { weight: 1 })),
      sheet("bar-light", roundRect(384, 10, 2, 2), lamp.clone().multiply(place(0, -7.8, 1.6, 78, 0, 0)), { weight: 0.5, lift: 1.4, tint: true }), pushed("monitor-shell", roundRect(388, 14, 2, 2), 2, 0.4, lamp.clone().multiply(place(0, -6.8, 1.4, 78, 0, 0)), { only: "mesh" }),
      ...[-36, -12, 12, 36].map((x) => sheet("flip-ink", roundRect(3, 3, 1.5, 3), lamp.clone().multiply(place(x, 9, 0, -90, 0, 0)), { weight: 0.2, tint: true, lift: 0.2 })),
      // the weighted clip that hangs over the back of a screen, whose top edge is at 0
      pushed("monitor-shell", [[-4, 0], [40, 0], [40, 6], [10, 8], [0, 20], [-18, 24], [-30, 12], [-34, -52], [-26, -56], [-16, -6]], 46, 1.6, place(23, 0, 0, 0, -90, 0), { weight: 1.4 }), chip("rubber", roundRect(40, 30, 3, 3), 2, 0.6, facing.front(0, -30, -24), { only: "mesh" }), bar("monitor-shell", 30, 22, 20, 4, place(0, 22, 26), { weight: 0.9 }),
      lying("plastic-black", [[4, 0], [4, 3], [2, 4]], facing.back(0, -40, -32), { only: "mesh" }, 16),
    ],
  };
};
