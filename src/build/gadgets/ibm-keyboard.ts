// The US 1501100. The two columns on the left have their own well.
// The eleven-unit span from the first letter to the right Shift is
// staggered. The Enter and + keys occupy two and three rows respectively.
import { CatmullRomCurve3, Vector3 } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { EARLY_WIRES } from "../../early-computers-moving.ts";
import type { DeviceState } from "../../moving.ts";
import { type CapLayout, type CapRow, caps, capsOf } from "../caps.ts";
import { type Doored, doorOf } from "../doors.ts";
import { filleted } from "../forms.ts";
import type { Lay } from "../placing.ts";
import { across, bar, cable, facing, type Piece, type Point, place, roundRect, sheet, skin, solid, trailing, turned } from "../solid.ts";
import { layWire, wireLength } from "../wire.ts";
import { dinPlug } from "./ibm-leads.ts";
import { seam } from "./parts.ts";
import { eased } from "./pocket-parts.ts";

const pitch = 19.05;
const acrossKeys = 21.45;
const main = 2.45;
const pad = main + 15;
const pale = "key-chalk";
const grey = "putty";

// Row heights, dish and lean estimated from the front and oblique views.
// Each cap starts below the lip of the well. The downward stroke is 4 mm.
const profiles = [
  [18, 3.1],
  [16, 1.7],
  [15, 0],
  [15.5, -1.5],
  [16.5, -2.8],
];
function row(n: number, from: number, keys: number[], names: string[], mat: CapRow["mat"] = pale): CapRow {
  const [high, lean] = profiles[n];
  return { y: (2 - n) * pitch, from, keys, names, mat, shape: { high, lean, side: 2.6, front: 2, back: 2, dish: 0.85, round: 0.85 } };
}

const rows: CapRow[] = [
  ...profiles.map((_, i) => row(i, 0, [1, 1], [`f${2 * i + 1}`, `f${2 * i + 2}`], grey)),
  row(0, main, [1, -12, 1.75, -0.25, 2, 2], ["escape", "backspace", "num-lock", "scroll-lock"], grey),
  row(0, main + 1, Array(12).fill(1), [..."1234567890", "minus", "equal"]),
  row(1, main, [1.5, -13.5, -3, 1], ["tab", "numpad-subtract"], grey),
  row(1, main + 1.5, Array(12).fill(1), [..."qwertyuiop", "bracket-left", "bracket-right"]),
  row(2, main, [1.75], ["control"], grey),
  row(2, main + 1.75, Array(12).fill(1), [..."asdfghjkl", "semicolon", "quote", "backquote"]),
  row(3, main, [1.25, -11, 1.5, 1], ["shift", "shift-right", "print-screen"], grey),
  row(3, main + 1.25, Array(11).fill(1), ["backslash", ..."zxcvbnm", "comma", "period", "slash"]),
  row(4, main, [2, -9.75, 2], ["alt", "caps-lock"], grey),
  { ...row(4, main + 2, [9.75], ["space"]), shape: { high: 17, side: 2.3, front: 2.1, back: 2.1, dish: -0.75, round: 1 } },
  ...[7, 4, 1].map((n, i) => row(i + 1, pad, [1, 1, 1], [`numpad${n}`, `numpad${n + 1}`, `numpad${n + 2}`])),
  row(4, pad - 1, [2, 2], ["numpad0", "numpad-decimal"]),
  { ...row(2, pad - 1, [1], ["return"], grey), y: pitch / 2, deep: 2 * pitch },
  { ...row(3, pad + 3, [1], ["numpad-add"], grey), deep: 3 * pitch },
];
const layout: CapLayout = {
  unit: pitch,
  gap: 1.2,
  across: acrossKeys,
  mat: pale,
  shape: { high: 15, side: 2.6, front: 2, back: 2 },
  rows,
  travel: 4,
};
const deck = place(0, 32, 22, -85);
const at = (x: number, y: number, z = 0) => deck.clone().multiply(place(x, y, z));

