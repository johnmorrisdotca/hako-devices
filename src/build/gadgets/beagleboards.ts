import { circle, type Gadget, type Piece, place, roundRect, sheet, solid } from "../solid.ts";
import { chips, key, leds, marks, pads, pcb, radio, rows } from "./banana-parts.ts";
import { cardReader, female, miniUsb, pinRow, serial, switchKey, videoJack } from "./beagle-parts.ts";
import { layer, plate } from "./flat-shell.ts";
import { small } from "./orange-pi-parts.ts";
import { at, ethernet, type Face, jack, slot, usb } from "./sbc-connectors.ts";
import { batch, board, can, detail, part, passives, pitch, printBox } from "./sbc-parts.ts";

export function beagleBoard(): Gadget {
  const { pieces, top } = pcb("pcb-wine", 78.74, 76.2, 0.55,
    [[4.2, 4.2], [74.5, 4.2], [4.2, 72], [74.5, 72]], [], pads(11.7, 70.3, 14, 2));
  pieces.push(
    ...usb(top, -1.25, 45, -90, false, true), ...cardReader(top, -0.5, 22.2),
    ...jack(top, "dc", 40, -1.5, 0), ...miniUsb(top, 54, -1.2, 0),
    ...slot(top, "hdmi", 59, 78.7, 180), ...videoJack(top, 80.5, 45, 90),
    ...jack(top, "audio", 81.2, 15.5, 90), ...jack(top, "audio", 81.2, 29.5, 90),
    ...pinRow(top, 34, 55, 7, 45), ...pinRow(top, 23, 6, 5, 0),
    ...switchKey(top, 9, 62, "user"), ...switchKey(top, 17, 62, "reset"),
    ...chips(top, [[44.7, 45.5, 12.4, 12.2], [58, 59, 9.6, 9.7], [47.3, 26.8, 7.6, 7.6],
      [30.1, 17.3, 4.8, 5.6], [21, 53.4, 3.4, 4.1], [63, 8, 4.2, 5.4], [55, 19, 3.4, 3.4]]),
    ...can(top, [41.4, 33.8, 3.5, 1.8], 1.05), ...can(top, [35.5, 18, 3, 2.8], 1.1),
    ...leds(top, 26.3, 30.5, 2, true), ...leds(top, 60.4, 12.3, 2, true),
    ...small(top, [[17, 10, 18, 0, 1.3], [19.5, 39, 8, 0, 1.3], [23, 38, 6, 0, 1.3], [26, 23, 6, 0, 1.3],
      [29, 32, 6, 1.3], [39, 12, 6, 1.3], [39, 36, 9, 1.3], [52.7, 30, 6, 0, 1.3], [54, 52, 7, 1.3],
      [53, 65.2, 9, 1.3], [53, 67, 9, 1.3], [63.5, 54, 8, 0, 1.3], [65, 24, 8, 0, 1.3], [47, 16, 6, 1.3]]),
    ...passives(top, [[15, 54, 4, 2.6], [22, 46, 2, 3.2], [38, 31, 2.2, 3.6], [40, 24, 3.9, 2.1],
      [46, 19, 2, 4], [56, 32, 3.6, 2.1], [56, 28, 3.6, 2.1], [61, 26, 2, 4], [61, 32, 2, 4]]),
    ...marks(top, [["EXPANSION", 28, 74.5], ["J3", 11.7, 74.5], ["27", 47.5, 74.5], ["28", 47.5, 69],
      ["USER", 9, 57.9], ["RESET", 17, 57.9], ["JTAG", 36, 51, 45], ["USB HOST", 6, 53.1],
      ["RS232", 23, 2.3], ["P9", 31.5, 6], ["5VDC", 40, 12.6], ["USB OTG", 54, 9.2],
      ["OUT", 74, 34.6], ["IN", 74, 10.3], ["AUDIO", 74, 22.5], ["SVIDEO", 71, 54.4],
      ["DVI", 69, 72, 90], ["P10", 49, 72, 90], ["USR0", 26, 34.2], ["USR1", 26, 28.3]]),
  );
  return { pieces };
}

export function beagleBoardXm(): Gadget {
  const { pieces, top } = pcb("pcb-crimson", 82.55, 82.55, 0.55,
    [[4, 9], [73, 9], [4, 78], [73, 78]], [],
    [...pads(4.2, 22, 14, 2, true), ...pads(4.2, 59.4, 6, 2, true)]);
  pieces.push(
    ...usb(top, 13, -1.5, 0), ...usb(top, 35, -1.5, 0), ...ethernet(top, 59, -2, 0),
    ...serial(top, 85.6, 18.5), ...jack(top, "dc", 84.2, 41, 90), ...miniUsb(top, 84, 50.5, 90),
    ...slot(top, "hdmi", 16, 84.5, 180), ...videoJack(top, 36, 84, 180),
    ...jack(top, "audio", 51, 85, 180), ...jack(top, "audio", 65, 85, 180),
    ...female(top, 11.4, 39, 15, 90), ...pinRow(top, 25, 44, 7, -45),
    ...switchKey(top, 24, 20, "user"), ...switchKey(top, 43, 20, "reset"),
    ...chips(top, [[38.5, 46, 12.5, 12.5], [21, 64, 10.2, 9.8], [59, 46, 7.2, 7.4],
      [62, 24, 8.5, 4.3], [23, 28.5, 5.5, 5.2], [76, 66, 5.1, 5.2], [69.7, 23, 4.3, 4.6]]),
    ...can(top, [38, 29.5, 10.5, 4.3], 2.2), ...can(top, [52, 41, 2.4, 3.6], 1.2),
    ...leds(top, 20, 8.5, 2, true), ...leds(top, 67, 33, 3),
    ...small(top, [[15, 22, 11, 0, 1.3], [16.5, 59, 9, 0, 1.3], [19, 57, 6, 1.3], [20, 70.5, 6, 1.3],
      [32, 23, 7, 1.3], [32, 35, 8, 1.3], [37, 54.8, 6, 1.3], [47, 23, 7, 0, 1.3], [47, 43, 10, 0, 1.3],
      [51, 33, 6, 1.3], [53, 54, 6, 1.3], [56, 63, 6, 1.3], [65, 36, 9, 0, 1.3], [69, 51, 9, 0, 1.3]], [], true),
    ...marks(top, [["EXPANSION", 2, 39, 90], ["27", 4.2, 56.4], ["28", 6.7, 56.4],
      ["LCD", 2, 65, 90], ["CAMERA", 15.3, 45, 90], ["P10", 15.4, 53, 90], ["JTAG", 23, 38, -45],
      ["USER", 24, 15.9], ["RESET", 43, 15.9], ["P14", 15, 17.5], ["P16", 35, 17.5],
      ["P17", 49, 14, 90], ["UART", 71, 15, 90], ["5VDC", 69.8, 41, 90], ["USB OTG", 73, 51, 90],
      ["DVI", 16, 72.1], ["SVIDEO", 36, 67.3], ["AUDIO OUT", 51, 70.2], ["AUDIO IN", 65, 70.2]]),
  );
  return { pieces };
}

