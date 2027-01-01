// The outside half of an air conditioner. Our own design of an ordinary kind, with no maker's name.
// Millimetres: x across from the middle, y up from the ground, z towards the reader.
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as THREE from "three";
import { cut, on, upTo } from "../clock/parts.ts";
import type { Making } from "../doors.ts";
import { turning } from "../moving-nodes.ts";
import { bar, circle, facing, place, rod, roundRect, sheet, solid, stud, surface, wire } from "../solid.ts";
import { chip, hoop, louvres, lying, quiet } from "./projector-parts.ts";

const flat = (list: readonly THREE.BufferGeometry[]) => mergeGeometries(list.map((g) => { const one = g.index ? g.toNonIndexed() : g; one.deleteAttribute("uv"); return one; }));

/** One blade about +Z, swept forward and pitched, seen from both sides. */
function blade(turn: number): THREE.BufferGeometry {
  const row = (t: number, back: number): [number, number, number][] => upTo(9).map((k) => {
    const s = k / 8;
    const r = 44 + 154 * t;
    const a = turn + 0.5 * t + (s - 0.5) * (1.25 + 0.25 * t);
    return [r * Math.cos(a), r * Math.sin(a), (s - 0.5) * (62 - 20 * t) + 9 * Math.sin(s * Math.PI) - back];
  });
  const rows = (back: number) => upTo(8).map((k) => row(k / 7, back));
  return flat([surface(rows(0)), surface(rows(2.4).reverse())]);
}

