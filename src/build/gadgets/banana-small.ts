import type { Gadget } from "../solid.ts";
import { aerial, chips, coils, cylinder, key, leds, marks, pads, pcb, posts, radio, rows, traces } from "./banana-parts.ts";
import { ethernet, jack, microUsb, ribbon, slot, usb } from "./sbc-connectors.ts";
import { can, printBox } from "./sbc-parts.ts";

export function bananaZero(): Gadget {
  const { pieces, top, back } = pcb("pcb-cobalt", 65, 30, 3.5,
    [[3.5, 3.5], [3.5, 26.5], [61.5, 26.5], [61.5, 3.5]], [],
    [...pads(8.25, 25.5, 20, 2), ...pads(1.4, 8.6, 3), ...pads(46.8, 1.5, 2, 2)]);
  pieces.push(
    ...slot(top, "micro-sd", 0.5, 17, -90), ...slot(top, "mini", 12.5, -1.1),
    ...microUsb(top, 41.5, -1.3), ...microUsb(top, 54.5, -1.3),
    ...ribbon(top, 59.1, 15, 17, 90), ...radio(top, 21, 15, 11.5), ...aerial(top, 21.7, 1.7),
    ...chips(top, [[38, 15, 14.5, 14.5], [52, 15, 9, 14]]),
    ...key(top, "power", 31, 2.8), ...key(top, "reset", 35, 2.8),
    ...leds(top, 26, 2.5, 1), ...can(top, [27, 6, 3, 2.5], 0.9),
    ...marks(top, [["1", 6.6, 25.5], ["2", 6.6, 28], ["39", 58, 25.5], ["40", 58, 28],
      ["GND", 1.5, 6.9], ["RX", 4, 6.9], ["TX", 6.4, 6.9], ["HDMI", 12, 8.3],
      ["PWR", 31, 5.6], ["RST", 35, 5.6], ["OTG", 41.5, 6.5], ["DC", 54.5, 6.5], ["CSI", 61, 5.8]]),
    printBox(top, [32.4, 26.8, 50.9, 4.9]),
    ...rows(top, [[17, 7, 6], [28, 10, 8, true], [38, 6.3, 6], [50, 6.4, 5], [15, 23.5, 7]]),
    traces(top, 30, 18, -13, 5), traces(top, 45, 13, 10, -6),
    ...coils(back, [[7.5, 9], [32, 3.5], [44, 6.5], [54, 19]]),
    ...chips(back, [[18, 5.5, 5, 5], [38, 21, 4, 4], [49, 12, 4, 3], [55, 5, 6, 3]]),
    ...rows(back, [[3, 20, 9], [3, 14, 8], [14, 10, 6], [22, 19, 9], [24, 13, 8], [38, 13, 6],
      [42, 19, 7], [52, 11, 7], [56, 21, 6]]),
    traces(back, 14, 21, 12, -9), traces(back, 34, 15, 14, -6),
  );
  return { pieces };
}

