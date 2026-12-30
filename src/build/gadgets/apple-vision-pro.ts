// 2024, small Solo Knit Band, 21W light seal and W cushion. Millimetres.
// The glass and the housing behind it bow independently. The seal follows the
// same rear face. Counts and proportions from the launch reviews and teardown.
import * as THREE from "three";
import { APPLE_PLACES, APPLE_WIRES } from "../../apple-moving.ts";
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Vec3 } from "../kit.ts";
import type { Lay } from "../placing.ts";
import { bar, cable, circle, facing, moveAll, type Gadget, type Piece, place, type Point, roundRect, sheet, skin, solid, stud, trailing, turned } from "../solid.ts";
import { layWire } from "../wire.ts";
import { flats, spot } from "./calculator-parts.ts";
import { detail, fitted } from "./organiser-parts.ts";
import { body, eased } from "./pocket-parts.ts";
import { socketC } from "./usb-parts.ts";
import { own } from "../ports-own.ts";
import { crown, perforations, topButton } from "./wearable-parts.ts";

const host = "apple-vision-pro";
const slots = APPLE_PLACES[host];
const sides = [-1, 1] as const;
const grey = "case-silver";
const back = (x: number) => 3 - 28 * (x / 88) ** 2;
const front = (x: number) => 46 - 15 * (x / 88) ** 2 - 22 * (x / 88) ** 6;
const upper = (x: number) => 94 - 0.00135 * x * x;
const lower = (x: number) => 6 + 18 * Math.exp(-((x / 21) ** 2)) + 0.0012 * x * x;

// The top and bottom rolls meet at the sides. A section is closed in
// the plane of the cheek, so the glass has no flat end facing the wearer.
function visor(glass: boolean) {
  const edge = glass ? 87.15 : 87.8;
  const stations = [0, 4, 8, 12, 16, 20, 24, 29, 34, 40, 46, 52, 58, 63, 68, 72, 76, 79, 81.5, 83.5, 85, 86, 87, 87.7, 87.8];
  const xs = [...stations.slice(1).reverse().map((x) => -x), ...stations].filter((x) => Math.abs(x) < edge);
  const row = (x: number, fine: boolean): Vec3[] => {
    const t = Math.max(0, (Math.abs(x) - 55) / (edge - 55));
    const round = Math.sqrt(1 - t * t);
    const high = upper(x) - (glass ? 1.7 : 0);
    const low = lower(x) + (glass ? 1.7 : 0);
    const middle = (high + low) / 2;
    const h = (high - low) / 2 * round;
    const z0 = back(x);
    const z1 = front(x);
    const join = z0 + 14;
    const ring: Vec3[] = [];
    const n = fine ? (glass ? 10 : 3) : 6;
    for (let k = 0; k <= n; k++) {
      const a = Math.PI * k / n;
      const y = middle + h * Math.cos(a);
      const curve = Math.sin(a);
      const z = glass ? join + (z1 - join) * curve ** 0.68 : join + 1.5 * curve;
      ring.push([x, y, z]);
    }
    if (glass) {
      ring.push([x, middle - h * 0.98, join - 1], [x, middle + h * 0.98, join - 1]);
    } else {
      ring.push([x, middle - h * 0.98, z0 + 2.4], [x, middle - h * 0.94, z0],
        [x, middle + h * 0.94, z0], [x, middle + h * 0.98, z0 + 2.4]);
    }
    return ring;
  };
  const lines = xs;
  return solid(glass ? "black-glass" : "visor-silver", skin(xs.map((x) => row(x, true)), 52), place(), {
    weight: glass ? 1.3 : 1.65, plain: true, line: skin(lines.map((x) => row(x, false))),
  });
}

function optics(): Piece[] {
  const shade = filleted([
    [-80, 0, 19], [-76, -32, 20], [-44, -41, 11], [-21, -34, 8], [0, -20, 10],
    [21, -34, 8], [44, -41, 11], [76, -32, 20], [80, 0, 19], [72, 31, 24],
    [41, 41, 20], [0, 42, 12], [-41, 41, 20], [-72, 31, 24],
  ], 3);
  const face = eased(shade, 0, 2);
  bend(face, (x) => back(x) - 2);
  const pieces: Piece[] = [solid("rubber", face, place(0, 50, 0), { plain: true, weight: 0.8 })];
  for (const s of sides) {
    const lens = facing.back(s * 32, 50, -4.5);
    pieces.push(
      stud("console-night", 25, 5, 1.5, lens, { plain: true, weight: 0.72 }, 20),
      stud("case-black", 22.4, 6.3, 0, lens, { plain: true, weight: 0.55 }, 20),
      turned("screen-glass", [[21, 0], [21, 1], [18, 1.8], [11, 2.8], [0.1, 3.2]], place(s * 32, 50, -10, -90), { plain: true, weight: 0.45, colour: "#34585b" }, 24, 20),
      sheet("steel", roundRect(8, 0.8, 0.35, 2), facing.back(s * 32, 73, -9.3), detail),
    );
  }
  return pieces;
}

