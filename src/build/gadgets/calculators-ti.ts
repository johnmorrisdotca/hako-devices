import { type DeviceState, placesOf, plugOf } from "../../moving.ts";
import { printed } from "./printed.ts";
import { doorOf, type Doored, opens } from "../doors.ts";
import type { Material } from "../kit.ts";
import { type Lay, seated } from "../placing.ts";
import { atDepth, bar, circle, facing, inset, type Piece, type Point, pushed, sheet, skin, solid, stud, surface } from "../solid.ts";
import { backupCell, loadCells } from "./bays.ts";
import { bothHalves, drawnIn, mouldedBand } from "./calculator-body.ts";
import { spot, strokes, words } from "./calculator-parts.ts";
import { controls, type Graphing, lining } from "./calculators-ti-keys.ts";
import { plate } from "./flat-shell.ts";
import { fitted } from "./organiser-parts.ts";

const fine = { only: "mesh", weight: 0 } as const;
const front = facing.front(0, 0, 0);

const OUTLINE_81 = bothHalves([
  [0, 0], [31, 0], [34.4, 0.5], [37.3, 2.3], [39.2, 5.1], [40, 9], [40, 168],
  [39.6, 170], [38.4, 171.4], [36.4, 172], [0, 172],
]);
const OUTLINE_PLUS = bothHalves([
  [0, 0], [2.8, 0], [11, 0.6], [21, 2.3], [29.2, 5.2], [34, 8.7], [36.2, 12.6], [37.6, 19.5],
  [38.4, 46], [40.1, 87], [40.5, 112], [40.1, 150], [39.4, 175.5], [38.8, 178.4],
  [37.2, 179.9], [34.5, 180.6], [19, 181.7], [0, 182],
]);
const OUTLINE_89 = bothHalves([
  [0, 0], [2.8, 0], [13, 0.9], [23, 2.9], [31, 6.2], [35.4, 9.9], [37.5, 14.8], [38.5, 23],
  [39.1, 48], [40.4, 96], [40.5, 126], [40.1, 168], [39.5, 177.4],
  [38.2, 179.6], [35.4, 180.7], [19, 181.7], [0, 182],
]);

const panelOf = (first: boolean) => first ? plate(-36.3, 102.6, 36.3, 168.2, 1.4, 2) : bothHalves([
  [0, 108.6], [14, 109.1], [33.6, 110.4], [36.2, 111.4], [37, 113.3], [36.4, 175.7],
  [35.7, 177.3], [33.8, 177.9], [17, 178.7], [0, 179],
]);

