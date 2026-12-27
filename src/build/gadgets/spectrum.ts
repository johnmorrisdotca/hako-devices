// Sinclair's 1982 16K and 48K share the 233 × 144 × 30 mm case and forty keys (Sinclair Research's technical leaflet).
// Top, rear and underside from Nico Kaiser's four photographs of the 48K. The left corner and the low front view
// show the roll of the lip. The slope, depths of the recesses, key height and travel are estimates.
import { capGeometry, type CapLayout, capsOf } from "../caps.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import { sweptSide } from "../shell.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, solid, type Solid, surface } from "../solid.ts";
import { type CalculatorKey, flats, keypad, spot } from "./calculator-parts.ts";
import { layer, plate } from "./flat-shell.ts";
import { hdmiSocket, seam, usbSocket } from "./parts.ts";

const pitch = 20.48;
const ten = Array<number>(10).fill(1);
const rubber = { high: 4.65, side: 0.95, front: 0.8, back: 0.8, round: 1.5, dish: -0.24 };
const layout: CapLayout = {
  unit: pitch, gap: 6.1, across: 11, mat: "tape-slate", shape: rubber, travel: 1.6,
  rows: [
    { y: 1.5 * pitch, deep: 16.6, from: 0.2, keys: ten, names: [..."1234567890"] },
    { y: 0.5 * pitch, deep: 16.6, from: 0.7, keys: ten, names: [..."qwertyuiop"] },
    { y: -0.5 * pitch, deep: 16.6, from: 0.95, keys: ten, names: [..."asdfghjkl", "enter"] },
    { y: -1.5 * pitch, deep: 16.6, from: 0.15, keys: [1.25, -0.125, 1, 1, 1, 1, 1, 1, 1, 1, -0.125, 1.5], names: ["shift", ..."zxcvbnm", "symbol-shift", "space"] },
  ],
};

// The plate lies just below the raised back. Its forty openings have a common dark floor under the rubber mat.
interface Case {
  width: number;
  height: number;
  seam: number;
  deck: number;
  keys: Material;
}

const original: Case = { width: 233, height: 30, seam: 12.5, deck: 22.6, keys: "tape-slate" };
// The 2024 case is 232 × 144 × 31 mm plus 2 mm feet (Sinclair Collection Site).
// The keyboard and stripe have the same proportions. The remake has a taller shoulder and its own rear and base.
const remake: Case = { width: 232, height: 33, seam: 14, deck: 25.6, keys: "connector-blue" };
const slope = 3.5;
const height = (body: Case, z: number) => body.deck - (z - 19.2) * Math.tan(slope * Math.PI / 180);
const rear = facing.back(0, 0, -72);
const shell = "console-soot";
const lip = "rubber";

function body(model: Case): Solid[] {
  const { width, seam, height: high } = model;
  const upper = (steps: number) => filleted([
    [-65, seam], [-65, high], [-30, high, 1.4], [-26, height(model, -26) - 0.5, 0.5],
    [72, height(model, 72) - 0.5, 3.8], [72, seam, 0.7],
  ], steps);
  const tray = filleted([[-65, 2], [69.8, 2, 2.2], [71.1, seam - 0.5, 0.8], [-65, seam - 0.5]], 4);
  return [
    solid(shell, sweptSide(upper(6), width, 5.2, 6, seam), place(), { weight: 1.35, crease: 39, line: sweptSide(upper(2), width, 5.2, 2, seam) }),
    solid("console-slab", sweptSide(tray, width - 4, 0.65, 3), place(), { weight: 0.85, crease: 40, plain: true }),
    bar("hole", width - 4.3, 0.7, 136.2, 0, place(0, seam - 0.25, 3), { weight: 0.3 }),
  ];
}

// Red, yellow, green and blue run under the space key. The upper end of each band stops at the right rim.
function stripes(model: Case, deck: ReturnType<typeof place>): Solid[] {
  const colours: Material[] = ["button-red", "button-yellow", "button-green", "line-blue"];
  const edge = model.width / 2 - 5.2;
  const foot = -48.1;
  const run = 0.4;
  return colours.flatMap((mat, i) => {
    const left = 83.5 + 3.38 * i;
    const right = left + 3.38;
    const end = (x: number) => foot + (edge - x) / run;
    const band = flats(mat, [[[left, foot], [right, foot], [edge, end(right)], [edge, end(left)]]], deck, { tint: true });
    // Continue across the roll of the case, keeping the same pitch along the arc.
    const wrap = (x: number, step: number): Vec3 => {
      const angle = step * Math.PI / 12;
      const along = end(x) + 5.2 * angle / run;
      const z = 19.2 - along;
      return [edge + 5.26 * Math.sin(angle), height(model, z) - 0.44 - 5.2 * (1 - Math.cos(angle)), z];
    };
    const rows = Array.from({ length: 7 }, (_, j) => [wrap(right, j), wrap(left, j)]);
    return [band, solid(mat, surface(rows), place(), { only: "mesh" })];
  });
}

