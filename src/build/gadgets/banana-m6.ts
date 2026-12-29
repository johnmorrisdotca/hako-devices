import type { Gadget } from "../solid.ts";
import { chips, coils, key, leds, marks, pcb, posts, rows, traces } from "./banana-parts.ts";
import { at, ethernet, ribbon, slot, usb } from "./sbc-connectors.ts";
import { can, detail, part, printBox } from "./sbc-parts.ts";

export function bananaM6(): Gadget {
  const { pieces, top, back } = pcb("pcb-cyan", 92, 60, 3,
    [[25.5, 3.5], [25.5, 56.5], [88.5, 56.5], [88.5, 3.5]],
    [[57, 3.4, 20, 2], [18, 56, 3, 1, 90], [25.5, 10, 2, 2]]);
  pieces.push(
    ...usb(top, -6, 50, -90, true), ...usb(top, -6, 30, -90, true), ...ethernet(top, -5, 9, -90),
    ...slot(top, "micro", 49, 62, 180), ...slot(top, "micro", 64, 62, 180),
    ...slot(top, "usb-c", 80, 61.5, 180), ...slot(top, "m2", 32.5, 43),
    ...ribbon(top, 84.5, 36, 17, 90),
    ...key(top, "spi-boot", 56.5, 57), ...key(top, "uboot", 71.5, 57), ...key(top, "reset", 71.5, 49),
    ...leds(top, 82, 12, 3), ...chips(top, [[26, 32, 10, 10], [26, 21, 6, 6], [33, 33, 3, 3]]),
    ...can(top, [32, 24, 3, 2.5], 0.9), ...coils(top, [[82, 21], [76, 19]]),
    ...marks(top, [["1", 30, 6], ["40", 84, 6], ["POE", 26, 14], ["GND", 21, 56, 90],
      ["RX", 49, 53.5], ["SPI", 56.5, 53.5], ["TX", 64, 53.5], ["UBOOT", 71.5, 53.5],
      ["RST", 76, 49], ["DC", 85, 57.5], ["DSI", 80, 36, 90], ["M2", 32, 41.5]]),
    ...rows(top, [[22, 52, 8], [31, 57, 9], [35, 36, 9], [42, 23, 8], [50, 44, 7],
      [56, 15, 8], [65, 27, 9], [71, 43, 6], [74, 9, 7], [81, 26, 6, true]]),
    traces(top, 30, 26, 19, -11), traces(top, 44, 34, 22, 11), traces(top, 58, 21, 19, -10),
    ...slot(back, "micro-sd", 0, 30, -90),
    ...chips(back, [[16, 14, 15, 12], [33.5, 13, 16, 11], [53, 32, 11, 16], [3.5, 14, 5, 5]]),
    part(back, "pcb-teal", [30, 36, 18, 18], 1, 0, 0.45),
    ...can(at(back, 0, 0, 1), [30, 36, 10, 8], 0.9), part(back, "pcb-oxide", [30, 36, 7, 5], 0.35, 1.9, 0.35, detail),
    printBox(back, [30, 36, 19, 19]), ...coils(back, [[61, 17], [62, 45], [66, 40]]),
    posts(back, 77, 46), posts(back, 77, 26), posts(back, 75, 5),
    ...rows(back, [[5, 51, 9], [8, 44, 8], [17, 23, 8], [33, 50, 8], [43, 44, 8],
      [46, 18, 6], [54, 11, 8], [65, 32, 6], [66, 16, 6]]),
    traces(back, 34, 27, 16, -8), traces(back, 41, 35, 16, 8),
  );
  return { pieces };
}
