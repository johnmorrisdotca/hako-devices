import { circle, type Gadget, type Piece, place, type Point, roundRect, sheet, solid, type Solid } from "../solid.ts";
import { cylinder, marks, pads, rows, traces } from "./banana-parts.ts";
import { lamp, leads, pinWords, roundPort, switchKey } from "./board-components.ts";
import { layer } from "./flat-shell.ts";
import { at, type Face, mouth, slot } from "./sbc-connectors.ts";
import { batch, board, can, chip, detail, part, pitch, silk } from "./sbc-parts.ts";

const outline: Point[] = [
  [0.5, 0], [64.3, 0], [65.7, 1.4], [65.7, 2.7], [68.6, 5.6], [68.6, 38.1],
  [66.1, 40.6], [66.1, 52.1], [64.8, 53.4], [0.5, 53.4], [0, 52.9], [0, 0.5],
];

function sockets(face: Face, x: number, y: number, labels: string[], upper: boolean): Piece[] {
  const n = labels.length;
  const base = at(face, x, y);
  const w = n * 2.54;
  const centres = pitch(0, n, 2.54);
  const wells = centres.map(u => roundRect(1.55, 1.55, 0).map(([a, b]): Point => [a + u, b]));
  const shell = (r: number) => roundRect(w, 2.54, r, 1).map(([a, b]): Point => [a + (n - 1) * 1.27, b]);
  return [
    solid("plastic-black", layer(shell(0.25), 0, 8.5, wells, [0, 0.16]), base, {
      line: layer(shell(0), 0, 8.5),
    }),
    batch("hole", wells.map(well => sheet("hole", well, place(), { lift: 0.02 })), base),
    batch("steel", centres.map(u => sheet("steel", roundRect(1.2, 4.8, 0), place(u + 0.75, 0, 5.2, 0, -90))), base),
    ...pinWords(face, labels, x, y + (upper ? -3.75 : 3.85), 90, 1.05),
  ];
}

function pins(face: Face, x: number, y: number, cols: number, count: number, step = 2.54): Piece[] {
  const posts: Solid[] = [];
  const pin = layer(roundRect(0.64, 0.64, 0), 2.2, 8.4, [], [0, 0.13]);
  for (const u of pitch(0, cols, step)) {
    for (const v of pitch(0, count, step)) posts.push(solid("gold", pin, place(u, v)));
  }
  return [
    part(face, "plastic-black", [x + (cols - 1) * step / 2, y + (count - 1) * step / 2, cols * step, count * step], 2.2),
    batch("gold", posts, at(face, x, y)),
  ];
}

function powerJack(face: Face): Piece[] {
  const port = mouth(face, -2.8, 7.6, 9, -90);
  const bore = circle(2.85, 16);
  return [
    solid("plastic-black", layer(roundRect(9, 9, 0.5, 2), -3.3, 0, [bore], [0.22, 0.22]), port, {
      line: layer(roundRect(9, 9, 0), -3.3, 0, [circle(2.85, 8)]),
    }),
    ...roundPort(at(port, 0, 0, -3.3), "plastic-black", 4.35, 2.85, 11.5),
    part(port, "plastic-black", [0, -3.2, 8.6, 2.6], 11.5, -14.8, 0.32, detail),
    solid("steel", layer(circle(1.05, 10), -14.7, -1.45, [], [0, 0.3]), port, detail),
    part(face, "steel", [12, 7.6, 1.35, 3.7], 3.8, 0, 0.3, detail),
  ];
}

function usbB(face: Face): Piece[] {
  const port = mouth(face, -4, 38.7, 11, -90);
  const opening: Point[] = [[-4.2, -4.1], [4.2, -4.1], [4.2, 2.3], [2.4, 4.1], [-2.4, 4.1], [-4.2, 2.3]];
  return [
    solid("steel", layer(roundRect(12.2, 11, 0.5, 2), -16.4, 0, [opening], [0.24, 0.24]), port, {
      line: layer(roundRect(12.2, 11, 0), -16.4, 0, [opening]),
    }),
    sheet("hole", opening, port, { lift: -16.35, ...detail }),
    part(port, "plastic-white", [0, 0, 5.9, 3.2], 14.3, -16.4, 0.25, detail),
    ...[-1, 1].flatMap(s => [-1, 1].map(v =>
      part(port, "gold", [s * 1.25, v * 1.62, 0.8, 0.25], 7, -10.4, 0.06, detail))),
  ];
}

