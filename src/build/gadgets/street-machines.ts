// A Japanese drinks machine in white and in red, and the outside half of an air conditioner. Our own designs of ordinary kinds, with no maker's name and no real drink.
// Millimetres: x across from the middle, y up from the ground, z towards the reader.
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import * as THREE from "three";
import { cut, type Frame, on, sevenBar, upTo } from "../clock/parts.ts";
import type { Making } from "../doors.ts";
import type { Material } from "../kit.ts";
import { turning } from "../moving-nodes.ts";
import { bar, circle, facing, type Piece, place, type Point, rod, roundRect, sheet, solid, stud, surface, turned, wire } from "../solid.ts";
import { printed } from "./printed.ts";
import { chip, hoop, louvres, lying, quiet } from "./projector-parts.ts";

const flat = (list: readonly THREE.BufferGeometry[]) => mergeGeometries(list.map((g) => { const one = g.index ? g.toNonIndexed() : g; one.deleteAttribute("uv"); return one; }));

/** What stands on the shelves: a tall or a small can, or a bottle, in the colour of its label. */
const SHELF: readonly (readonly ["can" | "small" | "bottle", Material])[] = [
  ["bottle", "drink-tea"], ["bottle", "drink-tea"], ["bottle", "drink-water"], ["bottle", "drink-water"], ["bottle", "drink-amber"], ["bottle", "drink-orange"], ["bottle", "drinks-sea"], ["bottle", "drinks-hot"], ["bottle", "drinks-ice"], ["bottle", "drink-tea"],
  ["can", "drinks-hot"], ["can", "drinks-sea"], ["can", "drink-orange"], ["can", "drink-tea"], ["can", "drinks-ice"], ["bottle", "drink-amber"], ["bottle", "drink-water"], ["can", "drinks-dark"], ["can", "drink-orange"], ["can", "drinks-hot"],
  ["small", "drink-amber"], ["small", "drinks-dark"], ["small", "drink-amber"], ["small", "drinks-hot"], ["small", "drinks-sea"], ["small", "drink-can"], ["small", "drink-tea"], ["small", "drink-orange"], ["small", "drinks-dark"], ["small", "drink-amber"],
];
function sample([kind, label]: (typeof SHELF)[number], at: Frame, group: string): Piece[] {
  const mesh = { only: "mesh" } as const;
  const [r, h] = kind === "bottle" ? [31, 196] : kind === "can" ? [32, 122] : [26, 104];
  const outline: readonly Point[] = kind === "bottle" ? [[-r, 0], [r, 0], [r, 128], [14, 170], [14, h], [-14, h], [-14, 170], [-r, 128]] : [[-r, 0], [r, 0], [r, h], [-r, h]];
  const drawn = sheet(label, outline, on(at, 0, 0, 0), { only: "drawing", weight: 0.3, group, tint: true });
  if (kind !== "bottle") return [turned("drink-can", [[r * 0.96, 0], [r * 0.96, h - 6], [r * 0.82, h], [0.1, h - 2]], at, mesh, 10), turned(label, [[r, 7], [r, h - 9]], at, mesh, 10), sheet("drinks-white", circle(r * 0.42, 6), on(at, 0, h * 0.56, r + 0.4), mesh), drawn];
  return [turned(label === "drink-water" || label === "drinks-ice" ? "drink-water" : label, [[r * 0.96, 0], [r * 0.96, 122], [r * 0.68, 152], [13, 178]], at, mesh, 10), turned("drinks-white", [[r, 44], [r, 104]], at, mesh, 10), turned(label, [[r + 0.5, 58], [r + 0.5, 84]], at, mesh, 10), turned("drinks-white", [[15, 178], [15, h], [0.1, h]], at, mesh, 8), drawn];
}

