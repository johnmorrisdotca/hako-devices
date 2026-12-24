// The black Atari consoles of the eighties, their corners solved from photographs from four sides at once.
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Material, Vec3 } from "../kit.ts";
import { across, atHeight, circle, dots, facing, type Gadget, inset, moveAll, type Piece, place, type Point, pushed, roundRect, sheet, skin, solid, type Solid, stud, surface } from "../solid.ts";
import { letter } from "./controllers.ts";
import { seam } from "./parts.ts";

const deg = (rise: number) => (Math.atan(rise) * 180) / Math.PI;

/** Many small flat shapes on one face, as one piece. */
const many = (mat: Material, shapes: readonly (readonly Point[])[], at: ReturnType<typeof place>, more: Parameters<typeof sheet>[3] = {}): Solid => {
  const { line: _, ...rest } = more;
  const all = shapes.map((points) => sheet(mat, points, at, rest));
  return { ...all[0], mesh: mergeGeometries(all.map((s) => s.mesh)) };
};

/**
 * The wedge of 1982 with four sockets, 381 by 343 by 105 mm: a brushed silver band across a black slope, two fields of slots beside the way in for the cartridge, and at the back a smoked lid over the
 * bay where the two controllers are kept. The lid is a group of its own; its hinge is in gadget-rows.ts.
 */