function throughHole(face: Face): Piece[] {
  const pkg = at(face, 46.5, 16.3);
  const legs: Solid[] = [];
  for (const u of pitch(-16.51, 14, 2.54)) {
    for (const sign of [-1, 1]) {
      legs.push(solid("steel", layer(roundRect(0.72, 1.3, 0), 3.4, 4.2, [], [0, 0.12]), place(u, sign * 3.52)));
      legs.push(solid("steel", layer(roundRect(0.72, 0.34, 0), 0, 3.55), place(u, sign * 4.02)));
    }
  }
  const notch = [[-18, -1.25], [-17, -1.15], [-16.5, -0.6], [-16.5, 0.6], [-17, 1.15], [-18, 1.25]] as const;
  const outline = roundRect(36, 7, 0.4, 2);
  const body: Point[] = [...outline.slice(0, 6), ...notch.slice().reverse(), ...outline.slice(6)];
  return [
    part(pkg, "plastic-black", [0, 0, 36.5, 9.7], 3.1),
    solid("chip", layer(body, 3.35, 6.4, [], [0, 0.23]), pkg, { line: layer(roundRect(36, 7, 0), 3.35, 6.4) }),
    batch("steel", legs, pkg),
    sheet("plastic-black", circle(0.63, 10, -16, 2.2), pkg, { lift: 6.41, ...detail }),
    ...[-13, 13].map(x => sheet("plastic-char", circle(0.95, 10, x, 0), pkg, { lift: 6.41, ...detail })),
  ];
}

function classic(face: Face): Piece[] {
  return [
    ...usbB(face), ...pins(face, 15.5, 45, 3, 2), ...throughHole(face),
    batch("alu", pads(17.85, 39, 2, 2).map(([x, y]) =>
      sheet("alu", circle(0.85, 8), place(x, y), { lift: 0.03 })), face),
    ...leads(face, [19.65, 34.6, 5.45, 5.45], 8, 0.62),
    ...can(face, [18.6, 26, 10.4, 4.25], 3.35),
    ...cylinder(face, 18.4, 9.15, 3.15, 7.6), ...cylinder(face, 25.5, 9.15, 3.15, 7.6),
    ...chip(face, [7.65, 17.2, 3.7, 6.4], 1.6), ...chip(face, [19, 20.2, 3.45, 3.25]),
    ...chip(face, [21.5, 15.5, 2.1, 2.7]), ...can(face, [41.2, 25.2, 3.5, 1.75], 0.85),
    ...marks(face, [["JP2", 15.3, 40, 90], ["ICSP", 64.5, 32.5], ["RESET", 10.6, 49.6, 90]]),
    ...rows(face, [[12.5, 30, 5, true], [14, 29.3, 6], [27.7, 26, 4, true], [24.9, 31, 4, true], [10.9, 15.8, 3, true]]),
    traces(face, 21.8, 32, 11, -5, 5), traces(face, 36, 29.1, 17, -5.5, 4),
  ];
}

function matrix(face: Face): Piece[] {
  const lamps: Solid[] = [];
  const lit: Solid[] = [];
  const bases: Solid[] = [];
  const body = layer(roundRect(1.9, 0.95, 0), 0.19, 0.69);
  const pad = roundRect(2.5, 0.95, 0);
  const lens = roundRect(0.84, 0.64, 0.12, 1);
  const pattern = [
    "001100011000", "011110111100", "111111111110", "111111111110",
    "011111111100", "001111111000", "000111110000", "000011100000",
  ];
  for (const [j, row] of pattern.entries()) {
    for (const [i, cell] of [...row].entries()) {
      const pos = place(34.6 + i * 2.34, 26.4 - j * 2.11, 0, 0, 0, 45);
      bases.push(sheet("alu", pad, pos, { lift: 0.2 }));
      lamps.push(solid("plastic-white", body, pos));
      if (cell === "1") lit.push(sheet("led-red", lens, pos, { lift: 0.7 }));
    }
  }
  return [batch("alu", bases, face), batch("plastic-white", lamps, face), batch("led-red", lit, face)];
}

function fourPinSocket(face: Face): Piece[] {
  const port = mouth(face, 68.5, 14.3, 3.5, 90);
  const gap = roundRect(5.2, 2.3, 0.25, 2);
  return [
    solid("plastic-white", layer(roundRect(6.5, 3.5, 0.4, 2), -4.4, 0, [gap], [0.15, 0.15]), port, {
      line: layer(roundRect(6.5, 3.5, 0), -4.4, 0, [roundRect(5.2, 2.3, 0)]),
    }),
    sheet("hole", gap, port, { lift: -4.37, ...detail }),
    ...pitch(-1.5, 4, 1).map(x => part(port, "gold", [x, 0, 0.4, 0.4], 3.7, -4.4, 0.08, detail)),
  ];
}

