import { circle, facing, type Gadget, type Piece, place, type Point, roundRect, sheet, solid } from "../solid.ts";
import { control, panel } from "./case-ports.ts";
import { layer, plate } from "./flat-shell.ts";
import { at, type Face } from "./sbc-connectors.ts";
import { batch, detail, part, pitch } from "./sbc-parts.ts";

function fan(face: Face, radius: number): Piece[] {
  const blade: Point[] = [[0.34, 0.07], [0.5, 0.12], [0.75, 0.11], [0.97, 0.03],
    [0.92, 0.34], [0.73, 0.4], [0.53, 0.36], [0.32, 0.19]];
  const profile = blade.map(([x, y]): Point => [radius * x, radius * y]);
  const blades = pitch(0, 9, 40).map(angle =>
    solid("case-carbon", layer(profile, -3.4, -1.2, [], [0.32, 0.32]), place(0, 0, 0, 0, 0, angle)));
  return [
    solid("plastic-black", layer(circle(radius, 36), -6, -4), face, detail),
    batch("case-carbon", blades, face),
    solid("case-carbon", layer(circle(radius * 0.39, 24), -4, 0, [], [0, 0.65]), face, {
      line: layer(circle(radius * 0.39, 12), -4, 0),
    }),
  ];
}

/** Clip parallel slots to a rectangular field, including the short cuts in the corners. */
function grille(x: number, y: number, width: number, height: number, count: number, slope: number) {
  const spacing = (width + height * slope) / count;
  const slots: Point[][] = [];
  for (const offset of pitch(-height * slope + spacing * 0.2, count, spacing)) {
    const left = offset;
    const right = left + spacing * 0.6;
    const start = Math.max(0, -right / slope);
    const end = Math.min(height, (width - left) / slope);
    const corner = (u: number, v: number): Point => [x + Math.max(0, Math.min(width, u + slope * v)), y + v];
    const cut = [corner(left, start), corner(right, start)];
    const east = (width - right) / slope;
    const west = -left / slope;
    if (east > start && east < end) cut.push(corner(right, east));
    cut.push(corner(right, end), corner(left, end));
    if (west > start && west < end) cut.push(corner(left, west));
    slots.push(cut.filter(([u, v], i) => {
      const [a, b] = cut[(i + 1) % cut.length];
      return Math.hypot(u - a, v - b) > 0.001;
    }));
  }
  return slots;
}

function orinTop(): Piece[] {
  const top = facing.top(0, 35.825, 0);
  const slots = grille(-53.2, -53.2, 92.4, 106.4, 31, 1);
  const edge = roundRect(110, 110, 0.9, 3);
  return [
    solid("case-aluminium", layer(edge, -2.1, 0, slots, [0, 0.55]), top, {
      line: layer(roundRect(110, 110, 0), -2.1, 0, slots.filter((_, i) => i % 3 === 0)),
    }),
    sheet("hole", plate(-53.5, -53.5, 39.5, 53.5), top, { lift: -7.3, ...detail }),
    ...fan(at(top, -7, 0, -2.6), 39.4),
    sheet("hole", plate(39.4, -54, 39.74, 54), top, { lift: 0.02, ...detail }),
  ];
}

function orinBase(): Piece[] {
  const front = facing.front(0, 0, 55);
  const side = facing.left(-55, 0, 0);
  const left = plate(-55, -35.825, 41, -9.2, [0, 0, 0.5, 0.9], 2);
  const bay = plate(-20, -35.15, 20, -19.8, 0.55, 2);
  return [
    solid("plastic-black", layer(plate(-41.5, -35.825, 55, -9.2, [0.85, 0.45, 0, 0], 2),
      -110, -14, [], [0.55, 0]), front, {
      line: layer(plate(-41.5, -35.825, 55, -9.2), -110, -14),
    }),
    ...panel(front, "plastic-black", plate(-55, -35.825, 55, -9.2, 0.65, 2), [
      ["barrel", -35, -17.6], ["network", -20, -17.8, 180], ["usb", -3.5, -13.7],
      ["usb", -3.5, -22.1], ["display", 14.5, -13.5],
    ], 14, [], plate(-55, -35.825, 55, -9.2)),
    ...panel(side, "plastic-black", left, [["card", 31, -14.7]], 13.5,
      [bay, ...[-12, -3, 6].map(x => circle(2.25, 14, x, -15.2))], plate(-55, -35.825, 41, -9.2)),
    ...control(side, -12, -15.2, "power", "case-carbon"),
    ...control(side, -3, -15.2, "recovery", "case-carbon"),
    ...control(side, 6, -15.2, "reset", "case-carbon"),
    part(side, "plastic-white", [13, -15.2, 1.6, 1.6], 0.22, 0, 0.58, detail),
  ];
}

