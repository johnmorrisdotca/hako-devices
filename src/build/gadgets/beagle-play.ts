import { circle, type Gadget, type Piece, place, roundRect, sheet, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { batch, board, can, detail, part, pitch, printBox } from "./sbc-parts.ts";
import { aerial, at, female, key, leads, leds, markings, mount, packages, pins, port, ribbon, small, solder } from "./orange-pi-parts.ts";

function holder(top: ReturnType<typeof place>): Piece[] {
  const frame = at(top, 10.5, 24.5);
  const body = circle(7.6, 16);
  return [
    solid("lid-silver", layer(body, 0, 0.45), frame, { line: layer(circle(7.6, 8), 0, 0.45) }),
    solid("lid-silver", layer(body, 0.45, 2.9, [circle(6.5, 16)], [0, 0.25]), frame, {
      line: layer(circle(7.6, 8), 0.45, 2.9, [circle(6.5, 8)]),
    }),
    part(frame, "steel", [0, 0, 14, 3.5], 0.4, 2.9, 0.35),
    part(frame, "steel", [6, 0, 1.2, 13.8], 0.4, 2.9, 0.35, detail),
    part(frame, "contact-gold", [0, 0, 8, 2.4], 0.25, 0.45, 0.3, detail),
    part(frame, "alu-dark", [-8.25, 0, 2.8, 2.2], 0.4, 0, 0.3, detail),
  ];
}

export function beaglePlay(): Gadget {
  const { pieces, top, back } = board("pcb-graphite", 80, 80, 1.6, plate(0, 0, 80, 80, 1.6, 3), [
    mount(3, 14.25), mount(77, 14.25), mount(3, 70.6), mount(77, 70.6),
    [2.9, 36.8, 0.6, 0], [2.9, 34.8, 0.6, 0], [10.4, 35.8, 0.6, 0],
    [65.7, 32, 0.6, 0], [73.4, 33, 0.6, 0], [73.4, 31, 0.6, 0],
    [1.9, 21.2, 0.58, 0.95], [1.9, 18.7, 0.58, 0.95],
  ], undefined, 0.3);
  pieces.push(
    ...port(top, 6.5, -1.3, 180, "c"), ...pins(top, 14.8, 2.2, 1, 3),
    ...port(top, 20.5, -3.6, 180, "usb", true), ...port(top, 32.8, -4.25, 180, "hdmi", true),
    ...port(top, 50, -4.25, 180, "net"), ...port(top, 67.5, -4.25, 180, "net"),
    ...port(top, 78, 43.2, 90, "card"),
    ...ribbon(top, 14, 77, 180, 26, 40), ...ribbon(top, 36.5, 77, 180, 15.5, 22),
    ...female(top, 45.5, 41.4, 8, 1, 8.5), ...female(top, 45.5, 64.26, 8, 1, 8.5),
    ...key(top, "user", 80.4, 65.4, 90), ...key(top, "reset", 80.4, 32.3, 90), ...key(top, "power", 80.4, 21.5, 90),
    ...holder(top), ...leds(top, 1.9, 28.2, 5, 0, 1.1), ...leds(top, 78, 2.5, 5, 0, 1.1),
    ...packages(top, [[25.7, 19, 2.4, 3.3], [53, 34, 3, 4.6], [61.5, 60.1, 3.1, 4.8]]),
    part(top, "plastic-char", [64.5, 23.5, 6.3, 9], 4.4), part(top, "plastic-char", [71.2, 23.5, 6.3, 9], 4.4),
    printBox(top, [29, 52.6, 29, 25.3]), printBox(top, [14.8, 52.6, 29, 25.3]),
    ...markings(top, [["OLDI", 14.7, 72.5], ["CSI", 36.5, 72.5], ["GROVE", 44, 70.7], ["QWIIC", 60.2, 77, 90],
      ["USR", 75, 65.4, 90], ["RST", 75, 32.3, 90], ["PWR", 75, 21.5, 90], ["MICRO SD", 72.7, 52.5],
      ["USB", 6.5, 7.6], ["USB2", 21.4, 11.3], ["UART", 12.7, 4.6, 90], ["TX", 17, 7.3], ["RX", 17, 4.8],
      ["G", 17, 2.2], ["HDMI", 28.4, 3.7, 90], ["ETHERNET", 40.3, 4.4, 90], ["SINGLE PAIR", 75.8, 5.6, 90],
      ["RTC BAT", 15.5, 33.3], ["CR1220", 15.5, 32.1], ["USR LED", 3.5, 33.2],
      ["JTAG", 6.6, 38], ["JTAG", 69.5, 29.8], ["1V8", 2, 22.6], ["VP", 4, 18.1]]),
    ...small(top, [[6.6, 73.5, 5], [11, 66.2, 4], [21.1, 63, 8], [23.2, 54, 7], [21, 42, 5],
      [24.1, 37, 5, 0, 1.42], [34, 25.2, 9], [40, 27, 7], [58, 36.5, 6, 0, 1.35], [60.5, 48.7, 8, 0, 1.35],
      [64.4, 71.3, 6], [67, 68.7, 4], [5.8, 10.2, 9], [14, 14, 6]]),
    ...can(back, [16.6, 72.5, 13.6, 13.6], 2.5, "alu"), ...can(back, [10, 51.4, 17.8, 22], 3.2),
    ...aerial(back, 5.5, 76), ...aerial(back, 5.5, 65.6), ...aerial(back, 4, 36.7), ...aerial(back, 9.5, 36.7),
    ...packages(back, [[54.4, 51.7, 13.4, 13.4], [68.1, 66.3, 11.8, 13.3], [72.2, 49.6, 10.5, 13.7],
      [37, 28.8, 8.8, 8.8], [26.2, 55, 5.1, 5.1], [41.2, 64.2, 5.3, 5.3], [50.8, 28.6, 5.1, 3.9], [67.3, 14, 5.2, 5.2]]),
    ...markings(back, [["ANT2", 5.5, 79.1], ["ANT1", 5.5, 62.6], ["2.4G", 4.3, 34.4], ["SUBG", 9.5, 34.4]]),
    leads(back, 50.8, 28.6, 4, 1.27, 2.3), ...can(back, [23.8, 49, 2.8, 2.3], 1.1),
    ...small(back, [[24.3, 68.9, 5, 0, 1.55], [26, 60.4, 5], [35.2, 70.5, 7], [43.8, 60.8, 5],
      [23.8, 45.5, 6], [31.7, 38, 6], [48, 36.9, 8], [55, 42.4, 6], [57.8, 23, 6, 0, 1.45],
      [69.6, 16.5, 4], [56, 18.4, 6], [21.3, 28.6, 8], [5, 24.6, 7], [30, 21.9, 6]]),
  );
  for (const [x, w, step] of [[52.8, 11.8, 2], [65.4, 6.6, 1]]) {
    const frame = at(top, x, 76.3);
    pieces.push(
      solid("plastic-white", layer(roundRect(w, 8.2, 0.45, 2), 0, 5.2, [roundRect(w - 1.6, 6.3, 0.35, 1)], [0, 0.18]), frame, {
        line: layer(roundRect(w, 8.2, 0), 0, 5.2),
      }),
      ...pins(frame, -step * 1.5, 0, 4, 1, 0, false, step, 4.6),
    );
  }
  for (const y of [14.6, 17.14]) pieces.push(solder(back, 24, y, 5, 2.54, 0), solder(back, 10, y, 2, 2.54, 0));
  for (const x of [8, 18, 24.3, 35.6]) pieces.push(solid("plastic-black", layer(circle(1.65, 8), 0, 1.2, [], [0, 0.2]), at(back, x, 8.2), detail));
  const pads = [13, 29, 34, 39, 51, 58, 63].map(x => sheet("contact-gold", circle(0.49, 6), place(x, 36.3), { lift: 0.02 }));
  for (const [x, y] of [[4.2, 35.25], [67, 31.4]]) {
    for (const row of [0, 1.27]) {
      for (const u of pitch(x, 5, 1.27)) {
        pads.push(sheet("contact-gold", circle(0.47, 6), place(u, y + row), { lift: 0.02 }));
      }
    }
  }
  pieces.push(batch("contact-gold", pads, top));
  return { pieces };
}
