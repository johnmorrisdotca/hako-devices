import { type Gadget, place, roundRect, sheet, solid } from "../solid.ts";
import { aerial, chips, cylinder, ir, key, leds, marks, pcb, traces } from "./banana-parts.ts";
import { audio, blocks, cardBay, drive, network, pads, pins, power, quiet, sim, socket, sparse, standoff } from "./board-sockets.ts";
import { layer } from "./flat-shell.ts";
import { leads, small } from "./orange-pi-parts.ts";
import { at, ribbon, slot } from "./sbc-connectors.ts";
import { detail, part, pitch, printBox } from "./sbc-parts.ts";

export function bananaR1(): Gadget {
  const { pieces, top, back } = pcb("pcb-router-blue", 152, 107, 1.2,
    [[3.5, 3.5], [148.5, 3.5], [3.5, 87], [148.5, 82]], []);
  pieces.push(
    ...socket(top, "micro-usb", 10, 108, 180), ...socket(top, "micro-usb", 22, 108, 180),
    ...socket(top, "usb-a", 32, 109, 180, "plastic-black", true), ...socket(top, "hdmi", 48, 109, 180),
    ...network(top, 66, 109, 180), ...network(top, 109, 109, 180, 4), ...audio(top, 146, 109, 180),
    ...pins(top, 5, 69, 13, 2, 90), ...ribbon(top, 5, 30, 16, 90),
    ...pins(top, 25, 3, 6, 2, 0, 6), ...ribbon(top, 26, 12, 21, 0),
    ...slot(top, "power", 42, 1), ir(top, 11, 4), ...leds(top, 6, 11, 2, true),
    ...drive(top, 53, 45),
    ...quiet(chips(top, [[22, 53, 21, 21], [17, 31, 9, 13], [31, 31, 9, 13], [18, 77, 6, 6], [28, 83, 5, 5]])),
    ...blocks(top, [[14, 90], [20, 90]]), printBox(top, [22, 53, 22, 22]),
    ...small(top, [[10, 65, 6], [12, 40, 9], [14, 21, 12], [18, 69, 10], [36, 42, 10, 0, 1.25],
      [26, 75, 8], [34, 94, 6], [59, 36, 6, 0, 1.3], [78, 33, 6], [82, 44, 5]], [], true),
    traces(top, 57, 51, 18, 29, 4), traces(top, 70, 46, 24, 37, 6), traces(top, 87, 41, 34, 42, 5),
    ...marks(top, [["HDMI", 48, 95], ["USB", 32, 93], ["SATA", 56, 45, 90], ["WAN", 66, 84],
      ["LAN", 110, 84], ["IR", 11, 9], ["GPIO", 11, 75, 90]]),
    ...socket(back, "microsd", 152.5, 90, 90), ...key(back, "power", 98, 108, 180),
    ...key(back, "reset", 70, 108, 180), ...marks(back, [["POWER", 98, 102], ["RESET", 70, 102], ["SD", 136, 90]]),
    ...quiet(chips(back, [[70, 69, 14, 14], [98, 52, 6, 6], [12, 56, 8, 8], [111, 33, 5, 5]])),
    printBox(back, [10, 56, 18, 29]), ...quiet(aerial(back, 6, 30)), ...quiet(aerial(back, 15, 30)),
    leads(back, 70, 69, 15, 0.86, 7.4), leads(back, 70, 69, 15, 0.86, 7.4, 90),
    ...blocks(back, [[132, 18], [132, 25], [124, 25], [114, 25], [102, 19], [89, 63]]),
    ...pads(back, 147, 69, 13, 2, 90), ...pads(back, 45, 18, 12, 2),
    ...small(back, [[6, 41, 7], [6, 66, 7], [63, 58, 9], [65, 82, 8], [85, 74, 8, 0, 1.22],
      [99, 31, 7], [116, 18, 8], [119, 39, 12], [131, 52, 7, 0, 1.3]], [], true),
    traces(back, 28, 31, 35, 30), traces(back, 72, 61, 23, -39),
  );
  return { pieces };
}

