import { circle, type Gadget, place, type Point, sheet, solid } from "../solid.ts";
import { layer, plate } from "./flat-shell.ts";
import { batch, board, can, detail, part, pitch, printBox, tracks } from "./sbc-parts.ts";
import { aerial, at, capacitor, coils, jack, key, leads, leds, markings, mount, packages, pins, port, ribbon, small, solder, stitch } from "./orange-pi-parts.ts";

export function orangeR1(): Gadget {
  const holes = pitch(15.1, 13, 2.54).flatMap(x => [41.25, 43.79].map(y => [x, y, 0.48, 0] as const));
  const { pieces, top, back } = board("pcb-orange-cobalt", 54, 45, 1.6, plate(0, 0, 54, 45, 1.6, 3), [
    mount(9.5, 2.7), mount(51, 2.7), mount(9.5, 42.25), mount(51, 42.25), ...holes,
  ], undefined, 0.3);
  for (const face of [top, back]) {
    pieces.push(batch("contact-gold", holes.map(([x, y]) =>
      sheet("contact-gold", circle(0.89, 8), place(face === top ? x : 54 - x, y), { holes: [circle(0.48, 6)], lift: 0.02 })), face));
  }
  pieces.push(
    ...port(top, -6, 13.6, -90, "net"), ...port(top, -6, 31.7, -90, "net"),
    ...port(top, 54.8, 9.4, 90, "micro"), ...port(back, -0.4, 26.6, -90, "card"),
    ...pins(top, 15.1, 1.35, 13, 1), ...pins(top, 18.25, 31.9, 1, 3),
    ...packages(top, [[40.2, 15.3, 14, 14], [41.5, 30, 13, 8], [22.5, 24.5, 4.5, 4.5], [22.4, 12.7, 5, 5]]),
    ...coils(top, [[26, 37.8, 3, 3], [31.1, 33.8, 3.7, 3.7], [41.7, 37.8, 3, 3], [51.2, 19.7, 3.6, 3.6]]),
    ...can(top, [22.4, 30.2, 3.4, 2.3], 0.88), ...aerial(top, 32.2, 5.4),
    part(top, "pcb-orange-azure", [22.6, 12.5, 11.6, 11.5], 0.42, 0, 0.35, detail),
    ...leds(top, 5, 3.2, 1, 0, 0), ...leds(top, 5, 42, 1, 0, 0),
    ...markings(top, [["1", 46.7, 39.7], ["13", 14.7, 39.7], ["RX", 20.3, 36.9], ["TX", 20.3, 34.4], ["GND", 20.7, 31.9], ["OTG", 47.5, 5.9], ["1", 13.1, 1.6]]),
    ...small(top, [[17.5, 21, 8], [22.6, 27.6, 5], [24.4, 35.8, 3], [28, 23, 5], [29.8, 28, 4, 0, 1.25],
      [34.8, 24.6, 9], [35.4, 36.8, 4], [35.6, 5.2, 8], [49.5, 25.7, 5, 0, 1.5], [52.5, 22.8, 9, 0, 1.65]],
      [[24.8, 7.7, 2.8, 1.3], [27.1, 11.2, 1.3, 2.6], [28.5, 16.2, 1.5, 1.9]]),
    ...packages(back, [[19.7, 18.4, 5.5, 5.5], [26.5, 28.6, 3.4, 2.4], [30.3, 33.2, 3.2, 2.4]]),
    leads(back, 19.7, 18.4, 4, 1.27, 3.1), solder(back, 8.42, 1.35, 13, 2.54, 0),
    ...small(back, [[7, 36.2, 8], [14, 32.8, 6], [13.5, 23.4, 5], [4.8, 16.6, 8], [7, 8.5, 7],
      [22.7, 9.4, 7], [24.4, 18.7, 7], [25.6, 23.5, 6], [31.7, 14.5, 5, 0, 1.4], [34.5, 24.5, 6, 0, 1.4]]),
    ...markings(back, [["SD", 6.5, 18.2], ["1", 7.4, 39.8]]),
  );
  pieces.push(
    stitch(top, [[32.2, 5.4, 1.4], [39, 8, 2.1], [46, 12, 2.9], [52, 17, 3.4], [55, 22, 3.4],
      [56, 28, 3.4], [55, 35, 3.4], [52, 40, 3.4], [48, 42.6, 3.4]], 0.44, "plastic-black"),
    solid("plastic-black", layer(circle(1.45, 10), 0, 53, [], [0.25, 0.3]), top.clone().multiply(place(48, 42.6, 3.4, 0, -90)), detail),
  );
  for (const y of [8, 19.2, 25.9, 37.1]) {
    pieces.push(solid("plastic-black", layer(circle(1.64, 8), 0, 1.3, [], [0, 0.2]), at(back, 48, y), detail));
  }
  for (const y of [11, 15, 29, 33]) pieces.push(solder(back, 36.5, y, 4, 2, 0));
  return { pieces };
}