function display(model: Graphing, panel: Point[], topHoles: Point[][]): Piece[] {
  const first = model === "ti-81";
  const advanced = model === "ti-89";
  const silver = model === "ti-83-plus-silver-edition";
  const y = first ? 140.6 : advanced ? 146.5 : 146.1;
  const w = first ? 56.6 : advanced ? 63.6 : 63;
  const h = first ? 38.1 : 40.3;
  const rim = spot(0, y, w + 1.5, h + 1.5, 1.25);
  const pane = spot(0, y, w, h, 0.8);
  const lcd = first ? "calc-blue-lcd" : advanced ? "calc-fern" : silver ? "calc-moss" : "calc-sage";
  const ink: Material = first ? "calc-blue-ink" : "calc-screen-ink";
  const frame = first ? plate(-35.2, 118.2, 35.2, 167.2, 0.8, 2) : advanced || silver ? inset(panel, 0.85) :
    bothHalves([[0, 123.7], [32.8, 123.7], [34.1, 124.4], [34.6, 126], [34.1, 173.5], [33.3, 175.1], [16, 175.9], [0, 176.2]]);
  const mat = first ? "calc-navy-panel" : advanced ? "calc-midnight" : silver ? "calc-sparkle" : "calc-olive";
  const surround = first ? "calc-navy" : silver ? "calc-clear" : "calc-coal";
  const lip = inset(panel, 0.38);
  const pieces: Piece[] = [
    solid("hole", lining([panel, lip, lip], [0, -0.35, -0.62]), front, fine),
    sheet(surround, lip, front, {
      holes: [frame, ...(!silver && !advanced ? topHoles : [])], lift: -0.62, weight: 0.55, tint: true,
      line: sheet(surround, lip, front, { lift: -0.62 }).mesh,
    }),
    solid(mat, lining([frame, inset(frame, 0.28), inset(frame, 0.55)], [-0.62, -0.3, -0.24]), front, fine),
    sheet(mat, inset(frame, 0.55), front, {
      holes: [rim, ...(silver || advanced ? topHoles : [])], lift: -0.24, weight: 0.55, tint: true,
      line: sheet(mat, inset(frame, 0.55), front, { lift: -0.24 }).mesh,
    }),
    solid("calc-jet", lining([rim, inset(rim, 0.32), pane], [-0.24, -0.36, -0.92]), front, fine),
    sheet(lcd, pane, front, { lift: -0.92, tint: true, weight: 0.6 }),
  ];
  const name = first ? "TI-81" : advanced ? "TI-89" : "TI-83 Plus";
  const header: Material = first || advanced ? "calc-print-white" : "calc-jet";
  pieces.push(
    ...printed(header, "TEXAS INSTRUMENTS", 2.2, facing.front(-13.5, 171.8, -0.18), { wide: 31 }),
    ...printed(header, name, 2.9, facing.front(21, 171.8, -0.18)),
  );
  if (silver) pieces.push(...printed(header, "Silver Edition", 1.8, facing.front(21, 168.4, -0.18)));
  if (first) {
    const shade: Point[] = [[-35.2, 113.6], [35.2, 113.6], [35.2, 118.2], [-35.2, 118.2]];
    pieces.push(sheet("calc-midnight", shade, front, { ...fine, lift: -0.6 }));
  }
  if (silver) {
    pieces.push(pushed("calc-coal", spot(0, 120.2, 70, 3.7, 1.5, 2), 0.3, 0.14, facing.front(0, 0, -0.53), fine, 1));
  }

  const half = w / 2 - 3;
  const axis = advanced ? -1.2 : first ? 0.5 : 0;
  const graph = facing.front(0, y + axis, -0.9);
  const shift = silver ? -half : 0;
  const lines: Point[][] = [[[-half, 0], [half, 0]], [[shift, -14], [shift, 13]]];
  const wave: Point[] = [];
  const other: Point[] = [];
  for (let i = -24; i <= 24; i++) {
    const t = i / 24;
    const x = t * half;
    const a = first ? 13 * Math.sin(1.75 * Math.PI * t) : advanced ? 10.5 * Math.sin(1.55 * Math.PI * t) :
      silver ? 12 * Math.sin(2 * Math.PI * t * t) : 11 * t * t * t - 4 * t;
    const b = first ? 13 * Math.cos(1.1 * Math.PI * t) : advanced ? 10.5 * Math.cos(0.85 * Math.PI * t) :
      silver ? -6 * Math.sin(1.4 * t) : 2 * Math.sin(4 * t);
    wave.push([x, a]);
    other.push([x, b]);
  }
  lines.push(wave, other);
  const marks: Point[][] = [];
  for (let i = -9; i <= 9; i++) marks.push([[i * half / 10, -0.5], [i * half / 10, 0.5]]);
  for (let i = -5; i <= 5; i++) marks.push([[shift - 0.5, i * 2.4], [shift + 0.5, i * 2.4]]);
  pieces.push(strokes(ink, lines, 0.37, graph), strokes(ink, marks, 0.32, graph, fine));
  const readout = (word: string, x: number, y: number) => ({ word, x, y, high: 1.65, thick: 0.26, narrow: 0.8, ink, fine: true });
  if (advanced) {
    const tabs: Point[][] = [[[-half, 12.7], [half, 12.7]], [[-half, -14], [half, -14]]];
    const headings = ["Tools", "Zoom", "Trace", "ReGraph", "Math", "Draw", "Pen"];
    const labels = headings.flatMap((word, i) => {
      const x = -half + (i + 0.5) * half * 2 / headings.length;
      tabs.push([[x - half / headings.length, 12.7], [x - half / headings.length, 17.5]]);
      return [readout("F" + (i + 1), x, 16.4), readout(word, x, 14.1)];
    });
    pieces.push(strokes(ink, tabs, 0.28, graph, fine), ...words([
      ...labels, readout("MAIN", -24, -15.9), readout("RAD AUTO", -5, -15.9), readout("FUNC", 13, -15.9),
    ], graph));
  } else {
    const caption = silver ? "Y1=sin(X^1.8)" : "Y1=X^3|-X";
    pieces.push(...words([
      ...(!first ? [readout(caption, -17, 15.9)] : []),
      readout("X=.0526", -13, -16.2), readout("Y=.2816", 12, -16.2),
    ], graph));
  }
  return pieces;
}