export function atari5200(): Gadget {
  const top: Material = "atari-black";
  const side: Material = "atari-grain";
  const deck = (z: number) => (z > 101 ? 62.8 - (z - 101) * 0.25 : 62.8 + (101 - z) * 0.166);
  const hood = (z: number) => 90.4 - (z + 64) * 0.152;
  const seamAt = (z: number) => 18.6 + (170.2 - z) * 0.1585;
  // a frame on the slope with its middle at z0, and places given as x and z laid on it
  const slope = (rise: number, y: (z: number) => number) => (z0: number, out = 0) => place(0, y(z0) + out, z0, -90 + deg(rise), 0, 0);
  const onDeck = slope(0.166, deck);
  const onFront = slope(0.25, deck);
  const laid = (points: readonly Point[], z0: number, rise = 0.166): Point[] => points.map(([x, z]) => [x, (z0 - z) * Math.hypot(1, rise)]);
  const box = (x0: number, x1: number, z0: number, z1: number): Point[] => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const bar = (mat: Material, x0: number, x1: number, profile: readonly Point[], more: Parameters<typeof solid>[3] = {}) => solid(mat, skin([across(profile, x0), across(profile, x1)], 24), place(), { weight: 0, crease: 24, ...more });
  const FRONT = deg(2.9 / 23.9);
  const face = (x: number, y: number, out = 0) => place(x, y, 170.3 + (y - 18.7) * 0.1213 + out, FRONT * 1, 0, 0);

  // the upper shell: its ends eased by a glossy bevel, and a real opening for the cartridge
  const nose = (drop: number, back: number): Point[] => [[170.3 - (back ? 0.4 : 0), 18.7], [173.2 - back, 42.4 - drop], [171.4 - back, 45.2 - drop], [101, deck(101) - drop], [-20.4, deck(-20.4) - drop], [-20.4, 34]];
  const slab = (x0: number, x1: number, z0: number, z1: number) => bar(top, x0, x1, [[z0, deck(z0)], [z1, deck(z1)], [z1, 34], [z0, 34]], { only: "mesh" });
  const whole = (drop: number, back: number): Point[] => [...nose(drop, back).slice(0, 4), [-64, deck(-64) - drop], [-64, seamAt(-64)]];
  const ends: readonly (readonly [number, number, number])[] = [[-190.5, 3.3, 1.2], [-187.3, 0, 0], [187.3, 0, 0], [190.5, 3.3, 1.2]];
  const flank = (s: 1 | -1): Piece => {
    const profile = (drop: number): Point[] => [[-20.4, deck(-20.4) - drop], [-64, deck(-64) - drop], [-64, 34], [-20.4, 34]];
    return solid(top, skin([across(profile(0), s * 63.4), across(profile(0), s * 187.3), across(profile(3.3), s * 190.5)], 24), place(), { weight: 0, only: "mesh" });
  };

  // the base: straight sides that lean in to a foot, set back under the front edge, and rise to the two wings behind
  const cut = ([z, wide, low, foot, y]: readonly number[]): Vec3[] => [[-190.4, seamAt(z), z], [190.4, seamAt(z), z], [wide, low, z], [foot, y, z], [-foot, y, z], [-wide, low, z]];
  const base = [[170.2, 190, 18.2, 188, 18], [164, 189.6, 17.4, 174, 16.4], [151, 189.2, 16.4, 172, 0], [-64, 188.6, 8.6, 180, 0]].map(cut);
  const shoulder = (z: number) => (z > -122 ? hood(z) - 13 : z > -131 ? hood(-122) - 13 - (-122 - z) * 2.5 : 64);
  const wing = (s: 1 | -1): Piece[] => {
    const part = ([z, wide, low, foot, y]: readonly number[]): Vec3[] => [[s * 98, shoulder(z), z], [s * 190.4, shoulder(z), z], [s * wide, low, z], [s * foot, y, z], [s * 98, y, z]];
    return [
      solid(side, skin([[-63.9, 188.6, 8.6, 180, 0], [-67, 188.6, 8.4, 180, 0], [-92, 189, 41.2, 187, 41], [-122, 189.4, 46.6, 187.6, 46.4], [-131, 189.6, 49, 187.8, 48.8], [-168, 190, 56.2, 188.4, 56]].map(part), 24), place(), { weight: 0.8, group: "base", crease: 24 }),
      // the wall outside the shoulder that the lid comes down over, and the post it turns on
      solid(side, skin([[-64, 0], [-168, 0]].map(([z]): Vec3[] => [[s * 185.6, hood(z) - 8.6, z], [s * 190.5, hood(z) - 8.6, z], [s * 190.5, shoulder(z) - 2, z], [s * 185.6, shoulder(z) - 2, z]]), 24), place(), { weight: 0, group: "base" }),
      solid(side, skin([[186.6, 0], [182.6, 0.8]].map(([x, by]): Vec3[] => ([[-131, 78], [-136.6 - by, 100 - by], [-145, 101.4 - by], [-148, 78]] as Point[]).map(([z, y]) => [s * x, y, z])), 24), place(), { weight: 0, only: "mesh" }),
      sheet("hole", [[-7.5, 7.6], [6.5, 9.4], [1.2, 0]].map(([u, v]): Point => [u * -s, v]), (s > 0 ? facing.right : facing.left)(s * 190.6, 80, -134), { weight: 0, only: "mesh" }),
      // the sunk field on the shoulder, with the light on its bevel
      sheet("atari-smooth", box(s * 104, s * 181, -24, 24), place(0, shoulder(-94), -94, -90 + deg(0.152), 0, 0), { weight: 0, only: "mesh" }),
    ];
  };
  const wall = (s: 1 | -1) => bar(side, s * 95, s * 98.2, [[-64, 0], [-164, 0], [-171.6, 57], [-170, 66], [-131, 66], [-122, shoulder(-122)], [-64, shoulder(-64)]], { weight: 0.8, group: "base" });

  // slots, teeth and the vents in the foot
  const slots = (s: 1 | -1) => many("hole", Array.from({ length: 19 }, (_, i) => laid(box(s * (75.8 + i * 5.6) - 1.3, s * (75.8 + i * 5.6) + 1.3, -13.2, -62.4), -38)), onDeck(-38), { weight: 0, lift: 0.12 });
  const teeth = many("hole", Array.from({ length: 60 }, (_, i) => laid([[i * 5.96 - 178.6, 113.6], [i * 5.96 - 176.6, 101.6], [i * 5.96 - 174.2, 101.6], [i * 5.96 - 175.4, 113.6]], 107, 0.25)), onFront(107), { weight: 0, lift: 0.12 });
  const footRise = deg(13 / 16.4);
  const vents = many("hole", Array.from({ length: 60 }, (_, i) => box(i * 5.6 - 166.8, i * 5.6 - 163.4, -4.6, 5)), place(0, 8.2, 157.6, footRise, 0, 0), { weight: 0, lift: 0.2 });

  // a socket for a controller: a dark frame, a shell with slanted ends, fifteen pins in two rows
  const socket = (x: number): Piece[] => {
    const shell: Point[] = [[-14.6, -5.4], [14.6, -5.4], [16, 4], [14.6, 5.4], [-14.6, 5.4], [-16, 4]];
    const inner = shell.map(([u, v]): Point => [u * 0.9, v * 0.72]);
    return [
      sheet("hole", roundRect(37, 13, 0.8, 1), face(x, 32.6), { weight: 0.5, lift: 0.2 }),
      pushed("plug-grey", shell, 2, 0.4, face(x, 32.6), { weight: 0.5, line: sheet("plug-grey", shell, place()).mesh }, 1),
      sheet("hole", inner, face(x, 32.6, 2), { weight: 0.4 }),
      dots("steel", 0.6, [Array.from({ length: 8 }, (_, i): Point => [i * 3 - 10.5, 1.6]), Array.from({ length: 7 }, (_, i): Point => [i * 3 - 9, -1.6])], face(x, 32.6, 2.1), { seg: 8, only: "mesh" }),
    ];
  };

  // the lid: a smoked plate with a bevel behind and a back that reaches down to the base, open below
  const lidTop: Point[] = [[-64.8, hood(-64.8)], [-157.6, hood(-157.6)], [-162.6, hood(-157.6) - 2.2], [-169.4, 73], [-166.8, 73], [-160.8, hood(-157.6) - 4], [-157, hood(-157.6) - 2.7], [-64.8, hood(-64.8) - 2.6]];
  const lidEnd = (drop: number): Point[] => [[-64.8, hood(-64.8) - drop], [-157.6, hood(-157.6) - drop], [-162.6, hood(-157.6) - 2.2 - drop], [-169.4, 73], [-163.6, 73], [-157, hood(-157.6) - 8.2], [-64.8, hood(-64.8) - 8.2]];
  const lid: Piece[] = ([
    solid("atari-smooth", skin([across(lidTop, -187.3), across(lidTop, 187.3)], 20), place(), { weight: 1.2, crease: 20, line: skin([[-190.5, 3.3], [-187.3, 0], [187.3, 0], [190.5, 3.3]].map(([x, drop]) => across(lidEnd(drop), x)), 20) }),
    ...[1, -1].map((s) => solid("atari-smooth", skin([across(lidEnd(0), s * 187.3), across(lidEnd(3.3), s * 190.5)], 20), place(), { weight: 0, only: "mesh" })),
    sheet("atari-smoke", box(-187, 187, -46, 46), place(0, hood(-111) - 2.62, -111, 90 + deg(0.152), 0, 0), { weight: 0, only: "mesh" }),
    sheet(top, box(-186.8, 186.8, -46, 46.4), place(0, hood(-111), -111, -90 + deg(0.152), 0, 0), { weight: 0, lift: 0.05, only: "mesh" }),
  ] as Solid[]).map((piece) => ({ ...piece, group: "lid" }));

  const band: Point[] = [[71, deck(71) + 0.5], [-11.8, deck(-11.8) + 0.5], [-11.8, deck(-11.8) - 1], [71, deck(71) - 1]];
  const mouth = laid(box(-63.4, 63.4, -54.6, -20.6), -37.6);
  const well = (y: number, x: number, z0: number, z1: number): Vec3[] => [[-x, y, z0], [x, y, z0], [x, y, z1], [-x, y, z1], [-x, y, z0]];
  const under = (x: number, z: number, y = 0) => facing.bottom(x, y, z);
  const LEG = deg(25 / 41);
  const leg = (x: number, y: number) => place(x, y, -67 - (y * 25) / 41, 0, 180, 0).multiply(place(0, 0, 0, LEG, 0, 0));
  const pieces: Piece[] = [
    // the bay between the wings: its floor, its walls and the strip across the back
    bar(side, -98, 98, [[-64, 0], [-164, 0], [-164.4, 3], [-64, 3]], { weight: 0.8, group: "base" }),
    ...wing(-1), ...wing(1),
    wall(-1), wall(1),
    bar(side, -98, 98, [[-164, 0], [-171.6, 57], [-168.4, 57], [-161, 0]], { weight: 1, group: "base" }),
    bar(side, -190.4, 190.4, [[-165.4, 56], [-169.2, 56], [-169.6, 72.2], [-165.4, 72.2]], { weight: 1, group: "base" }),
    solid(side, skin(base, 24), place(), { weight: 1.2, crease: 24 }),
    solid(top, skin(ends.map(([x, drop, back]) => across(nose(drop, back), x)), 20), place(), { weight: 1.4, crease: 20, line: skin(ends.map(([x, drop, back]) => across(whole(drop, back), x)), 20) }),
    flank(-1), flank(1), slab(-63.5, 63.5, -54.6, -64),
    solid("hole", skin([across([[170.4, 18.5], [-168, 72.1], [-168, 72.7], [170.4, 19.1]], -190.62), across([[170.4, 18.5], [-168, 72.1], [-168, 72.7], [170.4, 19.1]], 190.62)], 24), place(), { weight: 0, only: "mesh" }),
    // the way in for the cartridge: four walls that slope to a deep slot
    sheet("hole", mouth, onDeck(-37.6), { weight: 0.6, lift: 0.12, only: "drawing" }),
    sheet("console-key", laid(box(-61, 61, -54, -43), -37.6), onDeck(-37.6), { weight: 0, lift: 0.2, only: "drawing" }),
    solid("hole", surface([well(deck(-20.4) + 0.4, 63.4, -54.6, -20.6), well(80, 61, -43, -21), well(38, 57, -43, -23)].map((row) => [...row].reverse())), place(), { weight: 0, only: "mesh" }),
    sheet(top, [[-62.6, -6.6], [62.6, -6.6], [61, 6.6], [-61, 6.6]].map(([x, v]): Point => [x, -v]), place(0, 82.7, -48.4, -90 - deg(6 / 10.4), 0, 0), { weight: 0, lift: 0.3, only: "mesh" }),
    sheet("hole", box(-57, 57, -10.5, 10.5), facing.top(0, 38.2, -33.5), { weight: 0, only: "mesh" }),
    slots(-1), slots(1),
    // the silver band
    solid("brushed-silver", skin([[-190.8, 3.3], [-187.2, 0], [187.2, 0], [190.8, 3.3]].map(([x, drop]) => across(band.map(([z, y]): Point => [z, y - drop]), x)), 20), place(), { weight: 1 }),
    // the glossy strip before it, the teeth under its edge and the power button
    sheet("atari-smooth", laid(box(-187, 187, 71, 100.8), 86), onDeck(86), { weight: 0, lift: 0.08, only: "mesh" }),
    seam([[-187, 0], [187, 0]], 0.7, onFront(101.4), { weight: 0.4 }),
    teeth,
    sheet("hole", laid(box(145.4, 176.4, 72.4, 97.4), 85), onDeck(85), { weight: 0, lift: 0.14, only: "mesh" }),
    pushed("atari-smooth", laid(box(147.4, 174.4, 74.6, 95.6), 85), 1.8, 0.4, onDeck(85), { weight: 0.7, press: { names: ["power"], travel: 1 } }, 1),
    letter("button-scarlet", "POWER", 2.4, 0.45, onDeck(85, 1.86).multiply(place(160.6, 6.6, 0)), { step: 3, only: "mesh", press: { names: ["power"], travel: 1 } }),
    // the front: a sunk panel with the four sockets, and the vents of the foot below
    sheet("console-coal", box(-109.8, 105, -8.6, 8.8), face(0, 32.4), { weight: 0.5, lift: 0.1 }),
    ...[-78.4, -27.1, 24, 75.2].flatMap(socket),
    { ...vents, only: "mesh" },
    // behind: two latches, the power socket and the switch on the leg, the hatch on the other
    ...[1, -1].map((s) => sheet("hole", box(-19, 19, -2.8, 2.8), facing.back(s * 147, 66.4, -169.5), { weight: 0.5 })),
    sheet("hole", roundRect(11, 11, 1, 1), leg(158, 26), { weight: 0.4 }),
    stud("steel", 1.2, 3, 0.3, leg(158, 26), { weight: 0, only: "mesh" }, 10),
    sheet("hole", roundRect(10, 6.6, 0.6, 1), leg(134, 27), { weight: 0.4 }),
    seam([[-34, -9], [34, -9], [34, 9], [-34, 9], [-34, -9]], 0.6, leg(-142, 24), { weight: 0.3 }),
    ...lid,
    // underneath: a shallow tray for winding the cord, four feet, screws
    sheet("hole", roundRect(330, 196, 12, 5), under(0, 48), { weight: 0, lift: 0.1, only: "mesh" }),
    sheet("console-coal", roundRect(312, 178, 12, 5), under(0, 46), { weight: 0, lift: 0.2, only: "mesh" }),
    ...[0, 7, 14].map((by) => seam([...roundRect(300 - by * 2, 152 - by * 2, 60, 9), [150 - by, 0]], 4.6, under(0, 46), { mat: "rubber", weight: 0, only: "mesh" })),
    pushed(side, roundRect(236, 83, 5, 3), 1.2, 0.3, under(0, 45.4), { weight: 0, only: "mesh" }, 1),
    ...[[-85, -153], [85, -153], [-166, 137], [166, 137]].map(([x, z]) => stud("rubber", 6.6, 1, 0.3, under(x, z), { weight: 0.2, only: "mesh" }, 18)),
    ...[[-62, -131], [62, -131], [-142, 131], [142, 131], [-104, -60], [104, -60]].map(([x, z]) => sheet("hole", circle(3.8, 18), under(x, z), { weight: 0, only: "mesh" })),
  ];
  return { pieces, prints: [{ id: "front", at: [-70, deck(29.6) + 0.8, 29.6], turn: [-90 + deg(0.166), 0, 0], w: 200, h: 50 }] };
}