function keyboard(model: Case): Solid[] {
  const deck = place(0, model.deck, 19.2, -90 + slope);
  const edge = model.width / 2 - 5.2;
  const keys: CalculatorKey[] = layout.rows.flatMap((row) => capsOf(layout, row).map(({ x, y, w, d }, i) => {
    const name = row.names?.[i] ?? "";
    const letter = name.length === 1;
    const word = name === "symbol-shift" ? "SYM" : name.toUpperCase();
    return {
      x, y, w, h: d, name, kind: "rubber",
      top: { word, ink: name === "symbol-shift" ? "sign-coral" : "game-white", high: letter ? 4.25 : 2.55, thick: letter ? 0.55 : 0.39, up: letter ? 0.8 : 0, gap: 0.28 },
    };
  }));
  const openings = keys.map(({ x, y, w, h }) => spot(x, y, w + 1.2, h + 1.2, 1.7, 2));
  const outline = plate(-edge, -48.4, edge, 45, [0.6, 2.2, 2.2, 0.6], 3);
  const face = solid(lip, layer(outline, -0.52, 0, openings), deck, { weight: 0.6, line: layer(outline, -0.52, 0) });
  const caps = keypad(keys, {
    rubber: {
      mat: model.keys, shape: { height: rubber.high, inset: [rubber.side, rubber.front, rubber.back], round: rubber.round, dish: rubber.dish },
      travel: layout.travel ?? 1.6, well: 0,
      made: ({ w, h }, plain) => capGeometry(w, h, rubber, plain),
    },
  }, deck);
  return [
    face, flats("hole", openings, deck, { lift: -0.45, only: "mesh" }), ...stripes(model, deck), ...caps,
  ];
}

// The rear edge is open underneath the board. The tape and aerial sockets sit inside rounded cut-outs.
function back(): Solid[] {
  const cutouts = [
    spot(-98, 15, 14.2, 12.4, 3, 3),
    ...[-49, -34.4].map((x) => spot(x, 12.6, 11.8, 11.6, 3.4, 3)),
    spot(98.6, 12.6, 11.8, 11.6, 3.4, 3),
  ];
  const outline: Point[] = [
    [-114.5, 2], [-114.5, 12], [-116.5, 12.5],
    ...plate(-116.5, 2, 116.5, 30, [0, 5.2, 5.2, 0], 5).slice(1, 13).reverse(),
    [116.5, 12.5], [114.5, 12], [114.5, 2], [84.4, 2], [84.4, 13.2], [6.4, 13.2], [6.4, 2],
  ];
  const inside = (x: number, y: number, by: number) => rear.clone().multiply(place(x, y, -by));
  const ring = (x: number, y: number, rad: number, mat: Material, by: number) =>
    sheet(mat, circle(rad, 18), inside(x, y, by), { weight: 0, lift: 0 });
  return [
    solid(shell, layer(outline.reverse(), -7, 0, cutouts), rear, { weight: 0.7, plain: true }),
    flats("hole", cutouts, rear, { lift: -6.9 }),
    ...([[-114, -105.2], [-90.9, -55], [-43, -40.4], [-28.5, 92.7], [104.5, 114]] as const).map(([a, b]) => seam([[a, 12.3], [b, 12.3]], 0.36, rear, { weight: 0, only: "mesh" })),
    ring(-98, 15.7, 4.8, "steel", 3.6), ring(-98, 15.7, 3.6, "plastic-char", 3.5), ring(-98, 15.7, 1.8, "hole", 3.4),
    ...[-49, -34.4].flatMap((x) => [ring(x, 14, 3.8, "plastic-grey", 4.9), ring(x, 14, 2.1, "hole", 4.8)]),
    ring(98.6, 14, 4.4, "plastic-char", 4.9), ring(98.6, 14, 3.2, "hole", 4.8), ring(98.6, 14, 1, "contact-gold", 4.6),
    sheet("hole", spot(45.4, 7.6, 78, 11.2), rear, { lift: -6.92 }),
    bar("console-slab", 78, 1.1, 7, 0, inside(45.4, 2.55, 3.5), { weight: 0.3 }),
    bar("pcb-green", 72, 1.6, 6.5, 0, inside(45.4, 9.6, 3.75), { weight: 0.3 }),
    ...[facing.bottom(0, 8.8, -68.8), facing.top(0, 10.4, -68.8)].map((at) =>
      flats("contact-gold", Array.from({ length: 28 }, (_, i) => spot(-79.6 + i * 2.54, 0, 1.45, 4.6)), at, { only: "mesh" })),
  ];
}

function feet(): Solid[] {
  return [-1, 1].flatMap((s) => [
    bar("rubber", 9.6, 2, 13.6, 0.6, place(s * 102, 1, -46), { weight: 0.5 }, 1),
    bar("rubber", 13.6, 2, 9.6, 0.6, place(s * 94.7, 1, 57), { weight: 0.5 }, 1),
  ]);
}

