import type { Gadget } from "../solid.ts";
import { chips, coils, cylinder, ir, key, leds, marks, pcb, posts, rows, traces } from "./banana-parts.ts";
import { ethernet, jack, microUsb, ribbon, slot, usb } from "./sbc-connectors.ts";

export function bananaM1(): Gadget {
  const { pieces, top, back } = pcb("pcb-navy", 92, 60, 0.6,
    [[3, 8], [3, 57], [89, 57], [88, 3]], [[23.3, 56.4, 13, 2], [22, 50, 4, 2]]);
  pieces.push(
    ...usb(top, 99, 38.5, 90), ...ethernet(top, 98, 18, 90),
    ...jack(top, "video", 49, 72, 180), ...jack(top, "audio", 69, 65, 180),
    ...cylinder(top, 58.5, 56.5, 2.1, 3.2, true), ir(top, 90, 50.5),
    ...microUsb(top, -1.2, 15, -90), ...microUsb(top, 14, -1),
    ...slot(top, "power", 4, -4), ...slot(top, "sata", 29, -5), ...slot(top, "hdmi", 48, -3),
    ...ribbon(top, 7, 38, 26, 90), ...ribbon(top, 67, 14, 25, -90), ...ribbon(top, 74, 47, 14, 0),
    ...key(top, "power", -1, 49, -90), ...key(top, "reset", -1, 27, -90), ...key(top, "uboot", 73, 4.5),
    ...leds(top, 17, 43.5, 2), ...leds(top, 86, 51, 2, true),
    ...chips(top, [[71, 39, 6, 6], [45, 30, 9, 9], [30, 37, 5, 5], [22, 14, 5, 5], [57, 41, 4, 4]]),
    ...coils(top, [[12, 18], [21, 19], [30, 20], [38, 18], [60, 11]]),
    ...cylinder(top, 36, 12, 2.6, 4.2),
    ...marks(top, [["1", 6, 53], ["26", 41, 57], ["PWR", 4, 49, 90], ["RST", 4, 27, 90],
      ["OTG", 6, 11], ["DC", 14, 7.5], ["SATA", 29, 8.5], ["HDMI", 48, 10], ["UBOOT", 73, 8],
      ["CSI", 13, 36, 90], ["LVDS", 61, 22, 90], ["MIC", 58, 52]]),
    ...rows(top, [[14, 39, 7], [15, 33, 8], [13, 24, 10], [25, 27, 6], [38, 39, 7],
      [51, 17, 5], [47, 14, 6], [14, 10, 5], [56, 33, 5, true], [77, 53, 5]]),
    traces(top, 37, 32, 24, -7), traces(top, 42, 25, 12, -8),
    ...slot(back, "sd", 89, 32, 90), ...chips(back, [[57, 33, 20, 20], [36, 39, 14, 9], [36, 25, 14, 9],
      [63, 12, 6, 6], [37, 9, 9, 9]]),
    ...coils(back, [[73, 11]]), posts(back, 8, 35), posts(back, 10, 13),
    ...rows(back, [[14, 54, 9], [17, 47, 8], [17, 40, 6], [18, 28, 5], [48, 16, 7], [76, 12, 6],
      [65, 46, 5], [13, 5, 7], [71, 52, 8]]),
    traces(back, 46, 34, 24, 6), traces(back, 50, 24, -20, -8),
  );
  return { pieces };
}
