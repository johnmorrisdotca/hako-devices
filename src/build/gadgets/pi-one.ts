import { circle, type Gadget, type Piece, place, type Point, roundRect, sheet, solid } from "../solid.ts";
import { chips, coils, cylinder, marks, pads, pcb, rows, traces } from "./banana-parts.ts";
import { lamp, leads, roundPort, solderPads } from "./board-components.ts";
import { layer } from "./flat-shell.ts";
import { small } from "./orange-pi-parts.ts";
import { at, ethernet, type Face, jack, microUsb, mouth, ribbon, slot, usb } from "./sbc-connectors.ts";
import { batch, can, detail, part, pitch, printBox } from "./sbc-parts.ts";

function video(face: Face): Piece[] {
  const port = mouth(face, 46, 59.3, 10, 180);
  const gap = circle(3.25, 16);
  return [
    solid("pcb-jack", layer(roundRect(10.5, 10, 0.6, 2), -15, -6.5, [gap], [0.3, 0.3]), port, {
      line: layer(roundRect(10.5, 10, 0), -15, -6.5),
    }),
    ...roundPort(port, "steel", 4.17, 3.25, 7),
    ...roundPort(at(port, 0, 0, -6.6), "plastic-black", 1.55, 0.85, 8.3),
    sheet("hole", gap, port, { lift: -14.94, ...detail }),
    ...[-1, 1].map(s => part(port, "pcb-jack", [s * 4.4, 4.6, 1.6, 1.2], 8, -14.8, 0.35, detail)),
  ];
}

function audio(face: Face, blue: boolean): Piece[] {
  const port = mouth(face, 65.2, 59.3, 8.1, 180);
  const mat = blue ? "plastic-blue" : "plastic-char";
  return [
    solid(mat, layer(roundRect(12.4, 8.1, 0.5, 2), -14, -3.4, [circle(1.85, 16)], [0.3, 0.3]), port, {
      line: layer(roundRect(12.4, 8.1, 0), -14, -3.4),
    }),
    ...roundPort(port, mat, 3.05, 1.85, 3.45),
    sheet("hole", circle(1.85, 16), port, { lift: -13.95, ...detail }),
    part(port, mat, [0, 4.05, 12, 0.6], 1.3, -4.9, 0.25, detail),
  ];
}

function sdHolder(back: Face): Piece[] {
  const port = mouth(back, 85.6, 28.25, 3.2, 90);
  const opening = roundRect(24.4, 2.5, 0.22, 2);
  const cover: Point[] = [
    [-13, 0], [-10, 0], [-9.2, 3.2], [-7, 5.8], [-4, 7.4], [0, 8],
    [4, 7.4], [7, 5.8], [9.2, 3.2], [10, 0], [13, 0], [13, 20], [-13, 20],
  ];
  const contacts = pitch(-10, 9, 2.5).map(x =>
    sheet("contact-gold", roundRect(1.1, 4, 0.1, 1), place(x, -1.24, -16, -90), { lift: 0.02 }));
  return [
    solid("plastic-char", layer(cover, 0, 0.35, [], [0, 0.12]), port.clone().multiply(place(0, 1.25, 0, -90)), {
      line: layer(cover, 0, 0.35),
    }),
    part(port, "plastic-char", [0, -1.425, 26, 0.35], 20, -20, 0.15, detail),
    ...[-1, 1].map(s => part(port, "plastic-char", [s * 12.6, 0, 0.8, 2.5], 20, -20, 0.22)),
    sheet("hole", opening, port, { lift: -19.96, ...detail }),
    batch("contact-gold", contacts, port),
    batch("steel", pitch(-10, 9, 2.5).map(x =>
      sheet("steel", roundRect(1.1, 2.8, 0.17, 1), place(x, -1.57, -21, -90))), port),
  ];
}