export function bananaR2(): Gadget {
  const { pieces, top, back } = pcb("pcb-router-teal", 148, 100.5, 1.6,
    [[3.5, 24], [144.5, 24], [3.5, 97], [144.5, 97]], []);
  pieces.push(
    ...network(top, 4, -5), ...network(top, 47, -5, 0, 4),
    ...socket(top, "usb-a", 91, -5, 0, "usb-blue", false, true), ...socket(top, "hdmi", 113, -4),
    ...socket(top, "micro-usb", 130, -1), ...power(top, 144, -5),
    ...key(top, "power", 10, 101, 180), ...key(top, "reset", 18, 101, 180),
    ...pins(top, 88, 97, 20), ...pins(top, 3, 37, 4, 1, 90, 6), ...leds(top, 117, 97, 3),
    ir(top, 129, 97), ...slot(top, "power", 139, 97, 180, true), ...ribbon(top, 131, 85, 24, 0),
    ...slot(top, "sata", 4, 79, 90, true), ...slot(top, "sata", 4, 53, 90, true),
    ...slot(top, "power", 9, 92, 90, true), ...slot(top, "power", 9, 66, 90, true),
    ...quiet(cardBay(top, 69, 68, -90, 50, true)), ...quiet(standoff(top, 50, 56, 1.5)), ...quiet(standoff(top, 50, 80, 1.5)),
    ...key(top, "gpio-1", 146, 81, 90), ...key(top, "gpio-2", 146, 76, 90), ...key(top, "uboot", 146, 71, 90),
    ...quiet(chips(top, [[113, 50, 21, 21], [132, 50, 12, 17], [92, 70, 10, 11], [103, 70, 10, 11],
      [123, 70, 10, 11], [134, 70, 10, 11], [66, 35, 15, 15], [16, 27, 10, 15], [23, 45, 8, 8],
      [93, 38, 6, 6], [131, 26, 8, 8], [61, 89, 5, 5]])),
    ...quiet(aerial(top, 81, 43)), ...quiet(cylinder(top, 144, 16, 4.3, 9)), ...blocks(top, [[36, 97], [36, 87], [51, 92], [104, 24]]),
    leads(top, 66, 35, 19, 0.76, 7.9), leads(top, 66, 35, 19, 0.76, 7.9, 90),
    ...pads(top, 83, 24, 5, 2), ...small(top, sparse([[19, 89, 9], [33, 47, 13], [69, 88, 13],
      [80, 72, 12, 0, 1.32], [87, 51, 9], [109, 35, 8], [115, 82, 10], [121, 22, 9], [132, 35, 7]]), [], true),
    traces(top, 28, 29, 26, 5), traces(top, 75, 39, 23, 7),
    ...marks(top, [["POWER", 10, 96], ["RESET", 18, 96], ["WAN", 4, 15], ["LAN", 47, 16],
      ["USB", 91, 15], ["HDMI", 113, 11], ["OTG", 130, 9], ["UART", 10, 37], ["FAN", 138, 90],
      ["GPIO", 91, 92], ["SATA", 10, 78, 90], ["SATA", 10, 52, 90],
      ["GPIO1", 139, 81], ["GPIO2", 139, 76], ["BOOT", 139, 71]]),
    ...socket(back, "microsd", -1, 46, -90), ...marks(back, [["SD", 15, 46]]), ...pads(back, 60, 97, 20, 2),
    ...pads(back, 100, 12, 12, 2), ...pads(back, 144, 80, 7, 2, 90), ...pads(back, 144, 54, 7, 2, 90),
    ...small(back, sparse([[10, 18, 12], [18, 50, 7], [24, 68, 11], [33, 34, 9], [40, 54, 13],
      [51, 76, 9], [53, 91, 9], [65, 39, 6, 0, 1.2], [75, 28, 6], [96, 53, 8], [121, 32, 12]]), [], true),
  );
  return { pieces };
}