function bend(mesh: THREE.BufferGeometry, depth: (x: number, y: number, z: number) => number) {
  const p = mesh.getAttribute("position");
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + depth(p.getX(i), p.getY(i), p.getZ(i)));
  mesh.computeVertexNormals();
  return mesh;
}

function windows(s: number): Piece[] {
  const pieces: Piece[] = [];
  // The windows sit in the glass. Wrap their faces around the same
  // cross-sections as the cover, including its lower roll.
  for (const [x, y, radius] of [[34, 20, 5.3], [47, 19, 5.3], [61, 24, 3.7], [73, 37, 5.7]]) {
    const patch = (r: number, lift: number) => bend(new THREE.CircleGeometry(r, 12).translate(s * x, y, 0), (u, v) => {
      const half = (upper(u) - lower(u) - 3.4) * 0.5 * Math.sqrt(1 - Math.max(0, (Math.abs(u) - 55) / 32.15) ** 2);
      const t = (v - (upper(u) + lower(u)) / 2) / half;
      const z = back(u) + 14;
      return z + (front(u) - z) * Math.max(0, 1 - t * t) ** 0.34 + lift;
    });
    pieces.push(
      solid("case-black", patch(radius, 0.04), place(), { weight: 0.43, plain: true, colour: "#15181b", line: patch(radius, 0.95) }),
      solid("black-glass", patch(radius * 0.68, 0.12), place(), { ...detail, colour: "#090c12" }),
      solid("lens-grey", patch(radius * 0.26, 0.15), place(), detail),
    );
  }
  const down = place(s * 34, lower(34) + 0.02, back(34) + 7, 90, 0, s * 9);
  const vent = place(s * 62, lower(62) + 0.04, back(62) + 7, 90, 0, s * 10);
  pieces.push(
    stud("case-black", 5.5, 0.45, 0, down, { weight: 0.45, plain: true }, 16),
    sheet("screen-glass", circle(4.5, 16), down, { ...detail, lift: 0.52 }),
    ...[-1, 1].map((d) => sheet("hole", circle(0.75, 8, d * 7.5, 0), down, { ...detail, lift: 0.25 })),
    perforations(vent, 3, 9, 3.2, 1.22),
  );
  const top = place(s * 25, upper(25) - 0.35, back(25) + 7, -90, 0, -s * 3.8);
  pieces.push(sheet("hole", roundRect(43, 5.8, 2.8), top, { weight: 0.6, lift: 0.14 }));
  for (let j = -5; j <= 5; j++) pieces.push(sheet("console-ash", spot(j * 3.4, 0, 0.7, 5.1), top, { ...detail, lift: 0.22 }));
  return pieces;
}

function arm(s: number): Piece[] {
  const at = (x: number, z: number) => place(s * x, 50, z, 0, s * 90);
  const face = at(86.4, -46);
  const panel = filleted([[-40, -10, 1], [0, -10, 5], [9, -16, 6], [30, -16, 8], [39, -10, 3], [39, 10, 2], [-40, 10, 2]], 2);
  const housing = s < 0 ? panel.map(([x, y]): Point => [-x, y]).reverse() : panel;
  const pod = at(88.9, -60);
  return [
    body("plastic-white", housing, -3.8, 0, { front: 0.9, steps: 1 }, face, { weight: 0.95, plain: true }),
    body("console-white", roundRect(39, 29, 12, 4), 0, 5, { front: 3, steps: 2 }, at(86, -60), { weight: 0.7, plain: true }),
    sheet("console-mist", roundRect(29, 22, 10, 4), at(82.5, -60).multiply(place(0, 0, 0, 0, 180)), { ...detail, lift: 0.12 }),
    sheet("hole", spot(0, -12.6, 19, 1, 0.45), pod, detail),
    sheet("hole", circle(0.75, 10), at(86.4, -78), detail),
    stud("plastic-white", 11.5, 3.3, 1.4, at(84.5, -88), { weight: 0.7, plain: true }, 14),
    sheet("steel", roundRect(7, 12, 3.2, 3), at(82.6, -88).multiply(place(0, 0, 0, 0, 180)), detail),
    ...(s > 0 ? [
      stud("case-silver", 7.4, 0.6, 0, at(87.8, -88), { weight: 0.52 }, 20),
      sheet("hole", circle(6.4, 20), at(88.4, -88), { weight: 0.35, lift: 0.05 }),
      stud("steel", 3.8, 0.45, 0, at(88.4, -88), detail, 16),
    ] : []),
  ];
}