const drinks = (shell: Material, ink: Material): Making => () => {
  const [w, top, front] = [1060, 1830, 360];
  const mid = (60 + top) / 2;
  const door = place(0, mid, front - 72);
  const [ww, wh, wy] = [944, 770, 1322];
  const [fx, fy] = [-150, 262];
  const money = place(356, 720, front);
  const flap = place(fx, fy + 66, front - 14);
  return {
    pieces: quiet([
      // the feet, the plinth with its slots, the case and the door with its two openings
      ...[-1, 1].flatMap((i) => [-1, 1].map((k) => stud("clock-steel", 26, 34, 0, facing.top(i * 440, 0, k * 280), { weight: 0.5 }, 12))), bar("drinks-dark", w - 40, 56, 640, 0, place(0, 60, -8), { weight: 1 }),
      bar(shell, w, top - 80, 640, 8, place(0, 80 + (top - 80) / 2, -40), { weight: 2 }), cut(shell, roundRect(w, top - 80, 12, 4), [roundRect(ww, wh, 10, 3).map(([x, y]): Point => [x, y + wy - mid - 10]), roundRect(560, 150, 10, 3).map(([x, y]): Point => [x + fx, y + fy - mid - 10])], 70, on(door, 0, 10, 0), { weight: 1.6 }),
      // the lit case: its white back, three shelves, what stands on them, the pane
      sheet("drinks-light", roundRect(ww, wh, 4, 2), place(0, wy, front - 79), { weight: 0.5, tint: true }), bar("drinks-light", ww - 40, 14, 20, 0, place(0, wy + wh / 2 - 12, front - 26), { weight: 0.5 }),
      ...upTo(3).flatMap((row): Piece[] => {
        const y = 1002 + 250 * (2 - row);
        return [
          bar("drinks-white", ww - 4, 6, 70, 0, place(0, y - 3, front - 42), { weight: 0.4, plain: true }), chip("drinks-white", roundRect(ww - 4, 46, 2, 1), 8, 1, place(0, y - 24, front - 16), { weight: 0.6 }),
          ...upTo(10).flatMap((k): Piece[] => {
            const [x, n] = [-414 + 92 * k, row * 10 + k];
            const hot = row === 2 && k > 5;
            const tag = place(x, y - 24, front - 8);
            return [
              ...sample(SHELF[n]!, place(x, y, front - 44), `row-${row}`), sheet(hot ? "drinks-hot" : "drinks-cold", roundRect(78, 10, 1, 1), on(tag, 0, 15, 0.2), { weight: 0.2, tint: true, group: `tag-${row}` }),
              ...[1, [6, 3, 2][row]!, 0].map((n, i) => sevenBar("dial-ink", n, 7, 13, 1.8, on(tag, -32 + 11 * i, -5, 0.2), { only: "mesh", lean: 0 })), bar(hot ? "drinks-hot" : "drinks-cold", 34, 18, 5, 0, on(tag, 20, -6, 2.5), { weight: 0.35, press: { names: [`drink-${n + 1}`], travel: 2.5 }, group: `button-${row}` }),
            ];
          }),
        ];
      }),
      sheet("clock-glass", roundRect(ww, wh, 10, 3), place(0, wy, front - 5), { only: "mesh" }), cut("clock-steel", roundRect(ww + 16, wh + 16, 14, 3), [roundRect(ww - 2, wh - 2, 9, 3)], 4, place(0, wy, front - 2), { weight: 0.8 }),
      // the words above
      ...printed(ink, "COLD & HOT DRINKS", 46, place(0, 1764, front - 1.6), { weight: 0.17 }),
      // the picture on the door: a wave, ice, a cold can
      chip("drinks-ice", roundRect(620, 440, 10, 3), 2, 0.4, place(-170, 640, front - 2), { weight: 0.8 }), sheet("drinks-sea", [[-306, -216], [306, -216], [306, 20], [240, 64], [170, 52], [90, 0], [10, -34], [-80, -20], [-170, 34], [-250, 48], [-306, 20]], place(-170, 640, front + 0.2), { weight: 0.4, tint: true }), sheet("drinks-cold", [[-306, -216], [306, -216], [306, -70], [220, -30], [120, -50], [20, -110], [-90, -120], [-200, -70], [-306, -60]], place(-170, 640, front + 0.5), { weight: 0.3, tint: true }),
      ...([[-250, 130, 16], [-216, 176, 9], [-120, 150, 22], [20, 176, 12], [70, 120, 18], [-190, 86, 10]] as const).map(([x, y, r]) => sheet("drinks-white", circle(r, 12), place(-170 + x, 640 + y, front + 0.4), { holes: [circle(r * 0.78, 12)], weight: 0.2, tint: true })), ...printed("drinks-white", "ICE COLD", 58, place(-250, 520, front + 0.9), { weight: 0.18, lean: 0.18 }),
      ...((at: Frame): Piece[] => [chip("drink-can", roundRect(110, 214, 12, 3), 3, 1, at, { weight: 0.5 }), sheet("drinks-hot", roundRect(110, 170, 2, 1), on(at, 0, 0, 3.2), { weight: 0.3, tint: true }), sheet("drinks-white", circle(34, 18), on(at, 0, 4, 3.5), { weight: 0.3, tint: true }), sheet("drink-orange", circle(22, 16), on(at, 0, 4, 3.8), { weight: 0.2, tint: true })])(place(54, 660, front)),
      // where the money goes: the note slot, the number, the coin slot, its lever, the cup for the change
      chip("drinks-dark", roundRect(240, 400, 10, 3), 5, 1.4, on(money, 0, 0, -2), { weight: 1 }), ...((at: Frame): Piece[] => [chip("hole", roundRect(120, 44, 4, 2), 1, 0.2, at, { weight: 0.5 }), ...[1, 3, 0].map((n, i) => sevenBar("drinks-digits", n, 18, 28, 4, on(at, -28 + 28 * i, 0, 1.4)))])(on(money, 0, 158, 3)),
      chip("clock-steel", roundRect(130, 62, 6, 3), 12, 3, on(money, 0, 74, 3), { weight: 0.8 }), sheet("hole", roundRect(92, 7, 2, 1), on(money, 0, 76, 15.2), { weight: 0.4 }), chip("led-green", roundRect(92, 5, 2, 1), 1, 0.2, on(money, 0, 62, 15), { weight: 0.2 }),
      lying("clock-chrome", [[27, 0], [27, 5], [23, 8], [0.1, 8]], on(money, 52, -8, 3), { weight: 0.7 }, 22, 18), sheet("hole", roundRect(5, 32, 1.5, 1), on(money, 52, -8, 11.4), { weight: 0.4 }), chip("clock-steel", roundRect(52, 22, 8, 3), 12, 4, on(money, -46, -8, 3), { weight: 0.6 }), ...printed("drinks-white", "COINS", 7, on(money, 52, -46, 3.2)),
      chip("clock-steel", roundRect(130, 76, 8, 3), 6, 2, on(money, 0, -138, 3), { weight: 0.7 }), sheet("hole", roundRect(108, 56, 6, 3), on(money, 0, -138, 9.2), { weight: 0.4 }), chip("clock-glass", roundRect(104, 34, 4, 2), 2, 0.5, on(money, 0, -128, 9.4), { weight: 0.4 }),
      // the way out below, behind a flap hung from its upper edge
      bar("drinks-dark", 566, 156, 4, 0, place(fx, fy, front - 70), { weight: 0.3 }), cut("drinks-dark", roundRect(610, 200, 16, 4), [roundRect(548, 138, 8, 3)], 12, place(fx, fy, front - 4), { weight: 1 }),
      ...turning("flap", flap.clone().multiply(place(0, 0, 0, 0, 90, 0)), [chip("plastic-char", roundRect(540, 128, 6, 3), 6, 2, on(flap, 0, -66, 0), { weight: 0.8 }), ...printed("drinks-white", "PUSH", 22, on(flap, 0, -70, 6.1), { weight: 0.16 })]),
      // the lock, a plate of small print, the hinges, the grille and the cord behind
      lying("clock-chrome", [[17, 0], [17, 5], [13, 8], [0.1, 8]], place(476, 440, front - 2), { weight: 0.5 }, 16, 14), chip("clock-steel", roundRect(90, 60, 3, 1), 1, 0.3, place(356, 330, front - 2), { weight: 0.4 }), ...upTo(5).map((k) => sheet("dial-ink", roundRect(k ? 70 : 44, 2.4, 0, 1), place(356 - (k ? 0 : 13), 350 - 9 * k, front - 0.8), { only: "mesh" })),
      ...[180, 1730].map((y) => bar("clock-steel", 10, 90, 26, 0, place(-w / 2 - 2, y, front - 74), { weight: 0.5 })), ...louvres("drinks-dark", 760, 300, 6, facing.back(0, 290, -front), { out: 6 }), wire("plastic-char", [[400, 130, -front], [410, 110, -front - 26], [420, 30, -front - 30], [440, 6, -front - 34], [380, 6, -front - 50]], 6, { weight: 0.6 }, 10, 5),
      ...louvres("hole", 700, 24, 3, place(0, 66, 312), { out: 2 }),
    ], 0.95, 0.35),
  };
};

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

export const STREET: Readonly<Record<string, Making>> = { "drinks-machine-white": drinks("drinks-white", "drinks-cold"), "drinks-machine-red": drinks("drinks-red", "drinks-white"), "air-conditioner-outdoor-unit": outdoorUnit };