function bootSelector(face: ReturnType<typeof place>) {
  const groove = roundRect(1.8, 5.2, 0.27, 1);
  return [
    solid("plastic-white", layer(roundRect(3, 6.8, 0.42, 1), 0, 1.5, [groove], [0, 0.2]), face, {
      line: layer(roundRect(3, 6.8, 0), 0, 1.5),
    }),
    sheet("hole", groove, face, { lift: 0.05, ...detail }),
    part(face.clone().multiply(place(0, 0.8, 0, -90)), "plastic-grey", [0, -1.1, 1.4, 1.5], 1.6, -0.8, 0.3, {
      press: { names: ["boot-select"], travel: 1.6 },
    }),
  ];
}

export function bananaR64(): Gadget {
  const { pieces, top, back } = pcb("pcb-router-sky", 148, 100.5, 1.5,
    [[3.5, 24], [144.5, 24], [3.5, 97], [144.5, 97], [144.5, 77]], []);
  pieces.push(
    ...socket(top, "usb-a", 10, -3, 0, "usb-blue", true),
    ...network(top, 24, -3), ...network(top, 65, -3, 0, 4),
    ...socket(top, "microsd", 114, -1), ...power(top, 143, -3),
    ...key(top, "wps", 3, -1, 0), ...key(top, "reset", 102, 8), ...key(top, "recovery", 131, -1, 0),
    ...pins(top, 2.7, 66, 20, 2, 90), ...pins(top, 2, 32, 3, 1, 90, 6),
    ...slot(top, "power", 3.5, 14, 90, true), ...bootSelector(at(top, 144, 89)),
    ...drive(top, 148, 49), ...quiet(cardBay(top, 87, 84, 90, 48, true)), ...quiet(cardBay(top, 87, 44, 90, 48, true)),
    ...pads(top, 29, 49, 6, 1, 90), ...pads(top, 134, 64, 4, 2),
    ...pitch(45, 4, 7).flatMap(x => aerial(top, x, 98)), ...quiet(aerial(top, 74, 97)),
    ...quiet(chips(top, [[57, 76, 16, 16], [47, 58, 9, 11], [60, 58, 9, 11], [38, 73, 13, 11],
      [45, 33, 14, 14], [26, 26, 14, 18], [64, 43, 5, 5], [74, 76, 4, 9], [109, 23, 6, 6]])),
    ...blocks(top, [[99, 23], [126, 23]]), ...quiet(cylinder(top, 129, 14, 4.3, 9)),
    ...leds(top, 116, 64, 6), ...leds(top, 144, 82, 2), leads(top, 45, 33, 16, 0.8, 7.5, 90),
    ...small(top, sparse([[31, 88, 6], [49, 87, 11], [65, 91, 7], [41, 47, 9], [54, 35, 7, 0, 1.25],
      [61, 29, 12], [67, 47, 8], [76, 57, 7], [100, 18, 7], [113, 24, 7], [134, 19, 6]]), [], true),
    ...marks(top, [["WPS", 3, 5], ["FAN", 3, 20], ["USB", 10, 14, 90], ["WAN", 24, 16], ["LAN", 65, 21],
      ["RESET", 101, 12, 90], ["RECOVERY", 130, 6, 90], ["DC", 143, 12], ["SD", 114, 14], ["BOOT", 140, 89, 90],
      ["PCIE", 112, 85], ["PCIE", 112, 45], ["SATA", 139, 49, 90], ["UART", 9, 32], ["GPIO", 8, 69, 90]]),
    ...quiet(sim(back, 34, 6, 0)), ...quiet(chips(back, [[111, 95, 8, 8], [37, 39, 5, 5]])),
    ...pads(back, 145.3, 66, 20, 2, 90), ...pads(back, 83, 13, 13, 2), ...pads(back, 13, 64, 4, 2),
    ...small(back, sparse([[12, 26, 12, 0, 1.25], [22, 42, 11], [48, 55, 12], [61, 29, 12],
      [69, 83, 9], [79, 66, 9], [82, 43, 7], [101, 76, 8], [113, 26, 9], [126, 39, 8, 0, 1.3]]), [], true),
    ...marks(back, [["SIM", 34, 24]]),
  );
  return { pieces };
}