// The darker strip under the nose is a separate, soft inner return.
const outer = filleted([[-79, 0, 21], [-76, -35, 23], [-43, -46, 13], [-20, -40, 7], [0, -22, 15], [20, -40, 7], [43, -46, 13], [76, -35, 23], [79, 0, 21], [72, 34, 25], [42, 46, 19], [0, 46, 11], [-42, 46, 19], [-72, 34, 25]], 3);
const inner = filleted([[-64, 0, 19], [-59, -22, 17], [-41, -30, 11], [-20, -24, 7], [0, -7, 11], [20, -24, 7], [41, -30, 11], [59, -22, 17], [64, 0, 19], [56, 24, 20], [33, 31, 12], [-33, 31, 12], [-56, 24, 20]], 3);
const sealBack = (x: number, y: number) => -30 - 0.0039 * x * x - 0.11 * y;

export function lightSeal(): Gadget {
  const shaped = () => bend(eased(outer, 0, 1, { holes: [inner], smooth: 1.2 }), (x, y, z) =>
    sealBack(x, y) * (1 - z) + (back(x) - 0.8) * z - z);
  const lining = bend(eased(inner, -0.5, 0.5, { holes: [filleted([[-59, 0, 18], [-56, -19, 14], [-37, -26, 11], [0, -4, 9], [37, -26, 11], [56, -19, 14], [59, 0, 18], [50, 21, 18], [26, 27, 12], [-26, 27, 12], [-50, 21, 18]], 2)] }), (x, y, z) => sealBack(x, y) - z);
  return { pieces: [
    solid(grey, shaped(), place(), { weight: 1.1, plain: true }),
    solid("console-night", lining, place(), { weight: 0.45, plain: true }),
    solid("rubber", bend(eased(filleted([[-50, -18, 4], [-40, -31, 7], [0, -19, 12], [40, -31, 7], [50, -18, 4], [0, -7, 8]], 2), -0.2, 0), (x, y, z) =>
      sealBack(x, y) * (1 - z) + (back(x) - 1) * z), place(), detail),
  ] };
}

export function sealCushion(): Gadget {
  const profile = filleted([
    [-79, 0, 26], [-73, -37, 26], [-40, -45, 15], [-26, -39, 8], [-24, -28, 6], [-31, -26, 5],
    [-48, -30, 10], [-61, -18, 12], [-62, 3, 15], [-50, 21, 16], [-24, 31, 18], [24, 31, 18],
    [50, 21, 16], [62, 3, 15], [61, -18, 12], [48, -30, 10], [31, -26, 5], [24, -28, 6],
    [26, -39, 8], [40, -45, 15], [73, -37, 26], [79, 0, 26], [70, 33, 23], [38, 46, 23], [-38, 46, 23], [-70, 33, 23],
  ], 2);
  const form = (r: number) => bend(eased(profile, -12, 0, { back: r, steps: 2, smooth: 1.32 }), sealBack);
  return { pieces: [solid("rubber-grey", form(5), place(), { weight: 1.2, plain: true, line: form(0) })] };
}

function knit(): Gadget {
  const pieces: Piece[] = [];
  const section = (a: number, r: number, width: number, thickness: number): Vec3[] => {
    const x = Math.cos(a);
    const z = -Math.sin(a);
    return roundRect(thickness, width, thickness * 0.44, 1).map(([d, y]) => [x * (r + d), y, z * (r + d)]);
  };
  const ring = (a: number) => section(a, 81, 23 + 43 * Math.sin(a) ** 0.68, 4);
  const arc = (count: number) => Array.from({ length: count + 1 }, (_, i) => ring(i * Math.PI / count));
  pieces.push(solid("case-silver", skin(arc(32), 55), place(), { plain: true, weight: 1.2, line: skin(arc(14)) }));
  for (let i = 0; i < 35; i++) {
    const a = 0.58 + (Math.PI - 1.16) * i / 34;
    const height = 20 + 44 * Math.sin(a) ** 0.68;
    pieces.push(solid("rubber-ash", skin([section(a - 0.024, 81, height - 2, 5.8), section(a, 81, height, 8), section(a + 0.024, 81, height - 2, 5.8)], 72), place(), detail));
  }
  for (const s of sides) {
    const pad = place(s * 79, 0, 0, 0, -90 * s);
    pieces.push(
      stud("console-mist", 10.7, 0.8, 0, pad, { weight: 0.5 }, 14),
      sheet("case-silver", roundRect(7.5, 12.5, 3, 3), pad, { weight: 0.35, lift: 0.85 }),
      bar("shell-orange", 11, 9, 1.4, 0.4, place(s * 76, 0, -9, 0, 90), { weight: 0.5, plain: true }, 1),
    );
  }
  return { pieces };
}

