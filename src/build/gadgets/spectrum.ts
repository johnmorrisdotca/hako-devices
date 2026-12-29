// Sinclair's 1982 16K and 48K share the 233 × 144 × 30 mm case and forty keys (Sinclair Research's technical leaflet).
// Top, rear and underside from Nico Kaiser's four photographs of the 48K. The left corner and the low front view
// show the roll of the lip. The slope, depths of the recesses, key height and travel are estimates.
import { printed } from "./printed.ts";
import { capGeometry, type CapLayout, capsOf } from "../caps.ts";
import { filleted } from "../forms.ts";
import type { Material, Vec3 } from "../kit.ts";
import { sweptSide } from "../shell.ts";
import { bar, circle, facing, type Gadget, type Piece, place, type Point, pushed, roundRect, sheet, softNormals, solid, type Solid, surface } from "../solid.ts";
import { type CalculatorKey, flats, keypad, spot } from "./calculator-parts.ts";
import { layer, plate } from "./flat-shell.ts";
import { hdmiSocket, seam, slats, usbSocket } from "./parts.ts";
import { crossScrew } from "./pocket-parts.ts";
import { socketC } from "./usb-parts.ts";

const pitch = 20.48;
const ten = Array<number>(10).fill(1);
const eight = Array<number>(8).fill(1);
const rubber = { high: 4.65, side: 0.95, front: 0.8, back: 0.8, round: 1.5, dish: -0.24 };
const layout: CapLayout = {
  unit: pitch, gap: 6.1, across: 11, mat: "tape-slate", shape: rubber, travel: 1.6,
  rows: [
    { y: 1.5 * pitch, deep: 16.6, from: 0.2, keys: ten, names: [..."1234567890"] },
    { y: 0.5 * pitch, deep: 16.6, from: 0.7, keys: ten, names: [..."qwertyuiop"] },
    { y: -0.5 * pitch, deep: 16.6, from: 0.875, keys: ten, names: [..."asdfghjkl", "enter"] },
    { y: -1.5 * pitch, deep: 16.6, from: 0.075, keys: [1.25, -0.05, ...eight, 1.5], names: ["shift", ..."zxcvbnm", "symbol-shift", "space"] },
  ],
};

// The plate lies just below the raised back. Its forty openings have a common dark floor under the rubber mat.
interface Case {
  width: number;
  height: number;
  back: number;
  seam: number;
  deck: number;
  keys: Material;
}

const original: Case = { width: 233, height: 30, back: -65, seam: 12.5, deck: 22.6, keys: "tape-slate" };
// The 2024 case is 232 × 144 × 31 mm plus 2 mm feet (Sinclair Collection Site).
// The keyboard and stripe have the same proportions. The remake has a taller shoulder and its own rear and base.
const remake: Case = { width: 232, height: 33, back: -72, seam: 14, deck: 25.6, keys: "connector-blue" };
const slope = 3.5;
const radius = 5.2;
const height = (body: Case, z: number) => body.deck - (z - 19.2) * Math.tan(slope * Math.PI / 180);
const rear = facing.back(0, 0, -72);
const shell = "console-soot";
const lip = "rubber";

function body(model: Case): Solid[] {
  const { width, seam, back, height: high } = model;
  const upper = (steps: number) => {
    const profile = filleted([
      [back, seam], [back, high], [-30, high, 1.4], [-26, height(model, -26) - 0.5, 0.5],
      [72, height(model, 72) - 0.5, 3.8], [72, seam, 0.7],
    ], steps);
    const cover = sweptSide(profile, width, radius, steps, seam);
    // The sweep rounds the ends in depth as well as height. Keep the cross-section of the
    // shoulder but bring its whole rear edge into the plane of the socket panel.
    const points = cover.getAttribute("position");
    for (let i = 0; i < points.count; i++) {
      if (points.getZ(i) < back + 2 * radius) points.setZ(i, back);
    }
    return softNormals(cover, Math.PI / 5);
  };
  const tray = filleted([[-65, 2], [69.8, 2, 2.2], [71.1, seam - 0.5, 0.8], [-65, seam - 0.5]], 4);
  return [
    solid(shell, upper(6), place(), { weight: 1.35, crease: 39, line: upper(2) }),
    solid("console-slab", sweptSide(tray, width - 4, 0.65, 3), place(), { weight: 0.85, crease: 40, plain: true }),
    bar("hole", width - 4.3, 0.7, 136.2, 0, place(0, seam - 0.25, 3), { weight: 0.3 }),
  ];
}

