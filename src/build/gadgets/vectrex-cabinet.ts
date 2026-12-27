import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import { across, bar, circle, facing, type Piece, place, roundRect, sheet, skin, solid, stud, surface, turned } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { seam, slats } from "./parts.ts";

const casework: Material = "console-ash";
const shell: Material = "console-night";
const back = facing.back(0, 0, -146.05);
const detail = { weight: 0, only: "mesh" } as const;
const below = (x: number, y: number, z: number) => facing.bottom(x, y, z);

function crown(): Piece[] {
  // The lid rolls over the front, rises to the seam and turns down again.
  const profile = filleted([[-14, 310], [-14, 366], [14, 368.3], [110, 363, 5], [122.2, 362, 11], [122.2, 338], [82, 332], [82, 310]], 4);
  const grip = plate(-104, 321, 104, 351, 14, 6);
  const rim = plate(-120, 310, 120, 363, [1, 7, 7, 1], 3);
  return [
    solid(casework, skin([-120, 120].map((x) => across(profile, x)), 42), place(), { weight: 1.4 }),
    // A deep handhold, closed at the far end.
    solid(shell, layer(rim, 0, 44, [grip], [0, 2]), facing.back(0, 0, -14), { weight: 0.8 }),
    sheet("hole", grip, facing.back(0, 0, -14), { weight: 0 }),
    seam([[-117, 0], [117, 0]], 0.8, place(0, 368.3, 14, -90), detail),
    ...[-1, 1].map((s) => seam([[0, 0], [0, 22]], 0.8, (s > 0 ? facing.right : facing.left)(s * 120, 345, 14), detail)),
  ];
}

/** The slots continue round the rolled upper edge of the deeper back. */
function vents(): Piece[] {
  const high = (x: number): Vec3[] => [
    [x, 262, -146.2], [x, 291, -146.2], [x, 296, -145.3],
    [x, 300, -142.4], [x, 302.4, -138], [x, 305, -128],
  ];
  const vents = Array.from({ length: 23 }, (_, i) => {
    const x = (i - 11) * 6.75;
    return surface([high(x + 1.45), high(x - 1.45)]);
  });
  const hatch = (x: number, count: number, y: number, height: number) =>
    slats("hole", count, 6.75, 2.9, height, 0, back.clone().multiply(place(x, y)), detail);
  return [
    ...vents.map((mesh) => solid("hole", mesh, place(), detail)),
    ...[-1, 1].map((s) => hatch(s * 64, 4, 174, 54)),
    hatch(0, 23, 51, 54),
    ...[-1, 1].flatMap((s) => {
      const at = facing.back(s * 105, 0, -58);
      return [
        ...[47, 68, 141, 162].map((y) => slats("hole", 2, 5.8, 2.6, 15, 0, at.clone().multiply(place(0, y)), detail)),
        sheet("hole", circle(4.8, 12, 0, s > 0 ? 94 : 26), at, detail),
      ];
    }),
  ];
}

