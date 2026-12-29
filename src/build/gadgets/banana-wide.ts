import type { Gadget } from "../solid.ts";
import { aerial, chips, coils, cylinder, ir, key, leds, marks, pcb, posts, radio, rows, traces } from "./banana-parts.ts";
import { ethernet, jack, microUsb, ribbon, slot, usb } from "./sbc-connectors.ts";

function wideBoard(ultra: boolean): Gadget {
  const { pieces, top, back } = pcb(ultra ? "pcb-ocean" : "pcb-marine", 92, 60, 2,
    [[3, 7.5], [3, 57], [89, 57], [89, 3]], [[39, 57, 20, 2], [82, 3, 3, 1]]);
  pieces.push(
    ...usb(top, 102, 39.5, 90), ...ethernet(top, 101, 18.5, 90),
    ...jack(top, "audio", 95, 51.5, 90), ir(top, 83, 57.5), ...cylinder(top, 70, 57, 2, 3.2, true),
    ...leds(top, 74, 57, 3), ...key(top, "power", -2, 51, -90), ...key(top, "reset", -2, 44, -90),
    ...key(top, "uboot", 74, 2.5), ...jack(top, "dc", -3, 14, -90),
    ...microUsb(top, 5, -2),
    ...slot(top, "power", 15.5, -3.5), ...slot(top, "sata", 29, -4), ...slot(top, "hdmi", 48, -4),
    ...slot(back, "micro-sd", 92.5, 30, 90),
    ...ribbon(top, 7.2, 33, ultra ? 16 : 26, 90), ...ribbon(top, 68, 17, 23, -90),
    ...chips(top, [[53.5, 40, 16, 16], [53.5, 24, 16, 12], [33, 43, 12, 10], [19.5, 16, 9, 9], [68, 39, 7, 7]]),
    ...radio(top, 18.5, ultra ? 44 : 39), ...aerial(top, ultra ? 8 : 22, 51),
    ...coils(top, [[27, 12], [26, 19], [13, 25], [20, 25]]),
    ...marks(top, [["1", 10, 56], ["40", 65, 53], ["PWR", 5, 51, 90], ["RST", 5, 44, 90],
      ["CSI", 11, 32, 90], ["DC", 8, 20], ["OTG", 5, 6], ["SATA", 29, 9], ["HDMI", 48, 9],
      ["DSI", 63, 12, 90], ["UBOOT", 75, 6], ["GND", 82, 6.5]]),
    ...rows(top, [[10, 8, 3], [15, 32, 6], [30, 51, 6], [32, 14, 8], [43, 12, 7],
      [61, 51, 6], [71, 46, 6], [70, 33, 5, true], [73, 9, 4]]),
    traces(top, 43, 37, -11, 11), traces(top, 60, 33, 12, -9),
    posts(back, 6, 35), posts(back, 8, 14),
    ...rows(back, [[14, 51, 8], [16, 42, 7], [18, 34, 6], [16, 16, 8], [20, 10, 6],
      [36, 34, 6], [55, 10, 7], [65, 19, 8], [72, 41, 8], [79, 49, 6]]),
    traces(back, 15, 40, 17, -12), traces(back, 36, 21, 26, -9),
  );
  if (ultra) {
    pieces.push(
      ...chips(top, [[33, 24, 12, 10]]),
      ...chips(back, [[58, 42, 12, 10], [58, 24, 12, 10], [72, 15, 5, 5]]),
      ...slot(back, "battery", 28, -1), ...coils(back, [[73, 24]]), ...marks(back, [["BAT", 28, 5]]),
    );
  } else {
    pieces.push(
      ...chips(top, [[33, 24, 6, 6]]), ...chips(back, [[67, 15, 7, 7], [20, 24, 5, 5]]),
      ...coils(back, [[25, 6]]), ...leds(back, 82, 55, 2, true),
    );
  }
  return { pieces };
}

export const bananaUltra = () => wideBoard(true);
export const bananaM3 = () => wideBoard(false);

export function bananaBerry(): Gadget {
  const { pieces, top, back } = pcb("pcb-deep", 85, 56, 2.7,
    [[3.5, 3.5], [3.5, 52.5], [61.5, 52.5], [61.5, 3.5]], [[32, 53, 20, 2], [66.5, 51, 3, 1, 90]]);
  pieces.push(
    ...usb(top, 91, 49, 90), ...usb(top, 91, 29, 90), ...ethernet(top, 90, 8.5, 90),
    ...slot(top, "sata", 57, 16, 0, true), ...slot(top, "power", 62, 9, 0, true),
    ...jack(top, "audio", 53.5, -3.5, 0), ...slot(top, "hdmi", 31, -2),
    ...microUsb(top, 10, -1.5),
    ...key(top, "power", -1.5, 10, -90), ...key(top, "reset", 18.5, -1.5, 0),
    ...ribbon(top, 7, 23, 17, 90), ...ribbon(top, 43.5, 14, 24, -90),
    ...radio(top, 13, 40), ...aerial(top, 2, 41), ...leds(top, 3, 34, 2),
    ...chips(top, [[49, 36.5, 17, 17], [29.5, 40, 13, 9], [29.5, 26, 13, 9], [17, 15, 9, 9], [62, 38, 6, 6]]),
    ...coils(top, [[14, 24], [19.5, 24], [18, 6.5]]),
    ...marks(top, [["1", 5.5, 49], ["40", 60, 48], ["PWR", 5, 10, 90], ["RST", 18.5, 3],
      ["DC", 10, 6], ["HDMI", 31, 11], ["CSI", 12, 17, 90], ["DSI", 40, 15, 90],
      ["SATA", 57, 22], ["GND", 70, 53, 90]]),
    ...rows(top, [[11, 31, 7], [14, 20, 6], [25, 16, 8], [26, 12, 6], [34, 47, 7],
      [60, 32, 4], [66, 21, 7, true], [6, 16, 6, true]]),
    traces(top, 27, 32, 18, -9), traces(top, 50, 45, 15, 4),
    ...slot(back, "micro-sd", 85.5, 29, 90), posts(back, 6, 45), posts(back, 6, 25), posts(back, 9, 5),
    ...chips(back, [[22, 26, 5, 5], [62, 20, 5, 5]]), ...coils(back, [[61, 14], [75, 14]]),
    ...rows(back, [[19, 45, 8], [23, 39, 7], [29, 30, 8], [22, 20, 7], [33, 13, 8],
      [55, 31, 7], [64, 22, 6], [70, 42, 8], [69, 6, 6]]),
    traces(back, 24, 27, 22, -8), traces(back, 58, 37, -22, 9),
  );
  return { pieces };
}