// Keep the diagonal pitch over the whole unrolled surface, including the quarter turn at the right edge.
function stripes(model: Case, deck: ReturnType<typeof place>): Solid[] {
  const colours: Material[] = ["wire-red", "console-yellow", "pad-green", "line-blue"];
  const edge = model.width / 2 - radius;
  const foot = -48.1;
  const run = 0.4;
  return colours.map((mat, i) => {
    const left = 83.5 + 3.38 * i;
    const right = left + 3.38;
    const wrap = (x: number, step: number): Vec3 => {
      const angle = step * Math.PI / 12;
      const along = foot + (edge - x + radius * angle) / run;
      return [edge + (radius + 0.06) * Math.sin(angle), along, 0.06 - radius * (1 - Math.cos(angle))];
    };
    const rows: Vec3[][] = [[[left, foot, 0.06], [right, foot, 0.06]]];
    for (let j = 0; j <= 6; j++) rows.push([wrap(left, j), wrap(right, j)]);
    return solid(mat, surface(rows), deck, { tint: true, weight: 0 });
  });
}

function keyboard(model: Case): Solid[] {
  const deck = place(0, model.deck, 19.2, -90 + slope);
  const edge = model.width / 2 - radius;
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

// The fifth position at the power end is the locating slot. The board continues behind the slot.
function expansion(): Solid[] {
  const spacing = 2.54;
  const contacts = Array.from({ length: 28 }, (_, i) => 79.6 - spacing * i);
  const slot = contacts[4];
  const board: Point[] = [
    [9.4, -3.25], [81.4, -3.25], [81.4, 3.25], [slot + 1, 3.25],
    [slot + 1, -1.6], [slot - 1, -1.6], [slot - 1, 3.25], [9.4, 3.25],
  ];
  const pads = contacts.filter((x) => x !== slot).map((x) => spot(x, 0, 1.45, 4.6));
  return [
    solid("pcb-green", layer(board, -0.8, 0.8), facing.top(0, 9.6, -68.8), { weight: 0.3 }),
    ...[facing.bottom(0, 8.8, -68.8), facing.top(0, 10.4, -68.8)].map((at) => flats("contact-gold", pads, at, { only: "mesh" })),
  ];
}

// The rear edge is open underneath the board. The tape and aerial sockets sit inside rounded cut-outs.
function back(): Solid[] {
  const cutouts = [
    spot(98, 15, 14.2, 12.4, 3, 3),
    ...[49, 34.4].map((x) => spot(x, 12.6, 11.8, 11.6, 3.4, 3)),
    spot(-98.6, 12.6, 11.8, 11.6, 3.4, 3),
  ];
  const shoulder = plate(-116.5, 2, 116.5, 30, [0, radius, radius, 0], 6);
  const outline: Point[] = [
    [114.5, 2], [114.5, 12], [116.5, 12.5], ...shoulder.slice(1, -1),
    [-116.5, 12.5], [-114.5, 12], [-114.5, 2], [-84.4, 2], [-84.4, 13.2], [-6.4, 13.2], [-6.4, 2],
  ];
  const inside = (x: number, y: number, by: number) => rear.clone().multiply(place(x, y, -by));
  const ring = (x: number, y: number, rad: number, mat: Material, by: number) =>
    sheet(mat, circle(rad, 18), inside(x, y, by), { weight: 0, lift: 0 });
  return [
    solid(shell, layer(outline, -7, 0, cutouts), rear, { weight: 0.7, plain: true }),
    flats("hole", cutouts, rear, { lift: -6.9 }),
    ...([[-114, -104.5], [-92.7, -84.4], [-6.4, 28.5], [40.4, 43], [55, 90.9], [105.2, 114]] as const).map(([a, b]) => seam([[a, 12.3], [b, 12.3]], 0.36, rear, { weight: 0, only: "mesh" })),
    ring(98, 15.7, 4.8, "steel", 3.6), ring(98, 15.7, 3.6, "plastic-char", 3.5), ring(98, 15.7, 1.8, "hole", 3.4),
    ...[49, 34.4].flatMap((x) => [ring(x, 14, 3.8, "plastic-grey", 4.9), ring(x, 14, 2.1, "hole", 4.8)]),
    ring(-98.6, 14, 4.4, "plastic-char", 4.9), ring(-98.6, 14, 3.2, "hole", 4.8), ring(-98.6, 14, 1, "contact-gold", 4.6),
    sheet("hole", spot(-45.4, 7.6, 78, 11.2), rear, { lift: -6.92 }),
    bar("console-slab", 78, 1.1, 7, 0, inside(-45.4, 2.55, 3.5), { weight: 0.3 }),
    ...expansion(),
  ];
}

function feet(): Solid[] {
  return [-1, 1].flatMap((s) => [
    bar("rubber", 9.6, 2, 13.6, 0.6, place(s * 102, 1, -46), { weight: 0.5 }, 1),
    bar("rubber", 13.6, 2, 9.6, 0.6, place(s * 94.7, 1, 57), { weight: 0.5 }, 1),
  ]);
}

function undersideDetails(x: number, back: number, front: number, openings: Point[][]): Piece[] {
  const base = facing.bottom(0, 2, 0);
  const points: Point[] = [[-x, back], [x, back], [-x, front], [x, front], [0, -63]];
  return [
    flats("hole", openings, base, { only: "mesh" }),
    ...points.flatMap(([x, y]) => crossScrew(facing.bottom(x, 2, y), 2.9)),
  ];
}

function underside(): Piece[] {
  const base = facing.bottom(0, 2, 0);
  const vents = slats("hole", 10, 7.36, 2.2, 4.8, 0, facing.bottom(108.3, 2, 18.52).multiply(place(0, 0, 0, 0, 0, 90)), { only: "mesh" });
  const speaker = Array.from({ length: 8 }, (_, i) => {
    const angle = (30 * i - 150) * Math.PI / 180;
    return circle(1.3, 12, 87.2 - 11.5 * Math.cos(angle), 53.7 + 11.5 * Math.sin(angle));
  });
  return [
    ...feet(),
    sheet("console-rib", spot(-71.6, -39, 44, 25), base, { only: "mesh" }),
    sheet("console-iron-deep", spot(-45.4, -64, 80, 14), base, { only: "mesh" }),
    vents, ...undersideDetails(106, -21.8, 62, speaker),
  ];
}

export function zxSpectrum(): Gadget {
  const names = [
    ...printed("plastic-grey", "sinclair", 10, facing.top(-69, 30.05, -56), { wide: 74, lean: 0.2, weight: 0.18 }),
    ...printed("plastic-white", "ZX Spectrum", 3.8, facing.top(-91, 30.05, -44), { wide: 33 }),
  ];
  return { pieces: [...body(original), ...keyboard(original), ...back(), ...underside(), ...names] };
}
// The remake has a glossy rear, with two square buttons and all the connectors in the lower half.
// The first three USB sockets share a pitch. The fourth sits beside video and power.
function modernBack(): Piece[] {
  const usb = [-65, -43, -21, 33];
  const buttons = [-86, 86];
  const row = 8.3;
  const hdmi = 55;
  const power = 73;
  const sockets = buttons.map((x) => spot(x, row, 7.8, 7.8, 0.9, 2));
  const top = plate(-116, 14, 116, 33, [0, radius, radius, 0], 6);
  const base = plate(-114, 2, 114, 13.6, [1.8, 0, 0, 1.8], 4);
  const at = (x: number, by: number) => rear.clone().multiply(place(x, row, -by));
  return [
    sheet("black-glass", top, rear, { only: "mesh" }),
    solid("console-slab", layer(base, -7, 0, sockets), rear, { plain: true, weight: 0.6 }),
    sheet("black-glass", base, rear, { holes: sockets, only: "mesh" }),
    bar("hole", 228, 0.5, 7, 0, rear.clone().multiply(place(0, 13.8, -3.5)), { weight: 0.3 }),
    flats("hole", sockets, rear, { lift: -6.94 }),
    ...usb.flatMap((x) => usbSocket(at(x, 0), "usb-white")),
    ...hdmiSocket(at(hdmi, 0)),
    ...socketC(at(power, 0)),
    sheet("led-red", circle(1.3, 16), at(80, 0), { weight: 0 }),
    ...buttons.map((x) => pushed("console-soot", roundRect(6.9, 6.9, 0.8, 2), 2.6, 0.35, at(x, 1.6), {
      weight: 0.5, press: { names: [x < 0 ? "home" : "power"], travel: 0.8 },
    })),
  ];
}

function modernBase(): Piece[] {
  const base = facing.bottom(0, 2, 0);
  const slots = slats("hole", 13, 7.5, 1.6, 5.1, 0, facing.bottom(-55, 2, -6), { only: "mesh" });
  const holes = Array.from({ length: 12 }, (_, i) => {
    const angle = i * Math.PI / 6;
    return circle(1.05, 12, -49 + 11.5 * Math.cos(angle), -32 + 11.5 * Math.sin(angle));
  });
  return [
    ...feet(),
    sheet("console-rib", spot(0, 36, 51, 43), base, { only: "mesh" }),
    slots, ...undersideDetails(105, -23, 60, holes),
  ];
}

export function theSpectrum(): Gadget {
  return { pieces: [...body(remake), ...keyboard(remake), ...modernBack(), ...modernBase()] };
}