function undersideDetails(x: number, back: number, front: number, openings: Point[][]): Solid[] {
  const base = facing.bottom(0, 2, 0);
  const points: Point[] = [[-x, back], [x, back], [-x, front], [x, front], [0, -63]];
  return [
    flats("hole", [...openings, ...points.map(([x, y]) => circle(2.9, 14, x, y))], base, { only: "mesh" }),
    flats("alu-dark", points.map(([x, y]) => circle(2.4, 14, x, y)), base, { lift: 0.1, only: "mesh" }),
    flats("hole", points.flatMap(([x, y]) => [spot(x, y, 3.3, 0.65), spot(x, y, 0.65, 3.3)]), base, { lift: 0.16, only: "mesh" }),
  ];
}

function underside(): Solid[] {
  const base = facing.bottom(0, 2, 0);
  const vents = Array.from({ length: 10 }, (_, i) => spot(108.3, -14.6 + 7.36 * i, 4.8, 2.2));
  const speaker = Array.from({ length: 8 }, (_, i) => {
    const angle = (30 * i - 150) * Math.PI / 180;
    return circle(1.3, 12, 87.2 - 11.5 * Math.cos(angle), 53.7 + 11.5 * Math.sin(angle));
  });
  return [
    ...feet(),
    sheet("console-rib", spot(-71.6, -39, 44, 25), base, { only: "mesh" }),
    sheet("console-iron-deep", spot(45.4, -64, 80, 14), base, { only: "mesh" }),
    ...undersideDetails(106, -21.8, 62, [...vents, ...speaker]),
  ];
}

export function zxSpectrum(): Gadget {
  return { pieces: [...body(original), ...keyboard(original), ...back(), ...underside()] };
}
// The remake has a glossy rear, with two square buttons and all the connectors in the lower half.
// The first three USB sockets share a pitch. The fourth sits beside video and power.
function modernBack(): Piece[] {
  const usb = [-65, -43, -21, 33];
  const buttons = [-86, 86];
  const row = 8.3;
  const hdmi = 55;
  const power = 73;
  const sockets = [
    ...usb.map((x) => spot(x, row, 14.8, 7.2, 0.55, 2)),
    spot(hdmi, row, 15.6, 6.6, 1, 2),
    spot(power, row, 9.4, 4.1, 1.8, 3),
    ...buttons.map((x) => spot(x, row, 7.8, 7.8, 0.9, 2)),
  ];
  const top = plate(-116, 14, 116, 33, [0, 5.2, 5.2, 0], 6);
  const base = plate(-114, 2, 114, 13.6, [1.8, 0, 0, 1.8], 4);
  const at = (x: number, by: number) => rear.clone().multiply(place(x, row, -by));
  return [
    solid(shell, layer(top, -7, 0), rear, { plain: true, weight: 0.6 }),
    sheet("black-glass", top, rear, { only: "mesh" }),
    solid("console-slab", layer(base, -7, 0, sockets), rear, { plain: true, weight: 0.6 }),
    sheet("plastic-black", base, rear, { holes: sockets, only: "mesh" }),
    bar("hole", 228, 0.5, 7, 0, rear.clone().multiply(place(0, 13.8, -3.5)), { weight: 0.3 }),
    flats("hole", sockets, rear, { lift: -6.94 }),
    ...usb.flatMap((x) => usbSocket(at(x, 0.65), "usb-white")),
    ...hdmiSocket(at(hdmi, 0.65)),
    sheet("steel", roundRect(9.1, 3.8, 1.7, 4), at(power, 0.55), { weight: 0 }),
    sheet("hole", roundRect(8.5, 3.2, 1.45, 4), at(power, 0.45), { weight: 0 }),
    sheet("plastic-grey", roundRect(6.8, 0.8, 0.35, 2), at(power, 0.35), { weight: 0 }),
    sheet("led-red", circle(1.3, 16), at(80, 0), { weight: 0 }),
    ...buttons.map((x) => pushed("console-soot", roundRect(6.9, 6.9, 0.8, 2), 2.6, 0.35, at(x, 1.6), {
      weight: 0.5, press: { names: [x < 0 ? "home" : "power"], travel: 0.8 },
    })),
  ];
}

function modernBase(): Solid[] {
  const base = facing.bottom(0, 2, 0);
  const slots = Array.from({ length: 13 }, (_, i) => spot(-10 - i * 7.5, -6, 1.6, 5.1));
  const holes = Array.from({ length: 12 }, (_, i) => {
    const angle = i * Math.PI / 6;
    return circle(1.05, 12, -49 + 11.5 * Math.cos(angle), -32 + 11.5 * Math.sin(angle));
  });
  return [
    ...feet(),
    sheet("console-rib", spot(0, 36, 51, 43), base, { only: "mesh" }),
    ...undersideDetails(105, -23, 60, [...slots, ...holes]),
  ];
}

export function theSpectrum(): Gadget {
  return { pieces: [...body(remake), ...keyboard(remake), ...modernBack(), ...modernBase()] };
}