function keys(fitted: boolean): Piece[] {
  const left = (-acrossKeys * pitch) / 2;
  const well = (start: number, units: number) => {
    const x = left + (start + units / 2) * pitch;
    return roundRect(units * pitch + 1.4, 5 * pitch + 1.4, 1, 1).map(([u, v]): Point => [u + x, v]);
  };
  const wells = [well(0, 2), well(main, 19)];
  const housing = roundRect(470, 199, 4, 2).map(([x, y]): Point => [x, y + 22]);
  const cover = eased(housing, 0, 10, { holes: wells, front: 2, steps: 2 });
  return [
    solid("key-chalk", cover, at(0, 0), { weight: 1.35, crease: 40 }),
    ...wells.map((points) => sheet("plastic-char", points, at(0, 0, 0.2), { weight: 0.5 })),
    bar("key-chalk", 438, 4, 5, 0.8, at(0, 51, 10.8), { weight: 0.55 }, 1),
    ...caps(layout, at(0, 0, 0.5), { weight: 0.45, tops: 0.3, inner: 0.25, tint: true }).map((piece, i) => {
      // Keep the same taper on the small fitted view. Its narrowest
      // cap already spans only a few pixels in the whole set.
      const shape = rows[i].shape;
      const faces = capsOf(layout, rows[i]).map(({ x, y, w, d }) => {
        const outline = roundRect(w - 3, d - 3, 0, 1);
        return sheet(piece.mat, outline, place(x, y, shape?.high ?? 15), { lift: 0 }).mesh;
      });
      const simplified = {
        ...piece,
        mesh: fitted && piece.line ? piece.line : piece.mesh,
        plain: true,
        group: piece.mat,
        line: fitted ? mergeGeometries(faces) : piece.line,
      };
      const split = piece.split;
      return {
        ...simplified,
        split: (frame: ReturnType<typeof place>) =>
          (split?.(frame) ?? []).map((k, j) => ({
            ...k,
            mesh: fitted && k.line ? k.line : k.mesh,
            line: fitted ? faces[j] : k.line,
            plain: true,
            group: piece.mat,
          })),
      };
    }),
  ];
}

// The cover and the pan meet below the keys. The raised back has two
// short side tabs and a captive cord emerging a quarter of the way in.
function base(): Piece[] {
  const side = filleted(
    [
      [100, 4],
      [100, 25, 3],
      [-100, 42, 3],
      [-100, 5, 2],
    ],
    2,
  );
  const tray = skin([across(side, -234), across(side, 234)], 38);
  return [
    solid("putty", tray, place(), { weight: 1.2 }),
    ...[-1, 1].flatMap((s) => [
      bar("key-stone", 16, 11, 17, 1, place(s * 242, 28, -82), { weight: 0.45 }, 1),
      bar("rubber", 25, 4, 17, 1, place(s * 206, 2, 79), { weight: 0.4 }, 1),
      bar("rubber", 22, 4, 15, 1, place(s * 206, 2, -79), { weight: 0.4 }, 1),
      seam(
        [
          [-92, 17],
          [92, 10],
        ],
        0.6,
        (s === 1 ? facing.right : facing.left)(s * 234, 0, 0),
        { weight: 0.35 },
      ),
    ]),
    turned(
      "rubber",
      [
        [6, 0],
        [5, 5],
        [3.7, 11],
      ],
      place(-150, 27, -100, -90),
      { weight: 0.5 },
      12,
      8,
    ),
  ];
}

// The sleeve lies just in front of the case. Follow its left side
// before turning across the rear. The bow on the left takes up the slack.
function aroundCase(length: number) {
  const path = (reach: number) =>
    new CatmullRomCurve3(
      [
        [-150, 27, -111],
        [-159, 23, -126],
        [-195, 12, -130],
        [-260, 9, -130],
        [-324, 9, -160],
        [-reach, 9, -300],
        [-reach, 9, -510],
        [-reach + 75, 9, -645],
        [-305, 9, -734],
        [-142, 9, -745],
        [-60, 12, -695],
        [-42, 24, -650],
        [-42, 32, -618],
      ].map((p) => new Vector3(...p)),
    )
      .getPoints(65)
      .map((p) => p.toArray());
  let lo = 400,
    hi = 850;
  for (let i = 0; i < 14; i++) {
    const reach = (lo + hi) / 2;
    if (wireLength(path(reach)) < length) lo = reach;
    else hi = reach;
  }
  return { points: path((lo + hi) / 2), coil: null };
}

function lead(lay?: Lay): Piece[] {
  const run = EARLY_WIRES["ibm-5150-keyboard"];
  const plug = lay?.plug ?? place(282, 8, 39, 0, -22);
  const nose = new Vector3(0, 0, 1).transformDirection(plug);
  const cord = lay
    ? aroundCase(run.length)
    : layWire({
        ...run,
        from: [-150, 27, -111],
        out: [0, -1],
        to: new Vector3(0, 0, -50).applyMatrix4(plug).toArray(),
        into: [nose.x, nose.z],
        coil: [18, -205],
        radius: 65,
        spring: true,
      });
  const points = cord.points.map(([x, y, z]): [number, number, number] => [x, Math.max(9, y), z]);
  const curls = { across: 18, pitch: lay ? 18 : 11, ends: 88, samples: 6, sides: lay ? 3 : 4 };
  return [cable("wire-black", { ...cord, points }, run.thick, curls), ...trailing(dinPlug(plug))];
}

export function ibmKeyboard(lay?: Lay, state?: DeviceState): Doored {
  const feet = [-1, 1].map((s) => bar("key-stone", 16, 4, 35, 0.8, place(s * 220, 4, -64.5), { weight: 0.45 }, 1));
  return {
    pieces: [...base(), ...keys(!!lay), ...lead(lay)],
    doors: [{ ...doorOf("ibm-5150-keyboard", "feet", state, { pieces: feet }), behind: true }],
  };
}
