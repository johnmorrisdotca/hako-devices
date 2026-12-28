// The later Pencils, standing on their end like the first, with a flat side to the front, and the AirTag on its leather loop with a ring and a key.
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import type { DeviceState } from "../../moving.ts";
import { type Doored, doorOf, opens } from "../doors.ts";
import type { Material, Vec3 } from "../kit.ts";
import { atHeight, circle, facing, type Gadget, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, stud, torusRing } from "../solid.ts";
import { airTag } from "./apple-small.ts";

const WHITE: Material = "plastic-white";

// A round body up the upright axis from its (radius, height) profile, planed flat in front.
function rod(mat: Material, profile: readonly Point[], flat: number, weight = 1.2): Piece {
  const body = (seg: number) => skin(profile.map(([r, y]): Vec3[] => circle(Math.max(r, 0.001), seg).map(([x, z]) => [x, y, Math.min(z, flat)])), 34);
  const mesh = toCreasedNormals(body(36), (34 * Math.PI) / 180);
  return solid(mat, mesh, place(), { weight, line: body(20) });
}
const tip = (from: number, end: number, r: number): Piece => rod("deck-white", [[r, from], [r * 0.9, from + 0.8], [0.62, end - 0.5], [0.36, end - 0.1], [0, end]], 9, 0.8);

/** The second Pencil of 2018, and the Pro of the same size: 166 mm long and 8.9 mm across. */
export function pencil2(): Gadget {
  const [R, FLAT] = [4.45, 3.75];
  return {
    pieces: [
      rod(WHITE, [[0, 0], [2.6, 0.1], [3.8, 0.8], [R - 0.1, 1.9], [R, 3], [R, 143], [4.1, 146], [2, 159.4], [1.9, 160]], FLAT),
      tip(160, 165.9, 1.9),
    ],
  };
}

/** The Pencil of 2023: 154.9 mm long and 7.4 across. Its end slides down to show the USB-C socket in its flat side. */
export function pencilUsbC(_lay?: unknown, state?: DeviceState): Doored {
  const [R, FLAT, SEAM] = [3.7, 3.15, 17];
  const cap = rod(WHITE, [[0, 0], [2, 0.1], [3.1, 0.7], [R - 0.1, 1.7], [R, 2.8], [R, SEAM]], FLAT);
  const open = opens(state, "cap");
  return {
    pieces: [
      rod(WHITE, [[R - 0.5, SEAM + 0.1], [R, SEAM + 0.25], [R, 133], [3.4, 136], [1.6, 148.6], [1.55, 149]], FLAT),
      tip(149, 154.9, 1.55),
      // the metal rail that the end slides on, with the socket in its flat side
      rod("alu", [[2.9, 3], [2.9, SEAM + 0.2]], 2.6, 0.7),
      sheet("hole", roundRect(3, 8.8, 1.5, 4), facing.front(0, 12.6, 2.6), { weight: 0.6, lift: 0.08 }),
      sheet("gold", roundRect(0.7, 6.2, 0.3, 2), facing.front(0, 12.6, 2.6), { weight: 0, lift: 0.14 }),
      ...(open ? [] : [cap]),
    ],
    doors: open ? [doorOf("apple-pencil-usb-c", "cap", state, { pieces: [cap] })] : undefined,
  };
}

/** The leather loop for the AirTag: a ring of leather round the tracker, a strap with a snap, a steel split ring and a key. Its size is measured against the tracker's in one photograph. */
export function airTagKeyRing(): Gadget {
  const leather: Material = "console-brown";
  const ringPoints = (r: number, seg: number) => circle(r, seg);
  const holder = (seg: number) => skin([
    atHeight(ringPoints(19.4, seg), 0.4), atHeight(ringPoints(20.4, seg), 1.4), atHeight(ringPoints(20.4, seg), 7.4), atHeight(ringPoints(19.4, seg), 8.4),
    atHeight(ringPoints(13.6, seg), 8.4), atHeight(ringPoints(13.6, seg), 6.2), atHeight(ringPoints(13.6, seg), 0.4), atHeight(ringPoints(19.4, seg), 0.4),
  ], 34);
  const stitches: Piece[] = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    return sheet("console-buff", roundRect(1.9, 0.45, 0.2, 1), facing.top(17.6 * Math.cos(a), 8.4, 17.6 * Math.sin(a)).multiply(place(0, 0, 0, 0, 0, 90 - (a * 180) / Math.PI)), { weight: 0.2, lift: 0.05, only: "mesh" });
  });
  // the tag as it is on its own, in the loop with its steel face up
  const tag = moveAll(place(0, 0.3, 0), airTag().pieces).map((piece): Piece => ({ ...piece, gives: "tag" }) as Piece);
  const key: Point[] = [[-4.4, 0], [-4.4, 26], [-2.6, 28.4], [-2.6, 31], [-4.4, 33], [-2.4, 35.4], [-4.4, 38], [-4.4, 40], [-2.6, 42], [-4.4, 44], [-1.6, 48], [1.8, 46], [1.8, 0]];
  const head = circle(10.4, 30);
  return {
    pieces: [
      solid(leather, holder(40), place(), { weight: 1.1, line: holder(24) }),
      ...stitches,
      ...tag,
      // the strap, folded round the ring, and its snap
      pushed(leather, [[-8, 18.6], [8, 18.6], [7, 40], [6.6, 48], [4.6, 50.6], [-4.6, 50.6], [-6.6, 48], [-7, 40]].map(([x, z]): Point => [x, z]), 5.2, 1.2, place(0, 1.8, 0, -90), { weight: 1 }),
      stud("steel", 4.6, 0.9, 0.4, facing.top(0, 7, -34), { weight: 0.6 }, 24),
      // the split ring through the end of the strap
      solid("steel", torusRing(17, 1.3, 44), place(0, 4, -64), { weight: 0.9 }),
      solid("steel", torusRing(17, 0.9, 44), place(0, 5.6, -64.6), { weight: 0.4, only: "mesh" }),
      // a plain key on the ring, lying to one side
      ...moveAll(place(13, 2.6, -54, 0, 36), [
        pushed("steel", head, 2.2, 0.5, place(0, 0, 0, 90), { weight: 0.8 }),
        pushed("steel", key.map(([x, z]): Point => [x, z + 8.6]), 1.8, 0.3, place(0, -0.1, 0, 90), { weight: 0.8 }),
        sheet("hole", circle(2.6, 16), facing.top(0, 0.05, -5), { weight: 0.5, lift: 0.05 }),
        sheet("console-silver", roundRect(1.4, 30, 0.6, 1), facing.top(-1.2, 0.05, 30), { weight: 0.3, lift: 0.05 }),
      ]),
    ],
  };
}