export function bananaW2(): Gadget {
  const { pieces, top, back } = pcb("pcb-router-ink", 148, 100.5, 1.5,
    [[3.5, 25], [144.5, 25], [3.5, 97], [144.5, 97]], []);
  pieces.push(
    ...socket(top, "usb-c", 6, -1), ...socket(top, "usb-a", 19, -3, 0, "plastic-black", true),
    ...socket(top, "usb-a", 31, -3, 0, "usb-blue", true), ...network(top, 48, -3), ...network(top, 69, -3),
    ...socket(top, "hdmi", 89, -2), ...socket(top, "hdmi", 111, -2), ...socket(top, "mini-dp", 130, -2),
    ...power(top, 143, -2), ...audio(top, 150, 31, 90),
    ...key(top, "power", 149, 60, 90), ...key(top, "reset", 149, 51, 90), ...key(top, "lsadc", 149, 41, 90),
    ...pins(top, 145, 68, 3, 1, 90, 6), ...socket(top, "microsd", 149, 79, 90),
    ...pins(top, 67, 96, 20), ...quiet(cylinder(top, 14, 97, 2.1, 1.6, true)), ...quiet(cylinder(top, 23, 97, 2.1, 1.6, true)),
    ...slot(top, "battery", 6, 88, -90, true), ir(top, 109, 97), ...slot(top, "power", 118, 97, 180, true),
    ...drive(top, 3.5, 62, true), ...drive(top, 13, 62, true),
    ...pitch(51, 4, 8).flatMap(y => cylinder(top, 21, y, 3.2, 6.5)), ...pads(top, 15, 33, 10, 2),
    ...quiet(cardBay(top, 98, 79, 90, 30)), ...quiet(cardBay(top, 98, 51, 90, 30)), ...quiet(standoff(top, 139, 51, 1.5)),
    ...quiet(chips(top, [[59, 53, 19, 19], [35, 66, 14, 9], [35, 48, 14, 9], [52, 76, 9, 14],
      [67, 76, 9, 14], [82, 76, 12, 14], [81, 48, 6, 6], [58, 32, 5, 5], [32, 90, 5, 5]])),
    ...blocks(top, [[93, 30], [104, 30], [117, 30], [127, 30]]), ...leds(top, 98, 98, 3),
    ...small(top, sparse([[23, 87, 8], [31, 57, 7], [42, 72, 6, 0, 1.25], [48, 65, 10], [62, 88, 9],
      [66, 33, 8], [77, 39, 10], [82, 60, 7], [85, 22, 8], [97, 24, 8], [113, 24, 7], [133, 23, 5]]), [], true),
    ...marks(top, [["USB", 6, 9], ["USB", 19, 14], ["USB", 31, 14], ["WAN", 48, 19], ["LAN", 69, 19],
      ["HDMI TX", 89, 12], ["HDMI RX", 111, 12], ["DP", 130, 10], ["DC", 143, 13], ["RGMII", 15, 38],
      ["POWER", 141, 60], ["RESET", 141, 51], ["LSADC", 141, 41], ["UART", 139, 68], ["FAN", 118, 91],
      ["SD", 133, 79], ["SATA", 8, 62, 90], ["GPIO", 67, 91], ["M2", 115, 79], ["M2", 115, 51]]),
    ...quiet(sim(back, 0, 83, -90)), ...quiet(cardBay(back, 36, 76, 0, 50)),
    ...quiet(standoff(back, 36, 56, 1.5)), ...pads(back, 81, 96, 20, 2), ...pads(back, 135, 62, 14, 1, 90),
    ...pads(back, 144.5, 62, 14, 1, 90), ...marks(back, [["SIM", 8, 72], ["M2", 36, 51]]),
    ...small(back, sparse([[14, 21, 10], [52, 24, 7], [55, 44, 9], [61, 59, 11], [74, 71, 10], [81, 51, 9],
      [92, 29, 11], [98, 81, 9], [105, 56, 7, 0, 1.3], [110, 67, 9], [118, 29, 6], [129, 45, 6]]), [], true),
  );
  return { pieces };
}