function fourth(face: Face, wifi: boolean): Piece[] {
  const cpu = wifi ? 53 : 43.5;
  const pieces: Piece[] = [
    ...slot(face, "usb-c", -1, 38, -90),
    ...leads(face, [cpu, wifi ? 36 : 31.6, 10, 10], 16, 0.5, 1.15),
    ...marks(face, [["RESET", 6.2, 45.2], ["SPI", 65, 32.6]]),
    ...rows(face, [[8, 36.4, 4, true], [8.4, 31.4, 4], [11.5, 30, 4], [cpu - 7.4, wifi ? 32 : 29, 5, true]]),
    traces(face, 14, 39.8, 22, -4.2, 4),
  ];
  if (wifi) {
    pieces.push(
      ...matrix(face), ...pins(face, 16, 41, 3, 2), ...pins(face, 17.9, 2.4, 3, 1),
      part(face, "plastic-char", [10.5, 21.5, 20.4, 15.5], 0.8, 0, 0.4, detail),
      ...can(at(face, 0, 0, 0.8), [13.6, 21.5, 14, 14.6], 1.65),
      traces(at(face, 0, 0, 0.8), 0.9, 16.3, 4.5, 1.9, 3),
      ...leads(face, [18.8, 33.1, 4.1, 2.7], 5, 0.65, 0.8, 2),
      ...chip(face, [27, 22.7, 4, 3.5]), ...chip(face, [26.4, 10.6, 6.3, 3.6], 1.45),
      part(face, "plastic-grey", [29.6, 17.4, 4.2, 4.2], 2.1, 0, 0.48),
      ...fourPinSocket(face),
      ...marks(face, [["OFF", 17.9, 5.6, 90], ["GND", 20.44, 5.6, 90], ["VRTC", 22.98, 5.6, 90]]),
      ...rows(face, [[22.8, 16.4, 4, true], [30.7, 21.1, 4, true], [23.1, 30.3, 4], [63.7, 21.4, 4]]),
      silk(face, "ICSP", 18.54, 37.8, 0.8),
    );
  } else {
    pieces.push(
      ...pins(face, 61.4, 38.3, 2, 5, 1.27), silk(face, "SWD", 59, 40.8, 0.9, 90),
      ...chip(face, [9.4, 19.8, 3.35, 4.1]), ...chip(face, [9.5, 28.2, 3.6, 1.7]),
      part(face, "plastic-grey", [4.7, 17.1, 4.3, 4.2], 2.1, 0, 0.48),
      ...rows(face, [[5, 22, 3, true], [8.9, 15.3, 5], [12.8, 20, 4, true], [37, 41, 5]]),
    );
  }
  return pieces;
}

function uno(revision: "r3" | "minima" | "wifi"): Gadget {
  const r3 = revision === "r3";
  const wifi = revision === "wifi";
  const { top, pieces } = board(r3 ? "pcb-turquoise" : wifi ? "pcb-lagoon" : "pcb-midnight", 68.6, 53.4, 1.6, outline, [
    [14, 2.54, 1.6, 2.05], [15.24, 50.8, 1.6, 2.05], [66.04, 7.62, 1.6, 2.05], [66.04, 35.56, 1.6, 2.05],
  ], outline, 0.15);
  const x = r3 ? 27.9 : 28.2;
  pieces.push(
    ...powerJack(top), ...switchKey(top, 6.2, 49.6, "reset"),
    ...sockets(top, 18.3, 51.3, ["SCL", "SDA", "AREF", "GND", "13", "12", "~11", "~10", "~9", "8"], true),
    ...sockets(top, 45.22, 51.3, ["7", "~6", "~5", "4", "~3", "2", "1", "0"], true),
    ...sockets(top, 28, 2.1, [r3 ? "" : "BOOT", "IOREF", "RESET", "3.3V", "5V", "GND", "GND", "VIN"], false),
    ...sockets(top, 51.1, 2.1, ["A0", "A1", "A2", "A3", "A4", "A5"], false),
    ...pins(top, 63.5, 25.4, 2, 3),
    ...marks(top, [["POWER", 42, 9.25], ["ANALOG IN", 55.5, 9.25], ["DIGITAL PWM", 43, 44.25], ["TX", 63, 45], ["RX", 65.7, 45]]),
    ...lamp(top, x, 42), ...lamp(top, x, 36.5), ...lamp(top, x, 34.1),
    ...lamp(top, wifi ? 64.6 : 58.5, wifi ? 40.1 : 36.5, "led-power"),
    ...marks(top, [["L", x - 2.2, 42], ["TX", x - 2.2, 36.5], ["RX", x - 2.2, 34.1],
      ["ON", wifi ? 62.4 : 60.9, wifi ? 40.1 : 36.5]]),
    ...(r3 ? classic(top) : fourth(top, wifi)),
  );
  return { pieces };
}

export const unoR3 = () => uno("r3");
export const unoMinima = () => uno("minima");
export const unoWifi = () => uno("wifi");