export function rear(): Piece[] {
  const profile = filleted([[-58, 8], [-146.05, 8, 6], [-146.05, 291, 14], [-58, 320]], 5);
  const plateAt = back.clone().multiply(place(-55, 234));
  const ring = circle(20, 24);
  return [
    // The shoulders end before the back of the tube. The two steps are
    // visible separately from the side, below the grip.
    bar(shell, 240, 224, 83, 0, place(0, 198, -16.5), { weight: 0.9 }),
    ...[-1, 1].map((s) => {
      const outline = filleted([[-58, 89, 5], [-58, 343, 7], [14, 345], [14, 84]], 3);
      return solid(casework, skin([s * 117, s * 122].map((x) => across(outline, x))), place(), { weight: 0.6 });
    }),
    ...crown(),
    solid(shell, skin([-85, 85].map((x) => across(profile, x)), 45), place(), { weight: 1.2 }),
    ...vents(),
    // Only the shallow panel recesses remain on the back.
    ...[[24, 235, 104, 48], [0, 174, 84, 52], [0, 111, 100, 62]].map(([x, y, w, h]) =>
      sheet("case-matte", roundRect(w, h, 1, 2), back.clone().multiply(place(x, y)), detail)),
    sheet("console-ash", ring, plateAt, { ...detail, holes: [circle(17.5, 24)] }),
    sheet("hole", circle(17.5, 24), plateAt, detail),
    sheet("case-matte", circle(11, 18, 34, 38), back, { ...detail, lift: 0.3 }),
    sheet("hole", circle(2.5, 10, 34, 38), back, { ...detail, lift: 0.4 }),
    // The exit is under the case. The mains lead is captive.
    bar("case-matte", 68, 12, 14, 2, place(27, 11, -139), { ...detail }, 1),
    stud("rubber", 5, 7, 0.8, below(26, 9, -132), detail, 12),
    ...[-1, 1].flatMap((s) => [
      ...[84, -122].map((z) => turned("rubber", [[0, 0], [7.8, 0], [8.5, 1], [9, 6], [10, 8]], place(s * 77, 0, z), { weight: 0.65, plain: true }, 14, 8)),
      sheet("hole", circle(3, 12), below(s * 77, 0, 84), detail),
    ]),
  ];
}

/** The tunnel ends at the edge connector. The guides meet the two
 * shoulders of the 29.5 mm foot, leaving the label clear of the trim. */
function slot(): Piece[] {
  const port = facing.right(127.5, 36, 8);
  const cut = roundRect(76, 24.5, 1.3, 2);
  const frame = roundRect(88, 34, 3, 3);
  const guide = (side: number) => bar("case-matte", 2.7, 8, 28, 0, port.clone().multiply(place(side * 36.1, 5.9, -14)), detail);
  return [
    solid("console-night", layer(frame, -16.5, 0, [cut], [0, 1]), port, { weight: 0.75 }),
    solid("case-matte", layer(cut, -31, -16, [roundRect(69, 20.5, 1, 2)]), port, detail),
    sheet("hole", cut, port.clone().multiply(place(0, 0, -31.1)), detail),
    ...[-1, 1].map(guide),
    bar("plastic-black", 60, 9.6, 14.8, 0, port.clone().multiply(place(0, -1.4, -23.6)), detail),
    sheet("hole", roundRect(50, 2.8, 0.4, 1), port.clone().multiply(place(0, -1.4, -16.2)), detail),
    slats("contact-copper", 18, 2.54, 0.8, 1.35, 0, port.clone().multiply(place(0, -1.4, -16.15)), detail),
  ];
}

export function base(): Piece[] {
  const cheek = filleted([[-58, 8, 6], [116, 8, 9], [116, 86], [-58, 86]], 4);
  const side = (s: number): Piece[] => {
    const canvas = (s > 0 ? facing.right : facing.left)(s * 111, 0, 14);
    return [
      solid(casework, layer(s > 0 ? cheek.map(([z, y]): [number, number] => [-z, y]).reverse() : cheek, 97, 111, s > 0 ? [plate(-48, 23, 32, 49)] : [], [0, 1]), canvas.clone().setPosition(0, 0, 0), { weight: 1.1 }),
      seam([[0, 9], [0, 85]], 0.6, canvas, detail),
      // A guide along the wall and the pivot tab at the foot.
      bar("case-matte", 3, 55, 3, 0, place(s * 96, 44, 98), detail),
      bar("plastic-black", 6, 7, 15, 0.6, place(s * 94, 12.5, 110), { weight: 0.45 }, 1),
      stud("console-ash", 3.7, 5, 0.3, (s > 0 ? facing.left : facing.right)(s * 98, 11.5, 110), { weight: 0.3 }, 12),
    ];
  };
  return [
    ...side(-1), ...side(1),
    bar(shell, 194, 3, 165, 0, place(0, 9.5, 24.5), { weight: 0.9 }),
    bar(shell, 193, 76, 113, 0, place(-0.5, 49, -1.5), { weight: 0.8 }),
    ...slot(),
  ];
}