export function bananaMagic(): Gadget {
  const { pieces, top, back } = pcb("pcb-indigo", 51, 51, 0.5,
    [[2.6, 2.6], [2.6, 43.5], [48.4, 43.5], [48.4, 2.6]], [],
    [...pads(1.37, 47.2, 20, 2), ...pads(49.5, 7.4, 3, 1, true), ...pads(49.5, 15, 2, 1, true)]);
  pieces.push(
    ...usb(top, 40, -4, 0, false, true), ...jack(top, "dc", 22, -3.5, 0),
    ...microUsb(top, 10, -1.7),
    ...ribbon(top, 7.5, 14, 17, -90), ...ribbon(top, 43.5, 32, 17, 90),
    ...radio(top, 17, 38, 11), ...aerial(top, 7.3, 38.5),
    ...key(top, "reset", 3, 30.5), ...key(top, "power", 3, 25),
    ...chips(top, [[33, 35.5, 14, 14], [15, 24.5, 14, 10], [34, 21, 14, 9]]),
    ...cylinder(top, 48.5, 21, 1.9, 3.3, true), ...leds(top, 8, 33, 2, true),
    ...marks(top, [["1", 1.4, 45.4], ["40", 49, 45.4], ["RST", 7.5, 30.5], ["PWR", 7.5, 25],
      ["CSI", 11, 14, 90], ["DSI", 40.5, 32, 90], ["OTG", 10, 6.5], ["DC", 22, 11],
      ["SPK", 45.7, 16.4], ["GND", 46.5, 7.5], ["RX", 46.5, 10], ["TX", 46.5, 12.5]]),
    ...rows(top, [[14, 16, 10], [13, 13, 5], [25, 14, 6], [26, 9, 5], [36, 14, 7],
      [41, 21, 6, true], [24, 43, 5]]),
    traces(top, 24, 35, -11, -8), traces(top, 34, 24, 10, -7),
    ...slot(back, "micro-sd", 12.5, -0.7), ...slot(back, "battery", 28, -0.5),
    ...chips(back, [[34, 14, 9, 9], [23, 30, 4, 4], [38, 29, 4, 4]]),
    ...coils(back, [[26, 14], [34, 22], [42, 12], [42, 18], [47, 14]]),
    ...marks(back, [["BAT", 28, 5], ["SD", 12.5, 14.5]]),
    ...rows(back, [[8, 40, 8], [11, 35, 7], [14, 29, 5], [10, 22, 8], [23, 21, 6],
      [30, 32, 8], [39, 37, 6], [37, 6, 7]]),
    traces(back, 18, 24, 10, 9), traces(back, 28, 14, -12, 7),
  );
  return { pieces };
}

export function bananaP2(): Gadget {
  const { pieces, top, back } = pcb("pcb-sky", 65, 52.5, 1,
    [[3, 3.5], [3, 49.5], [62, 49.5], [62, 10]], [[32, 48.8, 20, 2], [63.8, 22.5, 3, 1, 90]],
    [...pads(1.35, 9.5, 4, 1, true), ...pads(1.35, 40, 2, 1, true)]);
  pieces.push(
    ...ethernet(top, 28, -3.5, 0), ...slot(top, "mini", 44.5, -1.5),
    ...microUsb(top, 13.5, -1), ...microUsb(top, 61, -1.4),
    ...ribbon(top, 59, 36.5, 17, 90),
    ...key(top, "power", 53.5, 2.6), ...key(top, "reset", 62.5, 17), ...key(top, "uboot", 58, 23),
    ...chips(top, [[48, 24, 14.5, 14.5], [48, 39, 13.5, 9], [30, 39, 12, 12], [28, 24, 13, 9]]),
    ...cylinder(top, 14, 42, 3.5, 5.8), ...leds(top, 61, 14, 2),
    printBox(top, [9.8, 27, 16.5, 19]), ...marks(top, [["1", 5, 46], ["40", 59, 46],
      ["POE", 8, 26], ["DC", 13.5, 7], ["HDMI", 44, 8], ["PWR", 53, 5.6], ["OTG", 61, 6.5],
      ["RST", 57.5, 17], ["FEL", 56.5, 26], ["CSI", 56, 36, 90], ["GND", 60, 21, 90]]),
    ...rows(top, [[23, 30, 9], [23, 18.5, 8], [36.5, 14, 8], [39, 11, 6], [48, 10, 8], [37, 25, 6, true]]),
    traces(top, 20, 31, 14, 7), traces(top, 39, 28, -16, -9),
    ...slot(back, "micro-sd", 17.5, 0.5), ...radio(back, 53, 29), ...aerial(back, 63, 25),
    ...chips(back, [[8, 22, 5, 5], [27, 24, 4, 4], [38, 27, 6, 4]]),
    ...marks(back, [["MICRO SD", 17.5, 15.5]]),
    ...coils(back, [[6, 30], [31, 36], [31, 42], [49, 42]]), posts(back, 31, 5, true),
    ...rows(back, [[4, 41, 9], [4, 35, 7], [12, 24, 8], [6, 17, 6], [19, 36, 6],
      [37, 40, 8], [45, 19, 7], [53, 12, 7]]),
    traces(back, 20, 23, 13, 6), traces(back, 39, 35, 13, 6),
  );
  return { pieces };
}