const RAINBOW: readonly Material[] = ["rainbow-yellow", "rainbow-orange", "rainbow-red", "rainbow-plum", "rainbow-violet", "rainbow-blue", "rainbow-teal", "rainbow-green"];

/**
 * The slab of 1986, 298 mm across: rounded in front and behind, leaning back at fourteen degrees on a base with two legs. A silver band with a thin rainbow, four keys in a strip along the front, a row of
 * slots round the back edge, and between the legs the panel with its sockets and two rails for winding the cords on.
 */
export function atari7800(): Gadget {
  const top: Material = "atari-black";
  const side: Material = "console-rib";
  const LEAN = deg(0.246);
  // the slab is built level: x across, its height, and how far back from the rainbow; then it leans
  const slab = place(0, 0, 0, LEAN, 0, 0);
  const onSlab = (x: number, back: number, high = 59.9) => slab.clone().multiply(facing.top(x, high, -back));
  const roll: Point[] = [[96, 59.9], [103.6, 58.7], [110, 55.6], [114.8, 50.8], [117.4, 44.6], [116.4, 38.4], [112.4, 33], [105, 29.8]];
  const nose: Point[] = [[-84, 29.8], [-92, 32.4], [-97, 38], [-98.7, 44.8], [-96.8, 51.4], [-91.6, 56.9], [-83.6, 59.7], [-78, 59.9]];
  const flat = (points: readonly Point[]): Point[] => points.map(([back, high]) => [-back, high]);
  const whole = flat([...nose, ...roll]);
  const ends = (points: readonly Point[], s: number, from: number) => skin([across(points, s * from), across(points, s * 146.7), across(inset(points, 2.2), s * 149)], 40);
  const WELL = [42.8, 73.4, 45] as const;
  const shell: Piece[] = [
    ...[1, -1].map((s) => solid(top, ends(whole, s, WELL[2]), slab, { weight: 0, only: "mesh" })),
    solid(top, skin([across(flat([...nose, [WELL[0], 59.9], [WELL[0], 29.8]]), -WELL[2]), across(flat([...nose, [WELL[0], 59.9], [WELL[0], 29.8]]), WELL[2])], 40), slab, { weight: 0, only: "mesh" }),
    solid(top, skin([across(flat([[WELL[1], 29.8], [WELL[1], 59.9], ...roll]), -WELL[2]), across(flat([[WELL[1], 29.8], [WELL[1], 59.9], ...roll]), WELL[2])], 40), slab, { weight: 0, only: "mesh" }),
    solid(top, skin([across(inset(whole, 2.2), -149), across(whole, -146.7), across(whole, 146.7), across(inset(whole, 2.2), 149)], 40), slab, { weight: 1.4, crease: 34, only: "drawing" }),
    // the line where the two halves meet
    solid("hole", skin([44.3, 45].map((y) => atHeight([[-146.7, -98.85], [146.7, -98.85], [149.12, -96.4], [149.12, 115], [146.7, 117.55], [-146.7, 117.55], [-149.12, 115], [-149.12, -96.4]], y)), 24), slab, { weight: 0, only: "mesh" }),
  ];
  const well = (by: number, high: number): Vec3[] => [[-WELL[2] + by, high, -WELL[0] - by / 3], [WELL[2] - by, high, -WELL[0] - by / 3], [WELL[2] - by, high, -WELL[1] + by / 3], [-WELL[2] + by, high, -WELL[1] + by / 3], [-WELL[2] + by, high, -WELL[0] - by / 3]];

  // the slots run over the back edge
  const slot = (x: number, points: readonly Point[]) => surface(points.map(([back, high]): Vec3[] => [[x - 1.7, high, -back], [x + 1.7, high, -back]]), 60);
  const slots = (points: readonly Point[]) => mergeGeometries(Array.from({ length: 35 }, (_, i) => slot((i - 17) * 6.5, points)));
  const over: Point[] = [[93.4, 60.05], ...roll.slice(0, 5).map(([back, high], i): Point => [back + 0.05 + i * 0.05, high + 0.2 - i * 0.03])];

  // the base under it: a block in front, two ribs that end in legs, and the panel between them
  const under = (z: number) => (29.6 - 0.2386 * z) / 0.9711 + 1.5;
  const legAt = (y: number, z0 = -68.7) => z0 - y / 1.8125;
  const prism = (x: number, profile: readonly Point[], weight: number) => solid(side, skin([across(profile, -x), across(profile, x)], 24), place(), { weight, crease: 24 });
  const rib = (s: 1 | -1) => {
    const profile: Point[] = [[49.5, 0], [-68.7, 0], [legAt(55.6), 55.6], [49.5, under(49.5)]];
    return solid(side, skin([profile.map(([z, y]): Vec3 => [s * (94 + y * 0.09), y, z]), profile.map(([z, y]): Vec3 => [s * (114.8 + y * 0.115), y, z])], 24), place(), { weight: 1, crease: 24 });
  };
  const behind = (x: number, y: number, z0 = -60.7) => place(x, y, legAt(y, z0), 0, 180, 0).multiply(place(0, 0, 0, deg(1 / 1.8125), 0, 0));
  const rail = (z: number): Piece[] => [
    solid(side, skin([across([[z - 2, 2], [z - 2, 17], [z + 2, 17], [z + 2, 2]], -68), across([[z - 2, 2], [z - 2, 17], [z + 2, 17], [z + 2, 2]], 68)], 24), place(), { weight: 0.4 }),
    pushed(side, roundRect(170, 14.4, 1, 1), 3.4, 0.5, facing.bottom(0, 3.4, z), { weight: 0.6 }, 1),
  ];
  const vents = (x: number): Solid => many("hole", Array.from({ length: 8 }, (_, i) => roundRect(2.4, 12.4, 0.2, 1).map(([u, v]): Point => [u + (i - 3.5) * 5.3, v])), behind(x, 38), { weight: 0, lift: 0.12 });
  const key = (name: string, word: string, x: number, w: number): Piece[] => {
    const press = { names: [name], travel: 0.8 };
    return [
      pushed("atari-smooth", roundRect(w, 5.4, 0.3, 1), 1.1, 0.3, onSlab(x, -74.9), { weight: 0.5, press }, 1),
      letter("console-white", word, 2.7, 0.45, onSlab(x, -74.9, 61.05), { step: 3, only: "mesh", press }),
    ];
  };
  const band = (points: readonly Point[], x: number, drop: number) => across(points.map(([back, high]): Point => [-back, high - drop]), x);
  const silver: Point[] = [[-16.4, 58.4], [-16.4, 60.2], [35.1, 60.2], [35.1, 58.4]];
  const pieces: Piece[] = [
    prism(97, [[49.5, 3], [-72, 20], [legAt(21.8), 21.8], [legAt(31), 31], [legAt(31, -60.7), 31], [legAt(56, -60.7), 56], [49.5, under(49.5)]], 0.8),
    ...rail(-59.8), ...rail(-25.6),
    rib(-1), rib(1),
    prism(115, [[93, 0], [49.4, 0], [49.4, under(49.4)], [93, under(93)]], 1),
    // the panel between the legs: power, two groups of slots, the channel switch and the aerial socket
    sheet("console-coal", [[-98.6, -6.4], [98.6, -6.4], [100, 20], [-100, 20]], behind(0, 37), { weight: 0, lift: 0.06, only: "mesh" }),
    sheet("hole", roundRect(14.6, 12, 0.5, 1), behind(78, 37), { weight: 0.4 }),
    vents(22.4), vents(-23.8),
    sheet("hole", roundRect(10.6, 12, 0.5, 1), behind(-57, 38), { weight: 0.4 }),
    pushed("plug-grey", roundRect(4, 4, 0.3, 1), 1, 0.2, behind(-57, 40), { weight: 0, only: "mesh" }, 1),
    sheet("hole", circle(6.4, 20), behind(-82, 38), { weight: 0.4 }),
    stud("console-stone", 4.4, 5, 0.6, behind(-82, 38), { weight: 0.3 }, 18),
    sheet("hole", circle(1.7, 12), behind(-82, 38).multiply(place(0, 0, 5)), { weight: 0, only: "mesh" }),
    // the two sockets for controllers and the two small switches, up in the gap behind the front edge
    ...[-44, 44].map((x) => sheet("hole", [[-12, -3.4], [12, -3.4], [10.6, 4.4], [-10.6, 4.4]], facing.front(x, 7.2, 93), { weight: 0.4 })),
    ...[-17.5, 17.5].map((x) => sheet("hole", roundRect(9.6, 5, 0.4, 1), facing.front(x, 7.8, 93), { weight: 0, only: "mesh" })),
    sheet("hole", [[-114, -93.8], [114, -93.8], [114, -88], [-114, -88]].map(([x, back]): Point => [x, back + 90.9]), slab.clone().multiply(facing.bottom(0, 31.4, 90.9)), { weight: 0, lift: 0.8, only: "mesh" }),
    sheet("hole", roundRect(20, 10, 0.6, 1), facing.left(-117.2, 21, -8), { weight: 0, lift: 0.7, only: "mesh" }),
    ...shell,
    // the way in for the cartridge
    sheet("hole", roundRect(90, 30.6, 3, 3), onSlab(0, 58.1), { weight: 0.7, only: "drawing" }),
    solid("hole", surface([well(0, 59.95), well(7, 34)].map((row) => [...row].reverse())), slab, { weight: 0, only: "mesh" }),
    seam([...roundRect(91, 31.6, 1, 1), [45.5, -14.8]], 0.9, onSlab(0, 58.1), { mat: "console-grey", weight: 0, only: "mesh" }),
    sheet("hole", roundRect(76, 26, 1, 1), onSlab(0, 58.1, 34), { weight: 0, only: "mesh" }),
    solid("hole", slots(over), slab, { weight: 0, only: "mesh" }),
    solid("hole", slots([over[1], over[3], over[5]]), slab, { weight: 0, only: "drawing" }),
    // the silver band and the rainbow on it
    solid("brushed-silver", skin([band(silver, -149.2, 2.3), band(silver, -146.7, 0), band(silver, 146.7, 0), band(silver, 149.2, 2.3)], 20), slab, { weight: 1 }),
    ...RAINBOW.map((ink, i) => sheet(ink, [[i * 36.7, -0.65], [i * 36.7 + 36.9, -0.65], [i * 36.7 + 36.9, 0.65], [i * 36.7, 0.65]].map(([x, y]): Point => [x - 146.9, y]), onSlab(0, -0.9, 60.2), { weight: 0 })),
    // the strip of keys along the front
    sheet("hole", roundRect(293, 6.6, 0.2, 1), onSlab(0, -74.9), { weight: 0.5, lift: 0.1 }),
    sheet("atari-smooth", roundRect(292.6, 5.2, 0.2, 1), onSlab(0, -75.1), { weight: 0, lift: 0.3, only: "mesh" }),
    ...key("power", "POWER", -101.8, 20.4), ...key("pause", "PAUSE", -67.3, 22),
    ...key("select", "SELECT", 66.8, 20.6), ...key("reset", "RESET", 101, 20.4),
    sheet("hole", circle(1.7, 16), onSlab(-84.2, -74.9), { weight: 0.3, lift: 0.4 }),
    // underneath: four feet, the screws and the slots beside the label's place
    ...[[105, 44], [-105, 44], [105, -58.6], [-105, -58.6]].map(([x, z]) => stud("rubber", 6.4, 1.6, 0.4, facing.bottom(x, 0, z), { weight: 0.2, only: "mesh" }, 18)),
    sheet("hole", circle(5, 18), facing.bottom(1, 0, 79), { weight: 0, only: "mesh" }),
    ...[1, -1].map((s) => sheet("hole", circle(4, 18), slab.clone().multiply(facing.bottom(s * 133, 29.7, 74)), { weight: 0, lift: 0.2, only: "mesh" })),
  ];
  return { pieces: moveAll(place(0, 1.6, 0), pieces), prints: [{ id: "front", at: [0, 1.6 + 60.1 * 0.971 - 45 * 0.2386, 60.1 * 0.2386 + 45 * 0.971], turn: [-90 + LEAN, 0, 0], w: 220, h: 44 }] };
}