function rear(model: Graphing, shell: Material, outline: Point[], depth: number, state?: DeviceState): Doored {
  const first = model === "ti-81";
  const back = facing.back(0, 0, -depth);
  const low = first ? 13 : 19;
  const high = first ? 85 : 92;
  const bay = first ? plate(-25.4, low, 25.4, high, 1.6, 2) : bothHalves([
    [0, low], [12, low + 0.6], [21, low + 2.2], [24.8, low + 4], [25.2, low + 5.4],
    [25.2, high - 1.5], [24.5, high], [0, high],
  ]);
  const latch = first ? plate(-8.5, high + 0.3, 8.5, high + 6.5, 0.7, 2) :
    circle(10.6, 16, 0, high + 0.4).slice(0, 9);
  const label = spot(0, first ? 104 : 133, first ? 41.4 : 50, first ? 20 : 54, 1.2, 2);
  const tag = spot(0, 166, 50, 9, 1.1, 2);
  const screws: Point[] = first ? [[-19.4, 5.6], [19.4, 5.6]] :
    [[-33.8, 173.8], [33.8, 173.8], [-33.4, 118], [33.4, 118], [-18.9, 13], [18.9, 13]];
  const holes = [bay, latch, label, ...(!first ? [tag] : []), ...screws.map(([x, y]) => circle(1.95, 10, x, y))];
  const recess = (mat: Material, mouth: Point[], deep: number, edge = 0.35): Piece[] => {
    const inside = inset(mouth, edge);
    return [
      solid(mat, lining([mouth, inside, inside], [0, -edge, -deep]), back, fine),
      sheet(mat, inside, back, { ...fine, lift: -deep }),
    ];
  };
  const pieces: Piece[] = [
    sheet(shell, outline, back, { holes, lift: 0, weight: 0, line: sheet(shell, outline, back, { lift: 0 }).mesh }),
    ...recess("calc-bay", bay, 12.7),
    ...recess("hole", latch, 2.6),
    bar(shell, first ? 15 : 17, 2.4, 1.6, 0.55, facing.back(0, high + 1.7, -depth + 1.5), fine, 1),
  ];
  for (const area of first ? [label] : [label, tag]) {
    pieces.push(...recess(shell, area, 0.45));
  }
  for (const [x, y] of screws) {
    const hole = circle(1.95, 10, x, y);
    const at = facing.back(-x, y, -depth + 1.5);
    pieces.push(
      ...recess("hole", hole, 1.5, 0.33),
      pushed("calc-steel", circle(1.35, 8), 0.55, 0, at, fine),
      strokes("hole", [[[-0.8, 0], [0.8, 0]], [[0, -0.8], [0, 0.8]]], 0.32, facing.back(-x, y, -depth + 0.94), fine),
    );
  }
  if (first) {
    for (const y of [10.5, 161.1]) pieces.push(pushed("rubber", spot(0, y, 67.5, 3.8, 1.8, 2), 0.7, 0.32, back, fine, 1));
  } else {
    for (const x of [-27.8, 27.8]) pieces.push(pushed("rubber", spot(x, 20.6, 3.5, 10.7, 1.5, 2), 0.6, 0.28, back, fine, 1));
  }

  const cover = inset(bay, 0.32);
  const door: Piece[] = [
    pushed(shell, cover, 1.25, 0.4, facing.back(0, 0, -depth + 1.25), fine, 2),
    ...[-13, 13].map((x) => bar(shell, 6, 2.1, 1.1, 0.35, facing.back(x, low + 2.7, -depth + 1.78), fine, 1)),
    bar(shell, 14, 3, 1.4, 0.4, facing.back(0, high - 1.9, -depth + 1.8), fine, 1),
  ];
  const result: Doored = { pieces };
  if (opens(state, "battery")) result.doors = [{ ...doorOf(model, "battery", state, { pieces: door }), behind: true }];
  else pieces.push(...door);

  const centre = first ? 39.5 : 46;
  const deck = -depth + 12.7;
  const cell = centre + 24.5;
  for (const x of [-11.6, 0, 11.6]) {
    pieces.push(bar("calc-bay", 0.85, 46, 8.8, 0, facing.back(x, centre, deck - 4.4), fine, 1));
  }
  for (const [i, x] of [-17.4, -5.8, 5.8, 17.4].entries()) {
    const sign = i % 2 ? -1 : 1;
    pieces.push(
      bar("steel", 7, 1.3, 5, 0, facing.back(x, centre - 23.1 * sign, deck - 5.4), fine, 1),
      pushed("steel", circle(3.2, 8), 1.8, 0,
        sign === 1 ? facing.top(-x, centre + 22.4, deck - 5.4) : facing.bottom(-x, centre - 22.4, deck - 5.4), fine),
    );
  }
  const backup = first ? 74.4 : 81.5;
  pieces.push(
    bar("calc-bay", 48, 1, 10.6, 0, facing.back(0, cell, deck - 5.3), fine, 1),
    stud("calc-bay", 9.2, 8.5, 0.5, facing.back(-6.4, backup, deck), fine, 10),
    bar("calc-steel", 25, 3.1, 0.6, 0, facing.back(-3.2, backup, deck - 10.45), fine, 1),
  );
  loadCells(result, model, state);
  const slot = placesOf(model).backup;
  const plug = plugOf("cr1616-battery");
  if (plug) fitted(result, seated(slot, plug), backupCell("cr1616", "battery", state), "backup", state, model);
  result.pieces = result.pieces.map((part) => part.is === "solid" && part.gives ? { ...part, ...fine } : part);
  return result;
}