export function jetsonAgxOrin(): Gadget {
  const face = facing.front(0, 0, 55);
  const slits = grille(-53, 7.5, 92, 24.2, 19, 0.8)
    .map(cut => cut.map(([x, y]): Point => [x, 39.2 - y]).reverse());
  const upper = plate(-55, -8.8, 55, 33.725, 0.65, 2);
  const pieces: Piece[] = [
    ...orinBase(), ...orinTop(),
    solid("case-aluminium", layer(plate(-55, -55, 55, 46, 0.9, 2), -8.8, 33.725,
      [circle(40, 36, -7, 0)], [0.35, 0]), facing.top(0, 0, 0), {
      line: layer(plate(-55, -55, 55, 46), -8.8, 33.725),
    }),
    ...panel(face, "case-aluminium", upper, [["typeC", -35, -6.3], ["typeC", 44, -6.3]], 9,
      slits, plate(-55, -8.8, 55, 33.725)),
    sheet("hole", plate(-54, -9.2, 54, -8.8), face, { lift: -0.4, ...detail }),
    sheet("hole", plate(40, -8.6, 40.35, 33.6), face, { lift: 0.015, ...detail }),
  ];
  return { pieces };
}

function thorCooler(): Piece[] {
  const top = facing.top(0, 28.44, 0);
  const cut = plate(-117, -51, -12, 51, 14, 5);
  const opening = plate(-116, -50, -13, 50, 13, 4);
  const fins = pitch(-112, 37, 2.65).map(x => {
    const half = Math.abs(x + 64.5);
    const topEdge = half < 39 ? -8.2 : -1;
    return solid("case-carbon", layer(roundRect(1.2, 94, 0.4, 1), -23, topEdge, [], [0, 0.34]), place(x, 0));
  });
  return [
    solid("case-titanium", layer(roundRect(243.19, 112.4, 1.3, 3), -2.6, 0, [cut], [0, 0.72]), top, {
      line: layer(roundRect(243.19, 112.4, 0), -2.6, 0, [plate(-117, -51, -12, 51, 14, 1)]),
    }),
    solid("plastic-black", layer(opening, -24, -23), top, detail),
    batch("case-carbon", fins, top),
    solid("case-carbon", layer(circle(39, 32), -2.8, -0.8, [circle(36, 32)], [0, 0.35]), at(top, -64.5, 0), detail),
    ...fan(at(top, -64.5, 0, -1.6), 35.8),
    sheet("hole", plate(87, -55.4, 87.45, 55.4), top, { lift: 0.02, ...detail }),
  ];
}

export function jetsonAgxThor(): Gadget {
  const left = facing.left(-121.595, 0, 0);
  const right = facing.right(121.595, 0, 0);
  const holes = [-11, -2, 7].map(x => circle(2.25, 14, x, 4.2));
  const base = plate(-121.595, -28.44, 107.595, -0.6, 0.85, 2);
  const recess = plate(4, -27, 74, -9.5, 0.75, 2);
  const pieces: Piece[] = [
    solid("plastic-black", layer(base, -112.4, 0, [recess], [0.55, 0.55]), facing.front(0, 0, 56.2), {
      line: layer(plate(-121.595, -28.44, 107.595, -0.6), -112.4, 0, [recess]),
    }),
    solid("hole", layer(recess, -47, 47), facing.front(0, 0, 0), detail),
    ...panel(right, "plastic-black", plate(-56.2, -28.44, 56.2, -0.6, 0.85, 2), [
      ["fibre", -41, -13.5], ["network", -19, -13.5],
      ["usb", -2, -9.4], ["usb", -2, -18.1], ["hdmi", 15, -13.5],
      ["display", 34, -13.5], ["typeC", 48, -9.4], ["typeC", 48, -17.5],
    ], 14, [], plate(-56.2, -28.44, 56.2, -0.6)),
    solid("case-titanium", layer(plate(-117.595, -56.2, 121.595, 56.2, 1.1, 3), 0, 25.84,
      [plate(-117, -51, -12, 51, 14, 5)], [0.5, 0]), facing.top(0, 0, 0), {
      line: layer(plate(-117.595, -56.2, 121.595, 56.2), 0, 25.84),
    }),
    ...panel(left, "case-titanium", plate(-56.2, 0, 56.2, 25.84, 0.7, 2), [], 4,
      holes, plate(-56.2, 0, 56.2, 25.84)),
    ...control(left, -11, 4.2, "power"), ...control(left, -2, 4.2, "recovery"),
    ...control(left, 7, 4.2, "reset"),
    solid("plastic-white", layer(circle(1.1, 10), 0, 0.16), at(left, 15, 4.2), detail),
    ...thorCooler(),
  ];
  return { pieces };
}