export function orangePrime(): Gadget {
  const outline: Point[] = [
    ...plate(0, 0, 93, 60, 1.8, 3).slice(0, 4), [93, 2], [94.5, 2], [94.5, 0],
    [97, 0], [98, 1], [98, 59], [97, 60], [94.5, 60], [94.5, 58], [93, 58],
    ...plate(0, 0, 93, 60, 1.8, 3).slice(4),
  ];
  const { pieces, top, back } = board("pcb-orange-cobalt", 98, 60, 1.6, outline, [
    mount(3.5, 3.5), mount(3.5, 56.5), mount(76, 3.5), mount(76, 56.5), [95.6, 50, 1.1, 0],
  ], undefined, 0.3);
  pieces.push(
    ...port(top, -1.2, 48, -90, "micro"), ...jack(top, -2, 13, -90, true),
    ...jack(top, 30.2, 62, 180), ...port(top, 45.7, 62.5, 180, "hdmi"), ...port(top, 65, 60.3, 180, "card"),
    ...port(top, 100, 43.3, 90, "usb"), ...port(top, 100, 28.5, 90, "net"), ...port(top, 100, 7.7, 90, "stack"),
    ...pins(top, 10.6, 1.55, 20, 2), ...pins(top, 1.7, 25, 1, 3),
    ...key(top, "reset", -1.5, 35, -90), ...key(top, "power", -1.5, 20.7, -90), ...key(top, "upgrade", 55, 41.3),
    ...aerial(top, 76, 51.5), ...capacitor(top, 71.5, 10, 3.45, 6),
    ...packages(top, [[38.7, 30.5, 14, 14], [20.2, 38.5, 10, 9], [20.2, 28.8, 10, 9],
      [34.2, 14.7, 9.5, 11], [44.2, 14.7, 9.5, 11], [67.6, 35.3, 6.2, 6.2], [70.3, 24.2, 6.5, 6.5]]),
    ...coils(top, [[16.7, 51, 6.3, 6.3], [9.5, 27.7, 4.3, 4.3], [55.5, 15.7, 3.5, 3.5]]),
    part(top, "pcb-orange-azure", [65.2, 34.9, 11.9, 12], 0.4, 0, 0.35, detail), ...can(top, [39, 41.3, 6.5, 1.8], 1.1),
    ...leds(top, 12.8, 6.6, 2, 2.4, 0),
    solid("steel", layer(circle(2.65, 12), 0, 2.4, [], [0, 0.2]), at(top, 2.8, 40.9), { line: layer(circle(2.65, 8), 0, 2.4) }),
    sheet("hole", circle(0.65, 8), at(top, 2.8, 40.9, 2.4), detail),
    part(top, "plastic-black", [69.3, 2.4, 6.4, 4.4], 5.6),
    part(top, "plastic-char", [69.3, 1, 4.4, 2], 4.6, 0.6, 0.85, detail),
    ...markings(top, [["OTG", 7, 47.5, 90], ["RST", 4.6, 35, 90], ["PWR", 4.6, 20.7, 90], ["UART", 5.4, 27.5, 90],
      ["DCIN", 11.9, 18.4], ["AV", 26, 51.3, 90], ["HDMI", 45.7, 48.5], ["TF", 56.7, 52.5, 90],
      ["1", 60.8, 5.5], ["40", 9, 5.5], ["IR", 64.2, 2.7]]),
    ...small(top, [[7.3, 55, 5], [7.4, 41.3, 4], [8.4, 34, 4], [10.2, 19.4, 4], [15.5, 45.2, 7],
      [17, 22.6, 7], [17.5, 10.1, 7], [34, 21.8, 11], [33, 45.2, 12], [47.8, 37.7, 5, 0, 1.5],
      [52, 29.5, 6], [55.6, 21, 6], [57.9, 12.6, 6], [67, 44, 5], [79.8, 7.2, 4, 0, 1.5], [78.9, 51.7, 7]]),
    ...ribbon(back, 33.5, 56.5, 0, 16.5, 24), ...markings(back, [["CSI", 33.4, 51.6], ["24", 25.4, 52.3], ["1", 41.3, 52.3]]),
    ...packages(back, [[43.8, 20, 5.2, 5.2], [28.6, 30, 2.7, 2.7], [87.3, 35.6, 3.2, 2.2]]),
    ...coils(back, [[24.5, 17, 3.2, 3.2], [34.2, 16, 3.2, 3.2]]), ...can(back, [76.2, 56, 6, 5.6], 1.5),
    leads(back, 43.8, 20, 4, 1.27, 3.1, 90),
    solder(back, 39.14, 1.55, 20, 2.54, 0), solder(back, 39.14, 4.09, 20, 2.54, 0),
    ...small(back, [[22, 24, 12], [23, 27, 11], [26.4, 34.4, 8], [26.1, 40.5, 9], [35.6, 11, 9],
      [55.3, 35.6, 6], [58.4, 41.7, 10], [59.3, 45.6, 9], [78.5, 44, 6, 0, 1.4], [83.6, 53, 5]]),
    tracks(back, pitch(0, 5, 0.43).map((v): Point[] => [[49 + v, 5], [49 + v, 11], [56 + v, 18], [56 + v, 24]])),
  );
  for (const y of [7.7, 24, 34.5, 43.3]) pieces.push(solder(back, 11, y, 4, 2.3, 0));
  pieces.push(stitch(top, [[76, 51.5, 1.4], [75, 45, 2], [72, 36, 2.8], [68, 25, 2], [61, 15, 1.6],
    [54, 9.4, 1.5], [47, 7.4, 1.4], [40, 8.7, 2], [35, 11, 3.2]], 0.45, "plastic-white"));
  pieces.push(solid("plastic-black", layer(circle(2.35, 12), 0, 52.5, [], [0.4, 0.5]), top.clone().multiply(place(35, 11, 4.8, -90, -17)), detail));
  return { pieces };
}