function firstPi(ethernetFitted: boolean): Gadget {
  const { pieces, top, back } = pcb("pcb-emerald", 85.6, 56.5, 0.45, [[28, 17], [74, 44]],
    [[17.75, 52.6, 13, 2]], [...pads(53, 19.25, 8, 2, true), ...pads(3.3, 45.25, 4, 2)]);
  pieces.push(
    ...microUsb(top, -0.5, 7.2, -90), ...slot(top, "hdmi", 44.9, -0.4),
    ...usb(top, 90.15, 31, 90, false, !ethernetFitted), ...audio(top, !ethernetFitted), ...video(top),
    ...ribbon(top, 8, 28, 21.5, -90), ...ribbon(top, 56, 11.9, 21.5, -90),
    ...sdHolder(back), ...chips(top, [[40.1, 28.2, 12.3, 12.3], [21.2, 43, 6.4, 3.7],
      [21.1, 7.8, 6.1, 6.2], [31.5, 45.5, 3.15, 2.4], [34, 6.8, 2.6, 3.8]]),
    printBox(top, [40.1, 28.2, 13.5, 13.5]), ...cylinder(top, 13.2, 6.8, 3.25, 8.5),
    ...marks(top, [["P1", 2.5, 48.6], ["1", 2.45, 55.8], ["26", 33, 55.8], ["P2", 51.7, 17.1],
      ["POWER", 5.2, 12.3], ["S1", 4.6, 2], ["S2", 11.7, 17], ["S3", 50.5, 12.1],
      ["S4", 46, 42.3], ["S5", 60, 2], ["S6", 73, 51], ["S7", 79, 21.9]]),
    ...small(top, [[14, 46.8, 5, 1.3], [15.1, 44.8, 3, 1.3], [28, 45.4, 4, 1.3], [41.6, 37.5, 2, 0, 1.3],
      [48.6, 26.8, 4, 0, 1.3], [62, 38.6, 5, 1.3], [64.5, 23.7, 5, 1.3], [28.3, 9.9, 4, 0, 1.3],
      [35.2, 14.5, 6, 1.3], [74.4, 42.1, 4, 1.3]]),
    traces(top, 13.1, 28.3, 20.7, 3.5, 5), traces(top, 39.2, 23.1, 10, -9, 5),
    traces(top, 27, 38.5, 10, -6.2, 4),
  );
  for (const [i, word] of ["ACT", "PWR", "FDX", "LNK", "100"].entries()) {
    const x = 75.4 + i * 2.1;
    pieces.push(...marks(top, [[word, x, 53.55, 90]]));
    if (ethernetFitted || i < 2) pieces.push(...lamp(top, x, 49.8, i === 0 ? "led-power" : "led-red", 90));
  }
  if (ethernetFitted) {
    pieces.push(
      ...ethernet(top, 87.8, 9.3, 90), ...leads(top, [64.5, 31, 8.6, 8.6], 16, 0.5),
      ...solderPadsForPorts(back),
      ...can(back, [42, 13.5, 5.2, 3.6], 1.1), ...can(back, [27, 34.5, 4.1, 2.9], 0.95),
      ...small(back, [[18, 17.5, 4, 0, 1.3], [28.5, 21.5, 5, 0, 1.3], [34.2, 22, 5, 1.3], [42, 31.6, 5, 0, 1.3],
        [51, 12, 4, 1.3], [55, 29, 5, 0, 1.3], [57, 43, 4, 1.3], [63, 7.5, 4, 1.3], [77, 49.5, 3, 0, 1.3]], [], true),
      traces(back, 18, 17, 25, 10, 6), traces(back, 43, 32, 18, 9, 5),
    );
  } else {
    const bare = pitch(-3.75, 16, 0.5).flatMap(u => [-1, 1].flatMap(s => [
      sheet("alu", roundRect(0.26, 1.15, 0), place(64.5 + u, 31 + s * 4.9), { lift: 0.02 }),
      sheet("alu", roundRect(1.15, 0.26, 0), place(64.5 + s * 4.9, 31 + u), { lift: 0.02 }),
    ]));
    pieces.push(batch("alu", bare, top), part(top, "alu", [64.5, 31, 6.5, 6.5], 0.08, 0, 0.2, detail),
      solderPads(top, pads(76, 6, 4, 2, true), 0.64), ...marks(top, [["P4", 72, 7.5]]));
  }
  return { pieces };
}

function solderPadsForPorts(back: Face): Piece[] {
  return [
    solderPads(back, [...pads(5, 4.25, 5, 2, true), ...pads(6.5, 27.2, 4, 2, true),
      ...pads(18.5, 47.1, 3), ...pads(36.5, 47.3, 3), ...pads(74.2, 6.4, 2)], 0.68),
    solderPads(back, [[4, 23.7], [4, 38.3], [9.5, 23.7], [9.5, 38.3], [14, 4], [14, 14.1],
      [16, 43.3], [24, 43.3], [35.4, 44.7], [43.7, 44.7], [33.5, 2.5], [47, 2.5]], 1.2),
  ];
}

export const piOneA = () => firstPi(false);
export const piOneB = () => firstPi(true);

export function piOnePlus(): Gadget {
  const { pieces, top, back } = pcb("pcb-emerald", 65, 56.5, 3.5, [
    [3.5, 3.5], [3.5, 53], [61.5, 3.5], [61.5, 53],
  ], [[32.5, 53, 20, 2]], pads(3, 42.8, 2));
  pieces.push(
    ...usb(top, 68.6, 33.3, 90, false, true), ...microUsb(top, 9.4, -1.35),
    ...slot(top, "hdmi", 31.6, -1.35), ...jack(top, "audio", 54.6, -1.8, 0),
    ...slot(back, "micro-sd", 65, 28.25, 90),
    ...ribbon(top, 1, 30.6, 21.5, -90), ...ribbon(top, 46.7, 12.8, 21.5, -90),
    ...chips(top, [[29.4, 31.6, 12.4, 12.4], [15.7, 17.3, 3.3, 5.6], [8, 14.6, 3.4, 3.5],
      [16.6, 9.7, 3.25, 2.7], [43.4, 28.4, 2.7, 3.1], [57.4, 17.4, 3.2, 3.1]]),
    ...coils(top, [[10, 19.1], [4.4, 9.2]]), ...lamp(top, 1.6, 48, "led-red", 90),
    ...lamp(top, 1.6, 44.8, "led-power", 90),
    printBox(top, [29.4, 31.6, 13.2, 13.2]),
    ...marks(top, [["1", 8.4, 49.2], ["40", 56.6, 49.2], ["GPIO", 16, 47.8],
      ["PWR", 3.4, 48, 90], ["ACT", 3.4, 44.8, 90], ["RUN", 6.3, 42.8, 90],
      ["DISPLAY", 7.7, 30.5, 90], ["CAMERA", 41.5, 12.8, 90], ["PWR IN", 15, 4.7, 90],
      ["HDMI", 30, 17.7], ["A/V", 50, 5.6, 90], ["USB", 62.1, 23.2]]),
    ...rows(top, [[4.8, 47.1, 3, true], [10.8, 47.1, 3, true], [21.5, 19.6, 2], [29, 39.5, 3],
      [38.3, 27, 6, true], [40.2, 27, 6, true], [31.4, 13.3, 5], [50.6, 18.4, 4],
      [53.9, 21.9, 4], [57.2, 41.9, 4], [59, 10.2, 4, true], [19, 12, 4], [10.8, 11.8, 4]]),
    traces(top, 8.8, 26, 14.5, 4, 5), traces(top, 28.4, 26, 12, -11, 5),
    traces(top, 34, 33.8, 18, 10, 6),
  );
  return { pieces };
}