export const graphing = (model: Graphing) => (_lay?: Lay, state?: DeviceState): Doored => {
  const first = model === "ti-81";
  const advanced = model === "ti-89";
  const silver = model === "ti-83-plus-silver-edition";
  const outline = first ? OUTLINE_81 : advanced ? OUTLINE_89 : OUTLINE_PLUS;
  const depth = first ? 19.1 : 18.1;
  const shell: Material = first ? "calc-navy" : advanced ? "calc-slate-blue" : silver ? "calc-clear" : "calc-graphite";
  const face = drawnIn(outline, 2.1);
  const back = drawnIn(outline, first ? 2.2 : 2.8);
  const joins = [atDepth(face, 0), atDepth(drawnIn(outline, 0.8), -0.55), atDepth(outline, -2.2),
    atDepth(outline, -8.6), atDepth(drawnIn(outline, 0.36), -8.85), atDepth(drawnIn(outline, 0.36), -9.2),
    atDepth(outline, -9.45), atDepth(outline, -depth + 3.6), atDepth(drawnIn(outline, 1), -depth + 1.2), atDepth(back, -depth)];
  const { pieces, holes } = controls(model);
  // Leave the middle of the foot open for the link socket.
  const wall = first ? skin(joins, 46, [false, false]) :
    surface(joins.map((row) => row.slice(1).reverse()), 46);
  if (!first) {
    const socket = facing.bottom(0, 0, -11.8);
    const mouth = circle(1.55, 12);
    const rim = circle(1.3, 12);
    pieces.push(
      solid(shell, surface(joins.slice(0, 7).map((row) => [row[1], row[row.length - 1]])), front, fine),
      solid(shell, surface(joins.slice(7).map((row) => [row[1], row[row.length - 1]])), front, fine),
      sheet(shell, plate(-2.8, -depth + 3.6 + 11.8, 2.8, 11.8 - 9.45), socket, { ...fine, holes: [mouth], lift: 0 }),
      solid("steel", lining([mouth, rim, rim], [0, -0.32, -2.5]), socket, fine),
      sheet("hole", rim, socket, { ...fine, lift: -2.5 }),
    );
  }
  if (silver) {
    pieces.push(sheet("calc-board", drawnIn(outline, 5.4), front, { ...fine, lift: -4 }));
  }
  const panel = panelOf(first);
  const upper = display(model, panel, holes.slice(0, 5));
  const result = rear(model, shell, back, depth, state);
  result.pieces = [
    solid(shell, wall, front, {
      weight: 1.6, line: skin([joins[0], joins[2], joins[7], joins[9]], 45, [false, false]),
    }),
    mouldedBand(outline, 8.6),
    sheet(shell, face, front, {
      holes: [panel, ...holes.slice(5)], lift: 0, weight: 0, line: sheet(shell, face, front, { lift: 0 }).mesh,
    }),
    ...upper, ...pieces, ...result.pieces,
  ];
  return result;
};