function heatSink(face: Face): Piece[] {
  const base = at(face, 30.5, 21.2);
  const fins = pitch(-10.5, 7, 3.5).flatMap(x => pitch(-10.5, 7, 3.5)
    .filter(y => Math.abs(x) !== 10.5 || Math.abs(y) !== 10.5)
    .map(y => solid("case-carbon", layer(roundRect(2.4, 2.4, 0), 3.4, 9, [], [0, 0.32]), place(x, y))));
  const screws = [-10.2, 10.2].flatMap(x => [-10.2, 10.2].map(y => at(base, x, y)));
  return [
    part(base, "case-carbon", [0, 0, 25, 25], 3.4, 0, 0.65),
    batch("case-carbon", fins, base),
    ...screws.flatMap(frame => [
      solid("case-carbon", layer(circle(2.05, 12), 3.4, 9.2, [circle(1.42, 10)], [0, 0.25]), frame, {
        line: layer(circle(2.05, 8), 3.4, 9.2),
      }),
      sheet("hole", circle(1.42, 10), frame, { lift: 7.4, ...detail }),
      sheet("alu-dark", roundRect(1.8, 0.32, 0), frame, { lift: 7.42, ...detail }),
    ]),
  ];
}

export function beagleBoneAi(): Gadget {
  const edge = [6, 6, 9, 9] as const;
  const { pieces, top } = board("pcb-kit-ivory", 89, 54, 1.6, plate(0, 0, 89, 54, edge, 5), [
    [5.4, 6.4, 1.8, 2.35], [5.4, 47.6, 1.8, 2.35], [72.6, 3.5, 1.8, 2.3], [72.6, 50.5, 1.8, 2.3],
    [7.4, 3.1, 0.95, 1.4], [7.4, 50.9, 0.95, 1.4], [83, 51.4, 0.95, 1.4],
  ], plate(0, 0, 89, 54, edge, 1), 0.13);
  pieces.push(
    ...female(top, 39.6, 51.4, 23, 0), ...female(top, 39.6, 2.6, 23, 0),
    ...usb(top, -0.3, 38, -90, false, true), ...slot(top, "usb-c", 90.5, 44, 90),
    ...ethernet(top, 92, 25, 90), ...key(top, "reset", 80.5, 4), ...key(top, "power", 80.5, 13.2),
    ...leds(top, 85.5, 7.5, 5, true), ...heatSink(top), ...radio(top, 60, 13, 11.4),
    ...chips(top, [[34.5, 41.3, 12.6, 9.4], [7.8, 16.3, 12.2, 13.4], [61.4, 39.7, 12.5, 12.4],
      [62, 26, 4.6, 4.9], [21, 40, 3.5, 3.4], [76, 41.5, 3.5, 6.2]]),
    ...can(top, [78.8, 51.6, 5.8, 2.8], 1.6, "coil-pearl"),
    ...rows(top, [[3.4, 26, 8], [15.7, 9, 11, true], [16.2, 46.4, 7], [23, 35.5, 13],
      [27.8, 47.2, 10], [45.3, 9, 13, true], [46, 30, 7], [51.3, 18, 5, true], [54, 31.5, 10],
      [55.3, 20.5, 11], [55.1, 47, 10], [67.6, 7.4, 8, true], [69.6, 36, 8, true],
      [73, 35.2, 8], [75.6, 7.3, 5, true]]),
    ...passives(top, [[50, 43.4, 3.4, 3.5], [50, 39.2, 3.3, 3.4], [50, 35.5, 3.2, 3],
      [51, 13, 3.2, 3.1], [50.2, 26.3, 3, 3.6], [71.7, 42.7, 2.2, 2.9]]),
    printBox(top, [30.5, 21.2, 26.4, 26.4]),
    ...marks(top, [["P9", 9, 51.5], ["P8", 9, 2.6], ["1", 12, 47.6], ["46", 67.4, 47.6],
      ["1", 12, 6.2], ["46", 67.4, 6.2], ["USB", 7, 46.1], ["USB C", 80, 47.5],
      ["RESET", 80.5, 0.95], ["POWER", 80.5, 10.2], ["USR", 85.5, 5.8]]),
  );
  return { pieces };
}