function dial(): Gadget {
  const at = facing.left(-87.8, 0, 0);
  return { pieces: [
    stud("console-silver", 9.8, 3.4, 1.35, at, { weight: 0.7, plain: true }, 16),
    stud("console-mist", 8.5, 6.3, 0.8, facing.left(-81.5, 0, 0), detail, 16),
    sheet("console-mist", circle(1, 8, 0, 7), at, { weight: 0.35, lift: 3.5 }),
  ] };
}

export function soloBand(_lay?: Lay, state?: DeviceState): Doored {
  const band: Doored = knit();
  if (opens(state, "dial")) band.doors = [doorOf("vision-pro-solo-knit-band", "dial", state, dial())];
  else band.pieces = [...band.pieces, ...dial().pieces];
  return band;
}

export function visionPro(_lay?: Lay, state?: DeviceState): Doored {
  const model: Doored = { pieces: [
    visor(false), visor(true), ...optics(),
    ...sides.flatMap((s) => [...windows(s), ...arm(s)]),
    ...topButton(place(57, 89.1, 5, -90, 0, -10), "top", 14.5, 6.5, 0.95),
  ] };
  crown(model, host, state, place(-57, 89.1, 5), 5.2, 2.75);
  fitted(model, place(...slots.seal.at), lightSeal(), "seal", state);
  fitted(model, place(...slots.cushion.at), sealCushion(), "cushion", state);
  const band = place(...slots.band.at);
  fitted(model, band, knit(), "band", state);
  if (state?.with?.band === undefined) {
    const knob = { pieces: moveAll(band, dial().pieces) };
    if (opens(state, "dial")) model.doors = [...(model.doors ?? []), doorOf(host, "dial", state, knob)];
    else model.pieces = [...model.pieces, ...knob.pieces.map((p) => ({ ...p, gives: "band" }))];
  }
  return model;
}

export function visionBattery(): Gadget {
  const end = facing.front(0, 9.5, 72);
  return { pieces: [
    body("shell-silver", roundRect(69, 144, 19, 5), 0, 19, { front: 8.8, back: 8.8, steps: 3 }, facing.top(0, 0, 0), { weight: 1.6, plain: true }),
    ...socketC(facing.front(-17.5, 9.5, 72)),
    ...own(roundRect(13.2, 6.6, 3.2, 4), end, { deep: 11, pins: [12], weight: 0.5, lift: 0.1 }),
    sheet("hole", circle(0.7, 12, 10.5, 0), end, { weight: 0.4, lift: 0.1 }),
    sheet("console-slate", circle(0.55, 12, -10, 0), end, { weight: 0.4, lift: 0.1 }),
  ] };
}

export function powerCable(lay?: Lay): Gadget {
  const facts = APPLE_WIRES["vision-pro-power-cable"];
  const end = lay?.plug ? new THREE.Vector3().setFromMatrixPosition(lay.plug).toArray() : [6, 9.5, -43] as Vec3;
  const attached = lay?.plug && end[1] > 20;
  const target: Vec3 = attached ? [end[0] + 4.4, end[1], end[2] - 8] : [end[0], end[1] + 3, end[2] + 8];
  const lock = attached ? facing.right(end[0], end[1], end[2]) : facing.top(end[0], end[1], end[2]);
  const cableRun = layWire({ ...facts, from: [0, 9.5, 11], out: [0, 1], to: target, into: [0, attached ? 1 : -1], coil: lay?.coil ?? [0, 82], radius: 43 });
  const flat = facing.back(0, 9.5, 0);
  const tab = facing.front(0, 9.5, 0);
  const metal = [
    body("steel", roundRect(12.8, 6.2, 3, 4), 0, 11, { front: 0.5, back: 0.5 }, tab, { weight: 0.7, plain: true }),
    body("case-silver", roundRect(9, 1.7, 0.5, 2), 0, 6, { front: 0.5 }, flat, { weight: 0.5, plain: true }),
    ...sides.map((s) => flats("gold", Array.from({ length: 12 }, (_, i) => spot(0.66 * (i - 5.5), 0, 0.34, 2)), facing.top(0, 9.5 + 0.92 * s, -4.3), detail)),
  ];
  const round: Piece[] = [
    stud("shell-silver", 8.6, 7, 2.6, lock, { plain: true, weight: 0.7 }, 24),
    stud("steel", 6.3, 2, 0.6, lock.clone().multiply(place(0, 0, 0, 0, 180)), { weight: 0.5 }, 20),
    sheet("console-ash", circle(4.5, 20), lock.clone().multiply(place(0, 0, -2, 0, 180)), { weight: 0.4, lift: 0.1 }),
    sheet("console-mist", circle(0.7, 10, 0, 6), lock, { weight: 0.4, lift: 7.05 }),
  ];
  return { pieces: [...metal, cable("console-white", cableRun, facts.thick), ...trailing(round)] };
}