export const outdoorUnit: Making = () => {
  const [w, h, d, foot] = [780, 530, 280, 30];
  const front = d / 2;
  const mid = foot + h / 2;
  const [cx, r] = [-118, 212];
  const face = place(cx, mid + 2, front);
  const fan = on(face, 0, 0, -58);
  const rise = (at: number) => 20 * (1 - (at / r) ** 2);
  const side = (x: number) => (x < 0 ? facing.left(x, mid, 0) : facing.right(x, mid, 0));
  return {
    pieces: quiet([
      // two rails for feet, the pan, the case left open for the fan, the lid
      ...[-1, 1].map((i) => bar("clock-steel", 60, foot, d + 40, 3, place(i * 250, foot / 2, 0), { weight: 0.8 })), bar("cooler-shell", w - 6, 34, d - 6, 3, place(0, foot + 17, 0), { weight: 0.8 }),
      cut("cooler-shell", roundRect(w, h - 14, 14, 4), [circle(r, 56, cx, 2)], 12, place(0, mid, front - 12), { weight: 1.8 }), bar("cooler-shell", 14, h - 14, d - 12, 4, place(w / 2 - 7, mid, -6), { weight: 1.2 }), bar("cooler-shell", w - 270, h - 14, 4, 0, place(130, mid, -front + 60), { weight: 0 }), bar("cooler-shell", w + 10, 20, d + 10, 8, place(0, foot + h - 8, 0), { weight: 1.6 }),
      ...[-1, 1].map((k) => bar("cooler-shell", 26, h - 14, 26, 4, place(-w / 2 + 13, mid, k * (front - 13)), { weight: 0.9 })),
      // the coil: fins on the left and all along the back
      ...louvres("cooler-fins", d - 60, h - 60, 40, side(-w / 2 + 6), { upright: true, out: 4 }), ...louvres("cooler-fins", w - 150, h - 34, 88, facing.back(-50, mid, -front + 8), { upright: true, out: 4 }),
      // the duct round the fan, its dark inside, the motor, the three blades
      hoop("cooler-shell", [[r - 6, -80], [r, -80], [r + 8, 0], [r, 2], [r - 8, 0]], on(face, 0, 0, -2), { weight: 0.8 }, 56, 30), sheet("hole", circle(r + 30, 40), on(face, 0, 0, -150), { weight: 0.3 }), lying("cooler-fan", [[52, -60], [52, 0], [30, 6], [0.1, 6]], on(fan, 0, 0, -26), { only: "mesh" }, 24),
      ...turning("fan", fan, [solid("cooler-fan", flat(upTo(3).map((k) => blade((k * 2 * Math.PI) / 3))), fan, { weight: 0.5, plain: true }), lying("cooler-fan", [[50, -26], [50, 20], [42, 28], [0.1, 31]], fan, { weight: 0.6 }, 32, 18), stud("clock-steel", 7, 5, 1, on(fan, 0, 0, 31), { only: "mesh" }, 8)]),
      // the guard: rings on spokes, a little domed, with a round plate in its middle
      solid("cooler-shell", flat(upTo(13).map((k) => { const at = 40 + (r - 40) * (k / 12); return new THREE.TorusGeometry(at, 1.9, 5, 44).translate(0, 0, 4 + rise(at)); })), face, { only: "mesh" }), ...upTo(6).map((k) => { const at = 40 + ((r - 40) * k) / 5; return sheet("cooler-shell", circle(at + 1.8, 30), on(face, 0, 0, 24), { holes: [circle(at - 1.8, 30)], only: "drawing", weight: 0, tint: true }); }),
      ...upTo(12).map((k) => { const at = on(face, 0, 0, 2, 30 * k); return solid("cooler-shell", new THREE.TubeGeometry(new THREE.CatmullRomCurve3(upTo(4).map((i) => { const y = 34 + (i * (r + 4 - 34)) / 3; return new THREE.Vector3(0, y, Math.max(0, rise(y))); })), 5, 2.4, 5), at, { weight: 0.3, plain: true, only: "mesh" }); }),
      lying("cooler-shell", [[40, 0], [40, 5], [34, 8], [0.1, 9]], on(face, 0, 0, 20), { weight: 0.8 }, 36, 20), ...[45, 135, 225, 315].map((a) => stud("clock-steel", 5, 3, 1, on(face, (r + 14) * Math.cos((a * Math.PI) / 180), (r + 14) * Math.sin((a * Math.PI) / 180)), { weight: 0.3 }, 10)),
      // the plain front on the right: its seam, pressed lines, a plate
      sheet("hole", roundRect(2, h - 30, 0, 1), place(146, mid - 4, front), { weight: 0.3 }), ...upTo(4).map((k) => chip("cooler-shell", roundRect(190, 8, 4, 2), 3, 1.4, place(268, mid + 150 - 26 * k, front), { weight: 0.4 })), chip("clock-steel", roundRect(96, 60, 3, 1), 0.6, 0.2, place(290, mid - 150, front), { weight: 0.4 }), ...upTo(6).map((k) => sheet("dial-ink", roundRect(k ? 78 : 50, 2.4, 0, 1), place(290 - (k ? 0 : 14), mid - 129 - 8 * k, front + 0.8), { only: "mesh" })),
      // the cover over the valves on the right side, two wrapped pipes and the cable, down to the ground
      chip("cooler-shell", roundRect(130, 250, 10, 4), 46, 10, on(side(w / 2), 30, -96), { weight: 1 }), chip("cooler-shell", roundRect(70, 18, 6, 3), 8, 3, on(side(w / 2), 0, 120), { weight: 0.5 }),
      ...[0, 1].map((k) => wire("cooler-white", [[w / 2 + 28, 90, -10 - 46 * k], [w / 2 + 30, 60, -14 - 46 * k], [w / 2 + 34, 24, -44 - 46 * k], [w / 2 + 30, 17, -110 - 34 * k], [w / 2 + 10, 17, -200 - 14 * k]], k ? 11 : 15, { weight: 0.7 }, 24, 9)), wire("plastic-char", [[w / 2 + 26, 90, 16], [w / 2 + 40, 40, 10], [w / 2 + 44, 7, -40], [w / 2 + 44, 6, -160], [w / 2 + 20, 6, -210]], 5, { weight: 0.5 }, 18, 6),
      rod("rubber", 9, 40, place(-60, foot - 12, -40), { weight: 0.4 }, 12),
    ], 0.7, 0.45),
  };
};

export const STREET: Readonly<Record<string, Making>> = { "air-conditioner-outdoor-unit": outdoorUnit };
